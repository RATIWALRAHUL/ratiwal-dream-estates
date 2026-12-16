import { leadModalConfig } from "@/config/lead-modal";

/** Client-side cookie helpers for the cookie consent bar and the sign-up modal. */

export type Consent = "all" | "essential";
export const CONSENT_EVENT = "rde:consent";
export const CONSENT_REOPEN_EVENT = "rde:consent-reopen";

export function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const hit = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`));
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : null;
}

export function writeCookie(name: string, value: string, days: number): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${days * 86400}; Path=/; SameSite=Lax${secure}`;
}

export function getConsent(): Consent | null {
  const v = readCookie(leadModalConfig.consentCookie);
  return v === "all" || v === "essential" ? v : null;
}

/** For useSyncExternalStore: re-reads the cookie whenever the choice is made or the bar is reopened. */
export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener(CONSENT_REOPEN_EVENT, onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener(CONSENT_REOPEN_EVENT, onChange);
  };
}

export function hasLeadCookie(): boolean {
  return readCookie(leadModalConfig.leadCookie) !== null;
}

/** Remembers the choice, tells listeners (Google Analytics), and asks the server to re-set the cookie for its full life. */
export function setConsent(value: Consent): void {
  writeCookie(leadModalConfig.consentCookie, value, leadModalConfig.consentCookieDays);
  if (value === "essential") {
    // Withdrawing consent: remove any Google Analytics cookies already set.
    for (const c of document.cookie.split("; ")) {
      const name = c.split("=")[0];
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      }
    }
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
  // Safari limits cookies written by script to 7 days; a Set-Cookie header keeps the full 180.
  void fetch("/api/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ value }),
  }).catch(() => {
    // The script-written cookie already holds the choice.
  });
}

const BOT_UA = /bot|crawl|spider|slurp|lighthouse|pagespeed|gtmetrix|pingdom|headless|facebookexternalhit|preview/i;

export function isBot(): boolean {
  if (typeof navigator === "undefined") return false;
  return BOT_UA.test(navigator.userAgent) || navigator.webdriver === true;
}
