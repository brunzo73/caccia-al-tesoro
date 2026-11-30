import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { Resend } from "resend";
import kitFiles from "@/data/kit-files.json";
import { LOGO_MISTEROINFESTA_BASE64 } from "@/data/logo-misteroinfesta-base64";
import type { Package } from "@/data/packages";

// Brand colors, matching src/routes/__root.tsx / the generated kit PDFs.
const BLU_NOTTE = rgb(0x1a / 255, 0x1a / 255, 0x2e / 255);
const ROSA = rgb(0xe9 / 255, 0x1e / 255, 0x8c / 255);
const GRIGIO = rgb(0x37 / 255, 0x47 / 255, 0x4f / 255);

function resendClient() {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY non impostata. In locale: .env. Su Netlify: Environment variables.",
    );
  }
  return new Resend(apiKey);
}

function fromAddress(): string {
  // Overridable so we can test against Resend's own sandbox sender before
  // misteroinfesta.it is verified as a sending domain.
  return process.env["EMAIL_FROM"] ?? "MisteroInFesta <ordini@misteroinfesta.it>";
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

  const newPage = () => {
    page = doc.addPage(PAGE_SIZE);
    drawHeader();
    y = height - 90 - logoDims.height;
  };

  /** Starts a new page first if the next block of `needed` height wouldn't fit. */
  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN_BOTTOM) newPage();
  };

  page.drawText("Grazie di cuore per il tuo acquisto!", {
    x: 50,
    y,
    size: 24,
    font,
    color: BLU_NOTTE,
  });

  y -= 32;
  const introLines = [
    "Siamo felicissimi di far parte della festa del tuo bambino: abbiamo preparato",
    "ogni kit con tanta cura, pensando al sorriso di ogni piccolo invitato.",
  ];
  for (const line of introLines) {
    page.drawText(line, { x: 50, y, size: 12, font: fontRegular, color: GRIGIO });
    y -= 16;
  }
  y -= 8;
  const howToLines = [
    "Qui sotto trovi i link per scaricare i tuoi PDF: salvali sul telefono o sul",
    "computer e stampali quando vuoi, anche più volte.",
  ];
  for (const line of howToLines) {
    page.drawText(line, { x: 50, y, size: 12, font: fontRegular, color: GRIGIO });
    y -= 16;
  }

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
  page.drawText("Se hai domande o ti serve una mano, rispondi pure a questa email:", {
    x: 50,
    y,
    size: 10,
    font: fontRegular,
    color: GRIGIO,
  });
  y -= 14;
  page.drawText("siamo sempre felici di aiutarti a far riuscire la festa.", {
    x: 50,
    y,
    size: 10,
    font: fontRegular,
    color: GRIGIO,
  });
  y -= 24;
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
