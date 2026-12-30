import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/**
 * Menu del sito con i due prodotti separati: le cacce al tesoro (per feste e
 * compleanni) e i libri dei giochi (per quando fuori piove). Su computer due
 * tendine, su telefono un pannello che si apre dal pulsante "Menu".
 */

type Item = { label: string; to: string; hash?: string; pageFaq?: boolean };
type Group = { title: string; subtitle: string; emoji: string; to: string; items: Item[] };

const GROUPS: Group[] = [
  {
    title: "Cacce al tesoro",
    subtitle: "Per feste e compleanni, dai 3 agli 11+ anni",
    emoji: "🎉",
    to: "/",
    items: [
      { label: "Tutti i 16 kit", to: "/catalogo" },
      { label: "Come funziona", to: "/", hash: "come-funziona" },
      { label: "Cosa ricevi", to: "/", hash: "cosa-ricevi" },
      { label: "Pacchetti e prezzi", to: "/", hash: "pacchetti" },
      { label: "Domande frequenti", to: "/", hash: "faq", pageFaq: true },
    ],
  },
  {
    title: "Libri dei giochi",
    subtitle: "Per quando fuori piove: 32 pagine di giochi",
    emoji: "🌧️",
    to: "/libri-gioco",
    items: [
      { label: "Tutti i 16 libri", to: "/libri-gioco", hash: "libri" },
      { label: "Cosa c'è dentro", to: "/libri-gioco", hash: "contenuto" },
      { label: "Domande frequenti", to: "/libri-gioco", hash: "faq" },
    ],
  },
];

function NavLink({
  item,
  onClick,
  className,
  faqHere,
}: {
  item: Item;
  onClick?: () => void;
  className: string;
  faqHere: boolean;
}) {
  // Sulle pagine dei kit e delle edizioni festive le domande sono nella pagina stessa.
  if (item.pageFaq && faqHere) {
    return (
      <a href="#faq" onClick={onClick} className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <Link
      to={item.to}
      {...(item.hash ? { hash: item.hash } : {})}
      {...(onClick ? { onClick } : {})}
      className={className}
    >
      {item.label}
    </Link>
  );
}

/** Tendine per schermi medi e grandi. */
export function DesktopNav({ faqHere }: { faqHere: boolean }) {
  return (
    <nav className="hidden items-center gap-6 text-sm font-extrabold md:flex" aria-label="Menu principale">
      {GROUPS.map((g) => (
        <div key={g.title} className="group relative">
          <Link
            to={g.to}
            className="flex items-center gap-1 py-2 transition-colors hover:text-primary group-focus-within:text-primary"
            aria-haspopup="true"
          >
            {g.title}
            <span aria-hidden className="text-xs transition-transform group-hover:rotate-180 group-focus-within:rotate-180">
              ▾
            </span>
          </Link>
          <div className="invisible absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
            <div className="rounded-2xl border-2 border-foreground bg-card p-4 shadow-[4px_4px_0_#131638]">
              <Link to={g.to} className="text-base font-extrabold hover:text-primary">
                {g.emoji} {g.title} →
              </Link>
              <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{g.subtitle}</p>
              <ul className="mt-3 space-y-1">
                {g.items.map((i) => (
                  <li key={i.label}>
                    <NavLink
                      item={i}
                      faqHere={faqHere}
                      className="block rounded-lg px-2 py-1.5 transition-colors hover:bg-muted hover:text-primary"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
      <Link to="/blog" className="py-2 transition-colors hover:text-primary">
        Blog
      </Link>
    </nav>
  );
}

/** Pulsante "Menu" e pannello per il telefono. */
export function MobileNav({ faqHere }: { faqHere: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="menu-telefono"
        className="rounded-full border-2 border-foreground bg-card px-3 py-2 text-sm font-extrabold"
      >
        {open ? "✕ Chiudi" : "☰ Menu"}
      </button>
      {open && (
        <div
          id="menu-telefono"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b-2 border-foreground bg-background px-4 pt-3 pb-5 shadow-[0_6px_0_rgba(19,22,56,0.15)]"
        >
          <div className="mx-auto max-w-5xl space-y-4">
            {GROUPS.map((g) => (
              <div key={g.title} className="rounded-2xl border-2 border-foreground bg-card p-4">
                <Link to={g.to} onClick={close} className="text-lg font-extrabold hover:text-primary">
                  {g.emoji} {g.title} →
                </Link>
                <p className="text-sm text-muted-foreground">{g.subtitle}</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm font-bold">
                  {g.items.map((i) => (
                    <li key={i.label}>
                      <NavLink item={i} onClick={close} faqHere={faqHere} className="block py-1.5 hover:text-primary" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link to="/blog" onClick={close} className="block px-1 text-sm font-bold hover:text-primary">
              📝 Blog: idee per feste e giochi
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
