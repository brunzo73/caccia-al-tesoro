import type { ReactNode } from "react";
import { brand } from "@/data/packages";

/**
 * Pagina di testo legale (Privacy, Termini, Contatti). `children` è il
 * contenuto vero e proprio (titoli, paragrafi, liste): ogni pagina lo passa
 * da sé, qui c'è solo il titolo e il contenitore grafico in comune.
 */
export function TextPage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <div className="card-fun mt-5 space-y-4 p-6 text-muted-foreground [&_a]:font-bold [&_a]:text-foreground [&_a]:underline [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-foreground [&_h2:first-child]:mt-0 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground [&_ul]:space-y-1">
        {children ?? (
          <>
            <p>
              Testo segnaposto. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export const textHead = (title: string, description: string) => () => ({
  meta: [
    { title: `${title} | ${brand.name}` },
    { name: "description", content: `${description} — ${brand.name}, cacce al tesoro in PDF.` },
    { property: "og:title", content: `${title} | ${brand.name}` },
    { property: "og:description", content: `${description} — ${brand.name}, cacce al tesoro in PDF.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
