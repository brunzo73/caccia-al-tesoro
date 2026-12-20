/**
 * Contenuti delle pagine prodotto dei singoli kit (/kit/<slug>).
 * Un kit ha la sua pagina solo se compare qui: il catalogo mostra il link
 * "Guarda cosa contiene" solo per questi slug.
 */
export type KitDetail = {
  /** Due-tre frasi sulla storia, prese dal PDF. */
  story: string;
  pages: number;
  /** Cosa c'è nel PDF, in ordine. */
  contents: string[];
  /** Tre anteprime in public/images/kit (indizi e nascondigli sfocati). */
  gallery: { src: string; caption: string; wide?: boolean }[];
};

export const kitDetails: Record<string, KitDetail> = {
  "il-regno-delle-principesse": {
    story:
      "Scintilla è il draghetto più dispettoso del Regno delle Rose: ha rubato le 6 gemme della Corona Reale e le ha nascoste in giro per casa! Senza le gemme la corona perde il suo splendore. Solo i Custodi Reali possono recuperarle, superando una prova reale per ogni indizio.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia di Scintilla in 6 capitoli da leggere ad alta voce",
      "6 prove reali per i bambini, una per capitolo",
      "La mappa del tesoro in 6 pezzi da ritagliare e ricomporre",
      "Il diploma di Custode Reale da consegnare a ogni bambino",
    ],
    gallery: [
      { src: "/images/kit/il-regno-delle-principesse-tappa.jpg", caption: "Due capitoli (indizi nascosti)" },
      { src: "/images/kit/il-regno-delle-principesse-mappa.jpg", caption: "La mappa da ricomporre", wide: true },
      { src: "/images/kit/il-regno-delle-principesse-diploma.jpg", caption: "Il diploma di Custode Reale" },
    ],
  },
};

export const getKitDetail = (slug: string) => kitDetails[slug];
