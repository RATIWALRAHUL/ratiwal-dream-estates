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
export function getRelatedGuides(locationSlug: string | undefined, limit = 6): GuideLink[] {
  const slug = locationSlug?.toLowerCase().trim().replace(/\s+/g, "-");
  // Tie-break: among guides tagged for the same location, prefer the most specific one (fewest locations tagged).
  // Without this, ties fell back to array order and a Jaipur-only guide such as the JDA patta guide was never shown.
  const rank = (a: ReturnType<typeof getAllApprovedArticles>[number]) =>
    (slug && a.relatedLocationSlugs?.includes(slug) ? 0 : 2) +
    (a.featured ? 0 : 1) +
    (a.relatedLocationSlugs?.length ?? 9) / 100;
  return [...getAllApprovedArticles()]
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit)
    .map(toGuideLink);
}

const toGuideLink = ({ slug, title, excerpt }: GuideLink): GuideLink => ({ slug, title, excerpt });

/** Hand-picked guides for a page about one topic. An unapproved or unknown slug is dropped, never linked. */
export function getGuidesBySlug(slugs: string[]): GuideLink[] {
  const approved = getAllApprovedArticles();
  return slugs.flatMap((slug) => approved.filter((a) => a.slug === slug).map(toGuideLink));
}
