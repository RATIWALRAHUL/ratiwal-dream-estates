import { siteConfig } from "@/config/site";
import { fitCities, titleCities, type ListingSummary } from "@/lib/utils/listing-summary";

/**
 * Name and description for the /properties schema, built from the saved Location records.
 * The page's <title> and meta description come from src/data/page-meta.ts.
 *
 * Titles target <= 60 characters including " | Ratiwal Dream Estates";
 * descriptions target <= 160 characters.
 */
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
const BRAND_SUFFIX_LENGTH = ` | ${siteConfig.name}`.length;

/** Largest location list (max 3, then "& More") that keeps the full title within 60 chars. */
function titleLocationLabel(prefix: string, cities: string[]): string {
  for (let n = Math.min(3, cities.length); n >= 1; n--) {
    const label = titleCities(cities, n);
    if (prefix.length + label.length + BRAND_SUFFIX_LENGTH <= TITLE_MAX) return label;
  }
  return cities[0] ?? "";
}

/** Fill the template with as many locations as fit in the description budget. */
function describe(template: (cities: string) => string, cities: string[]): string {
  const budget = DESCRIPTION_MAX - template("").length;
  return template(fitCities(cities, budget));
}

export interface PageCopy {
  title: string;
  description: string;
}

export function catalogCopy(summary: ListingSummary): PageCopy {
  if (summary.cities.length === 0) {
    return {
      title: "Plots & Properties for Sale",
      description:
        "Browse residential and commercial plots with Ratiwal Dream Estates. Compare plot sizes in Sq. Yds and Sq. Ft, price status and documents for each project.",
    };
  }
  const prefix = "Plots for Sale in ";
  return {
    title: `${prefix}${titleLocationLabel(prefix, summary.cities)}`,
    description: describe(
      (c) =>
        `Residential and commercial plots for sale in ${c}. Compare plot sizes in Sq. Yds and Sq. Ft, price status and documents.`,
      summary.cities
    ),
  };
}
