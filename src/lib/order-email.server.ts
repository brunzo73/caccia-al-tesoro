import { type Color, type PDFFont, PDFDocument, rgb, StandardFonts } from "pdf-lib";
import kitFiles from "@/data/kit-files.json";
import { LOGO_MISTEROINFESTA_BASE64 } from "@/data/logo-misteroinfesta-base64";
import type { Package } from "@/data/packages";
import { fromAddress, resendClient } from "@/lib/resend.server";

// Brand colors, matching src/routes/__root.tsx / the generated kit PDFs.
const BLU_NOTTE = rgb(0x1a / 255, 0x1a / 255, 0x2e / 255);
const ROSA = rgb(0xe9 / 255, 0x1e / 255, 0x8c / 255);
const GRIGIO = rgb(0x37 / 255, 0x47 / 255, 0x4f / 255);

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
 * Draws one line of text. When `justifyWidth` is given, stretches the spacing
 * between words so the line's visual width matches it exactly (classic
 * "giustificato" paragraph alignment) — pdf-lib has no built-in text-align,
 * so we position each word by hand. Pass it only for a paragraph's non-last
 * lines: traditionally the last line of a justified paragraph is left as-is,
 * since stretching a short closing line looks broken rather than aligned.
 */
function drawLine(
  page: { drawText: (text: string, opts: { x: number; y: number; size: number; font: PDFFont; color: Color }) => void },
  line: string,
  opts: { x: number; y: number; size: number; font: PDFFont; color: Color; justifyWidth?: number | undefined },
) {
  const words = line.split(" ");
  if (!opts.justifyWidth || words.length < 2) {
    page.drawText(line, { x: opts.x, y: opts.y, size: opts.size, font: opts.font, color: opts.color });
    return;
  }
  const naturalWidth = opts.font.widthOfTextAtSize(line, opts.size);
  const extraPerGap = Math.max(0, opts.justifyWidth - naturalWidth) / (words.length - 1);
  let cx = opts.x;
  for (const word of words) {
    page.drawText(word, { x: cx, y: opts.y, size: opts.size, font: opts.font, color: opts.color });
    cx += opts.font.widthOfTextAtSize(`${word} `, opts.size) + extraPerGap;
  }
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

async function buildCoverPdf(params: { origin: string; kits: Package[] }): Promise<Uint8Array> {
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
    page.drawImage(logoImage, {
      x: (width - logoDims.width) / 2,
      y: height - 50 - logoDims.height,
      width: logoDims.width,
      height: logoDims.height,
    });
    page.drawRectangle({
      x: 0,
      y: height - 60 - logoDims.height,
      width,
      height: 4,
      color: ROSA,
    });
  };

  drawHeader();
  let y = height - 100 - logoDims.height;
  const CONTENT_WIDTH = width - 100; // matches the x: 50 left margin, mirrored on the right

  const newPage = () => {
    page = doc.addPage(PAGE_SIZE);
    drawHeader();
    y = height - 90 - logoDims.height;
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
  // Paragrafo giustificato: ogni riga tranne l'ultima viene allargata a
  // CONTENT_WIDTH (vedi drawLine) per il classico allineamento "giustificato".
  const introLines = [
    "Siamo felicissimi di far parte della tua festa.",
    "Abbiamo preparato ogni kit con tanta cura, pensando al sorriso di ogni piccolo invitato.",
  ];
  introLines.forEach((line, i) => {
    const isLast = i === introLines.length - 1;
    drawLine(page, line, {
      x: 50,
      y,
      size: 12,
      font: fontRegular,
      color: GRIGIO,
      justifyWidth: isLast ? undefined : CONTENT_WIDTH,
    });
    y -= 16;
  });

  y -= 34;
  ensureSpace(14);
  page.drawText(
    params.kits.length === 1 ? "Il tuo kit:" : `I tuoi ${params.kits.length} kit:`,
    { x: 50, y, size: 14, font, color: BLU_NOTTE },
  );

  for (const kit of params.kits) {
    ensureSpace(44);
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
    y -= 16;
    page.drawText(url, {
      x: 70,
      y,
      size: 10,
      font: fontRegular,
      color: rgb(0.1, 0.3, 0.7),
    });
  }

  ensureSpace(90);
  y -= 50;
  page.drawText("Buon divertimento e buona caccia al tesoro!", {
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
    "Se hai domande o ti serve aiuto, rispondi pure a questa email. Siamo sempre felici di aiutarti a far riuscire la festa.",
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
    size: 10,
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
}): Promise<void> {
  const pdfBytes = await buildCoverPdf({ origin: params.origin, kits: params.kits });

  const resend = resendClient();
  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: params.to,
    subject: `Il tuo acquisto MisteroInFesta: ${params.offerName}`,
    html: `
      <p>Ciao!</p>
      <p>Grazie per aver acquistato <b>${params.offerName}</b> su MisteroInFesta.it.</p>
      <p>In allegato trovi un PDF con i link per scaricare i tuoi kit.</p>
      <p>Buona caccia al tesoro! 🎉</p>
    `,
    attachments: [
      {
        filename: "MisteroInFesta - i tuoi kit.pdf",
        content: Buffer.from(pdfBytes),
      },
    ],
  });

  if (error) {
    throw new Error(`Invio email fallito: ${error.message}`);
  }
}
