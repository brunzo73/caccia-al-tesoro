/**
 * Meta Pixel, solo con consenso "marketing".
 *
 * Ogni chiamata passa da qui: senza consenso non si carica nulla e non parte
 * nessuna richiesta verso domini Meta. Niente <noscript> con l'immagine di
 * tracciamento (funzionerebbe anche senza consenso).
 */
import { useEffect, useRef } from "react";
import { hasMarketingConsent, useConsent } from "@/lib/consent";

// L'ID è pubblico (finisce comunque nel codice della pagina); il valore di riserva
// evita che il pixel resti spento se la variabile non arriva alla build.
const PIXEL_ID: string =
  (import.meta.env["VITE_META_PIXEL_ID"] as string | undefined) || "2003666710595201";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let initialized = false;
let revoked = false;

/** Codice base di Meta (stub + caricamento di fbevents.js), eseguito solo qui. */
function ensureLoaded() {
  if (initialized) {
    if (revoked) {
      window.fbq?.("consent", "grant");
      revoked = false;
    }
    return;
  }
  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;
    window._fbq = n;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  }
  window.fbq("init", PIXEL_ID);
  initialized = true;
}

/** Invia un evento standard. Non fa nulla senza consenso marketing. */
export function pixelTrack(
  event: "PageView" | "ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase",
  params?: Record<string, unknown>,
  eventId?: string,
) {
  if (typeof window === "undefined" || !hasMarketingConsent()) return;
  ensureLoaded();
  if (eventId) window.fbq!("track", event, params ?? {}, { eventID: eventId });
  else if (params) window.fbq!("track", event, params);
  else window.fbq!("track", event);
}

/** Revoca: blocca il pixel già caricato e cancella i cookie _fbp/_fbc. */
export function pixelRevoke() {
  if (typeof window === "undefined") return;
  if (initialized && window.fbq) {
    window.fbq("consent", "revoke");
    revoked = true;
  }
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const name of ["_fbp", "_fbc"]) {
    for (const d of domains) {
      document.cookie = `${name}=; path=/; max-age=0${d ? `; domain=${d}` : ""}`;
    }
  }
}

/**
 * Invia un evento una sola volta per `key` (es. apertura di una pagina), anche se
 * il consenso arriva dopo: in quel caso parte al momento dell'accettazione.
 * Con `params` null non invia nulla.
 */
export function usePixelEvent(
  event: "ViewContent" | "AddToCart" | "Purchase",
  params: Record<string, unknown> | null,
  key: string,
  opts?: { eventId?: string | undefined; onSent?: () => void },
) {
  const { consent } = useConsent();
  const sent = useRef<string | null>(null);
  const marketing = consent?.marketing === true;
  useEffect(() => {
    if (!marketing || !params || sent.current === key) return;
    sent.current = key;
    pixelTrack(event, params, opts?.eventId);
    opts?.onSent?.();
    // params e opts derivano da key: basta key come dipendenza.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marketing, key]);
}
