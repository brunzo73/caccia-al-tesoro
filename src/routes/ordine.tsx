import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ageGroups, brand, euro, getOffer, offers, resolveKits } from "@/data/packages";
import { createCheckoutSession } from "@/lib/checkout.functions";

type Search = { offerta?: string | undefined; tema?: string | undefined; eta?: string | undefined };

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

// Stesso controllo (semplice) usato lato server in checkout.functions.ts, solo
// per dare un feedback immediato prima di contattare Stripe.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Route = createFileRoute("/ordine")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    offerta: str(s["offerta"]),
    tema: str(s["tema"]),
    eta: str(s["eta"]),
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
  const offer = getOffer(search.offerta ?? "") ?? offers[1]!;
  const age = ageGroups.find((g) => g.value === search.eta);
  // Stessa funzione usata server-side per creare la sessione Stripe e dal
  // webhook: qui e lì non possono mai risultare in disaccordo su cosa
  // comprende l'offerta scelta (es. "natale", che non richiede tema/età).
  const kits = resolveKits(offer, search.tema, search.eta);
  const incomplete = kits.length === 0;
  // Upsell: chi sta comprando solo Natale o solo Befana vede qui la proposta
  // di prendere entrambe col bundle scontato, proprio prima di pagare.
  const feste = getOffer("feste");
  const complementId = offer.id === "natale" ? "befana" : offer.id === "befana" ? "natale" : null;
  const complement = complementId ? getOffer(complementId) : undefined;
  const upsellSavings =
    feste && complement ? offer.price + complement.price - feste.price : 0;

  const handlePay = async () => {
    setEmailTouched(true);
    setRecessoTouched(true);
    if (!emailValid || !recessoAccettato) return;
    setErrorMessage(null);
    setIsRedirecting(true);
    try {
      const result = await createCheckoutSession({
        data: {
          offerta: offer.id,
          tema: search.tema,
          eta: search.eta,
          origin: window.location.origin,
          email: email.trim(),
          recessoAccettato,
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
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Riepilogo dell'ordine</h1>

      <div className="card-fun mt-6 p-6">
        <p className="text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
          {offer.tagline}
        </p>
        <h2 className="text-2xl font-extrabold">
          {offer.name}
          {offer.id === "eta" && age ? ` · ${age.label}` : ""}
        </h2>

        {incomplete ? (
          <p className="mt-4 text-muted-foreground">
            Manca la scelta {offer.id === "eta" ? "dell'età" : "del tema"}. Torna ai pacchetti e
            selezionala.
          </p>
        ) : (
          <>
            <p className="mt-4 font-bold">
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

        <div className="mt-6 flex items-baseline justify-between border-t-2 border-border pt-4">
          <span className="font-bold">Totale</span>
          <span className="flex items-baseline gap-2">
            {offer.compareAt && (
              <span className="text-lg text-muted-foreground line-through">
                {euro(offer.compareAt)}
              </span>
            )}
            <span className="font-display text-4xl font-extrabold">{euro(offer.price)}</span>
          </span>
        </div>
      </div>

      {feste && complement && (
        <div className="card-fun mt-6 border-2 border-[#1b5e3a] bg-[#eafaf1] p-6">
          <p className="text-sm font-extrabold uppercase tracking-wide text-[#1b5e3a]">
            🎁 Offerta speciale
          </p>
          <p className="mt-2 font-bold">
            Prendi anche {complement.name} e risparmi {euro(upsellSavings)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Invece di {euro(offer.price + complement.price)} per le due edizioni singole, con il
            bundle paghi solo {euro(feste.price)}.
          </p>
          <Link
            to="/ordine"
            search={{ offerta: "feste" }}
            className="btn mt-4 inline-block bg-[#1b5e3a] text-white hover:opacity-90"
          >
            Aggiungi e risparmia →
          </Link>
        </div>
      )}

      <div className="card-fun mt-6 p-6">
        <label htmlFor="email" className="block font-bold">
          La tua email
        </label>
        <p className="mt-1 text-sm text-muted-foreground">
          Ti mandiamo subito qui i link per scaricare i tuoi PDF: controllala bene prima di
          continuare.
        </p>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tunome@esempio.com"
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
      </div>

      <div className="card-fun mt-6 p-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={recessoAccettato}
            onChange={(e) => setRecessoAccettato(e.target.checked)}
            className="mt-1 size-5 shrink-0 accent-primary"
          />
          <span className="text-sm text-muted-foreground">
            Confermo di voler ricevere subito il contenuto digitale acquistato e dichiaro di aver
            preso visione dei{" "}
            <Link to="/termini" className="font-bold text-foreground underline">
              Termini e condizioni
            </Link>
            , perdendo così il diritto di recesso di 14 giorni previsto per gli acquisti online
            (art. 59 del Codice del Consumo).
          </span>
        </label>
        {recessoTouched && !recessoAccettato && (
          <p className="mt-2 text-sm font-bold text-destructive">
            Devi accettare questa condizione per completare l'acquisto.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link to="/" hash="pacchetti" className="btn bg-muted">
          Cambia pacchetto
        </Link>
        <button
          type="button"
          disabled={incomplete || isRedirecting}
          onClick={handlePay}
          className="btn bg-primary text-primary-foreground disabled:opacity-60"
        >
          {isRedirecting ? "Un attimo…" : `Paga ${euro(offer.price)}`}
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
