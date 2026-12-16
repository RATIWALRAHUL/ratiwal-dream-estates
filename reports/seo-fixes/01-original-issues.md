# 01. Original issues

Date: 2026-12-09. Full per-issue evidence and verification is in `reports/seo/00-baseline-findings.md`. This file is the inventory.

## Sources

| Source | Status |
|---|---|
| Semrush export `www.ratiwaldreamestates.com_mega_export_20261209.xlsx` | Read. 55 URL rows, 8 non-zero categories, 235 occurrences. Counts only, no destination URLs |
| `SEO Crawls.pdf` | Read. 43 pages, 19 issues, **crawl still in progress (page 18 of 43)** |
| `report.pdf` (SEO Optimizer, grade A-) | Read via text extraction. 14 recommendations |
| Search Console export (Downloads, 2026-12-08) | Read. 34 clicks, 1,705 impressions |

## Semrush baseline (as supplied, reproduced exactly)

| Category | Affected URLs | Occurrences |
|---|---:|---:|
| Broken external links | 47 | 153 |
| Low text-to-HTML ratio | 47 | 47 |
| Content not optimized | 10 | 10 |
| Resources formatted as page links | 10 | 10 |
| Pages with only one internal link | 9 | 9 |
| Broken internal images | 3 | 3 |
| External pages or resources with 403 | 2 | 2 |
| Broken external images | 1 | 1 |

**All 55 rows classified:** 42 content pages with findings, 4 content pages without, 5 parameter URLs with findings (`/properties?city=` x4, `/contact?budget=...`), 4 PDFs without findings. Three rows are the homepage (with and without trailing slash, and the apex domain). That is 44 distinct page paths.

## SEO Optimizer recommendations (14)

Link building; keywords across HTML tags; defer render-blocking resources; create a Google Business Profile; analytics; Facebook Pixel; JavaScript errors; inline styles; clear-text email addresses; DMARC; SPF; X profile; LinkedIn profile; business address and phone on the site.

## Additional issues found during this work (not in any report)

| Issue | Where found |
|---|---|
| React hydration error #418 on the live home page (mobile navigation "Home" active state) | Live browser test |
| 404 console error `/sitemap.xml?_rsc=...` on every page (footer `<Link>` to an XML file) | Live browser test |
| "Download PDF" button pointing to an image file on all 10 project pages | Code review |
| Raw ISO timestamp visible on location pages | Browser test |
| Hardcoded fallback date "Aug 2026" on location cards | Code review |
| Unreachable government link (`maharera.mahaonline.gov.in`) | Link test |
| Layout map for Happy Business Park is a gate render, not a layout | Image review |
| Bhumija layout map shows RERA `RAJ/P/2025/4536` and Nindar vs page `RAJ/P/2025/4362` and Sikar Road | Image review |
| JDA patta guide (314 impressions) never shown in related-guide blocks | Search Console + code review |
| Local `.env.local` email differs from the live and CLAUDE.md email | Local link extraction |
