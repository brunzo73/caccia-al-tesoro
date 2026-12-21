// Dati strutturati (JSON-LD) per Google e per i motori di risposta AI.
// I prezzi arrivano sempre da src/data/packages.ts: cambiando lì il prezzo,
// cambia anche qui.

import { isValidElement, type ReactNode } from "react";
import { brand, type Offer } from "@/data/packages";

export const SITE_URL = "https://misteroinfesta.it";

/** Profili social ufficiali (usati in Organization.sameAs). */
export const SOCIAL_PROFILES = [
  "https://www.facebook.com/misteroinfesta/",
  "https://www.instagram.com/misteroinfesta/",
];

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

/** Script <script type="application/ld+json"> da mettere in head().scripts. */
export const jsonLd = (data: Record<string, unknown>) => ({
  type: "application/ld+json",
  // "<" escapato: impedisce di chiudere lo script da dentro una stringa.
  children: JSON.stringify(data).replace(/</g, "\\u003c"),
});

export const organizationLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    url: SITE_URL,
    logo: absoluteUrl("/images/logo-misteroinfesta-stacked.png"),
    email: "info@misteroinfesta.it",
    sameAs: SOCIAL_PROFILES,
  });

/** Testo semplice da un contenuto React (le risposte FAQ a volte hanno grassetti o link). */
export function nodeToText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeToText(node.props.children);
  return "";
}

export const faqLd = (items: { q: string; a: ReactNode }[]) =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: nodeToText(f.a).replace(/\s+/g, " ").trim() },
    })),
  });

export const productLd = (p: {
  name: string;
  description: string;
  path: string;
  image: string | string[];
  price: number;
  sku: string;
}) =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: (Array.isArray(p.image) ? p.image : [p.image]).map(absoluteUrl),
    sku: p.sku,
    brand: { "@type": "Brand", name: brand.name },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(p.path),
      price: p.price.toFixed(2),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#organization` },
    },
  });

export const offerProductLd = (offer: Offer, path: string, image: string | string[]) =>
  productLd({ name: offer.name, description: offer.description, path, image, price: offer.price, sku: offer.id });

export const articleLd = (a: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string | undefined;
  image?: string | undefined;
}) =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    mainEntityOfPage: absoluteUrl(a.path),
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    ...(a.image ? { image: [absoluteUrl(a.image)] } : {}),
    author: { "@type": "Organization", name: brand.name, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "it-IT",
  });
