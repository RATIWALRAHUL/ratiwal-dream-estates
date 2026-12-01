import { Property } from "../types/property";

/**
 * RETIRED: this array must stay EMPTY.
 *
 * The old demo properties were removed from the code (archived in
 * docs/archive/retired-static-properties.txt). All property data comes from MongoDB.
 * Never re-add static properties: the public site, the sitemap and the llms/markdown
 * endpoints no longer read this file, and the retired URLs must keep returning 404
 * (see scripts/verify-no-retired-slugs.ts).
 */
export const properties: Property[] = [];

export function getAllProperties(): Property[] {
  return properties;
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

export function getRelatedProperties(currentSlug: string, count: number = 3): Property[] {
  const current = getPropertyBySlug(currentSlug);
  if (!current) return [];

  const others = properties.filter((p) => p.slug.toLowerCase() !== currentSlug.toLowerCase());

  // Prioritize same city, then same propertyType
  const sameCity = others.filter((p) => p.city.toLowerCase() === current.city.toLowerCase());
  const sameType = others.filter((p) => p.propertyType === current.propertyType && !sameCity.includes(p));

  return [...sameCity, ...sameType, ...others].slice(0, count);
}
