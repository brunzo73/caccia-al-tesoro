// Articoli del blog: un oggetto per articolo. Il contenuto vero e proprio (il
// corpo dell'articolo) vive in un componente separato sotto src/content/blog/,
// referenziato qui tramite `Content` — così questo file resta leggero e la
// lista è facile da scorrere.

import type { ComponentType } from "react";
import { CacciaAlTesoroInCasa } from "@/content/blog/caccia-al-tesoro-in-casa";
import { GiochiCompleanno5AnniSenzaAnimatore } from "@/content/blog/giochi-compleanno-5-anni-senza-animatore";
import { FestaATemaPiratiBambini } from "@/content/blog/festa-a-tema-pirati-bambini";

export type BlogPost = {
  slug: string;
  title: string;
  /** Mostrata nei meta tag e nella card dell'elenco articoli. */
  description: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  readingMinutes: number;
  /** Corpo dell'articolo, come componente React. */
  Content: ComponentType;
};

export const posts: BlogPost[] = [
  {
    slug: "caccia-al-tesoro-in-casa-per-bambini",
    title: "Caccia al tesoro in casa per bambini: la guida pratica (con idee pronte)",
    description:
      "Quanti indizi servono, dove nasconderli e come evitare gli errori più comuni: la guida per organizzare una caccia al tesoro in casa senza impazzire.",
    publishedAt: "2026-11-23",
    readingMinutes: 6,
    Content: CacciaAlTesoroInCasa,
  },
  {
    slug: "giochi-compleanno-5-anni-senza-animatore",
    title: "Giochi per una festa di compleanno da 5 anni senza animatore",
    description:
      "A 5 anni i bambini seguono le regole al volo e amano le storie: ecco i giochi di gruppo che funzionano davvero per un compleanno senza animatore, con tempi ed errori da evitare.",
    publishedAt: "2026-12-01",
    readingMinutes: 6,
    Content: GiochiCompleanno5AnniSenzaAnimatore,
  },
  {
    slug: "festa-a-tema-pirati-bambini",
    title: "Festa a tema pirati per bambini: idee, giochi e un tesoro vero da trovare",
    description:
      "Travestimenti in tre minuti, come invecchiare una mappa del tesoro e 5 giochi a tema pirati che funzionano davvero: la guida per una festa di compleanno indimenticabile.",
    publishedAt: "2026-12-11",
    readingMinutes: 6,
    Content: FestaATemaPiratiBambini,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
