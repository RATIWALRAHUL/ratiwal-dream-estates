import { getAllApprovedArticles } from "@/data/insights";

export interface GuideLink {
  slug: string;
  title: string;
  excerpt: string;
}

/**
 * Buying guides to link from a property or location page. Guides tagged for the same
 * location come first (relatedLocationSlugs), then featured guides, then the rest,
 * so every page links to up to `limit` genuinely relevant guides.
 */
export function getRelatedGuides(locationSlug: string | undefined, limit = 3): GuideLink[] {
  const slug = locationSlug?.toLowerCase().trim().replace(/\s+/g, "-");
  const rank = (a: ReturnType<typeof getAllApprovedArticles>[number]) =>
    (slug && a.relatedLocationSlugs?.includes(slug) ? 0 : 2) + (a.featured ? 0 : 1);
  return [...getAllApprovedArticles()]
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit)
    .map((a) => ({ slug: a.slug, title: a.title, excerpt: a.excerpt }));
}
