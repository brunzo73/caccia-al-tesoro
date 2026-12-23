import { createServerFn } from "@tanstack/react-start";
import { getStripe } from "@/lib/stripe.server";
import { getOffer } from "@/data/packages";

export type ConfirmedPurchase = { value: number; currency: string; name: string; offerId: string };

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
      // Dati per l'evento Purchase del Meta Pixel: importo reale incassato,
      // solo se Stripe dà la sessione come pagata.
      const offerId = session.metadata?.["offerId"] ?? "";
      const purchase: ConfirmedPurchase | null =
        session.payment_status === "paid" && typeof session.amount_total === "number"
          ? {
              value: session.amount_total / 100,
              currency: (session.currency ?? "eur").toUpperCase(),
              name: getOffer(offerId)?.name ?? "Caccia al tesoro",
              offerId,
            }
          : null;
      return { email: session.customer_details?.email ?? null, purchase };
    } catch (error) {
      // Link scaduto, session_id non valido, errore Stripe: nessun problema,
      // la pagina di conferma torna semplicemente al messaggio generico.
      console.error("Impossibile recuperare l'email dell'ordine.", error);
      return { email: null, purchase: null };
    }
  });
