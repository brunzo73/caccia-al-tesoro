import { createFileRoute, Link } from "@tanstack/react-router";
import { getOrderEmail } from "@/lib/order-confirmation.functions";
import { brand } from "@/data/packages";

type Search = { session_id?: string | undefined };

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

export const Route = createFileRoute("/conferma")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    session_id: str(s["session_id"]),
  }),
  loader: async ({ location }) => {
    const sessionId = (location.search as Search).session_id;
    if (!sessionId) return { email: null };
    // Risultato serializzabile (solo stringa | null): ok in un loader, a
    // differenza del componente React del blog che non si poteva serializzare.
    return getOrderEmail({ data: { sessionId } });
  },
  head: () => ({
    meta: [
      { title: `Ordine confermato | ${brand.name}` },
      { name: "description", content: "Conferma dell'ordine della caccia al tesoro." },
      { property: "og:title", content: `Ordine confermato | ${brand.name}` },
      { property: "og:description", content: "Conferma dell'ordine della caccia al tesoro." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Conferma,
});

function Conferma() {
  const { email } = Route.useLoaderData();

  return (
    <div className="px-4 py-10">
      <div className="card-fun mx-auto max-w-md p-8 text-center">
        <div className="text-6xl">🎉</div>
        <h1 className="mt-3 text-3xl font-extrabold text-primary">Grazie!</h1>
        <p className="mt-2 text-muted-foreground">
          {email ? (
            <>
              Il pagamento è andato a buon fine. Riceverai a breve un'email con i tuoi PDF e il
              disegno da colorare in regalo all'indirizzo <span className="font-bold text-foreground">{email}</span>.
            </>
          ) : (
            "Il pagamento è andato a buon fine. Riceverai a breve un'email con i tuoi PDF e il disegno da colorare in regalo."
          )}
        </p>
        <Link to="/" className="btn mt-5 bg-secondary text-secondary-foreground">
          Torna alla home
        </Link>
      </div>
    </div>
  );
}
