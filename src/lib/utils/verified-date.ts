/**
 * Location and infrastructure records store `lastVerifiedAt` as an ISO string
 * ("2026-08-15T00:00:00.000Z"). Show visitors "15 Aug 2026" instead of the raw value.
 * Values that are not ISO dates (for example "Aug 2026") are returned unchanged, and an
 * empty or missing value returns "" so callers can hide the label instead of inventing a date.
 */
export function formatVerifiedDate(value?: string | null): string {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  if (!/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
