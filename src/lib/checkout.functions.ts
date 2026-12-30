import { createServerFn } from "@tanstack/react-start";
import { getStripe } from "@/lib/stripe.server";
import { ageGroups, bookAddon, getOffer, resolveBooks, resolveKits } from "@/data/packages";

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
  /** Solo per l'offerta "feste" scelta dalla riga di aggiunta in /ordine: l'edizione
   * di partenza ("natale" o "befana"), per riportarci il cliente se torna indietro. */
  offertaBase?: string;
  /** Riga di aggiunta su /ordine: libro dei giochi dello stesso tema (Kit Singolo)
   * o i 4 libri della stessa età (Pack Età). Ignorata per le altre offerte. */
  libri?: boolean;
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
    const addon = data.libri === true ? bookAddon(offer) : null;
    const books = resolveBooks(offer, data.tema, data.eta, addon !== null);

    if (kits.length === 0 && books.length === 0) {
      throw new Error("Manca la scelta dell'età o del tema per questo pacchetto.");
    }

    const stripe = getStripe();

    const productName =
      (offer.id === "eta" || offer.id === "libri-eta") && age
        ? `${offer.name} · ${age.label}`
        : offer.id === "libro" && books[0]
          ? `${offer.name}: ${books[0].title}`
          : offer.name;

    const offertaBase =
      data.offerta === "feste" && (data.offertaBase === "natale" || data.offertaBase === "befana")
        ? data.offertaBase
        : undefined;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Precompila e blocca il campo email sulla pagina Stripe con quella scritta
      // dal cliente sul nostro sito: Stripe Checkout mostra il campo come
      // di sola lettura quando riceve customer_email, quindi l'autocompilazione
      // del browser (o di Stripe Link) non può più sovrascriverlo.
      customer_email: data.email,
      // Campo "Aggiungi codice promozionale" spento finché non ci sono codici sconto
      // attivi. Per riattivarlo: true. Con un codice al 100% l'ordine costa 0 € e
      // Stripe lo chiude senza chiedere la carta (payment_status
      // "no_payment_required"): il webhook consegna i kit lo stesso.
      allow_promotion_codes: false,
      line_items: [
        {
          price_data: {
            currency: "eur",
            unit_amount: Math.round(offer.price * 100),
            product_data: {
              name: productName,
              description: (kits.length > 0 ? kits : books).map((k) => k.title).join(", "),
            },
          },
          quantity: 1,
        },
        // Aggiunta dei libri dei giochi: riga separata, prezzo sempre dal server.
        ...(addon
          ? [
              {
                price_data: {
                  currency: "eur",
                  unit_amount: Math.round(addon.price * 100),
                  product_data: {
                    name:
                      books.length === 1
                        ? `Libro dei giochi: ${books[0]!.title}`
                        : `Libri dei giochi · ${age?.label ?? ""}`.trim(),
                    description: books.map((b) => b.title).join(", "),
                  },
                },
                quantity: 1,
              },
            ]
          : []),
      ],
      // Stripe fills in {CHECKOUT_SESSION_ID} itself; keep the literal braces.
      success_url: `${data.origin}/conferma?session_id={CHECKOUT_SESSION_ID}`,
      // Se il cliente aveva aggiunto l'altra edizione festiva dalla riga in /ordine,
      // tornando indietro ritrova la sua edizione con la casella già spuntata (e può
      // toglierla). Il prezzo resta comunque calcolato qui sul server.
      cancel_url: `${data.origin}/ordine?${new URLSearchParams({
        ...(offertaBase ? { offerta: offertaBase, aggiunta: "1" } : { offerta: data.offerta }),
        ...(data.tema ? { tema: data.tema } : {}),
        ...(data.eta ? { eta: data.eta } : {}),
        ...(addon ? { libri: "1" } : {}),
      }).toString()}`,
      // Read back in the webhook / confirmation step to know exactly what was bought.
      // recessoAccettatoAt: prova, legata al pagamento, che il cliente ha espresso il
      // consenso alla perdita del diritto di recesso prima di pagare (art. 59 lett. o
      // Codice del Consumo) — utile in caso di contestazioni.
      metadata: {
        offerId: offer.id,
        tema: data.tema ?? "",
        eta: data.eta ?? "",
        libri: addon ? "1" : "",
        recessoAccettatoAt: new Date().toISOString(),
      },
    });

    if (!session.url) {
      throw new Error("Stripe non ha restituito un link di pagamento.");
    }

    return { url: session.url };
  });
