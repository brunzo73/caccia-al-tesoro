import { createFileRoute, Link } from "@tanstack/react-router";
import { BOOK_PRICE, brand, euro } from "@/data/packages";
import { faqLd } from "@/lib/seo";

/**
 * Caccia al tesoro gratuita (download diretto, nessuna email richiesta).
 * Serve a far conoscere i kit: il PDF finisce con una pagina che rimanda al sito.
 */

const PDF_URL = "/downloads/caccia-al-tesoro-quando-piove.pdf";
const TITLE = "Caccia al tesoro quando piove: gratis da stampare";
const DESCRIPTION =
  "Una caccia al tesoro in casa per grandi e bambini, gratis in PDF: 4 indovinelli e 3 disegni da colorare svelano la parola segreta che porta al tesoro. Si stampa e si gioca subito.";

const STEPS = [
  {
    n: "1",
    t: "Stampi e nascondi",
    d: "Stampi le pagine, ritagli le schede degli indovinelli e nascondi un piccolo tesoro dove dicono le istruzioni.",
  },
  {
    n: "2",
    t: "Risolvete le 7 prove",
    d: "4 indovinelli per i grandi e 3 disegni da colorare per i piccoli: ogni prova svela una lettera.",
  },
  {
    n: "3",
    t: "Trovate il tesoro",
    d: "Con le 7 lettere al posto giusto compare il nascondiglio. Alla fine, il diploma dei cacciatori di tesori.",
  },
];

const CONTENTS = [
  "Le istruzioni per chi organizza e le soluzioni da non far vedere",
  "La scheda dei cacciatori di tesori, con le 7 caselle da riempire",
  "4 indovinelli a tema pioggia da ritagliare, ognuno con un aiutino scritto a testa in giù",
  "3 disegni da colorare: colorando solo le caselle giuste appare una lettera gigante",
  "Il diploma dei cacciatori di tesori",
];

const GALLERY = [
  { src: "/images/kit/quando-piove-scheda.jpg", caption: "La scheda con le 7 caselle" },
  { src: "/images/kit/quando-piove-indovinelli.jpg", caption: "Gli indovinelli da ritagliare" },
  { src: "/images/kit/quando-piove-colora.jpg", caption: "Il disegno con la lettera nascosta" },
  { src: "/images/kit/quando-piove-diploma.jpg", caption: "Il diploma per tutti" },
];

const FAQS = [
  {
    q: "È davvero gratis?",
    a: "Sì. Scarichi il PDF con un clic, senza registrarti e senza lasciare l'email.",
  },
  {
    q: "Per che età è?",
    a: "È pensata per giocare in famiglia, grandi e bambini insieme. Da soli ci si diverte dai 6-7 anni, quando si sa leggere; i più piccoli giocano in squadra con un adulto e si occupano dei disegni da colorare.",
  },
  {
    q: "Cosa serve?",
    a: "Una stampante, un paio di forbici, dei pennarelli o matite colorate (meglio scuri) e un piccolo tesoro da nascondere, come dolcetti o cioccolatini.",
  },
  {
    q: "Quanto tempo serve per prepararla?",
    a: "Pochi minuti: stampi, ritagli le 4 schede degli indovinelli e nascondi il tesoro dove indicano le istruzioni.",
  },
  {
    q: "Si può fare a una festa di compleanno?",
    a: "Sì, ma per il compleanno ci sono le nostre cacce al tesoro complete: una storia da leggere ad alta voce, prove ed enigmi su misura per l'età e i diplomi per tutti, 4 per ogni fascia dai 3 agli 11+ anni.",
  },
];

export const Route = createFileRoute("/caccia-al-tesoro-quando-piove")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${brand.name}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${brand.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://misteroinfesta.it/images/kit/quando-piove-og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [faqLd(FAQS)],
  }),
  component: QuandoPiovePage,
});

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PDF_URL}
      download="caccia-al-tesoro-quando-piove-misteroinfesta.pdf"
      className={`btn inline-flex items-center justify-center bg-primary px-6 py-3 text-lg text-primary-foreground ${className}`}
    >
      Scarica gratis il PDF
    </a>
  );
}

function QuandoPiovePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-4 sm:py-12">
      {/* RIQUADRO INIZIALE */}
      <div className="card-fun bg-[#f9de79]! mt-2 grid items-center gap-3 p-5 sm:mt-4 sm:grid-cols-[55fr_45fr] sm:items-start sm:gap-6 sm:p-6">
        <img
          src="/images/kit/quando-piove-ventaglio.png"
          alt="Copertina, indovinelli e disegno da colorare della caccia al tesoro quando piove"
          width={936}
          height={598}
          className="mx-auto max-h-[180px] w-auto max-w-full sm:max-h-none sm:w-full"
        />
        <div>
          <span className="inline-block rounded-full border-2 border-foreground bg-primary px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-foreground">
            Gratis · Grandi e bambini
          </span>
          <h1 className="mt-2 text-[1.75rem] font-extrabold leading-tight sm:text-4xl">
            Caccia al tesoro quando piove
          </h1>
          <p className="mt-1 font-semibold sm:mt-2">
            Fuori piove, ma in casa c'è un tesoro da trovare! 7 prove svelano le lettere della
            parola segreta che porta al nascondiglio.
          </p>
          <DownloadButton className="mt-4 w-full" />
          <p className="mt-3 text-center text-sm text-muted-foreground">
            📄 PDF da stampare · 🎨 Indovinelli e disegni da colorare · ✉️ Nessuna email richiesta
          </p>
        </div>
      </div>

      {/* COME FUNZIONA */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Come funziona</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="card-fun p-5">
              <span className="font-display text-3xl font-extrabold text-primary">{s.n}</span>
              <p className="mt-1 font-extrabold">{s.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* COSA C'È NEL PDF */}
      <section className="card-fun mt-8 p-6">
        <h2 className="text-xl font-extrabold">Cosa c'è nel PDF (11 pagine)</h2>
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
        <h2 className="text-2xl font-extrabold">Guarda cosa c'è dentro</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tocca un'immagine per ingrandirla.</p>
        <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {GALLERY.map((g) => (
            <li key={g.src} className="w-[72%] shrink-0 snap-center sm:w-auto">
              <a
                href={g.src}
                target="_blank"
                rel="noopener"
                className="block overflow-hidden rounded-xl border-2 border-foreground bg-white shadow-[4px_4px_0_#131638] transition-transform hover:-translate-y-0.5"
              >
                <img src={g.src} alt={g.caption} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
              </a>
              <p className="mt-2 text-center text-sm font-bold">{g.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* RIMANDO AI LIBRI DEI GIOCHI */}
      <div className="card-fun mt-10 grid items-center gap-4 bg-[#dceefb]! p-5 sm:grid-cols-[auto_1fr] sm:p-6">
        <div className="flex justify-center gap-2" aria-hidden>
          {["pirati-del-tesoro", "agenti-segreti"].map((slug) => (
            <img
              key={slug}
              src={`/images/libri/${slug}.jpg`}
              alt=""
              width={600}
              height={776}
              loading="lazy"
              className="w-20 rounded-md border-2 border-foreground sm:w-24"
            />
          ))}
        </div>
        <div className="text-center sm:text-left">
          <p className="text-lg font-extrabold">Altri giochi per i giorni di pioggia</p>
          <p className="text-muted-foreground">
            16 libri dei giochi da stampare, dai 3 agli 11+ anni: labirinti, enigmi, codici
            segreti e disegni da colorare, 32 pagine ciascuno. {euro(BOOK_PRICE)} a libro.
          </p>
          <Link to="/libri-gioco" className="mt-1 inline-block font-bold text-primary hover:underline">
            Scopri i libri dei giochi →
          </Link>
        </div>
      </div>

      {/* RIMANDO AI KIT */}
      <div className="card-fun mt-10 flex flex-col items-center gap-2 bg-muted! p-6 text-center">
        <p className="text-lg font-extrabold">E per il compleanno?</p>
        <p className="text-muted-foreground">
          16 cacce al tesoro complete, divise per età dai 3 agli 11+ anni: una storia da leggere ad
          alta voce, prove ed enigmi su misura e i diplomi per tutti.
        </p>
        <Link to="/catalogo" className="mt-1 font-bold text-primary hover:underline">
          Scopri tutti i kit →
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

      <div className="mt-10 flex justify-center">
        <DownloadButton className="w-full max-w-sm sm:w-auto" />
      </div>
    </div>
  );
}
