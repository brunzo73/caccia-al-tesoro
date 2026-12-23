import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { brand, euro, getOffer } from "@/data/packages";
import { usePixelEvent } from "@/lib/metaPixel";
import { offerProductLd } from "@/lib/seo";

const TITLE = "Edizioni Festive: Caccia di Natale + Caccia della Befana";
const DESCRIPTION =
  "Due giochi in famiglia per le feste: la caccia al regalo di Natale e la caccia alla calza della Befana, insieme a un prezzo scontato. PDF da stampare, pronti in 15 minuti.";

export const Route = createFileRoute("/edizioni-festive")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${brand.name}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${brand.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: getOffer("feste")
      ? [offerProductLd(getOffer("feste")!, "/edizioni-festive", ["/images/kit/natale-ventaglio.png", "/images/kit/befana-ventaglio.png"])]
      : [],
  }),
  component: EdizioniFestive,
});

function EdizioniFestive() {
  const bundle = getOffer("feste");
  const natale = getOffer("natale");
  const befana = getOffer("befana");
  usePixelEvent(
    "ViewContent",
    bundle
      ? { content_name: bundle.name, content_ids: [bundle.id], content_type: "product", value: bundle.price, currency: "EUR" }
      : null,
    "feste",
  );
  if (!bundle || !natale || !befana) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <div className="card-fun bg-[#1b5e3a]! p-6 text-center text-white sm:p-10">
        <span className="inline-block rounded-full border-2 border-white/40 bg-white/10 px-4 py-1 text-xs font-extrabold uppercase tracking-wide">
          {bundle.badge}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Edizioni <span className="text-[#f9de79]">Festive</span>
        </h1>
        <p className="mt-3 font-bold text-white/80">{bundle.tagline}</p>
        <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3">
          <span className="font-display text-5xl font-extrabold">{euro(bundle.price)}</span>
          {bundle.compareAt && (
            <span className="text-xl text-white/60 line-through">{euro(bundle.compareAt)}</span>
          )}
        </div>
        <p className="mt-1 text-sm text-white/70">Prezzo barrato: {bundle.compareLabel}.</p>
        <Button
          asChild
          className="mt-5 h-auto w-full whitespace-normal bg-primary py-3 text-base font-bold text-primary-foreground sm:w-auto"
        >
          <Link to="/ordine" search={{ offerta: "feste" }}>
            {bundle.cta}
          </Link>
        </Button>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        <li className="flex flex-col rounded-lg border border-input bg-[#f9de79] p-5">
          <img
            src="/images/kit/natale-ventaglio.png"
            alt="Copertina, mappa e diploma del kit Caccia al regalo di Natale"
            width={973}
            height={598}
            className="mx-auto max-h-48 w-auto max-w-full"
          />
          <h2 className="mt-4 text-xl font-extrabold">Caccia al regalo di Natale</h2>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">
            Renne contro Elfi, dopo il pranzo di Natale.
          </p>
          <Link
            to="/caccia-al-regalo-di-natale"
            className="mt-4 text-sm font-bold text-primary hover:underline"
          >
            Guarda il dettaglio →
          </Link>
        </li>
        <li className="flex flex-col rounded-lg border border-input bg-[#f9de79] p-5">
          <img
            src="/images/kit/befana-ventaglio.png"
            alt="Copertina, mappa e diploma del kit Caccia alla calza della Befana"
            width={973}
            height={598}
            className="mx-auto max-h-48 w-auto max-w-full"
          />
          <h2 className="mt-4 text-xl font-extrabold">Caccia alla calza della Befana</h2>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">
            Scope contro Calze, per l'Epifania.
          </p>
          <Link
            to="/caccia-alla-calza-della-befana"
            className="mt-4 text-sm font-bold text-primary hover:underline"
          >
            Guarda il dettaglio →
          </Link>
        </li>
      </ul>

      <section className="card-fun mt-8 p-6">
        <h2 className="text-xl font-extrabold">Cosa include il bundle</h2>
        <ul className="mt-4 space-y-2">
          {bundle.includes.map((i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-extrabold text-secondary">
                ✓
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <Button asChild className="h-auto w-full max-w-sm whitespace-normal py-3 text-base font-bold sm:w-auto">
          <Link to="/ordine" search={{ offerta: "feste" }}>
            {bundle.cta} · {euro(bundle.price)}
          </Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          Download immediato: ricevi entrambi i PDF via email subito dopo il pagamento.
        </p>
      </div>
    </div>
  );
}
