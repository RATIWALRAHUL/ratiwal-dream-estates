interface LocationContentShape {
  faq?: unknown[];
  microMarkets?: unknown[];
  infrastructure?: unknown[]; // mapped (public) shape
  infrastructureHighlights?: unknown[]; // raw database shape
}

import { connectToDatabase } from "@/lib/db/mongoose";
import { Property } from "@/models/Property";

/**
 * A location page is only indexable when it has real, location-specific content.
 * A record with no FAQs, no micro-markets and no infrastructure items is a thin page
 * (CLAUDE.md: never create thin or duplicate location pages), so it is served with
 * `noindex` and left out of the sitemap until the owner supplies verified content.
 * A published property in the location is also real content (the page lists it), so
 * a location with live listings is indexable even before the guide copy is written.
 * Data-driven on purpose: filling the record in the dashboard re-enables indexing
 * automatically, with no code change.
 */
export function isLocationIndexable(loc: LocationContentShape, hasPublishedProperties = false): boolean {
  if (hasPublishedProperties) return true;
  const count =
    (loc.faq?.length ?? 0) +
    (loc.microMarkets?.length ?? 0) +
    (loc.infrastructure?.length ?? 0) +
    (loc.infrastructureHighlights?.length ?? 0);
  return count > 0;
}

/** Ids (as strings) of locations that have at least one published, non-archived property. */
export async function getLocationIdsWithProperties(): Promise<Set<string>> {
  await connectToDatabase();
  const ids = await Property.distinct("locationId", { publicationStatus: "PUBLISHED", archivedAt: null });
  return new Set(ids.map(String));
}
