import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { brand, euro, getKitCover, getOffer } from "@/data/packages";

const TITLE = "Caccia alla calza della Befana per bambini e famiglie";
const DESCRIPTION =
  "Un gioco dell'Epifania in famiglia: due squadre, Scope contro Calze, grandi e piccoli insieme a caccia della calza nascosta in casa. PDF da stampare, pronto in 15 minuti.";

export const Route = createFileRoute("/caccia-alla-calza-della-befana")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${brand.name}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${brand.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CacciaAllaCalzaDellaBefana,
});

function CacciaAllaCalzaDellaBefana() {
  const offer = getOffer("befana");
  if (!offer) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link to="/" className="text-sm font-bold text-primary hover:underline">
        ← Home
      </Link>

      <div className="card-fun bg-[#cdeeea]! mt-5 grid items-center gap-6 p-6 sm:grid-cols-[1fr_1.1fr] sm:gap-8 sm:p-10">
        <img
          src={getKitCover("caccia-alla-calza-della-befana")}
          alt="Copertina del kit Caccia alla calza della Befana"
          className="mx-auto w-40 rounded-xl shadow-[6px_6px_0_#131638] sm:w-full sm:max-w-56"
        />
        <div>
          <span className="inline-block rounded-full border-2 border-foreground bg-primary px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-foreground">
            {offer.badge}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            Caccia alla calza <span className="text-primary">della Befana</span>
          </h1>
          <p className="mt-3 font-bold text-muted-foreground">{offer.tagline}</p>
          <div className="mt-4">
            <span className="font-display text-4xl font-extrabold">{euro(offer.price)}</span>
          </div>
          <Button asChild className="mt-5 h-auto w-full whitespace-normal py-3 text-base font-bold">
            <Link to="/ordine" search={{ offerta: "befana" }}>
              {offer.cta}
            </Link>
          </Button>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Come funziona</h2>
        <p className="mt-3">
          La Befana ha perso la mappa della sua calza dei dolci! Dividete la famiglia in due
          squadre miste, <b>grandi e piccoli insieme</b>: Scope e Calze. Ogni squadra segue il
          proprio percorso di 6 tappe, da giocare in casa per l'Epifania.
        </p>
        <ul className="mt-5 space-y-3">
          <li className="flex gap-3">
            <span aria-hidden className="text-xl">
              🧒
            </span>
            <span>
              <b>I bambini</b> fanno una prova di abilità a ogni tappa (salti, slalom, piccole
              sfide fisiche).
            </span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="text-xl">
              🧩
            </span>
            <span>
              <b>Gli adulti</b> risolvono un indovinello e sussurrano la risposta ai bambini: solo
              quando collaborano si legge l'indizio successivo.
            </span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="text-xl">
              🏆
            </span>
            <span>
              Vince la squadra che ricompone per prima la mappa e trova la calza. Per tutti gli
              altri, il diploma dei <b>Carboni dolci</b>.
            </span>
          </li>
        </ul>
      </section>

      <section className="card-fun mt-8 p-6">
        <h2 className="text-xl font-extrabold">Cosa include il PDF</h2>
        <ul className="mt-4 space-y-2">
          {offer.includes.map((i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-extrabold text-secondary">
                ✓
              </span>
              <span>{i}</span>
            </li>
          ))}
          <li className="flex gap-2">
            <span aria-hidden className="font-extrabold text-secondary">
              ✓
            </span>
            <span>Istruzioni per l'organizzatore e nascondigli suggeriti per entrambe le squadre</span>
          </li>
        </ul>
      </section>

      <div className="card-fun mt-8 flex flex-col items-center gap-2 bg-muted! p-6 text-center">
        <p className="font-bold">Hai già festeggiato il Natale con noi?</p>
        <p className="text-sm text-muted-foreground">
          Prendi entrambe le edizioni insieme e risparmi.
        </p>
        <Link to="/edizioni-festive" className="mt-1 text-sm font-bold text-primary hover:underline">
          Scopri le Edizioni Festive →
        </Link>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <Button asChild className="h-auto w-full max-w-sm whitespace-normal py-3 text-base font-bold sm:w-auto">
          <Link to="/ordine" search={{ offerta: "befana" }}>
            {offer.cta} · {euro(offer.price)}
          </Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          Download immediato: ricevi il PDF via email subito dopo il pagamento.
        </p>
      </div>
    </div>
  );
}
