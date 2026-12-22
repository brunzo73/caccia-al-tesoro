import { createServerFn } from "@tanstack/react-start";
import { getStripe } from "@/lib/stripe.server";
import { ageGroups, getOffer, resolveKits } from "@/data/packages";

type CheckoutInput = {
  offerta: string;
  tema?: string;
  eta?: string;
  /** window.location.origin from the browser, to build absolute redirect URLs. */
  origin: string;
  /** Raccolta sul nostro sito (pagina /ordine), non sulla pagina Stripe: evita che
   * l'autocompilazione del browser o di Stripe Link sostituisca l'email scritta
   * dal cliente senza che se ne accorga. */
  email: string;
  /** Checkbox su /ordine: consenso esplicito alla perdita del diritto di recesso
   * per contenuto digitale fornito subito (art. 59 lett. o Codice del Consumo).
   * Deve essere true: senza non si procede al pagamento. */
  recessoAccettato: boolean;
};

// Controllo semplice lato server: niente di sofisticato, basta scartare input
// palesemente non un'email prima di passarla a Stripe.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isCheckoutInput(data: unknown): data is CheckoutInput {
  const d = data as Record<string, unknown>;
  return (
    typeof data === "object" &&
    data !== null &&
    typeof d["offerta"] === "string" &&
    typeof d["origin"] === "string" &&
    typeof d["email"] === "string" &&
    EMAIL_RE.test(d["email"]) &&
    d["recessoAccettato"] === true
  );
}

/**
 * Creates a Stripe Checkout Session for the offer currently shown on /ordine.
 *
 * SECURITY: the price always comes from the server-side `offers` data (src/data/packages.ts),
 * never from the client — a tampered request can change which offer/kit is requested, but can
 * never change what it costs.
 */
export const createCheckoutSession = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (!isCheckoutInput(data)) {
      throw new Error(
        "Email non valida, consenso alla perdita del diritto di recesso mancante, o richiesta di pagamento non valida.",
      );
    }
    return data;
  })
  .handler(async ({ data }) => {
    const offer = getOffer(data.offerta);
    if (!offer) {
      throw new Error("Pacchetto non riconosciuto.");
    }

    const age = ageGroups.find((g) => g.value === data.eta);
    const kits = resolveKits(offer, data.tema, data.eta);

    if (kits.length === 0) {
      throw new Error("Manca la scelta dell'età o del tema per questo pacchetto.");
    }

    const stripe = getStripe();

    const productName =
      offer.id === "eta" && age ? `${offer.name} · ${age.label}` : offer.name;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Precompila e blocca il campo email sulla pagina Stripe con quella scritta
      // dal cliente sul nostro sito: Stripe Checkout mostra il campo come
      // di sola lettura quando riceve customer_email, quindi l'autocompilazione
      // del browser (o di Stripe Link) non può più sovrascriverlo.
      customer_email: data.email,
      // Campo "Aggiungi codice promozionale" sulla pagina Stripe. I codici si creano
      // dalla Dashboard Stripe (Catalogo prodotti → Coupon). Con un codice al 100%
      // l'ordine costa 0 € e Stripe lo chiude senza chiedere la carta
      // (payment_status "no_payment_required"): il webhook consegna i kit lo stesso.
      allow_promotion_codes: true,
      line_items: [
        {
          price_data: {
            currency: "eur",
            unit_amount: Math.round(offer.price * 100),
            product_data: {
              name: productName,
              description: kits.map((k) => k.title).join(", "),
            },
          },
          quantity: 1,
        },
      ],
      // Stripe fills in {CHECKOUT_SESSION_ID} itself; keep the literal braces.
      success_url: `${data.origin}/conferma?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${data.origin}/ordine?${new URLSearchParams({
        offerta: data.offerta,
        ...(data.tema ? { tema: data.tema } : {}),
        ...(data.eta ? { eta: data.eta } : {}),
      }).toString()}`,
      // Read back in the webhook / confirmation step to know exactly what was bought.
      // recessoAccettatoAt: prova, legata al pagamento, che il cliente ha espresso il
      // consenso alla perdita del diritto di recesso prima di pagare (art. 59 lett. o
      // Codice del Consumo) — utile in caso di contestazioni.
      metadata: {
        offerId: offer.id,
        tema: data.tema ?? "",
        eta: data.eta ?? "",
        recessoAccettatoAt: new Date().toISOString(),
      },
    });

    if (!session.url) {
      throw new Error("Stripe non ha restituito un link di pagamento.");
    }

    return { url: session.url };
  });
