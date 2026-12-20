import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  ageGroups,
  brand,
  euro,
  getKitCover,
  getKitFan,
  getOffer,
  packages,
  packagesByAge,
  specialPackages,
} from "@/data/packages";
import { getKitDetail } from "@/data/kit-details";

type Search = { eta?: string | undefined };

export const Route = createFileRoute("/catalogo")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const age = ageGroups.find((group) => group.value === search["eta"]);
    return age ? { eta: age.value } : {};
  },
  head: ({ match }) => {
    const age = ageGroups.find((group) => group.value === match.search.eta);
    const title = `${age ? `Cacce al tesoro ${age.label}` : "Tutti i kit per età"} | ${brand.name}`;
    const description = age
      ? `Le 4 cacce al tesoro in PDF per bambini di ${age.label}: due avventure in casa e due all'aperto, pronte da stampare.`
      : "Scegli tra 16 cacce al tesoro in PDF per bambini dai 3 agli 11+ anni, per la casa e per l'aperto.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Catalogo,
});

function Catalogo() {
  const { eta } = Route.useSearch();
  const age = ageGroups.find((group) => group.value === eta);
  const kits = age ? packagesByAge(age.value) : packages;
  const single = getOffer("singolo");
  const agePack = getOffer("eta");
  const feste = getOffer("feste");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <Link to="/" className="text-sm font-bold text-primary hover:underline">← Home</Link>
      <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
        Cacce al tesoro {age ? `per ${age.label}` : "per bambini"}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {age ? "4 avventure pronte da stampare: 2 per la casa e 2 per l’aperto." : "16 kit PDF, divisi per età. Scegli l’avventura per la tua festa."}
      </p>

      <nav aria-label="Fasce d’età" className="mt-6 flex flex-wrap gap-2">
        <Button asChild variant={age ? "outline" : "default"}>
          <Link to="/catalogo" search={{}} aria-current={age ? undefined : "page"}>Tutte le età</Link>
        </Button>
        {ageGroups.map((group) => (
          <Button key={group.value} asChild variant={eta === group.value ? "default" : "outline"}>
            <Link to="/catalogo" search={{ eta: group.value }} aria-current={eta === group.value ? "page" : undefined}>
              {group.label}
            </Link>
          </Button>
        ))}
      </nav>

      <ul aria-label="Kit disponibili" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kits.map((kit) => {
          return (
            <li key={kit.slug} className="flex flex-col rounded-lg border border-input bg-muted p-5">
              {(() => {
                const fan = (
                  <img
                    src={getKitFan(kit.slug)}
                    alt={`Copertina e pagine interne del kit ${kit.title}`}
                    width={973}
                    height={598}
                    loading="lazy"
                    className="mx-auto h-auto max-h-44 w-full object-contain"
                  />
                );
                return getKitDetail(kit.slug) ? (
                  <Link to="/kit/$slug" params={{ slug: kit.slug }} className="block transition-transform hover:-translate-y-0.5">
                    {fan}
                  </Link>
                ) : (
                  fan
                );
              })()}
              <p className="mt-4 text-xs font-bold text-muted-foreground">{kit.ageRange} anni · {kit.place}</p>
              <h2 className="mt-2 text-xl font-extrabold">
                {getKitDetail(kit.slug) ? (
                  <Link to="/kit/$slug" params={{ slug: kit.slug }} className="hover:text-primary">
                    {kit.title}
                  </Link>
                ) : (
                  kit.title
                )}
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{kit.short}</p>
              {getKitDetail(kit.slug) && (
                <Link
                  to="/kit/$slug"
                  params={{ slug: kit.slug }}
                  className="mt-3 text-sm font-bold text-primary hover:underline"
                >
                  Guarda cosa contiene →
                </Link>
              )}
              {single && (
                <Button asChild className="mt-5 h-auto whitespace-normal py-3 font-bold">
                  <Link to="/ordine" search={{ offerta: "singolo", tema: kit.slug }}>
                    Scegli il kit · {euro(single.price)}
                  </Link>
                </Button>
              )}
            </li>
          );
        })}
      </ul>

      {age && agePack && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-input pt-6">
          <div>
            <h2 className="text-2xl font-extrabold">Tutti i 4 kit · {age.label}</h2>
            <p className="mt-1 text-muted-foreground">{agePack.name} · {euro(agePack.price)}</p>
          </div>
          <Button asChild className="btn h-auto whitespace-normal bg-primary py-3 font-extrabold text-primary-foreground">
            <Link to="/ordine" search={{ offerta: "eta", eta: age.value }}>Scegli il Pack Età</Link>
          </Button>
        </div>
      )}

      {specialPackages.length > 0 && (
        <div className="mt-10 border-t border-input pt-8">
          <h2 className="text-2xl font-extrabold">Edizioni speciali</h2>
          <p className="mt-1 text-muted-foreground">
            Per grandi e piccoli insieme, pensate per un'occasione precisa.
          </p>
          <ul aria-label="Edizioni speciali" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {specialPackages.map((kit) => {
              const isNatale = kit.slug === "caccia-al-regalo-di-natale";
              const offer = getOffer(isNatale ? "natale" : "befana");
              return (
                <li key={kit.slug} className="flex flex-col rounded-lg border border-input bg-muted p-5">
                  <img
                    src={getKitFan(kit.slug)}
                    alt={`Copertina e pagine interne del kit ${kit.title}`}
                    width={973}
                    height={598}
                    loading="lazy"
                    className="mx-auto h-auto max-h-44 w-full object-contain"
                  />
                  <p className="mt-4 text-xs font-bold text-muted-foreground">{kit.ageRange} · {kit.place}</p>
                  <h3 className="mt-2 text-xl font-extrabold">{kit.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{kit.short}</p>
                  {offer && (
                    <Button asChild className="mt-5 h-auto whitespace-normal py-3 font-bold">
                      {isNatale ? (
                        <Link to="/caccia-al-regalo-di-natale">Scopri · {euro(offer.price)}</Link>
                      ) : (
                        <Link to="/caccia-alla-calza-della-befana">Scopri · {euro(offer.price)}</Link>
                      )}
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>

          {feste && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-lg border border-input bg-[#1b5e3a] p-5 text-white">
              <div>
                <h3 className="text-lg font-extrabold">🎁 {feste.name}</h3>
                <p className="mt-1 text-sm text-white/80">
                  {euro(feste.price)}{" "}
                  <span className="text-white/50 line-through">{euro(feste.compareAt!)}</span> ·{" "}
                  {feste.tagline}
                </p>
              </div>
              <Button asChild className="h-auto whitespace-normal bg-primary py-3 font-extrabold text-primary-foreground">
                <Link to="/edizioni-festive">Scopri il bundle</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}