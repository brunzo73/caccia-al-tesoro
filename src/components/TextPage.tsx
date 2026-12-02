import { brand } from "@/data/packages";

export function TextPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <div className="card-fun mt-5 space-y-3 p-5 text-muted-foreground">
        <p>
          Testo segnaposto. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <p>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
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
