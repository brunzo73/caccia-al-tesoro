import { Resend } from "resend";

/**
 * Client Resend condiviso, usato sia per l'email d'ordine (order-email.server.ts)
 * sia per il form di contatto (contact.functions.ts).
 */
export function resendClient() {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY non impostata. In locale: .env. Su Netlify: Environment variables.",
    );
  }
  return new Resend(apiKey);
}

export function fromAddress(): string {
  // Sovrascrivibile per testare contro il sandbox sender di Resend prima che
  // misteroinfesta.it sia verificato come dominio di invio.
  return process.env["EMAIL_FROM"] ?? "MisteroInFesta <ordini@misteroinfesta.it>";
}

/**
 * Indirizzo che riceve i messaggi del form di contatto. Di default la stessa
 * casella ordini@misteroinfesta.it mostrata in Contatti/Termini/Privacy;
 * sovrascrivibile (es. per farli arrivare altrove) con la variabile d'ambiente
 * CONTACT_EMAIL su Netlify, senza toccare il codice.
 */
export function contactToAddress(): string {
  return process.env["CONTACT_EMAIL"] ?? "ordini@misteroinfesta.it";
}
