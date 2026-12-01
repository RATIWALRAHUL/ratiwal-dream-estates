interface LocationContentShape {
  faq?: unknown[];
  microMarkets?: unknown[];
  infrastructure?: unknown[]; // mapped (public) shape
  infrastructureHighlights?: unknown[]; // raw database shape
}

/**
 * A location page is only indexable when it has real, location-specific content.
 * A record with no FAQs, no micro-markets and no infrastructure items is a thin page
 * (CLAUDE.md: never create thin or duplicate location pages), so it is served with
 * `noindex` and left out of the sitemap until the owner supplies verified content.
 * Data-driven on purpose: filling the record in the dashboard re-enables indexing
 * automatically, with no code change.
 */
export function isLocationIndexable(loc: LocationContentShape): boolean {
  const count =
    (loc.faq?.length ?? 0) +
    (loc.microMarkets?.length ?? 0) +
    (loc.infrastructure?.length ?? 0) +
    (loc.infrastructureHighlights?.length ?? 0);
  return count > 0;
}
