import { siteConfig } from "@/config/site";
import { isBuiltUnits } from "@/lib/utils/plot-sizes";

export interface PropertyTitleInput {
  name: string;
  location: string;
  city: string;
  propertyType: string;
  plotSizes: string[];
  seoTitleExact?: string;
}

/**
 * Shared title/H1 generator so <title> (minus " | Ratiwal Dream Estates") and
 * the visible <h1> agree on every property page (Audit H8).
 *
 * When `seoTitleExact` is set (e.g. "Happy Greenova City | Plots in Dholera, Gujarat"),
 * <title> uses it verbatim and <h1> stays "[Name] Plots in [City]".
 */
export function buildPropertyPageHeading(property: PropertyTitleInput): {
  title: string;
  absoluteTitle: boolean;
  h1: string;
} {
  if (property.seoTitleExact) {
    const fallbackH1 = isBuiltUnits(property.plotSizes)
      ? `${property.name} Shops & Offices`
      : /plot/i.test(property.propertyType)
      ? property.name.toLowerCase().includes(property.city.toLowerCase())
        ? `${property.name} Plots`
        : `${property.name} Plots in ${property.city}`
      : property.name;
    return { title: property.seoTitleExact, absoluteTitle: true, h1: fallbackH1 };
  }

  const isPlot = /plot/i.test(property.propertyType);
  const place = [property.location, property.city]
    .filter((part, i, all) => part && all.findIndex((x) => x?.toLowerCase() === part.toLowerCase()) === i)
    .join(", ");

  const nameHasCity = property.city
    ? property.name.toLowerCase().includes(property.city.toLowerCase())
    : true;

  const maxTitle = 60 - ` | ${siteConfig.name}`.length;
  const titleCandidates = isPlot
    ? [
        `${property.name} Plots in ${place}`,
        `${property.name} Plots in ${property.location}`,
        `${property.name} Plots, ${property.location}`,
        `${property.name} Plots in ${property.city}`,
        `${property.name} Plots`,
      ]
    : [
        nameHasCity
          ? `${property.name} — ${property.propertyType}`
          : `${property.name} in ${property.city}`,
      ];

  const chosen =
    titleCandidates.find((t) => t && t.length <= maxTitle) ??
    titleCandidates[titleCandidates.length - 1];

  return { title: chosen, absoluteTitle: false, h1: chosen };
}
