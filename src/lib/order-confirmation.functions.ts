import { createServerFn } from "@tanstack/react-start";
import { getStripe } from "@/lib/stripe.server";

/**
 * Recupera l'email del cliente da una Stripe Checkout Session già completata,
 * per mostrarla nella pagina di conferma (/conferma?session_id=...). Usa la
 * chiave segreta lato server, come il webhook: il session_id nell'URL non è
 * un segreto (Stripe stesso lo mette nella query string di redirect), ma
 * recuperare l'email richiede comunque una chiamata server-side.
 */
export const getOrderEmail = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    if (typeof data !== "object" || data === null || typeof (data as Record<string, unknown>)["sessionId"] !== "string") {
      throw new Error("session_id mancante.");
    }
    return data as { sessionId: string };
  })
  .handler(async ({ data }) => {
    try {
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      return { email: session.customer_details?.email ?? null };
    } catch (error) {
      // Link scaduto, session_id non valido, errore Stripe: nessun problema,
      // la pagina di conferma torna semplicemente al messaggio generico.
      console.error("Impossibile recuperare l'email dell'ordine.", error);
      return { email: null };
    }
  });
