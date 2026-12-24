/**
 * Settings for the sign-up modal and the cookie consent bar.
 *
 *   NEXT_PUBLIC_LEAD_MODAL_MUST_SIGNUP=true   no close button, no Esc, no backdrop click: the visitor must sign up.
 *
 * mustSignup defaults to false: a popup that cannot be dismissed, shown to people arriving from Google results,
 * is the "intrusive interstitial" pattern Google can demote on mobile.
 */
const on = (value: string | undefined) => value?.trim().toLowerCase() === "true";

export const leadModalConfig = {
  mustSignup: on(process.env.NEXT_PUBLIC_LEAD_MODAL_MUST_SIGNUP),
  /** Opens after this long on the page, or once this share of the page is scrolled, whichever comes first. */
  delayMs: 35_000,
  scrollShare: 0.5,
  /** Slug of the project the modal presents. Its name, place and photo are read from the database. */
  projectSlug: "happy-greenova-city",
  /** The modal never opens on these paths (or below them). */
  skipPaths: [
    "/privacy-policy",
    "/terms-of-service",
    "/contact",
    "/disclaimer",
    "/booking-refund-policy",
    "/unsubscribe",
    "/newsletter",
  ],
  leadCookie: "rde_lead",
  leadCookieDays: 30,
  consentCookie: "rde_consent",
  consentCookieDays: 180,
} as const;

export function isModalSkippedPath(pathname: string): boolean {
  return leadModalConfig.skipPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
