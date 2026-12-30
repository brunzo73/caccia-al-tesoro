import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ageGroups,
  BOOK_PACK_PRICE,
  BOOK_PRICE,
  booksByAge,
  brand,
  euro,
  getBookCover,
} from "@/data/packages";
import { usePixelEvent } from "@/lib/metaPixel";
import { faqLd } from "@/lib/seo";

/**
 * Libri dei giochi "per quando fuori piove": un libro di 32 pagine per ognuno
 * dei 16 temi dei kit. Si comprano qui (singolo o 4 della stessa età) oppure
 * come aggiunta al kit su /ordine.
 */

const TITLE = "Libri dei giochi per quando fuori piove";
const DESCRIPTION = `16 libri di giochi da stampare, divisi per età dai 3 agli 11+ anni: labirinti, enigmi, codici e disegni da colorare, 32 pagine ciascuno. ${euro(BOOK_PRICE)} a libro.`;

const CONTENTS = [
  "Labirinti, cerca-parole, sudoku, unisci i puntini e giochi di osservazione",
  "Disegni da colorare con i personaggi del tema",
  "Dagli 8 anni: codici segreti, enigmi di logica e una missione finale",
  "Il diploma finale e le soluzioni di tutti i giochi",
];

const GALLERY = [
  { src: "/images/libri/pagina-labirinto.jpg", caption: "I labirinti" },
  { src: "/images/libri/pagina-codici.jpg", caption: "I codici segreti (8-10 anni)" },
  { src: "/images/libri/pagina-colorare.jpg", caption: "I disegni da colorare" },
  { src: "/images/libri/pagina-diploma.jpg", caption: "Il diploma finale" },
];

const FAQS = [
  {
    q: "Come ricevo il libro?",
    a: "Subito dopo il pagamento ti arriva un'email con il link per scaricare il PDF. Puoi salvarlo e stamparlo tutte le volte che vuoi, per la tua famiglia.",
  },
  {
    q: "Si stampa con la stampante di casa?",
    a: "Sì, è un PDF in formato A4 per qualsiasi stampante di casa, anche in bianco e nero: i disegni da colorare sono pensati apposta.",
  },
  {
    q: "Posso risparmiare carta?",
    a: "Sì: nelle opzioni della stampante scegli \"2 pagine per foglio\" e su ogni A4 stampi due facciate. È perfetto dagli 8 anni in su, con enigmi e codici. Per i più piccoli consigliamo il foglio intero, così labirinti e disegni da colorare restano grandi.",
  },
  {
    q: "I bambini possono giocare da soli?",
    a: "Fino ai 7 anni i libri sono pensati da fare insieme a un adulto, che legge le consegne. Dagli 8 anni in su i ragazzi giocano da soli: le soluzioni sono in fondo al libro.",
  },
  {
    q: "È lo stesso tema della caccia al tesoro?",
    a: "Sì, ogni libro ha i personaggi e il mondo di uno dei nostri 16 kit. Si può usare da solo, oppure il giorno dopo la festa per continuare l'avventura.",
  },
];

export const Route = createFileRoute("/libri-gioco")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${brand.name}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${brand.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://misteroinfesta.it/images/libri/pirati-del-tesoro.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [faqLd(FAQS)],
  }),
  component: LibriGiocoPage,
});

function LibriGiocoPage() {
  usePixelEvent(
    "ViewContent",
    { content_name: "Libri dei giochi", content_ids: ["libro"], content_type: "product", value: BOOK_PRICE, currency: "EUR" },
    "libri-gioco",
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-4 sm:py-12">
      {/* RIQUADRO INIZIALE */}
      <div className="card-fun bg-[#dceefb]! mt-2 grid items-center gap-4 p-5 sm:mt-4 sm:grid-cols-[45fr_55fr] sm:gap-6 sm:p-6">
        <div className="relative mx-auto flex h-[170px] w-[250px] items-end justify-center sm:h-[260px] sm:w-[340px]" aria-hidden>
          {["agenti-segreti", "pirati-del-tesoro", "cuccioli-da-trovare"].map((slug, i) => (
            <img
              key={slug}
              src={getBookCover(slug)}
              alt=""
              width={600}
              height={776}
              className="absolute bottom-0 w-[42%] rounded-lg border-2 border-foreground shadow-[3px_3px_0_#131638]"
              style={{
                left: `${i * 29}%`,
                transform: `rotate(${(i - 1) * 8}deg) translateY(${i === 1 ? -10 : 0}px)`,
                zIndex: i === 1 ? 2 : 1,
              }}
            />
          ))}
        </div>
        <div>
          <span className="inline-block rounded-full border-2 border-foreground bg-[#1d4e89] px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
            🌧️ 32 pagine · Dai 3 agli 11+ anni
          </span>
          <h1 className="mt-2 text-[1.75rem] font-extrabold leading-tight sm:text-4xl">
            Libri dei giochi per quando fuori piove
          </h1>
          <p className="mt-1 font-semibold sm:mt-2">
            Labirinti, enigmi, codici segreti e disegni da colorare, con i personaggi delle nostre
            cacce al tesoro. Si stampano a casa e tengono compagnia per tanti pomeriggi.
          </p>
          <p className="mt-3 font-display text-3xl font-extrabold">
            {euro(BOOK_PRICE)} <span className="text-base font-bold text-muted-foreground">a libro</span>
          </p>
          <p className="text-sm font-bold">
            Oppure i 4 libri della stessa età a {euro(BOOK_PACK_PRICE)} invece di {euro(BOOK_PRICE * 4)}
          </p>
          <a
            href="#libri"
            className="btn mt-4 inline-flex w-full items-center justify-center bg-primary px-6 py-3 text-lg text-primary-foreground"
          >
            Scegli il libro
          </a>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            📄 PDF da stampare · ✉️ Ricevi il link subito via email
          </p>
        </div>
      </div>

      {/* COSA C'È DENTRO */}
      <section id="contenuto" className="card-fun mt-8 scroll-mt-24 p-6">
        <h2 className="text-xl font-extrabold">Cosa c'è in ogni libro (32 pagine)</h2>
        <ul className="mt-4 space-y-2">
          {CONTENTS.map((i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-extrabold text-secondary">
                ✓
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* GALLERIA */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Guarda qualche pagina</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tocca un'immagine per ingrandirla.</p>
        <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {GALLERY.map((g) => (
            <li key={g.src} className="w-[62%] shrink-0 snap-center sm:w-auto">
              <a
                href={g.src}
                target="_blank"
                rel="noopener"
                className="block overflow-hidden rounded-xl border-2 border-foreground bg-white shadow-[4px_4px_0_#131638] transition-transform hover:-translate-y-0.5"
              >
                <img
                  src={g.src}
                  alt={`Pagina di esempio dei libri dei giochi: ${g.caption.toLowerCase()}`}
                  width={600}
                  height={776}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </a>
              <p className="mt-2 text-center text-sm font-bold">{g.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* I 16 LIBRI, PER ETÀ */}
      <section id="libri" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Scegli il libro</h2>
        <div className="mt-4 space-y-8">
          {ageGroups.map((g) => {
            const list = booksByAge(g.value);
            return (
              <div key={g.value}>
                <h3 className="text-xl font-extrabold">
                  {g.emoji} {g.label}
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  {list.map((b) => (
                    <li key={b.slug} className="card-fun flex min-w-0 flex-col p-2.5 sm:p-3">
                      <img
                        src={getBookCover(b.slug)}
                        alt={`Copertina del libro dei giochi ${b.title}`}
                        width={600}
                        height={776}
                        loading="lazy"
                        className="w-full rounded-lg border-2 border-foreground"
                      />
                      <p className="mt-2 font-extrabold leading-tight">{b.title}</p>
                      <p className="mt-1 flex-1 text-xs text-muted-foreground">{b.tagline}</p>
                      <Link
                        to="/ordine"
                        search={{ offerta: "libro", tema: b.slug }}
                        className="btn mt-2 w-full bg-primary px-2 py-2 text-sm text-primary-foreground"
                      >
                        Scegli · {euro(BOOK_PRICE)}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/ordine"
                  search={{ offerta: "libri-eta", eta: g.value }}
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#1d4e89] bg-[#eaf3fc] px-4 py-3 text-sm font-bold hover:bg-[#dceefb]"
                >
                  <span>
                    Tutti e 4 i libri {g.label}: {euro(BOOK_PACK_PRICE)}{" "}
                    <span className="font-normal text-muted-foreground line-through">
                      {euro(BOOK_PRICE * 4)}
                    </span>
                  </span>
                  <span className="text-primary">Prendi i 4 libri →</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* RIMANDO AI KIT */}
      <div className="card-fun mt-10 flex flex-col items-center gap-2 bg-muted! p-6 text-center">
        <p className="text-lg font-extrabold">E per la festa?</p>
        <p className="text-muted-foreground">
          Ogni libro ha i personaggi di una delle nostre 16 cacce al tesoro: una storia da leggere ad
          alta voce, prove su misura per l'età e i diplomi per tutti.
        </p>
        <Link to="/catalogo" className="mt-1 font-bold text-primary hover:underline">
          Scopri le cacce al tesoro →
        </Link>
      </div>

      {/* DOMANDE FREQUENTI */}
      <section id="faq" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Domande frequenti</h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((f) => (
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
    </div>
  );
}
