/**
 * Edge-safe redirect-rule helpers (no database, no Node APIs): used by middleware.ts,
 * the slug-change action and scripts/test-redirect-rules.ts.
 */

export type RedirectStatus = 301 | 302 | 307 | 308;

export interface RedirectRuleLite {
  sourcePath: string;
  destinationPath: string;
  redirectType: "301" | "302" | "307" | "308";
}

/** Only content routes whose slugs can change are looked up (keeps middleware cheap). */
export const REDIRECT_PREFIXES = ["/properties/", "/locations/", "/insights/", "/testimonials/"];

/** Lowercase, strip query/hash and any trailing slash (except the root). */
export function normalizePath(path: string): string {
  const p = path.split(/[?#]/)[0].toLowerCase().trim();
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

/**
 * Finds the final destination for `pathname`, following at most 3 hops with a loop guard.
 * Returns null when no active rule matches. Destinations are always internal paths:
 * a rule is never allowed to send traffic to an external host or to the homepage by default.
 */
export function findRedirect(
  rules: RedirectRuleLite[],
  pathname: string
): { destination: string; status: RedirectStatus } | null {
  const bySource = new Map(rules.map((r) => [normalizePath(r.sourcePath), r]));
  const seen = new Set<string>();
  let current = normalizePath(pathname);
  let hit: RedirectRuleLite | undefined;
  for (let hop = 0; hop < 3; hop++) {
    const rule = bySource.get(current);
    if (!rule || seen.has(current)) break;
    seen.add(current);
    hit = rule;
    current = normalizePath(rule.destinationPath);
  }
  if (!hit || current === normalizePath(pathname)) return null;
  if (!current.startsWith("/")) return null; // never redirect off-site
  return { destination: current, status: Number(hit.redirectType) as RedirectStatus };
}

export interface ExistingRule extends RedirectRuleLite {
  id: string;
  status: "ACTIVE" | "INACTIVE";
}

/**
 * Plans the rule changes for one slug change (oldPath -> newPath):
 *  - upsert oldPath -> newPath (301)
 *  - repoint rules that targeted oldPath so there are no redirect chains
 *  - deactivate any rule whose source is newPath (it would loop or shadow the live page)
 * Pure function: the caller applies the plan to the database.
 */
export function planSlugChange(existing: ExistingRule[], oldPath: string, newPath: string) {
  const oldN = normalizePath(oldPath);
  const newN = normalizePath(newPath);
  if (oldN === newN) throw new Error("planSlugChange: old and new paths are identical");
  return {
    upsert: { sourcePath: oldN, destinationPath: newN, redirectType: "301" as const },
    repoint: existing.filter((r) => r.status === "ACTIVE" && normalizePath(r.destinationPath) === oldN).map((r) => r.id),
    deactivate: existing.filter((r) => r.status === "ACTIVE" && normalizePath(r.sourcePath) === newN).map((r) => r.id),
  };
}
