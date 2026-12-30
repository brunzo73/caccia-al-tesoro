import { Link } from "@tanstack/react-router";
import { GiftLine } from "@/components/GiftLine";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { euro, getOffer } from "@/data/packages";
import { usePixelEvent } from "@/lib/metaPixel";

/**
 * Pagina di destinazione dei kit stagionali (Natale, Befana): stessa struttura,
 * cambiano testi, immagini e decorazioni. Prezzo e testi dell'offerta arrivano
 * sempre da packages.ts.
 */
export type SeasonalConfig = {
  offerId: "natale" | "befana";
  titleStart: string;
  titleAccent: string;
  heroBg: string; // classe Tailwind dello sfondo del riquadro iniziale
  fan: { src: string; alt: string };
  festiveLine: string;
  pills: string[]; // etichette sotto il ventaglio (solo desktop)
  decorations: "natale" | "befana";
  welcome: { title: string; text: string; bg: string };
  howItWorks: ReactNode;
  gallery: { src: string; caption: string; wide?: boolean; full?: string }[];
  extraInclude: string;
  crossPromo: { question: string };
  reassurance: string;
  faqs: { q: string; a: ReactNode }[];
  /** Etichetta in evidenza subito sotto il titolo (es. "La stampi anche la mattina di Natale"). */
  heroLabel?: string;
  /** Riga concreta su cosa si compra, sopra il prezzo. */
  buyLine?: string;
  /** Sezione "Com'è dal vero": foto quadrate del kit stampato e usato. */
  realPhotos?: { src: string; alt: string; caption: string }[];
};

export function SeasonalLanding({ c }: { c: SeasonalConfig }) {
  const offer = getOffer(c.offerId);
  usePixelEvent(
    "ViewContent",
    offer
      ? { content_name: offer.name, content_ids: [offer.id], content_type: "product", value: offer.price, currency: "EUR" }
      : null,
    c.offerId,
  );
  if (!offer) return null;

  const BuyButton = ({ withPrice, className }: { withPrice?: boolean; className?: string }) => (
    <Button
      asChild
      className={`h-auto whitespace-normal py-3 text-base font-bold ${className ?? ""}`}
    >
      <Link to="/ordine" search={{ offerta: c.offerId }}>
        {offer.cta}
        {withPrice ? ` · ${euro(offer.price)}` : ""}
      </Link>
    </Button>
  );
  const Reassurance = () => (
    <p className="text-center text-sm text-muted-foreground">{c.reassurance}</p>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-4 sm:py-12">
      {/* 1. RIQUADRO INIZIALE */}
      <div
        className={`card-fun ${c.heroBg} relative grid items-center gap-3 overflow-hidden p-5 sm:grid-cols-[55fr_45fr] sm:items-start sm:gap-6 sm:px-6 sm:py-6`}
      >
        <Decorations kind={c.decorations} />
        {/* sm:pt: il badge si allinea alla prima riga del titolo a destra. */}
        <div className="relative sm:pt-1.5">
          {/* Da desktop il badge sta sopra il ventaglio; da mobile resta sopra il titolo. */}
          <span className="mb-3 hidden rounded-full border-2 border-foreground bg-primary px-[1.15rem] py-[0.3rem] text-[0.86rem] font-extrabold uppercase tracking-wide text-primary-foreground sm:inline-block">
            {offer.badge}
          </span>
          <img
            src={c.fan.src}
            alt={c.fan.alt}
            width={973}
            height={598}
            className="mx-auto max-h-[180px] w-auto max-w-full sm:max-h-none sm:w-full"
          />
          {/* Solo da desktop: su mobile lo spazio serve al pulsante. */}
          <ul className="mt-4 hidden flex-wrap justify-center gap-2 sm:flex">
            {c.pills.map((p) => (
              <li
                key={p}
                className="rounded-full border-2 border-[#131638] bg-white px-3 py-1 text-xs font-bold"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <span className="inline-block rounded-full border-2 border-foreground bg-primary px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-foreground sm:hidden">
            {offer.badge}
          </span>
          <h1 className="mt-2 text-[1.75rem] leading-tight font-extrabold sm:mt-0 sm:text-4xl">
            {c.titleStart} <span className="text-primary">{c.titleAccent}</span>
          </h1>
          {c.heroLabel && (
            <p className="mt-2 inline-block rounded-lg border-2 border-foreground bg-white px-3 py-1 text-sm font-extrabold shadow-[2px_2px_0_#131638]">
              {c.heroLabel}
            </p>
          )}
          <p className="mt-1 font-bold text-muted-foreground sm:mt-2">{offer.tagline}</p>
          <p className="mt-1 font-semibold sm:mt-2">{c.festiveLine}</p>
          {c.buyLine && <p className="mt-2 text-[0.95rem] leading-snug">{c.buyLine}</p>}
          <div className="mt-2 sm:mt-3">
            <span className="font-display text-4xl font-extrabold">{euro(offer.price)}</span>
          </div>
          <BuyButton className="mt-3 w-full sm:mt-4" />
          <div className="mt-3">
            <Reassurance />
          </div>
        </div>
      </div>

      {/* COM'È DAL VERO */}
      {c.realPhotos && c.realPhotos.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-extrabold">Com'è dal vero</h2>
          <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0">
            {c.realPhotos.map((p, i) => (
              <li key={p.src} className="w-[68%] shrink-0 snap-center sm:w-auto">
                <img
                  src={p.src}
                  alt={p.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl border-2 border-foreground object-cover shadow-[4px_4px_0_#131638]"
                />
                <p className="mt-2 text-center text-sm font-bold">
                  {i + 1}. {p.caption}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-center">
            <Button asChild className="h-auto w-full py-3 text-base font-bold sm:w-auto">
              <Link to="/ordine" search={{ offerta: c.offerId }}>
                Scegli la Caccia di Natale
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* 2. BENVENUTO */}
      <section className={`card-fun ${c.welcome.bg} mt-8 p-6 sm:p-8`}>
        <h2 className="text-2xl font-extrabold text-balance">{c.welcome.title}</h2>
        <p className="mt-3 text-lg leading-relaxed">{c.welcome.text}</p>
      </section>

      {/* 3. COME FUNZIONA */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Come funziona</h2>
        {c.howItWorks}
      </section>

      {/* 4. GALLERIA */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Guarda cosa c'è dentro</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tocca un'immagine per ingrandirla.</p>
        <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {c.gallery.map((g) => (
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

      {/* COSA INCLUDE */}
      <section className="card-fun mt-8 p-6">
        <h2 className="text-xl font-extrabold">Cosa include il PDF</h2>
        <ul className="mt-4 space-y-2">
          {[...offer.includes, c.extraInclude].map((i) => (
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

      <div className="card-fun mt-8 flex flex-col items-center gap-2 bg-muted! p-6 text-center">
        <p className="font-bold">{c.crossPromo.question}</p>
        <p className="text-sm text-muted-foreground">
          Prendi entrambe le edizioni insieme e risparmi.
        </p>
        <Link
          to="/edizioni-festive"
          className="mt-1 text-sm font-bold text-primary hover:underline"
        >
          Scopri le Edizioni Festive →
        </Link>
      </div>

      {/* 6. DOMANDE FREQUENTI */}
      <section id="faq" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Domande frequenti</h2>
        <div className="mt-5 space-y-3">
          {c.faqs.map((f) => (
            <details key={f.q} className="pop group rounded-2xl bg-card px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold">
                {f.q}
                <span
                  className="text-2xl text-primary transition-transform group-open:rotate-45"
                  aria-hidden
                >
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
        <Reassurance />
      </div>
    </div>
  );
}

/* ---------- Decorazioni: piccole, ai bordi, mai sopra testo e pulsante ---------- */

type Deco = { shape: string; color: string; size: number; style: CSSProperties };

const Snowflake = ({ color }: { color: string }) => (
  <g stroke={color} strokeWidth="2" strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <line key={a} x1="12" y1="2" x2="12" y2="22" transform={`rotate(${a} 12 12)`} />
    ))}
  </g>
);
const Star = ({ color }: { color: string }) => (
  <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill={color} />
);
const Confetto = ({ color }: { color: string }) => (
  <rect x="7" y="4" width="10" height="16" rx="2" fill={color} />
);
const Moon = ({ color }: { color: string }) => (
  <path d="M15 3a9 9 0 1 0 6 15.5A8 8 0 0 1 15 3z" fill={color} />
);
const Sock = ({ color }: { color: string }) => (
  <g>
    <path d="M8 2h7v10l3 3a3.5 3.5 0 0 1-5 5l-5-5z" fill={color} />
    <rect x="7" y="2" width="9" height="3.5" rx="1" fill="#ffffff" />
  </g>
);

const SHAPES: Record<string, (p: { color: string }) => ReactNode> = {
  snow: Snowflake,
  star: Star,
  confetto: Confetto,
  moon: Moon,
  sock: Sock,
};

const GOLD = "#e0a800";
const RED = "#c8102e";
const WHITE = "#ffffff";

// Tutte entro ~20px dal bordo del riquadro: restano nella sua spaziatura interna.
const DECO: Record<"natale" | "befana", Deco[]> = {
  natale: [
    { shape: "snow", color: WHITE, size: 16, style: { top: 6, left: 8 } },
    { shape: "star", color: GOLD, size: 12, style: { top: 4, left: "32%" } },
    {
      shape: "confetto",
      color: RED,
      size: 10,
      style: { top: 6, left: "56%", ["--r" as string]: "25deg" },
    },
    { shape: "snow", color: WHITE, size: 13, style: { top: 4, right: "24%" } },
    { shape: "star", color: GOLD, size: 14, style: { top: 6, right: 8 } },
    {
      shape: "confetto",
      color: GOLD,
      size: 10,
      style: { top: "38%", left: 3, ["--r" as string]: "-30deg" },
    },
    { shape: "snow", color: WHITE, size: 12, style: { top: "62%", right: 3 } },
    {
      shape: "confetto",
      color: RED,
      size: 10,
      style: { top: "30%", right: 4, ["--r" as string]: "40deg" },
    },
    { shape: "star", color: GOLD, size: 11, style: { bottom: 5, left: "14%" } },
    { shape: "snow", color: WHITE, size: 14, style: { bottom: 4, left: "46%" } },
    {
      shape: "confetto",
      color: RED,
      size: 9,
      style: { bottom: 6, right: "18%", ["--r" as string]: "-20deg" },
    },
  ],
  befana: [
    { shape: "moon", color: GOLD, size: 15, style: { top: 6, left: 8 } },
    { shape: "star", color: GOLD, size: 12, style: { top: 4, left: "32%" } },
    {
      shape: "sock",
      color: RED,
      size: 14,
      style: { top: 4, left: "56%", ["--r" as string]: "-15deg" },
    },
    { shape: "star", color: WHITE, size: 11, style: { top: 6, right: "24%" } },
    { shape: "moon", color: WHITE, size: 13, style: { top: 6, right: 8 } },
    { shape: "star", color: GOLD, size: 10, style: { top: "38%", left: 3 } },
    {
      shape: "sock",
      color: RED,
      size: 12,
      style: { top: "62%", right: 3, ["--r" as string]: "15deg" },
    },
    { shape: "star", color: WHITE, size: 10, style: { top: "30%", right: 4 } },
    { shape: "moon", color: GOLD, size: 12, style: { bottom: 5, left: "14%" } },
    { shape: "star", color: GOLD, size: 13, style: { bottom: 4, left: "46%" } },
    {
      shape: "sock",
      color: RED,
      size: 11,
      style: { bottom: 4, right: "18%", ["--r" as string]: "10deg" },
    },
  ],
};

function Decorations({ kind }: { kind: "natale" | "befana" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {DECO[kind].map((d, i) => {
        const Shape = SHAPES[d.shape]!;
        return (
          <svg
            key={i}
            viewBox="0 0 24 24"
            width={d.size}
            height={d.size}
            className="festa-deco absolute"
            style={{ ...d.style, animationDelay: `${(i % 5) * -1.2}s` }}
          >
            <Shape color={d.color} />
          </svg>
        );
      })}
    </div>
  );
}
