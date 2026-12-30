export interface LinkGroup {
  label: string;
  links: { href: string; label: string }[];
}

type ProjectLink = { slug: string; name: string; location: string; city: string };
type GuideItem = { slug: string; title: string; category: string };

/** Groups links by label, keeping the given order. shortcut: lists every item, cap it once there are 25+ projects or guides. */
function group<T>(items: T[], labelOf: (item: T) => string, linkOf: (item: T) => LinkGroup["links"][number]): LinkGroup[] {
  const groups = new Map<string, LinkGroup>();
  for (const item of items) {
    const label = labelOf(item);
    if (!groups.has(label)) groups.set(label, { label, links: [] });
    groups.get(label)!.links.push(linkOf(item));
  }
  return [...groups.values()];
}

/** Projects not already shown on the page, by city. */
export function projectLinkGroups(properties: ProjectLink[], shownSlugs: string[] = []): LinkGroup[] {
  return group(
    properties.filter((p) => !shownSlugs.includes(p.slug)),
    (p) => p.city,
    (p) => ({ href: `/properties/${p.slug}`, label: [p.name, p.location].filter(Boolean).join(", ") })
  );
}

/** Guides not already shown on the page, by topic. */
export function guideLinkGroups(guides: GuideItem[], shownSlugs: string[] = []): LinkGroup[] {
  return group(
    guides.filter((g) => !shownSlugs.includes(g.slug)),
    (g) => g.category,
    (g) => ({ href: `/insights/${g.slug}`, label: g.title })
  );
}
