// Contenuti della landing: unico punto da modificare per testi, prezzi e immagini.

// Copertine per la hero (una per fascia d'età): sono la prima pagina vera dei
// rispettivi kit PDF, rasterizzata ad alta risoluzione da Google Drive e
// salvata in public/images/covers/. Rigenerarle con pdf2image se il PDF cambia.

// Nome del brand: cambiando questa riga si aggiorna tutto il sito.
export const brand = {
  name: "MisteroInFesta",
  logo: "🎉", // sostituisci con l'URL del logo quando è pronto
};

export type Place = "Casa" | "All'aperto";

export type Package = {
  slug: string;
  title: string;
  ageRange: string;
  place: Place;
  emoji: string;
  short: string;
};

export const ageGroups = [
  { label: "3-4 anni", value: "3-4", fan: "/images/kit/eta-3-4-ventaglio.png", emoji: "🐣", cover: "/images/covers/animali-del-bosco.png", featuredSlug: "animali-del-bosco" },
  { label: "5-7 anni", value: "5-7", fan: "/images/kit/eta-5-7-ventaglio.png", emoji: "🌟", cover: "/images/covers/dinosauri-in-azione.png", featuredSlug: "dinosauri-in-azione" },
  { label: "8-10 anni", value: "8-10", fan: "/images/kit/eta-8-10-ventaglio.png", emoji: "🔍", cover: "/images/covers/agenti-segreti.png", featuredSlug: "agenti-segreti" },
  { label: "11+ anni", value: "11+", fan: "/images/kit/eta-11-ventaglio.png", emoji: "🚀", cover: "/images/covers/mystery-party.png", featuredSlug: "mystery-party" },
];
// Nota: ageGroups.cover coincide sempre con getKitCover(featuredSlug); tenuto
// come stringa esplicita per compatibilità col resto del codice che legge
// group.cover direttamente (es. l'immagine nella hero).

// 16 avventure: per ogni fascia d'età 2 per la casa e 2 per l'aperto.
export const packages: Package[] = [
  // 3-4 anni
  {
    slug: "cuccioli-da-trovare",
    title: "Cuccioli da trovare",
    ageRange: "3-4",
    place: "Casa",
    emoji: "🐶",
    short: "I cuccioli si sono nascosti ovunque: aiutaci a trovarli!",
  },
  {
    slug: "trenino-scomparso",
    title: "Il trenino scomparso",
    ageRange: "3-4",
    place: "Casa",
    emoji: "🚂",
    short: "Il trenino ha perso i suoi vagoni: ritroviamoli!",
  },
  {
    slug: "animali-del-bosco",
    title: "Animali del bosco",
    ageRange: "3-4",
    place: "All'aperto",
    emoji: "🐸",
    short: "Piccoli esploratori alla ricerca degli amici del bosco.",
  },
  {
    slug: "festa-delle-fate",
    title: "La magia delle fate",
    ageRange: "3-4",
    place: "All'aperto",
    emoji: "🧚",
    short: "Cinque fate del bosco hanno perso i loro oggetti: aiutiamole a ritrovarli.",
  },
  // 5-7 anni
  {
    slug: "il-regno-delle-principesse",
    title: "Il regno delle principesse",
    ageRange: "5-7",
    place: "Casa",
    emoji: "👑",
    short: "Scintilla il draghetto dispettoso ha rubato le 6 gemme della Corona Reale.",
  },
  {
    slug: "missione-spia",
    title: "Missione spia",
    ageRange: "5-7",
    place: "Casa",
    emoji: "🕶️",
    short: "Recupera i 6 dossier segreti rubati dal Professor Misterio.",
  },
  {
    slug: "pirati-del-tesoro",
    title: "Pirati del tesoro",
    ageRange: "5-7",
    place: "All'aperto",
    emoji: "🏴‍☠️",
    short: "Ricomponi la mappa del Capitano e trova il forziere.",
  },
  {
    slug: "dinosauri-in-azione",
    title: "Dinosauri in azione",
    ageRange: "5-7",
    place: "All'aperto",
    emoji: "🦕",
    short: "Ptero il Combinaguai ha rubato le uova: riportale al nido!",
  },
  // 8-10 anni
  {
    slug: "escape-room",
    title: "Escape Room",
    ageRange: "8-10",
    place: "Casa",
    emoji: "🔐",
    short: "6 livelli da sbloccare per battere il Computer Malefico.",
  },
  {
    slug: "scienziati-pazzi",
    title: "Scienziati pazzi",
    ageRange: "8-10",
    place: "Casa",
    emoji: "🧪",
    short: "Recupera le formule segrete mescolate dal Professor Caos.",
  },
  {
    slug: "detective-in-azione",
    title: "Detective in azione",
    ageRange: "8-10",
    place: "All'aperto",
    emoji: "🕵️",
    short: "Un caso da risolvere con indizi, deduzioni e codici.",
  },
  {
    slug: "agenti-segreti",
    title: "Agenti segreti",
    ageRange: "8-10",
    place: "All'aperto",
    emoji: "🔭",
    short: "Missione classificata: recupera i file e smaschera la Talpa.",
  },
  // 11+ anni
  {
    slug: "mystery-party",
    title: "Mystery Party",
    ageRange: "11+",
    place: "Casa",
    emoji: "🔎",
    short: "Il Ladro Misterioso ha nascosto il tesoro della festa: segui i 10 indizi e trovalo!",
  },
  {
    slug: "laboratorio-segreto",
    title: "Laboratorio segreto",
    ageRange: "11+",
    place: "Casa",
    emoji: "🧫",
    short: "Il Dottor X ha rubato la Formula Z-9: risolvi gli enigmi e scopri il codice della cassaforte.",
  },
  {
    slug: "incantesimo-perduto",
    title: "L'incantesimo perduto",
    ageRange: "11+",
    place: "All'aperto",
    emoji: "🪄",
    short: "La strega Morgana ha rubato il Libro degli Incantesimi: risolvi gli enigmi e ritrovalo.",
  },
  {
    slug: "sopravvivenza-nel-bosco",
    title: "Sopravvivenza nel bosco",
    ageRange: "11+",
    place: "All'aperto",
    emoji: "🌲",
    short: "Orsi contro Volpi: risolvi gli enigmi del ranger e trova il campo base.",
  },
];

/**
 * Edizioni speciali/stagionali: fuori dalla griglia "16 kit per età" (sono
 * pensate per grandi e piccoli insieme, non per una singola fascia d'età),
 * quindi tenute in un elenco separato da `packages` invece che dentro di
 * esso, per non comparire nella griglia del catalogo o nei pack età/completo.
 */
/**
 * Fine della stagione delle feste: dal 7 gennaio 2027 (ora italiana) i banner
 * di Natale e Befana in home spariscono da soli. Le pagine dei kit restano
 * raggiungibili. Per la prossima stagione basta spostare questa data.
 */
export const FESTE_FINE = new Date("2027-01-07T00:00:00+01:00");
export const isStagioneFeste = (now: Date = new Date()) => now < FESTE_FINE;

export const specialPackages: Package[] = [
  {
    slug: "caccia-al-regalo-di-natale",
    title: "Caccia al regalo di Natale",
    ageRange: "Tutte le età",
    place: "Casa",
    emoji: "🎄",
    short: "Due squadre, Renne contro Elfi: grandi e piccoli insieme, a caccia del regalo di Natale.",
  },
  {
    slug: "caccia-alla-calza-della-befana",
    title: "Caccia alla calza della Befana",
    ageRange: "Tutte le età",
    place: "Casa",
    emoji: "🧙",
    short: "Due squadre, Scope contro Calze: grandi e piccoli insieme, a caccia della calza dell'Epifania.",
  },
];

export const getPackage = (slug: string) =>
  packages.find((p) => p.slug === slug) ?? specialPackages.find((p) => p.slug === slug);
export const packagesByAge = (age: string) => packages.filter((p) => p.ageRange === age);

/**
 * Copertina reale del kit: la prima pagina del suo PDF, rasterizzata ad alta
 * risoluzione da Google Drive e salvata in public/images/covers/<slug>.png
 * (un file per ciascuno dei 16 kit, più le edizioni speciali). Rigenerarla
 * con pdf2image se il PDF cambia.
 */
export const getKitCover = (slug: string) => `/images/covers/${slug}.png`;
/** Ventaglio di 3 pagine del PDF (copertina, mappa o indizi, diploma), PNG trasparente. */
const FAN_ALIASES: Record<string, string> = {
  "caccia-al-regalo-di-natale": "natale",
  "caccia-alla-calza-della-befana": "befana",
};
export const getKitFan = (slug: string) => `/images/kit/${FAN_ALIASES[slug] ?? slug}-ventaglio.png`;

// ── Offerta ────────────────────────────────────────────────────────────────

export type OfferId = "singolo" | "eta" | "completo" | "natale" | "befana" | "feste" | "libro" | "libri-eta";

export type Offer = {
  id: OfferId;
  name: string;
  tagline: string;
  badge?: string;
  featured?: boolean;
  price: number;
  /** Prezzo di confronto reale: somma dei kit singoli inclusi. */
  compareAt?: number;
  compareLabel?: string;
  perUnit?: string;
  description: string;
  includes: string[];
  bonus?: string[];
  cta: string;
};

const SINGLE = 9.9;
/** Prezzo di una singola edizione speciale/stagionale (Natale, Epifania, ...). */
const SPECIAL_SINGLE = 11.9;

export const offers: Offer[] = [
  {
    id: "singolo",
    name: "Kit Singolo",
    tagline: "Salva la Festa",
    price: SINGLE,
    description: "Per chi ha già le idee chiare sul tema e cerca una soluzione rapida.",
    includes: [
      "1 caccia al tesoro completa in PDF",
      "A scelta tra tutti i 16 temi",
      "Diplomi finali inclusi",
    ],
    cta: "Scegli il tuo Kit",
  },
  {
    id: "eta",
    name: "Pack Età 4-in-1",
    tagline: "Zero Imprevisti: Casa + Giardino",
    badge: "Il più scelto",
    featured: true,
    price: 18.9,
    compareAt: SINGLE * 4,
    compareLabel: "4 kit acquistati singolarmente",
    perUnit: "4,73 € a caccia invece di 9,90 €",
    description: "La tranquillità assoluta per la fascia d'età del tuo bambino, a prova di meteo.",
    includes: [
      "Tutti e 4 i kit PDF dell'età scelta",
      "2 avventure per la casa + 2 per parco o giardino",
    ],
    cta: "Sblocca i 4 Kit Età",
  },
  {
    id: "completo",
    name: "Cofanetto Completo",
    tagline: `${brand.name} VIP Pass`,
    badge: "Miglior valore",
    price: 35.9,
    compareAt: SINGLE * 16,
    compareLabel: "16 kit acquistati singolarmente",
    perUnit: "Meno di 2,25 € a kit",
    description:
      "Per famiglie con più figli, educatori, o per essere coperti per tutte le feste future.",
    includes: [
      "Tutti i 16 kit PDF, dai 3 agli 11+ anni",
      "Avventure per la casa e per l'aperto in ogni fascia d'età",
      "Nessuna scelta richiesta: un unico archivio",
    ],
    cta: "Prendi Tutti i 16 Kit",
  },
];

/**
 * Offerte stagionali/speciali: NON dentro `offers`, apposta, perché
 * Pricing.tsx mostra ogni voce di `offers` come card nella sezione
 * "Scegli il tuo pacchetto" — un'edizione speciale ha una sua pagina
 * dedicata invece di comparire lì in mezzo a singolo/età/completo.
 */
export const specialOffers: Offer[] = [
  {
    id: "natale",
    name: "Caccia al regalo di Natale",
    tagline: "Sfida di Natale in famiglia, dopo il pranzo",
    badge: "Edizione di Natale 🎄",
    price: SPECIAL_SINGLE,
    description:
      "Due squadre, grandi e piccoli insieme: Renne contro Elfi, a caccia del regalo di Natale nascosto in casa.",
    includes: [
      "La caccia al regalo di Natale completa in PDF",
      "2 percorsi completi: squadra Renne e squadra Elfi",
      "Diploma dei Campioni di Natale incluso",
    ],
    cta: "Scegli la Caccia di Natale",
  },
  {
    id: "befana",
    name: "Caccia alla calza della Befana",
    tagline: "Sfida dell'Epifania in famiglia",
    badge: "Edizione dell'Epifania 🧦",
    price: SPECIAL_SINGLE,
    description:
      "Due squadre, grandi e piccoli insieme: Scope contro Calze, a caccia della calza dei dolci nascosta in casa.",
    includes: [
      "La caccia alla calza della Befana completa in PDF",
      "2 percorsi completi: squadra Scope e squadra Calze",
      "Diploma dei Carboni dolci incluso",
    ],
    cta: "Scegli la Caccia della Befana",
  },
  {
    id: "feste",
    name: "Edizioni Festive",
    tagline: "Natale + Epifania, un'avventura a testa",
    badge: "Le due insieme, risparmi",
    featured: true,
    price: 17.9,
    compareAt: SPECIAL_SINGLE * 2,
    compareLabel: "le 2 edizioni acquistate singolarmente",
    description:
      "Non scegliere: prendi entrambe le sfide in famiglia, da Natale fino alla Befana.",
    includes: [
      "Caccia al regalo di Natale (Renne contro Elfi)",
      "Caccia alla calza della Befana (Scope contro Calze)",
      "4 percorsi completi in tutto, diplomi inclusi",
    ],
    cta: "Prendi Entrambe le Edizioni",
  },
];

// ── Libri dei giochi "per quando fuori piove" ──────────────────────────────
// Un libro di 32 pagine (giochi, labirinti, disegni da colorare, diploma) per
// ognuno dei 16 temi: stesso slug del kit. Si comprano da soli (pagina
// /libri-gioco) o come aggiunta al kit su /ordine. I PDF sono in
// public/downloads/<token>.pdf, token in src/data/book-files.json (solo server).

export const BOOK_PRICE = 5;
export const BOOK_PACK_PRICE = 15;

export type Book = { slug: string; title: string; ageRange: string; emoji: string; tagline: string };

/** Titoli dei libri diversi da quelli del kit dello stesso tema. */
const BOOK_TITLES: Record<string, string> = {
  "animali-del-bosco": "Animali nel bosco",
  "festa-delle-fate": "La magia delle fate",
};

/** Sottotitolo della copertina di ogni libro. */
const BOOK_TAGLINES: Record<string, string> = {
  "cuccioli-da-trovare": "Giochi, labirinti e disegni da colorare con Birillo, Micio e gli altri cuccioli",
  "trenino-scomparso": "Giochi, labirinti e disegni da colorare con la Locomotiva e i quattro vagoni",
  "animali-del-bosco": "Giochi, labirinti e disegni da colorare con il Gufo, l'Orsetto e gli amici del bosco",
  "festa-delle-fate": "Giochi, labirinti e disegni da colorare con le cinque fate del bosco",
  "il-regno-delle-principesse": "Giochi, labirinti e disegni da colorare con la Principessa e Scintilla",
  "missione-spia": "Giochi, labirinti e disegni da colorare con il Professor Misterio",
  "pirati-del-tesoro": "Giochi, labirinti e disegni da colorare con il Capitano Baffone",
  "dinosauri-in-azione": "Giochi, labirinti e disegni da colorare con Ptero il Combinaguai",
  "escape-room": "Enigmi, codici e prove di logica: sfuggi al Computer Malefico",
  "scienziati-pazzi": "Esperimenti, formule ed enigmi con il Professor Caos",
  "detective-in-azione": "Indizi, alibi e misteri: smaschera il Fantasma del parco",
  "agenti-segreti": "Codici, enigmi e missioni: smaschera la Talpa e apri la cassaforte",
  "mystery-party": "Codici, logica ed enigmi: smaschera il Ladro Misterioso",
  "laboratorio-segreto": "Codici, logica ed enigmi: scopri la combinazione della cassaforte",
  "incantesimo-perduto": "Magie, enigmi e incantesimi: recupera il Libro degli Incantesimi",
  "sopravvivenza-nel-bosco": "Enigmi, mappe e prove di orientamento: trova il campo base",
};

export const books: Book[] = packages.map((p) => ({
  slug: p.slug,
  title: BOOK_TITLES[p.slug] ?? p.title,
  ageRange: p.ageRange,
  emoji: p.emoji,
  tagline: BOOK_TAGLINES[p.slug] ?? "Giochi, enigmi e disegni da colorare",
}));
export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const booksByAge = (age: string) => books.filter((b) => b.ageRange === age);
/** Copertina del libro: la prima pagina del PDF, in public/images/libri/. */
export const getBookCover = (slug: string) => `/images/libri/${slug}.jpg`;

export const bookOffers: Offer[] = [
  {
    id: "libro",
    name: "Libro dei giochi",
    tagline: "Per quando fuori piove",
    price: BOOK_PRICE,
    description: "32 pagine di giochi, labirinti e disegni da colorare, con il diploma finale.",
    includes: [
      "1 libro dei giochi in PDF, 32 pagine",
      "Giochi, labirinti e disegni da colorare",
      "Soluzioni e diploma finale inclusi",
    ],
    cta: "Scegli il libro",
  },
  {
    id: "libri-eta",
    name: "Pack Libri dei giochi 4-in-1",
    tagline: "Per quando fuori piove",
    price: BOOK_PACK_PRICE,
    compareAt: BOOK_PRICE * 4,
    compareLabel: "4 libri acquistati singolarmente",
    description: "Tutti e 4 i libri dei giochi della fascia d'età scelta.",
    includes: ["4 libri dei giochi in PDF, 32 pagine ciascuno", "Soluzioni e diplomi inclusi"],
    cta: "Prendi i 4 libri",
  },
];

export const getOffer = (id: string) =>
  offers.find((o) => o.id === id) ??
  specialOffers.find((o) => o.id === id) ??
  bookOffers.find((o) => o.id === id);

/**
 * Aggiunta dei libri al kit su /ordine: solo per il Kit Singolo (il libro dello
 * stesso tema) e per il Pack Età (i 4 libri della stessa età). null = nessuna aggiunta.
 */
export function bookAddon(offer: Offer): { price: number } | null {
  if (offer.id === "singolo") return { price: BOOK_PRICE };
  if (offer.id === "eta") return { price: BOOK_PACK_PRICE };
  return null;
}

/** Libri compresi nell'ordine. Condivisa da /ordine, checkout e webhook. */
export function resolveBooks(
  offer: Offer,
  tema: string | undefined,
  eta: string | undefined,
  withAddon: boolean,
): Book[] {
  const one = () => {
    const b = tema ? getBook(tema) : undefined;
    return b ? [b] : [];
  };
  const byAge = () => (ageGroups.some((g) => g.value === eta) ? booksByAge(eta!) : []);
  if (offer.id === "libro") return one();
  if (offer.id === "libri-eta") return byAge();
  if (withAddon && offer.id === "singolo") return one();
  if (withAddon && offer.id === "eta") return byAge();
  return [];
}

/** Totale dell'ordine: prezzo dell'offerta più l'eventuale aggiunta dei libri. */
export function orderTotal(offer: Offer, withAddon: boolean): number {
  const addon = withAddon ? bookAddon(offer) : null;
  return Math.round((offer.price + (addon?.price ?? 0)) * 100) / 100;
}
// Spazio non-interrompibile prima di "€": evita che il simbolo vada a capo da
// solo quando il testo (es. dentro un bottone stretto) si spezza su più righe.
export const euro = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

/**
 * Resolves which kits a given offer selection corresponds to. Shared between
 * the checkout-session creation and the Stripe webhook so the two can never
 * disagree about what was actually purchased.
 */
export function resolveKits(offer: Offer, tema: string | undefined, eta: string | undefined) {
  // I libri dei giochi non comprendono kit: li risolve resolveBooks.
  if (offer.id === "libro" || offer.id === "libri-eta") return [];
  if (offer.id === "completo") return packages;
  if (offer.id === "eta") {
    const age = ageGroups.find((g) => g.value === eta);
    return age ? packagesByAge(age.value) : [];
  }
  if (offer.id === "natale") {
    const kit = getPackage("caccia-al-regalo-di-natale");
    return kit ? [kit] : [];
  }
  if (offer.id === "befana") {
    const kit = getPackage("caccia-alla-calza-della-befana");
    return kit ? [kit] : [];
  }
  if (offer.id === "feste") {
    return specialPackages.filter((p) =>
      ["caccia-al-regalo-di-natale", "caccia-alla-calza-della-befana"].includes(p.slug),
    );
  }
  const single = tema ? getPackage(tema) : undefined;
  return single ? [single] : [];
}

// ── Recensioni ─────────────────────────────────────────────────────────────
// Inserisci qui SOLO recensioni vere di clienti reali (con il loro consenso).
// Finché l'elenco è vuoto la sezione non viene mostrata.
// `photo` è facoltativa: una foto inviata dal cliente, es. "/images/recensioni/elena.jpg".

export type Review = { name: string; role?: string; text: string; photo?: string };

export const reviews: Review[] = [];

// ── Foto lifestyle ─────────────────────────────────────────────────────────
// Quando hai le foto, salvale in public/images/foto/ e scrivi qui il percorso
// (es. "/images/foto/stress.jpg"). Finché il valore è null viene mostrata
// un'illustrazione al posto della foto.

export const photos: Record<"stress" | "gioia" | "passo1" | "passo2" | "passo3", string | null> = {
  stress: "/images/foto/stress.jpg", // illustrazione: genitore travolto dal caos a tarda notte
  gioia: "/images/foto/gioia.jpg", // genitore rilassato in poltrona, bambini in festa sullo sfondo
  passo1: "/images/foto/passo1.jpg", // scarica il kit: PDF che arriva sul telefono
  passo2: "/images/foto/passo2.jpg", // stampa e ritaglia: forbici, stampante, diploma
  passo3: "/images/foto/passo3.jpg", // nascondi gli indizi e parti: bambini alla caccia
};

// ── FAQ ────────────────────────────────────────────────────────────────────

export const faqs = [
  {
    q: "Come e quando ricevo i file?",
    a: "Subito dopo il pagamento ricevi un'email con il link per scaricare i PDF. Puoi salvarli e ristamparli tutte le volte che vuoi.",
  },
  {
    q: "Come si stampano i kit?",
    a: "Sono PDF in formato A4 standard, pensati per qualsiasi normale stampante di casa. Se non hai la stampante, basta una copisteria.",
  },
  {
    q: "Cosa serve oltre al PDF?",
    a: "Un paio di forbici, una penna per i nomi sui diplomi e qualche caramella o piccolo premio come tesoro finale. Alcuni kit chiedono in più cose che di solito sono già in casa: nastri colorati per i 3-4 anni, pennarelli per i giochi da colorare dagli 8 anni in su. L'elenco preciso è nella pagina di ogni kit.",
  },
  {
    q: "Quanti bambini possono giocare?",
    a: "Da 2 fino a un gruppo numeroso. Fino ai 7 anni si gioca tutti insieme, senza gare: nessuno perde e alla fine ogni bambino riceve il suo diploma. Dagli 8 anni ci si divide in due squadre che risolvono gli stessi enigmi in parallelo, con un diploma per squadra.",
  },
  {
    q: "E se piove?",
    a: "Con il Pack Età 4-in-1 o il Cofanetto Completo hai già le avventure per la casa pronte: sposti tutto in salotto in 5 minuti.",
  },
  {
    q: "Come funziona per i rimborsi e l'assistenza?",
    a: "Trattandosi di file digitali scaricabili all'istante, non è previsto il rimborso dopo il download. Per qualsiasi difficoltà con la stampa o con i file compila il form nella sezione contatti: ti rispondiamo via email per aiutarti a far riuscire la festa.",
  },
];
