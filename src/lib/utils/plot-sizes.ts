const SIZE = /^\s*([\d.,]+)\s*(Sq\.?\s*(?:Yds?|Ft))/i;
/** Existing listings have up to 8 distinct sizes and keep listing them; a long layout is summarised. */
export const MAX_LISTED_PLOT_SIZES = 8;
const fmt = (n: number) => String(Math.round(n * 100) / 100);

/**
 * "100 Sq. Yds, 200 Sq. Yds" as is when there are few sizes; "100 – 271.92 Sq. Yds" when there are more
 * than `max` (a 215-plot layout has dozens of distinct sizes and must not print them all).
 * Falls back to the full list if the sizes do not share one unit.
 */
export function summarizePlotSizes(sizes: string[], max = MAX_LISTED_PLOT_SIZES): string {
  if (sizes.length <= max) return sizes.join(", ");
  const parsed = sizes.map((s) => SIZE.exec(s));
  if (parsed.some((m) => !m)) return sizes.join(", ");
  const unit = parsed[0]![2].replace(/\s+/g, " ");
  if (parsed.some((m) => m![2].replace(/\s+/g, " ").toLowerCase() !== unit.toLowerCase())) return sizes.join(", ");
  const values = parsed.map((m) => parseFloat(m![1].replace(/,/g, "")));
  return `${fmt(Math.min(...values))} – ${fmt(Math.max(...values))} ${unit}`;
}
