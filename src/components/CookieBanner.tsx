import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { onOpenCookiePreferences, saveConsent, useConsent } from "@/lib/consent";
import { pixelRevoke } from "@/lib/metaPixel";

/**
 * Banner cookie in basso, compatto. "Accetta tutti" e "Rifiuta" hanno lo stesso
 * aspetto; la X vale come "Rifiuta". "Personalizza" apre l'interruttore del
 * marketing (spento di default). Il pannello si riapre da "Preferenze cookie"
 * nel footer.
 */
export function CookieBanner() {
  const { ready, consent } = useConsent();
  const [forcedOpen, setForcedOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(
    () =>
      onOpenCookiePreferences(() => {
        setMarketing(consent?.marketing === true);
        setCustomize(true);
        setForcedOpen(true);
      }),
    [consent],
  );

  if (!ready || (consent && !forcedOpen)) return null;

  const decide = (m: boolean) => {
    saveConsent(m);
    if (!m) pixelRevoke();
    setForcedOpen(false);
    setCustomize(false);
  };

  const choiceBtn =
    "flex-1 whitespace-nowrap rounded-full border-2 border-foreground bg-foreground px-3 py-1.5 text-[0.8rem] font-extrabold text-background transition-transform hover:-translate-y-0.5 sm:px-4 sm:py-2 sm:text-sm";

  return (
    <div
      role="dialog"
      aria-label="Preferenze cookie"
      className="fixed inset-x-0 bottom-0 z-[60] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4"
    >
      <div className="relative mx-auto max-w-3xl rounded-2xl border-2 border-foreground bg-card p-2.5 pr-9 shadow-[3px_3px_0_#131638] sm:p-4 sm:pr-12">
        <button
          type="button"
          onClick={() => decide(false)}
          aria-label="Chiudi e rifiuta i cookie non necessari"
          className="absolute top-1 right-1 flex h-8 w-8 items-center justify-center rounded-full text-xl leading-none font-bold text-muted-foreground hover:bg-muted"
        >
          ×
        </button>
        <p className="text-[0.75rem] leading-snug sm:text-sm">
          Usiamo cookie tecnici necessari al sito e, solo con il tuo consenso, cookie di Meta per
          misurare e migliorare le nostre pubblicità. Puoi cambiare idea quando vuoi da
          "Preferenze cookie" in fondo alla pagina.{" "}
          <Link to="/privacy" className="font-bold underline">
            Privacy
          </Link>
        </p>

        {customize && (
          <div className="mt-3 space-y-2 rounded-xl bg-muted p-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span>
                <b>Tecnici</b>
                <span className="block text-xs text-muted-foreground">
                  Necessari al funzionamento del sito
                </span>
              </span>
              <span className="shrink-0 text-xs font-bold text-muted-foreground">Sempre attivi</span>
            </div>
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span>
                <b>Marketing – Meta Pixel</b>
                <span className="block text-xs text-muted-foreground">
                  Misura e migliora le nostre pubblicità su Facebook e Instagram
                </span>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="relative h-6 w-11 shrink-0 rounded-full border-2 border-foreground bg-white transition-colors peer-checked:bg-secondary peer-focus-visible:ring-2 peer-focus-visible:ring-primary after:absolute after:top-0.5 after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-foreground after:transition-transform peer-checked:after:translate-x-5"
              />
            </label>
          </div>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={() => decide(false)} className={choiceBtn}>
            Rifiuta
          </button>
          <button type="button" onClick={() => decide(true)} className={choiceBtn}>
            Accetta tutti
          </button>
          {customize ? (
            <button
              type="button"
              onClick={() => decide(marketing)}
              className="w-full rounded-full border-2 border-foreground bg-white px-4 py-2 text-sm font-extrabold sm:w-auto"
            >
              Salva le mie scelte
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCustomize(true)}
              className="whitespace-nowrap px-1 py-1 text-[0.8rem] font-bold underline sm:text-sm"
            >
              Personalizza
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
