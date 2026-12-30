import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ageGroups,
  bookAddon,
  brand,
  euro,
  getBookCover,
  getOffer,
  offers,
  orderTotal,
  resolveBooks,
  resolveKits,
} from "@/data/packages";
import { createCheckoutSession } from "@/lib/checkout.functions";
import { pixelTrack, usePixelEvent } from "@/lib/metaPixel";

type Search = {
  offerta?: string | undefined;
  tema?: string | undefined;
  eta?: string | undefined;
  /** "1" quando si torna da Stripe dopo aver aggiunto l'altra edizione festiva. */
  aggiunta?: number | undefined;
  /** 1 quando si torna da Stripe con l'aggiunta dei libri dei giochi spuntata. */
  libri?: number | undefined;
};

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

// Stesso controllo (semplice) usato lato server in checkout.functions.ts, solo
// per dare un feedback immediato prima di contattare Stripe.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Route = createFileRoute("/ordine")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    offerta: str(s["offerta"]),
    tema: str(s["tema"]),
    eta: str(s["eta"]),
    // Il router legge "aggiunta=1" come numero: accettiamo entrambe le forme.
    aggiunta: s["aggiunta"] === 1 || s["aggiunta"] === "1" ? 1 : undefined,
    libri: s["libri"] === 1 || s["libri"] === "1" ? 1 : undefined,
  }),
  head: () => ({
    meta: [
      { title: `Riepilogo dell'ordine | ${brand.name}` },
      { name: "description", content: "Controlla il tuo pacchetto e completa l'acquisto." },
      { property: "og:title", content: `Riepilogo dell'ordine | ${brand.name}` },
      { property: "og:description", content: "Controlla il tuo pacchetto e completa l'acquisto." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ordine,
});

function Ordine() {
  const search = Route.useSearch();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const emailValid = EMAIL_RE.test(email.trim());
  const [recessoAccettato, setRecessoAccettato] = useState(false);
  const [recessoTouched, setRecessoTouched] = useState(false);
  const baseOffer = getOffer(search.offerta ?? "") ?? offers[1]!;
  const age = ageGroups.find((g) => g.value === search.eta);
  // Stessa funzione usata server-side per creare la sessione Stripe e dal
  // webhook: qui e lì non possono mai risultare in disaccordo su cosa
  // comprende l'offerta scelta (es. "natale", che non richiede tema/età).
  // Upsell: chi sta comprando solo Natale o solo Befana può spuntare, appena
  // sopra il pulsante di pagamento, l'aggiunta dell'altra edizione al prezzo del
  // bundle. Se non la tocca, paga solo l'edizione scelta.
  const feste = getOffer("feste");
  const complementId =
    baseOffer.id === "natale" ? "befana" : baseOffer.id === "befana" ? "natale" : null;
  const complement = complementId ? getOffer(complementId) : undefined;
  const [addComplement, setAddComplement] = useState(search.aggiunta === 1);
  const upsellChosen = Boolean(feste && complement && addComplement);
  const offer = feste && complement && addComplement ? feste : baseOffer;
  // Aggiunta dei libri dei giochi (Kit Singolo: il libro dello stesso tema;
  // Pack Età: i 4 libri della stessa età). Prezzo e contenuto dal server.
  const addon = bookAddon(offer);
  const addonBooks = addon ? resolveBooks(offer, search.tema, search.eta, true) : [];
  const [addBooks, setAddBooks] = useState(search.libri === 1);
  const withBooks = Boolean(addon && addBooks && addonBooks.length > 0);
  const books = resolveBooks(offer, search.tema, search.eta, withBooks);
  const total = orderTotal(offer, withBooks);
  const isBookOffer = offer.id === "libro" || offer.id === "libri-eta";
  // AddToCart: la pagina si apre con un'offerta scelta (dopo il clic su "Scegli…").
  usePixelEvent(
    "AddToCart",
    search.offerta
      ? { content_name: offer.name, content_ids: [offer.id], content_type: "product", value: total, currency: "EUR" }
      : null,
    `${search.offerta ?? ""}|${search.tema ?? ""}|${search.eta ?? ""}`,
  );
  const kits = resolveKits(offer, search.tema, search.eta);
  const incomplete = kits.length === 0 && books.length === 0;

  // Tornando indietro da Stripe (freccia di Stripe o "indietro" del browser) la
  // pagina può essere ripristinata dalla cache del browser con il pulsante ancora
  // su "Un attimo…": qui lo rimettiamo sempre nello stato normale.
  useEffect(() => {
    const onPageShow = () => setIsRedirecting(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const handlePay = async () => {
    setEmailTouched(true);
    setRecessoTouched(true);
    if (!emailValid || !recessoAccettato) return;
    setErrorMessage(null);
    setIsRedirecting(true);
    // Valori dell'offerta scelta in quel momento (con le eventuali aggiunte).
    pixelTrack("InitiateCheckout", {
      content_name: offer.name,
      content_ids: withBooks ? [offer.id, "libri"] : [offer.id],
      content_type: "product",
      value: total,
      currency: "EUR",
      num_items: 1,
    });
    try {
      const result = await createCheckoutSession({
        data: {
          offerta: offer.id,
          tema: search.tema,
          eta: search.eta,
          origin: window.location.origin,
          email: email.trim(),
          recessoAccettato,
          ...(upsellChosen ? { offertaBase: baseOffer.id } : {}),
          ...(withBooks ? { libri: true } : {}),
        },
      });
      window.location.href = result.url;
    } catch (error) {
      setIsRedirecting(false);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Pagamento non riuscito. Riprova tra poco.",
      );
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-5 sm:py-10">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Riepilogo dell'ordine</h1>

      <div className="card-fun mt-4 p-5 sm:mt-6 sm:p-6">
        <p className="hidden text-sm font-extrabold uppercase tracking-wide text-accent-foreground sm:block">
          {offer.tagline}
        </p>
        <h2 className="text-2xl font-extrabold">
          {offer.name}
          {(offer.id === "eta" || offer.id === "libri-eta") && age ? ` · ${age.label}` : ""}
          {offer.id === "libro" && books[0] ? `: ${books[0].title}` : ""}
        </h2>

        {incomplete ? (
          <p className="mt-4 text-muted-foreground">
            Manca la scelta {offer.id === "eta" || offer.id === "libri-eta" ? "dell'età" : "del tema"}.
            Torna indietro e selezionala.
          </p>
        ) : isBookOffer ? (
          <div className="mt-3 flex items-center gap-3">
            {offer.id === "libro" && books[0] ? (
              <img
                src={getBookCover(books[0].slug)}
                alt={`Copertina del libro dei giochi ${books[0].title}`}
                width={600}
                height={776}
                className="w-16 shrink-0 rounded-md border-2 border-foreground"
              />
            ) : null}
            <div className="min-w-0">
              {offer.id === "libri-eta" && (
                <ul className="mb-1 text-sm font-bold">
                  {books.map((b) => (
                    <li key={b.slug}>
                      {b.emoji} {b.title}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-sm text-muted-foreground">
                32 pagine{offer.id === "libri-eta" ? " ciascuno" : ""} di giochi, labirinti e
                disegni da colorare, con soluzioni e diploma finale.
              </p>
            </div>
          </div>
        ) : kits.length === 1 && kits[0]!.title === offer.name ? null : (
          <>
            <p className="mt-3 font-bold">
              {kits.length === 1 ? "Il tuo kit:" : `I tuoi ${kits.length} kit:`}
            </p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {kits.map((p) => (
                <li
                  key={p.slug}
                  className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-sm font-bold"
                >
                  <span className="text-xl">{p.emoji}</span>
                  <span className="flex-1">{p.title}</span>
                </li>
              ))}
            </ul>
            {offer.bonus && (
              <ul className="mt-4 space-y-1 text-sm">
                {offer.bonus.map((b) => (
                  <li key={b}>
                    🎁 <b>Bonus:</b> {b}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {withBooks && (
          <div className="mt-3 flex items-baseline justify-between gap-3 text-sm font-bold">
            <span>
              + {addonBooks.length === 1 ? `Libro dei giochi: ${addonBooks[0]!.title}` : `${addonBooks.length} libri dei giochi`}
            </span>
            <span className="shrink-0">{euro(addon!.price)}</span>
          </div>
        )}
        <div className="mt-4 flex items-baseline justify-between border-t-2 border-border pt-3">
          <span className="font-bold">Totale</span>
          <span className="flex items-baseline gap-2">
            {offer.compareAt && !withBooks && (
              <span className="text-lg text-muted-foreground line-through">
                {euro(offer.compareAt)}
              </span>
            )}
            <span className="font-display text-4xl font-extrabold">{euro(total)}</span>
          </span>
        </div>
      </div>


      <div className="card-fun mt-4 p-5 sm:mt-6 sm:p-6">
        <label htmlFor="email" className="block font-bold">
          La tua email
        </label>
        <p className="mt-1 text-sm text-muted-foreground">
          Qui ti arrivano subito i link per scaricare i PDF: controllala bene.
        </p>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tuonome@esempio.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setEmailTouched(true)}
          className="field mt-3"
        />
        {emailTouched && !emailValid && (
          <p className="mt-2 text-sm font-bold text-destructive">
            Inserisci un indirizzo email valido.
          </p>
        )}

        <label className="mt-5 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={recessoAccettato}
            onChange={(e) => setRecessoAccettato(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-primary"
          />
          <span className="text-sm text-muted-foreground">
            Voglio ricevere subito i PDF via email. So che, trattandosi di un contenuto digitale
            consegnato subito, non potrò esercitare il recesso di 14 giorni (art. 59 Codice del
            Consumo). Ho letto i{" "}
            <Link to="/termini" className="font-bold text-foreground underline">
              Termini e condizioni
            </Link>
            .
          </span>
        </label>
        {recessoTouched && !recessoAccettato && (
          <p className="mt-2 text-sm font-bold text-destructive">
            Spunta questa casella per completare l'acquisto.
          </p>
        )}
      </div>

      {feste && complement && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-dashed border-[#1b5e3a] bg-[#eafaf1] p-4">
          <input
            type="checkbox"
            checked={addComplement}
            onChange={(e) => {
              setAddComplement(e.target.checked);
              setIsRedirecting(false);
            }}
            className="mt-0.5 size-5 shrink-0 accent-[#1b5e3a]"
          />
          <span className="text-sm">
            <b>Aggiungi anche la {complement.name}:</b> {euro(feste.price)} per entrambe invece
            di {euro(baseOffer.price + complement.price)}
          </span>
        </label>
      )}

      {addon && addonBooks.length > 0 && (
        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-[#1d4e89] bg-[#eaf3fc] p-4">
          <input
            type="checkbox"
            checked={addBooks}
            onChange={(e) => {
              setAddBooks(e.target.checked);
              setIsRedirecting(false);
            }}
            className="size-5 shrink-0 accent-[#1d4e89]"
          />
          {addonBooks.length === 1 && (
            <img
              src={getBookCover(addonBooks[0]!.slug)}
              alt=""
              width={600}
              height={776}
              className="w-10 shrink-0 rounded border border-foreground"
            />
          )}
          <span className="text-sm">
            {addonBooks.length === 1 ? (
              <>
                <b>Aggiungi il libro dei giochi «{addonBooks[0]!.title}»</b> per i giorni di
                pioggia: 32 pagine di giochi e disegni, +{euro(addon.price)}
              </>
            ) : (
              <>
                <b>Aggiungi i {addonBooks.length} libri dei giochi {age?.label}</b> per i giorni di
                pioggia: 32 pagine ciascuno, +{euro(addon.price)}
              </>
            )}
          </span>
        </label>
      )}

      <div className="mt-4 flex flex-col-reverse gap-3 sm:mt-6 sm:flex-row sm:justify-between">
        {baseOffer.id === "natale" ? (
          <Link to="/caccia-al-regalo-di-natale" className="btn bg-muted">
            ← Torna alla Caccia di Natale
          </Link>
        ) : baseOffer.id === "befana" ? (
          <Link to="/caccia-alla-calza-della-befana" className="btn bg-muted">
            ← Torna alla Caccia della Befana
          </Link>
        ) : isBookOffer ? (
          <Link to="/libri-gioco" className="btn bg-muted">
            ← Torna ai libri dei giochi
          </Link>
        ) : baseOffer.id === "feste" ? (
          <Link to="/edizioni-festive" className="btn bg-muted">
            ← Torna alle Edizioni Festive
          </Link>
        ) : (
          <Link to="/" hash="pacchetti" className="btn bg-muted">
            Cambia pacchetto
          </Link>
        )}
        <button
          type="button"
          disabled={incomplete || isRedirecting}
          onClick={handlePay}
          className="btn w-full bg-primary text-primary-foreground disabled:opacity-60 sm:w-auto"
        >
          {isRedirecting ? "Un attimo…" : `Paga ${euro(total)}`}
        </button>
      </div>
      {errorMessage && (
        <p className="mt-3 text-center text-sm font-bold text-destructive">{errorMessage}</p>
      )}
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Download immediato: ricevi i PDF via email subito dopo il pagamento.
      </p>
    </div>
  );
}
