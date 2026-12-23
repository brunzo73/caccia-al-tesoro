/**
 * Consenso cookie (linee guida Garante privacy 2021).
 *
 * - I cookie tecnici sono sempre attivi; il marketing (Meta Pixel) solo con consenso.
 * - La scelta è salvata in localStorage e nel cookie di prima parte "mif_consent"
 *   (valore, data, versione). Si richiede di nuovo dopo 6 mesi o se cambia la versione.
 * - Tutto lato client: lato server (SSR) non c'è mai consenso.
 */
import { useEffect, useState } from "react";

/** Incrementare quando cambia la cookie policy: il banner ricompare a tutti. */
export const CONSENT_VERSION = 1;
const KEY = "mif_consent";
const MAX_AGE_DAYS = 182; // circa 6 mesi
const CHANGE_EVENT = "mif-consent-change";
const OPEN_EVENT = "mif-open-cookie-preferences";

export type Consent = { marketing: boolean; date: string; version: number };

function isValid(c: unknown): c is Consent {
  if (!c || typeof c !== "object") return false;
  const o = c as Record<string, unknown>;
  if (typeof o["marketing"] !== "boolean" || typeof o["date"] !== "string") return false;
  if (o["version"] !== CONSENT_VERSION) return false;
  const age = Date.now() - new Date(o["date"]).getTime();
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE_DAYS * 864e5;
}

function readCookie(): unknown {
  const m = document.cookie.match(/(?:^|;\s*)mif_consent=([^;]*)/);
  if (!m) return null;
  try {
    return JSON.parse(decodeURIComponent(m[1]!));
  } catch {
    return null;
  }
}

/** Scelta valida salvata, oppure null (nessuna scelta, scaduta o versione vecchia). */
export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  let stored: unknown = null;
  try {
    const raw = window.localStorage.getItem(KEY);
    stored = raw ? JSON.parse(raw) : null;
  } catch {
    stored = null;
  }
  if (!isValid(stored)) stored = readCookie();
  return isValid(stored) ? stored : null;
}

export function hasMarketingConsent(): boolean {
  return getConsent()?.marketing === true;
}

export function saveConsent(marketing: boolean): Consent {
  const c: Consent = { marketing, date: new Date().toISOString(), version: CONSENT_VERSION };
  const value = JSON.stringify(c);
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* localStorage non disponibile: resta il cookie */
  }
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${KEY}=${encodeURIComponent(value)}; path=/; max-age=${MAX_AGE_DAYS * 86400}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  return c;
}

/** Riapre il pannello delle preferenze (link "Preferenze cookie" nel footer). */
export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function onOpenCookiePreferences(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}

/**
 * Stato del consenso per i componenti. `ready` è false durante il rendering lato
 * server e al primo rendering lato client, così non si mostra nulla di sbagliato.
 */
export function useConsent() {
  const [state, setState] = useState<{ ready: boolean; consent: Consent | null }>({
    ready: false,
    consent: null,
  });
  useEffect(() => {
    const update = () => setState({ ready: true, consent: getConsent() });
    update();
    window.addEventListener(CHANGE_EVENT, update);
    return () => window.removeEventListener(CHANGE_EVENT, update);
  }, []);
  return state;
}
