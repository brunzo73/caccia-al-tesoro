import { createServerFn } from "@tanstack/react-start";
import { contactToAddress, fromAddress, resendClient } from "@/lib/resend.server";

type ContactInput = {
  nome: string;
  email: string;
  messaggio: string;
  /** Campo honeypot: invisibile per un umano (CSS), spesso compilato dai bot.
   * Se arriva non vuoto scartiamo silenziosamente senza inviare nulla. */
  azienda: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isContactInput(data: unknown): data is ContactInput {
  const d = data as Record<string, unknown>;
  return (
    typeof data === "object" &&
    data !== null &&
    typeof d["nome"] === "string" &&
    d["nome"].trim().length > 0 &&
    typeof d["email"] === "string" &&
    EMAIL_RE.test(d["email"]) &&
    typeof d["messaggio"] === "string" &&
    d["messaggio"].trim().length > 0 &&
    typeof d["azienda"] === "string"
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Invia il messaggio del form /contatti alla casella ordini@ (o a CONTACT_EMAIL,
 * se impostata) via Resend. Il mittente resta il nostro indirizzo verificato
 * (fromAddress()): mettiamo l'email del cliente in replyTo, così "Rispondi"
 * nella casella di posta va dritto a lui.
 */
export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (!isContactInput(data)) {
      throw new Error("Compila nome, un'email valida e un messaggio.");
    }
    return data;
  })
  .handler(async ({ data }) => {
    // Bot honeypot: un umano non vede né compila questo campo (nascosto via CSS
    // nel form). Se è pieno, fingiamo che sia andato tutto bene senza inviare.
    if (data.azienda.trim().length > 0) {
      return { ok: true as const };
    }

    const resend = resendClient();
    const nome = escapeHtml(data.nome.trim());
    const email = data.email.trim();
    const messaggio = escapeHtml(data.messaggio.trim()).replace(/\n/g, "<br>");

    const { error } = await resend.emails.send({
      from: fromAddress(),
      to: contactToAddress(),
      replyTo: email,
      subject: `Nuovo messaggio dal form contatti — ${data.nome.trim()}`,
      html: `
        <p><b>Nome:</b> ${nome}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Messaggio:</b></p>
        <p>${messaggio}</p>
      `,
    });

    if (error) {
      throw new Error(`Invio messaggio fallito: ${error.message}`);
    }

    return { ok: true as const };
  });
