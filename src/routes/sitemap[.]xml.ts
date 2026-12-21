import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { getKitDetail } from "@/data/kit-details";
import { ageGroups, packages } from "@/data/packages";
import { SITE_URL } from "@/lib/seo";

/**
 * Sitemap generata da sola a ogni richiesta:
 * - pagine fisse: ogni file in src/routes (una nuova pagina entra senza toccare
 *   questo file), escluse quelle in EXCLUDED;
 * - pagine età, pagine dei kit e articoli del blog: dai dati del sito.
 */

// Pagine da non indicizzare (checkout e conferma d'ordine) e file tecnici.
const EXCLUDED = new Set(["/ordine", "/conferma", "/sitemap.xml"]);

const routeFiles = Object.keys(import.meta.glob("./**/*.{ts,tsx}"));

function staticPaths() {
  const paths = new Set<string>();
  for (const file of routeFiles) {
    const name = file.replace(/^\.\//, "").replace(/\.(ts|tsx)$/, "");
    // __root, cartella api e route dinamiche ($slug): fuori.
    if (name.startsWith("__") || name.startsWith("api/") || name.includes("$")) continue;
    const path = `/${name.replace(/\[\.\]/g, ".").replace(/(^|\/)index$/, "")}`.replace(/(.)\/$/, "$1");
    if (!EXCLUDED.has(path)) paths.add(path);
  }
  return [...paths];
}

type Entry = { loc: string; lastmod?: string | undefined };

function entries(): Entry[] {
  const list: Entry[] = staticPaths().map((p) => ({ loc: p }));
  for (const age of ageGroups) list.push({ loc: `/catalogo?eta=${encodeURIComponent(age.value)}` });
  for (const kit of packages) if (getKitDetail(kit.slug)) list.push({ loc: `/kit/${kit.slug}` });
  for (const post of posts) list.push({ loc: `/blog/${post.slug}`, lastmod: post.updatedAt ?? post.publishedAt });

  const newestPost = posts.map((p) => p.updatedAt ?? p.publishedAt).sort().at(-1);
  return list
    .map((e) => (e.loc === "/blog" ? { ...e, lastmod: newestPost } : e))
    .sort((a, b) => (a.loc === "/" ? -1 : b.loc === "/" ? 1 : a.loc.localeCompare(b.loc)));
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildSitemap() {
  const urls = entries()
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(`${SITE_URL}${e.loc === "/" ? "/" : e.loc}`)}</loc>${
          e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ""
        }\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
