/**
 * Last meaningful content change for each STATIC public route (sitemap <lastmod>).
 *
 * How to update: when you materially change a page's content (not a typo or a styling
 * tweak), set that route's date to the day you ship it (YYYY-MM-DD). Properties,
 * locations, insights and case studies do NOT use this map: they use their own
 * `updatedAt` / `publishedAt` / `lastReviewedAt` data.
 *
 * A route missing from this map throws, on purpose: the sitemap must never invent
 * a date with `new Date()`, because a "changed today" lastmod on every build teaches
 * Google to ignore lastmod.
 */
export const STATIC_PAGE_DATES: Record<string, string> = {
  "": "2026-11-29",
  "/properties": "2026-11-10",
  "/locations": "2026-11-10",
  "/investment": "2026-11-10",
  "/about": "2026-11-29",
  "/why-choose-us": "2026-11-10",
  "/testimonials": "2026-11-29",
  "/insights": "2026-11-10",
  "/faq": "2026-12-22",
  "/contact": "2026-11-10",
  "/privacy-policy": "2026-11-29",
  "/terms-of-service": "2026-11-29",
  "/disclaimer": "2026-11-29",
  "/booking-refund-policy": "2026-12-09",
};

export function staticPageDate(path: string): Date {
  const iso = STATIC_PAGE_DATES[path];
  if (!iso) throw new Error(`page-dates: no last-modified date for static route "${path}". Add it to STATIC_PAGE_DATES.`);
  return new Date(`${iso}T00:00:00.000Z`);
}
