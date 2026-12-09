import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Pricing } from "@/components/Pricing";
import { Button } from "@/components/ui/button";
import { ageGroups, euro, faqs, getKitCover, getOffer, getPackage, photos, reviews } from "@/data/packages";

const TITLE = "Caccia al tesoro pronta in 15 minuti: kit PDF per feste di bambini";
const DESCRIPTION =
  "Kit completi in PDF divisi per età (3-11+ anni), per la casa e per il giardino: scarichi, stampi su A4 e la festa è pronta. Senza animatore.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pains = [
  {
    e: "🌙",
    t: "Le serate perse nel fai-da-te",
    d: "Ore a cercare in rete indovinelli sconclusionati, senza una storia che li tenga insieme, per poi arrivare al giorno della festa già esausti.",
  },
  {
    e: "💸",
    t: "Evitare i costi per l'animazione",
    d: "Le solite animazioni, con la solita cassa bluetooth e i soliti giochi. E il dubbio che i bambini non si lascino coinvolgere.",
  },
  {
    e: "🌧️",
    t: "L'ansia del meteo, senza piano B",
    d: "Hai organizzato tutto al parco e il cielo si copre. Tutti i bambini chiusi in salotto e nessuna idea di come tenerli occupati.",
  },
];

const steps = [
  {
    e: "📲",
    photo: photos.passo1,
    t: "Scarica il kit",
    d: "Dopo il pagamento ricevi subito il PDF via email, sul telefono o sul computer.",
  },
  {
    e: "✂️",
    photo: photos.passo2,
    t: "Stampa e ritaglia in 10 minuti",
    d: "Basta una normale stampante A4. Poi scrivi a penna i nomi dei protagonisti sui diplomi: è il tocco che li rende unici.",
  },
  {
    e: "🗺️",
    photo: photos.passo3,
    t: "Nascondi gli indizi e parti",
    d: "Segui la guida per i nascondigli: tu leggi la storia, i bambini superano le prove e trovano il tesoro.",
  },
];

const contents = [
  {
    img: "/images/kit/dino-guida.jpg",
    t: "Guida per l'organizzatore",
    d: "Lista dei materiali, soluzioni e nascondigli intelligenti: sai sempre cosa fare.",
  },
  {
    img: "/images/kit/dino-storia.jpg",
    t: "Storia a capitoli",
    d: "Da leggere ad alta voce, con un cattivo simpatico che tiene i bambini incollati.",
  },
  {
    img: "/images/kit/scienziati-mappa.jpg",
    t: "Carte-indizio illustrate",
    d: "A colori, con la linea tratteggiata per ritagliarle in un attimo.",
  },
  {
    img: "/images/kit/scienziati-diploma.jpg",
    t: "Diplomi finali",
    d: "Uno per ogni partecipante, da compilare a mano e portare a casa.",
  },
];

const reasons = [
  {
    e: "📖",
    t: "Una storia vera, non indovinelli a caso",
    d: "Ogni avventura ha un inizio, un cattivo simpatico e un finale. I bambini vogliono sapere come va a finire.",
  },
  {
    e: "🤝",
    t: "Si gioca tutti insieme",
    d: "Tutti giocano e nessuno perde: il gruppo collabora e alla fine ogni bambino riceve il suo diploma.",
  },
  {
    e: "🎯",
    t: "Pensata per la loro età",
    d: "Immagini e gioco di movimento per i più piccoli, enigmi e codici da decifrare per i più grandi.",
  },
];

function Index() {
  const natale = getOffer("natale");
  const feste = getOffer("feste");
  return (
    <>
      {/* 1. HERO */}
      <Band className="py-6! sm:py-10!" tone="muted" confetti>
        <div className="card-fun bg-[#f9de79]! grid items-center gap-6 p-6 md:grid-cols-[1.25fr_1fr] md:gap-12 md:p-10">
          <div className="text-left">
            <h1 className="text-3xl leading-tight font-extrabold sm:text-4xl">
              La tua caccia al tesoro per bambini,<br />
              <span className="text-primary">pronta in 15 minuti</span><br />
            </h1>
            <p className="mt-4 max-w-md text-lg font-bold text-muted-foreground sm:mt-5">
              16 kit PDF per feste di compleanno, divisi per età.<br />
              Scarichi, stampi, e la festa è organizzata.
            </p>
            <Button asChild className="btn mt-5 h-auto min-w-52 rounded-full border-0 bg-primary px-7 py-3 text-lg font-extrabold text-primary-foreground sm:mt-6">
              <Link to="/catalogo" search={{}}>Scegli il tuo kit</Link>
            </Button>
            <ul className="mt-5 space-y-2 text-lg font-extrabold sm:mt-6">
              {["Download immediato", "Stampi a casa su fogli A4", "4 fasce d’età, dai 3 agli 11+ anni", "4 cacce per fascia d’età: 2 outdoor e 2 indoor"].map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <HeroMockup />
        </div>
      </Band>

      {/* 1b. BANNER STAGIONALE: da togliere/nascondere dopo l'Epifania. */}
      {natale && feste && (
        <Band className="py-6! sm:py-8!">
          <div className="grid gap-5 sm:grid-cols-2">
            <Link
              to="/caccia-al-regalo-di-natale"
              className="group flex items-center gap-4 rounded-3xl border-[3px] border-foreground bg-[#9c1f2e] p-5 shadow-[6px_6px_0_#131638] transition-transform hover:-translate-y-0.5 sm:p-6"
            >
              <img
                src={getKitCover("caccia-al-regalo-di-natale")}
                alt=""
                className="h-24 w-auto shrink-0 rounded-lg shadow-lg sm:h-28"
              />
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#f9de79]">
                  🎄 Novità
                </span>
                <h2 className="mt-1 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                  Caccia al regalo di Natale
                </h2>
                <p className="mt-1 text-sm font-bold text-white/80">
                  {euro(natale.price)} ·{" "}
                  <span className="underline group-hover:no-underline">Scoprila →</span>
                </p>
              </div>
            </Link>

            <Link
              to="/edizioni-festive"
              className="group flex items-center gap-4 rounded-3xl border-[3px] border-foreground bg-[#1b5e3a] p-5 shadow-[6px_6px_0_#131638] transition-transform hover:-translate-y-0.5 sm:p-6"
            >
              <div className="relative h-24 w-20 shrink-0 sm:h-28 sm:w-24">
                <img
                  src={getKitCover("caccia-al-regalo-di-natale")}
                  alt=""
                  className="absolute left-0 top-1 h-24 w-auto -rotate-6 rounded-lg shadow-lg sm:h-28"
                />
                <img
                  src={getKitCover("caccia-alla-calza-della-befana")}
                  alt=""
                  className="absolute left-4 top-0 h-24 w-auto rotate-6 rounded-lg shadow-lg sm:left-5 sm:h-28"
                />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#f9de79]">
                  🎁 Natale + Epifania
                </span>
                <h2 className="mt-1 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                  Prendile entrambe, risparmi
                </h2>
                <p className="mt-1 text-sm font-bold text-white/80">
                  {euro(feste.price)}{" "}
                  <span className="text-white/50 line-through">{euro(feste.compareAt!)}</span>{" "}
                  · <span className="underline group-hover:no-underline">Scoprile →</span>
                </p>
              </div>
            </Link>
          </div>
        </Band>
      )}

      {/* 2. IL PROBLEMA */}
      <Band>
        <Heading kicker="Ti suona familiare?">
          Organizzare la festa non dovrebbe costarti tre serate
        </Heading>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Photo
            src={photos.stress}
            emoji="😩"
            caption="Mezzanotte, venti schede aperte"
            tone="dark"
          />
          <ul className="space-y-3">
            {pains.map((p) => (
              <li key={p.t} className="pop flex gap-3 rounded-2xl bg-card p-4">
                <span className="text-3xl" aria-hidden>
                  {p.e}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold">{p.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* 3. LA SOLUZIONE IN 3 PASSI */}
      <Band tone="muted" id="come-funziona">
        <Heading kicker="Come funziona">Dal download al tesoro in 3 passi</Heading>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-muted-foreground">
          Hai già tutto: la storia, le prove, gli indizi e i diplomi. A te resta solo la parte
          bella.
        </p>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="card-fun overflow-hidden">
              {s.photo ? (
                <img
                  src={s.photo}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div
                  className="flex aspect-[4/3] items-center justify-center bg-accent text-7xl"
                  aria-hidden
                >
                  {s.e}
                </div>
              )}
              <div className="p-5">
                <p className="text-sm font-extrabold uppercase tracking-wide text-primary">
                  Passo {i + 1}
                </p>
                <h3 className="text-2xl font-extrabold">{s.t}</h3>
                <p className="mt-1 text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      {/* 4. ANTEPRIMA */}
      <Band tone="warm" id="cosa-ricevi">
        <Heading kicker="Pagine vere, dai nostri kit">Cosa c'è dentro ogni kit</Heading>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {contents.map((c) => (
            <li key={c.t} className="min-w-0">
              <img
                src={c.img}
                alt={`Pagina del kit: ${c.t}`}
                loading="lazy"
                className="pop-sm aspect-[1/1.414] w-full rounded-xl object-cover object-top"
              />
              <h3 className="mt-3 text-lg font-extrabold">{c.t}</h3>
              <p className="text-sm text-muted-foreground">{c.d}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* 5. FIDUCIA: recensioni vere se presenti, altrimenti i motivi per cui funziona */}
      <Band>
        {reviews.length > 0 ? (
          <>
            <Heading kicker="Chi l'ha già provata">Cosa dicono i genitori</Heading>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name} className="card-fun flex flex-col gap-3 p-5">
                  {r.photo && (
                    <img
                      src={r.photo}
                      alt=""
                      loading="lazy"
                      className="aspect-square w-full -rotate-1 rounded-lg border-8 border-white object-cover shadow-md"
                    />
                  )}
                  <p className="text-amber-500" aria-label="5 stelle su 5">
                    ★★★★★
                  </p>
                  <p className="flex-1">«{r.text}»</p>
                  <p className="font-extrabold">
                    {r.name}
                    {r.role && (
                      <span className="font-semibold text-muted-foreground"> · {r.role}</span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <Heading kicker="Perché funziona">
              I bambini restano dentro la storia fino al tesoro
            </Heading>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.t} className="card-fun p-6">
                  <span className="text-5xl" aria-hidden>
                    {r.e}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold">{r.t}</h3>
                  <p className="mt-1 text-muted-foreground">{r.d}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </Band>

      {/* 6. PRICING */}
      <Band tone="muted" id="pacchetti">
        <Heading kicker="Scegli il tuo pacchetto">
          Una festa riuscita costa meno di una torta
        </Heading>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
          Pagamento unico, download immediato. I file restano tuoi e puoi ristamparli quando vuoi.
        </p>
        <div className="mt-10">
          <Pricing />
        </div>
      </Band>

      {/* 7. FAQ */}
      <Band id="faq">
        <div className="mx-auto max-w-3xl">
          <Heading kicker="Domande frequenti">Tutto quello che ti serve sapere</Heading>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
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
        </div>
      </Band>

      {/* 8. ULTIMO RICHIAMO */}
      <Band tone="cta" confetti>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-extrabold sm:text-4xl">
            La prossima festa può essere pronta stasera
          </h2>
          <p className="mt-4 text-lg">
            Storia, prove, indizi e diplomi sono già fatti. Con il Pack Età hai 4 avventure, 2 per
            la casa e 2 per l'aperto: qualunque sia il meteo, la festa è salva.
          </p>
          <a href="#pacchetti" className="btn mt-7 bg-accent px-8 py-4 text-lg text-foreground">
            Sblocca i 4 Kit Età a 24,90 €
          </a>
        </div>
      </Band>
    </>
  );
}

/* ── Elementi di layout ───────────────────────────────────────────────── */

const tones = {
  plain: "",
  muted: "bg-muted",
  warm: "bg-amber-50",
  cta: "bg-secondary text-foreground",
};

function Band({
  children,
  tone = "plain",
  id,
  className = "",
  confetti = false,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  confetti?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 px-4 py-8 sm:py-12 ${confetti ? "overflow-hidden" : ""} ${tones[tone]} ${className}`}
    >
      {confetti && <Confetti />}
      <div className="relative z-10 mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

/** Coriandoli decorativi sparsi nei bordi della sezione (non coprono il testo). */
function Confetti() {
  const pieces = [
    { l: "3%", t: "16%", c: "var(--primary)", s: "bar", r: -18, z: 18 },
    { l: "14%", t: "72%", c: "var(--secondary)", s: "dot", r: 0, z: 13 },
    { l: "24%", t: "9%", c: "var(--accent)", s: "diamond", r: 20, z: 14 },
    { l: "34%", t: "85%", c: "var(--primary)", s: "dot", r: 0, z: 11 },
    { l: "47%", t: "7%", c: "var(--secondary)", s: "bar", r: 28, z: 16 },
    { l: "58%", t: "88%", c: "var(--accent)", s: "diamond", r: -16, z: 15 },
    { l: "68%", t: "12%", c: "var(--primary)", s: "dot", r: 0, z: 12 },
    { l: "78%", t: "78%", c: "var(--secondary)", s: "bar", r: -24, z: 18 },
    { l: "88%", t: "18%", c: "var(--accent)", s: "diamond", r: 14, z: 15 },
    { l: "95%", t: "64%", c: "var(--primary)", s: "dot", r: 0, z: 12 },
    { l: "9%", t: "40%", c: "var(--accent)", s: "dot", r: 0, z: 10 },
    { l: "92%", t: "40%", c: "var(--secondary)", s: "diamond", r: 22, z: 13 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {pieces.map((p, i) => {
        const base = { position: "absolute" as const, left: p.l, top: p.t, background: p.c };
        const style =
          p.s === "dot"
            ? { ...base, width: p.z, height: p.z, borderRadius: 999 }
            : p.s === "bar"
              ? {
                  ...base,
                  width: p.z * 1.9,
                  height: p.z * 0.55,
                  borderRadius: 999,
                  transform: `rotate(${p.r}deg)`,
                }
              : {
                  ...base,
                  width: p.z,
                  height: p.z,
                  borderRadius: 3,
                  transform: `rotate(${p.r}deg)`,
                };
        return <span key={i} style={style} />;
      })}
    </div>
  );
}

function Heading({
  children,
  kicker,
  align = "center",
}: {
  children: ReactNode;
  kicker: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      <p className="text-sm font-extrabold uppercase tracking-widest text-primary">{kicker}</p>
      <h2 className="mt-2 text-balance text-3xl font-extrabold sm:text-4xl">{children}</h2>
    </div>
  );
}

/** Foto lifestyle: mostra la foto se presente in `photos`, altrimenti un'illustrazione. */
function Photo({
  src,
  emoji,
  caption,
  tone,
}: {
  src: string | null;
  emoji: string;
  caption: string;
  tone: "dark" | "light";
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={caption}
        loading="lazy"
        className="pop aspect-[4/3] w-full rounded-3xl object-cover"
      />
    );
  }
  return (
    <div
      className={`pop flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center ${
        tone === "dark"
          ? "bg-gradient-to-br from-slate-700 to-slate-900 text-white"
          : "bg-gradient-to-br from-[#FFE100] to-[#00C4E8] text-foreground"
      }`}
    >
      <span className="text-8xl" aria-hidden>
        {emoji}
      </span>
      <p className="font-display text-xl font-extrabold">{caption}</p>
    </div>
  );
}

/** Ogni copertina apre il catalogo della rispettiva fascia d'età. */
function HeroMockup() {
  const badgeClasses = [
    "bg-age-toddler text-primary-foreground",
    "bg-age-child text-primary-foreground",
    "bg-age-junior text-primary-foreground",
    "bg-age-teen text-background",
  ];
  return (
    <nav aria-label="Scegli i kit per età" className="mx-auto grid w-full max-w-sm grid-cols-2 justify-items-center gap-x-6 gap-y-3 sm:gap-y-5 md:ml-auto md:mr-0">
      {ageGroups.map((group, index) => (
        <Link key={group.value} to="/catalogo" search={{ eta: group.value }}
          aria-label={`Scopri i kit ${group.label}`}
          className="group flex flex-col items-center gap-2 rounded-lg outline-offset-4 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
          <div className="w-28 overflow-hidden rounded-2xl bg-card shadow-[0_8px_20px_-6px_rgba(19,22,56,0.35)] sm:w-40">
            <img src={group.cover} alt={`Copertina ${getPackage(group.featuredSlug)?.title ?? group.label}`}
              width={520} height={751} className="aspect-[520/751] w-full object-cover" />
          </div>
          <span className={`rounded-full px-3 py-1 text-xs leading-none font-extrabold sm:text-sm ${badgeClasses[index] ?? "bg-primary text-primary-foreground"}`}>
            {group.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
