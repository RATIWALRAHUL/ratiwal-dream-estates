# Sitemap audit: https://www.ratiwaldreamestates.com/sitemap.xml (2026-12-23)

No Critical or High issues. Source: `src/app/sitemap.ts`, `src/lib/page-dates.ts`.

## Checks

| Check | Result | Detail |
|---|---|---|
| Valid XML, reachable, declared in robots.txt | Pass | 200, urlset, 15,102 bytes |
| Size limits | Pass | 44 URLs, no duplicates, no invalid or cross-host locs |
| URL status (all 44) | Pass | All 200, no redirects |
| Indexability and canonical (all 44) | Pass | All `index, follow`, no X-Robots-Tag, canonical matches loc |
| Coverage against crawl (49 pages, complete) | Pass | The 5 extra crawled URLs are query variants (`/properties?city=` x4, `/contact?budget=` x1), each canonicalised to the clean URL and correctly left out. Nothing missing, no orphans |
| Image entries (43 unique) | Pass | All 200 with an image content type; each filename appears in its page HTML |
| lastmod present and valid | Pass | 44/44 |
| lastmod accuracy | **Fail (Low)** | See F1 to F3 |
| priority / changefreq | Info | On all entries; Google ignores both |
| Location page gates | Pass | 7 pages (warning at 30, stop at 50). See F4 |

## Findings

**F1 (Low). Static-page dates are behind real changes.** `STATIC_PAGE_DATES` is maintained by hand. Git shows later commits on these page files; diff sizes are from git, so whether each counts as significant is a judgement.

| URL | lastmod | Later change |
|---|---|---|
| `/` | 2026-11-29 | 12-09 hero rewrite (b0d28db), also 12-13 and 12-23 |
| `/properties` | 2026-11-10 | 12-01 (+69/-25 lines, 3490a74), 12-06 |
| `/investment` | 2026-11-10 | 12-08 removal of unsourced corridor numbers (a731fb8) |
| `/locations`, `/insights` | 2026-11-10 | 12-06, minor. `/insights` also lists articles dated up to 12-22 |

Fix: bump `/` to the date of the hero change and `/properties`, `/investment` to their last content change. For `/insights`, use the newest article date, as `/faq` already does with FAQs.

**F2 (Low). Bulk-write timestamp.** 11 of 44 URLs (8 properties; Ajmer, Navi Mumbai, Panvel) share `2026-12-08T10:26:47.770Z`, the record `updatedAt`. It matches the page JSON-LD but looks like a script write; whether content changed is not verifiable from outside. Seed and maintenance scripts should not bump `updatedAt` when nothing visible changes.

**F3 (Low). Case-study dates are month-only.** `lastReviewedAt: "August 2026"` in `src/data/testimonials.ts` becomes `2026-08-01`, while the 4 pages' JSON-LD also carries `2026-08-19`. Store an ISO date and use the same value in both.

**F4 (Low, content). Thin or templated location pages.** Under the gate count, so no warning triggers, but:

| Location | Properties linked | Words (approx.) | Text not shared with other location pages |
|---|---|---|---|
| kishangarh | 2 | 511 | 24% |
| panvel | 0 | 943 | 48% |
| bhiwadi | 0 | 1015 | 52% |
| navi-mumbai | 0 | 1174 | 60% |
| ajmer | 3 | 1091 | 61% |
| jaipur | 4 | 1347 | 67% |
| dholera | 1 | 1853 | 77% |

The percentage is a rough text-block comparison of the HTML, not a Google metric. Add Kishangarh-specific content first. For the three pages with no listings, confirm the business actually serves those markets and keep the content specific.

**F5 (Info). Kishangarh has no sitemap image** (no `heroImage` on the record). Add only an authentic photograph or layout map.

**F6 (Info).** `priority` and `changefreq` can be removed from `sitemap.ts`.

`/booking-refund-policy` is absent and returns 404, consistent with the legal-approval gate. No new sitemap XML is needed.
