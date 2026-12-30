import { degrees, PDFDocument, type PDFFont, PDFName, PDFPage, PDFString, rgb, StandardFonts } from "pdf-lib";
import giftFiles from "@/data/gift-files.json";
import kitFiles from "@/data/kit-files.json";
import bookFiles from "@/data/book-files.json";
import { LOGO_MISTEROINFESTA_BASE64 } from "@/data/logo-misteroinfesta-base64";
import type { Book, Package } from "@/data/packages";
import { fromAddress, resendClient } from "@/lib/resend.server";

// Brand colors, matching src/routes/__root.tsx / the generated kit PDFs.
const BLU_NOTTE = rgb(0x1a / 255, 0x1a / 255, 0x2e / 255);
const ROSA = rgb(0xe9 / 255, 0x1e / 255, 0x8c / 255);
const GRIGIO = rgb(0x37 / 255, 0x47 / 255, 0x4f / 255);
// Stesso giallo pallido (--muted) usato per le bande alternate del sito, vedi src/styles.css.
const SFONDO = rgb(0xff / 255, 0xf3 / 255, 0xc0 / 255);
const TEAL = rgb(0x2a / 255, 0xb0 / 255, 0xab / 255);
const GIALLO = rgb(0xf5 / 255, 0xc5 / 255, 0x1c / 255);
const CONFETTI_COLORS = [ROSA, TEAL, GIALLO, BLU_NOTTE];

/** Small seeded PRNG (mulberry32) so the confetti scatter looks random but is reproducible. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LINK_BLUE = rgb(0.1, 0.3, 0.7);

/**
 * Scritta cliccabile (blu e sottolineata) al posto dell'indirizzo lungo:
 * il link vero resta nascosto dietro il testo, come in una pagina web.
 */
function drawLink(
  page: PDFPage,
  text: string,
  url: string,
  opts: { x: number; y: number; size: number; font: PDFFont },
): number {
  const width = opts.font.widthOfTextAtSize(text, opts.size);
  page.drawText(text, { x: opts.x, y: opts.y, size: opts.size, font: opts.font, color: LINK_BLUE });
  page.drawLine({
    start: { x: opts.x, y: opts.y - 2 },
    end: { x: opts.x + width, y: opts.y - 2 },
    thickness: 0.7,
    color: LINK_BLUE,
  });
  const link = page.doc.context.register(
    page.doc.context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: [opts.x, opts.y - 4, opts.x + width, opts.y + opts.size],
      Border: [0, 0, 0],
      A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
    }),
  );
  const annots = page.node.lookup(PDFName.of("Annots"));
  if (annots && "push" in annots) (annots as { push: (r: unknown) => void }).push(link);
  else page.node.set(PDFName.of("Annots"), page.doc.context.obj([link]));
  return width;
}

/**
 * Scatters small decorative confetti (dots and tiny rotated squares) down the
 * left and right margins of a page — never inside the x: 50..width-50 text
 * column, so it can't collide with whatever content ends up on that page.
 */
function drawConfetti(page: PDFPage, width: number, height: number) {
  const rand = mulberry32(42);
  const strips: Array<[number, number]> = [
    [14, 38],
    [width - 38, width - 14],
  ];
  for (const [xMin, xMax] of strips) {
    const pieces = 11;
    for (let i = 0; i < pieces; i++) {
      const x = xMin + rand() * (xMax - xMin);
      const y = 30 + rand() * (height - 60);
      const color = CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)]!;
      const opacity = 0.45 + rand() * 0.3;
      if (rand() > 0.5) {
        page.drawCircle({ x, y, size: 2.5 + rand() * 2.5, color, opacity });
      } else {
        const size = 4 + rand() * 3;
        page.drawRectangle({
          x,
          y,
          width: size,
          height: size,
          color,
          opacity,
          rotate: degrees(rand() * 360),
        });
      }
    }
  }
}

/** Splits `text` into lines that each fit within `maxWidth` at the given font/size. */
function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && font.widthOfTextAtSize(candidate, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Builds a one-page "thank you" PDF with a personal message and the direct
 * download link(s) for the purchased kit(s). We deliver via a link inside this
 * PDF (rather than embedding the kit PDFs themselves) so a 16-kit bundle sends
 * exactly as reliably as a single kit — no email-attachment size limit to
 * worry about either way.
 */
const PAGE_SIZE: [number, number] = [595.28, 841.89]; // A4
const MARGIN_BOTTOM = 60;

export async function buildCoverPdf(params: {
  origin: string;
  kits: Package[];
  books?: Book[];
}): Promise<Uint8Array> {
  const books = params.books ?? [];
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  // Il logo è incorporato come base64 (vedi logo-misteroinfesta-base64.ts) invece
  // di essere letto da public/ a runtime: la cartella public/ non viene inclusa
  // nel pacchetto della Netlify Function, quindi un fs.readFileSync fallirebbe
  // in produzione (bug riscontrato: l'email d'ordine non partiva più).
  const logoImage = await doc.embedPng(Buffer.from(LOGO_MISTEROINFESTA_BASE64, "base64"));
  const logoDims = logoImage.scaleToFit(170, 70);

  let page = doc.addPage(PAGE_SIZE);
  const { width, height } = page.getSize();

  const drawHeader = () => {
    page.drawRectangle({ x: 0, y: 0, width, height, color: SFONDO });
    drawConfetti(page, width, height);
    page.drawImage(logoImage, {
      x: (width - logoDims.width) / 2,
      y: height - 20 - logoDims.height,
      width: logoDims.width,
      height: logoDims.height,
    });
    page.drawRectangle({
      x: 0,
      y: height - 30 - logoDims.height,
      width,
      height: 4,
      color: ROSA,
    });
  };

  drawHeader();
  let y = height - 70 - logoDims.height;
  const CONTENT_WIDTH = width - 100; // matches the x: 50 left margin, mirrored on the right

  const newPage = () => {
    page = doc.addPage(PAGE_SIZE);
    drawHeader();
    y = height - 60 - logoDims.height;
  };

  /** Starts a new page first if the next block of `needed` height wouldn't fit. */
  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN_BOTTOM) newPage();
  };

  page.drawText("Grazie per il tuo acquisto!", {
    x: 50,
    y,
    size: 24,
    font,
    color: BLU_NOTTE,
  });

  y -= 32;
  const introLines =
    params.kits.length > 0
      ? [
          "Siamo felicissimi di far parte della tua festa.",
          "Abbiamo preparato ogni kit con tanta cura, pensando al sorriso di ogni piccolo invitato.",
        ]
      : [
          "Siamo felicissimi di tenervi compagnia nei giorni di pioggia.",
          "Abbiamo preparato ogni gioco con tanta cura, pensando al sorriso dei vostri bambini.",
        ];
  for (const line of introLines) {
    page.drawText(line, { x: 50, y, size: 12, font: fontRegular, color: GRIGIO });
    y -= 16;
  }

  y -= 34;
  if (params.kits.length > 0) {
    ensureSpace(14);
    page.drawText(
      params.kits.length === 1 ? "Il tuo kit:" : `I tuoi ${params.kits.length} kit:`,
      { x: 50, y, size: 14, font, color: BLU_NOTTE },
    );
  }

  for (const kit of params.kits) {
    // Il blocco del kit (titolo, link e regali) resta tutto sulla stessa pagina:
    // altrimenti il link del regalo può finire da solo in cima alla pagina dopo.
    const giftCount = ((giftFiles as Record<string, unknown[]>)[kit.slug] ?? []).length;
    ensureSpace(45 + giftCount * 16);
    y -= 28;
    const token = (kitFiles as Record<string, string>)[kit.slug];
    const url = `${params.origin}/downloads/${token}.pdf`;
    // Niente emoji qui: il font standard di pdf-lib (Helvetica/WinAnsi) non
    // sa disegnare emoji o caratteri non latini e l'intera generazione del
    // PDF va in crash — l'emoji resta solo nell'interfaccia del sito, dove
    // il browser la gestisce senza problemi.
    page.drawText(`- ${kit.title}`, {
      x: 60,
      y,
      size: 12,
      font,
      color: BLU_NOTTE,
    });
    y -= 17;
    drawLink(page, "Scarica il kit", url, { x: 70, y, size: 11, font: fontRegular });

    // Regali in omaggio con il kit (es. disegno da colorare): elenco per slug in
    // src/data/gift-files.json, così se ne possono aggiungere altri senza toccare il codice.
    const gifts = (giftFiles as Record<string, Array<{ label: string; file: string }>>)[kit.slug] ?? [];
    for (const gift of gifts) {
      y -= 16;
      const label = "In regalo: ";
      page.drawText(label, { x: 70, y, size: 11, font, color: ROSA });
      drawLink(page, gift.label, `${params.origin}/downloads/${gift.file}.pdf`, {
        x: 70 + font.widthOfTextAtSize(label, 11),
        y,
        size: 11,
        font: fontRegular,
      });
    }
  }

  // Libri dei giochi "per quando fuori piove" (acquistati da soli o con il kit).
  if (books.length > 0) {
    if (params.kits.length > 0) y -= 34;
    ensureSpace(14 + 45);
    page.drawText(
      books.length === 1 ? "Il tuo libro dei giochi:" : `I tuoi ${books.length} libri dei giochi:`,
      { x: 50, y, size: 14, font, color: BLU_NOTTE },
    );
    for (const book of books) {
      ensureSpace(45);
      y -= 28;
      const token = (bookFiles as Record<string, string>)[book.slug];
      page.drawText(`- ${book.title}`, { x: 60, y, size: 12, font, color: BLU_NOTTE });
      y -= 17;
      drawLink(page, "Scarica il libro", `${params.origin}/downloads/${token}.pdf`, {
        x: 70,
        y,
        size: 11,
        font: fontRegular,
      });
    }
  }

  ensureSpace(90);
  y -= 50;
  page.drawText(params.kits.length > 0 ? "Buon divertimento e buona caccia al tesoro!" : "Buon divertimento!", {
    x: 50,
    y,
    size: 13,
    font,
    color: BLU_NOTTE,
  });
  y -= 18;
  // Stessa dimensione del paragrafo introduttivo (12pt); le righe in grassetto
  // sopra e sotto restano alle loro dimensioni originali.
  const helpLines = wrapText(
    "Se hai domande o ti serve aiuto, rispondi pure a questa email.",
    fontRegular,
    12,
    CONTENT_WIDTH,
  );
  for (const line of helpLines) {
    page.drawText(line, { x: 50, y, size: 12, font: fontRegular, color: GRIGIO });
    y -= 16;
  }
  y -= 8;
  page.drawText("Con affetto, il team di MisteroInFesta.it", {
    x: 50,
    y,
    size: 13,
    font,
    color: BLU_NOTTE,
  });

  return doc.save();
}

export async function sendOrderEmail(params: {
  to: string;
  origin: string;
  offerName: string;
  kits: Package[];
  books?: Book[];
}): Promise<void> {
  const books = params.books ?? [];
  const pdfBytes = await buildCoverPdf({ origin: params.origin, kits: params.kits, books });
  const cosa =
    params.kits.length > 0 && books.length > 0
      ? "i tuoi kit e i libri dei giochi"
      : params.kits.length > 0
        ? "i tuoi kit, più un disegno da colorare in regalo"
        : books.length === 1
          ? "il tuo libro dei giochi"
          : "i tuoi libri dei giochi";

  const resend = resendClient();
  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: params.to,
    subject: `Il tuo acquisto MisteroInFesta: ${params.offerName}`,
    html: `
      <p>Ciao!</p>
      <p>Grazie per aver acquistato <b>${params.offerName}</b> su MisteroInFesta.it.</p>
      <p>In allegato trovi un PDF con i link per scaricare ${cosa}.</p>
      <p>${params.kits.length > 0 ? "Buona caccia al tesoro! 🎉" : "Buon divertimento! 🌧️"}</p>
    `,
    attachments: [
      {
        filename: params.kits.length > 0 ? "MisteroInFesta - i tuoi kit.pdf" : "MisteroInFesta - i tuoi libri dei giochi.pdf",
        content: Buffer.from(pdfBytes),
      },
    ],
  });

  if (error) {
    throw new Error(`Invio email fallito: ${error.message}`);
  }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Destinatari interni avvisati a ogni ordine (es. titolari). Si impostano su
 * Netlify con la variabile ORDER_NOTIFY_EMAIL, più indirizzi separati da
 * virgola. Se manca, l'avviso semplicemente non parte.
 */
export function orderNotifyAddresses(): string[] {
  return (process.env["ORDER_NOTIFY_EMAIL"] ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Avviso interno "nuovo ordine": nessun allegato, solo il riepilogo. */
export async function sendOrderNotification(params: {
  to: string[];
  customerEmail: string;
  offerName: string;
  kits: Package[];
  books?: Book[];
  amountTotal: number | null; // in centesimi, come lo dà Stripe
  sessionId: string;
}): Promise<void> {
  const totale =
    params.amountTotal == null
      ? "n.d."
      : new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(
          params.amountTotal / 100,
        );
  const quando = new Intl.DateTimeFormat("it-IT", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Rome",
  }).format(new Date());
  const kitList = [
    ...params.kits.map((k) => `<li>${escapeHtml(k.title)}</li>`),
    ...(params.books ?? []).map((b) => `<li>Libro dei giochi: ${escapeHtml(b.title)}</li>`),
  ].join("");

  const { error } = await resendClient().emails.send({
    from: fromAddress(),
    to: params.to,
    subject: `🎉 Nuovo ordine: ${params.offerName} (${totale})`,
    html: `
      <p><b>Nuovo ordine su MisteroInFesta.it</b></p>
      <p><b>Offerta:</b> ${escapeHtml(params.offerName)}<br>
      <b>Totale:</b> ${totale}<br>
      <b>Cliente:</b> ${escapeHtml(params.customerEmail)}<br>
      <b>Quando:</b> ${quando}</p>
      <p><b>PDF consegnati:</b></p>
      <ul>${kitList}</ul>
      <p style="color:#666;font-size:12px">Il cliente ha già ricevuto l'email con i link ai PDF.
      Rif. Stripe: ${escapeHtml(params.sessionId)}</p>
    `,
  });
  if (error) {
    throw new Error(`Invio avviso ordine fallito: ${error.message}`);
  }
}
