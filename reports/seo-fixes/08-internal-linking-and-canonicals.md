# 08. Internal linking and canonicals

Date: 2026-12-09.

## What "only one internal link" means here

Semrush reports pages with a single internal link, which is about **inbound** links in its crawl. The export lists nine rows. A live crawl of the 41 sitemap URLs (own link counter, links in the HTML counted once per source page) found the same set:

| Page | Inbound internal links before |
|---|---:|
| 4 case-study pages `/testimonials/<slug>` | 1 each (only from `/testimonials`) |
| 4 `/properties?city=...` and 1 `/contact?budget=...` rows | 1 each; these are **parameter variants**, not pages with their own content |

## Fix

| Change | Files | Result (local build, same counter) |
|---|---|---|
| New `RelatedCaseStudies` block on location pages, listing the published, consented case studies for that location | `src/components/shared/RelatedCaseStudies.tsx` (new), `src/app/(marketing)/locations/[slug]/page.tsx` | Each case study: 1 -> **2** inbound links. Pages with one inbound link or fewer: 4 -> **0** |
| Related-guide ranking prefers the guide most specific to the location | `src/lib/related-guides.ts` | `/insights/types-of-jda-patta-jaipur-verification`: 2 -> **13** inbound links (it had 314 Search Console impressions) |

Anchor text is the case study's or guide's own title; breadcrumbs unchanged; no links added only to raise a number. Mapping used: Jaipur (2 case studies), Ajmer (1), Navi Mumbai (1). Bhiwadi and Panvel have none yet.

## Parameter URLs and canonicals (Phase 8)

| URL | Indexable? | Findings |
|---|---|---|
| `/properties?city=Jaipur`, `Ajmer`, `Kishangarh`, `Dholera` | Canonical points to `/properties`; not in the sitemap | Title, description and H1 equal the parent's (verified). Search Console shows one impression for `/properties?city=Jaipur` (position 1) and none for the others. Links come from `LocationPropertyGrid.tsx` ("View all in {city}"), a working feature |
| `/contact?budget=...&location=...` | Canonical points to `/contact`; not in the sitemap | Created by the investment calculator to pre-fill the form (a working feature) |
| An invalid city value | Returns 200 with the full list | Harmless with the canonical in place |

**Decision: no change.** The variants add no independent search value (no unique content), so a canonical to the parent is the right treatment; adding `noindex` would also keep Google from consolidating signals. The deep links and form pre-selection keep working. Watch "Duplicate, Google chose different canonical" in the Search Console page-indexing report.

Canonicals on all 41 sitemap URLs equal their own URL (verified), and no sitemap page is noindex.

## Pages still worth linking (suggestions, not done)

- From each project page to the other projects in the same city (related properties exist on property pages already).
- From the four legal guides to each other by their distinct topics (RERA, 90-A, JDA patta, documentation) so each keeps one primary keyword.
- Link Kishangarh, Bhiwadi, Navi Mumbai and Panvel pages to their case studies or projects once those exist.
