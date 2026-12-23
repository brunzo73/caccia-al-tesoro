import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GiftLine } from "@/components/GiftLine";
import { Button } from "@/components/ui/button";
import { getKitDetail, type KitDetail } from "@/data/kit-details";
import { faqLd, productLd } from "@/lib/seo";
import { brand, euro, getKitFan, getOffer, getPackage } from "@/data/packages";
import { usePixelEvent } from "@/lib/metaPixel";

export const Route = createFileRoute("/kit/$slug")({
  loader: ({ params }) => {
    const kit = getPackage(params.slug);
    const detail = getKitDetail(params.slug);
    if (!kit || !detail) throw notFound();
    return { kit, detail };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { kit, detail } = loaderData;
    const single = getOffer("singolo");
    const title = `${kit.title}: caccia al tesoro per bambini ${kit.ageRange} anni`;
    const description = `${kit.short} Kit PDF da stampare per feste di ${kit.ageRange} anni, da giocare ${kit.place === "Casa" ? "in casa" : "all'aperto"}: ${kit.ageRange === "11+" ? "storia, enigmi e diplomi" : "storia, prove, mappa e diplomi"}. Pronto in 15 minuti.`;
    return {
      meta: [
        { title: `${title} | ${brand.name}` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} | ${brand.name}` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        productLd({
          name: `${kit.title}: caccia al tesoro in PDF (${kit.ageRange} anni)`,
          description,
          path: `/kit/${kit.slug}`,
          image: [getKitFan(kit.slug), ...detail.gallery.map((g) => g.src)],
          price: single?.price ?? 0,
          sku: kit.slug,
        }),
        faqLd(kitFaqs(detail)),
      ],
    };
  },
  component: KitPage,
});

function kitFaqs(detail: KitDetail) {
  return [
    {
      q: "Quanti bambini possono giocare?",
      a:
        detail.teams ??
        "Il gioco funziona sia con pochi bambini sia con tutta la classe: se sono tanti, formate piccoli gruppi che fanno le prove insieme. Si gioca tutti dalla stessa parte, senza gare.",
    },
    {
      q: "Quanto tempo serve per prepararla?",
      a:
        detail.prep ??
        "Circa 15 minuti: stampi, ritagli i pezzi della mappa e li nascondi seguendo l'elenco dei nascondigli suggeriti.",
    },
    {
      q: "Cosa serve oltre al PDF?",
      a:
        detail.needs ??
        "Una stampante, un paio di forbici e un piccolo tesoro finale (caramelle, adesivi o una sorpresina). Il resto lo trovi già in casa.",
    },
    {
      q: "Serve una stampante a colori?",
      a: "No, va bene anche in bianco e nero: la grafica è pensata per consumare poco inchiostro.",
    },
    {
      q: "Quando ricevo il PDF?",
      a: "Subito: dopo il pagamento arriva via email il link per scaricarlo.",
    },
    {
      q: "E se ho un problema con il file?",
      a: "Scrivici a info@misteroinfesta.it: ti rispondiamo in giornata.",
    },
  ];
}

const REASSURANCE =
  "🔒 Pagamento sicuro con Stripe · 📩 PDF via email subito dopo il pagamento · 🖨️ Lo stampi anche il giorno della festa";

function KitPage() {
  const { kit, detail } = Route.useLoaderData();
  const single = getOffer("singolo");
  const agePack = getOffer("eta");
  usePixelEvent(
    "ViewContent",
    single
      ? { content_name: kit.title, content_ids: [kit.slug], content_type: "product", value: single.price, currency: "EUR" }
      : null,
    kit.slug,
  );
  if (!single) return null;

  const BuyButton = ({ withPrice, className }: { withPrice?: boolean; className?: string }) => (
    <Button asChild className={`h-auto whitespace-normal py-3 text-base font-bold ${className ?? ""}`}>
      <Link to="/ordine" search={{ offerta: "singolo", tema: kit.slug }}>
        Scegli questo kit{withPrice ? ` · ${euro(single.price)}` : ""}
      </Link>
    </Button>
  );


  return (
    <div className="mx-auto max-w-3xl px-4 py-4 sm:py-12">
      <Link to="/catalogo" search={{ eta: kit.ageRange }} className="text-sm font-bold text-primary hover:underline">
        ← Tutti i kit {kit.ageRange} anni
      </Link>

      {/* RIQUADRO INIZIALE */}
      <div className="card-fun bg-[#f9de79]! mt-2 grid items-center gap-3 p-5 sm:mt-4 sm:grid-cols-[55fr_45fr] sm:items-start sm:gap-6 sm:p-6">
        <img
          src={getKitFan(kit.slug)}
          alt={`Copertina, ${kit.ageRange === "11+" ? "schede enigma" : "mappa"} e diploma del kit ${kit.title}`}
          width={973}
          height={598}
          className="mx-auto max-h-[180px] w-auto max-w-full sm:max-h-none sm:w-full"
        />
        <div>
          <span className="inline-block rounded-full border-2 border-foreground bg-primary px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-foreground">
            {kit.ageRange} anni · {kit.place}
          </span>
          <h1 className="mt-2 text-[1.75rem] font-extrabold leading-tight sm:text-4xl">{kit.title}</h1>
          <p className="mt-1 font-semibold sm:mt-2">{kit.short}</p>
          <div className="mt-2 sm:mt-3">
            <span className="font-display text-4xl font-extrabold">{euro(single.price)}</span>
          </div>
          <BuyButton className="mt-3 w-full sm:mt-4" />
          <p className="mt-3 text-center text-sm text-muted-foreground">{REASSURANCE}</p>
        </div>
      </div>

      {/* STORIA */}
      <section className="card-fun mt-8 bg-[#fdeaec]! p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold">La storia</h2>
        <p className="mt-3 text-lg leading-relaxed">{detail.story}</p>
      </section>

      {/* COSA C'È NEL PDF */}
      <section className="card-fun mt-8 p-6">
        <h2 className="text-xl font-extrabold">Cosa c'è nel PDF ({detail.pages} pagine)</h2>
        <ul className="mt-4 space-y-2">
          {detail.contents.map((i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-extrabold text-secondary">
                ✓
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <GiftLine />
      </section>

      {/* GALLERIA */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Guarda cosa c'è dentro</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tocca un'immagine per ingrandirla.</p>
        <ul className={`-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid ${detail.gallery.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"} sm:overflow-visible sm:px-0`}>
          {detail.gallery.map((g) => (
            <li key={g.src} className="w-[72%] shrink-0 snap-center sm:w-auto">
              <a
                href={g.full ?? g.src}
                target="_blank"
                rel="noopener"
                className="block overflow-hidden rounded-xl border-2 border-foreground bg-white shadow-[4px_4px_0_#131638] transition-transform hover:-translate-y-0.5"
              >
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  className={`aspect-[3/4] w-full ${g.wide ? "object-contain p-2" : "object-cover object-top"}`}
                />
              </a>
              <p className="mt-2 text-center text-sm font-bold">{g.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* PACK ETÀ */}
      {agePack && (
        <div className="card-fun mt-8 flex flex-col items-center gap-2 bg-muted! p-6 text-center">
          <p className="font-bold">Vuoi più scelta per la festa?</p>
          <p className="text-sm text-muted-foreground">
            Tutti e 4 i kit {kit.ageRange} anni, 2 per la casa e 2 per l'aperto, a {euro(agePack.price)}.
          </p>
          <Link
            to="/ordine"
            search={{ offerta: "eta", eta: kit.ageRange }}
            className="mt-1 text-sm font-bold text-primary hover:underline"
          >
            Scopri il Pack Età {kit.ageRange} →
          </Link>
        </div>
      )}

      {/* DOMANDE FREQUENTI */}
      <section id="faq" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Domande frequenti</h2>
        <div className="mt-5 space-y-3">
          {kitFaqs(detail).map((f) => (
            <details key={f.q} className="pop group rounded-2xl bg-card px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold">
                {f.q}
                <span className="text-2xl text-primary transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-col items-center gap-3">
        <BuyButton withPrice className="w-full max-w-sm sm:w-auto" />
        <p className="text-center text-sm text-muted-foreground">{REASSURANCE}</p>
      </div>
    </div>
  );
}
