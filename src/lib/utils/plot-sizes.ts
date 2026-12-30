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

/** Smallest to largest size in both units: "88 – 200 Sq. Yds (792 – 1,800 Sq. Ft)". Sizes in Sq. Ft stay as they are. */
export function plotSizeRange(sizes: string[]): string {
  const ft = (yd: string) => Math.round(parseFloat(yd) * 9).toLocaleString("en-IN");
  return summarizePlotSizes(sizes, 1).replace(
    /^([\d.]+)(?: – ([\d.]+))? Sq\. Yds$/,
    (range, min, max) => `${range} (${ft(min)}${max ? ` – ${ft(max)}` : ""} Sq. Ft)`
  );
}

/** True for a building with shops or offices: its units are sized in Sq. Ft, while plots are always in Sq. Yds. */
export function isBuiltUnits(sizes: string[]): boolean {
  return sizes.length > 0 && sizes.every((s) => /Sq\.?\s*Ft\s*$/i.test(s));
}

/** Property type as shown to visitors: "Shops & Offices" for a building, otherwise the stored type. */
export function propertyTypeLabel(property: { propertyType: string; plotSizes: string[] }): string {
  return isBuiltUnits(property.plotSizes) ? "Shops & Offices" : property.propertyType;
}
