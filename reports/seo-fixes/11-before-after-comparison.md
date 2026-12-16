# 11. Before / after comparison

Date: 2026-12-09. **"Before" = the live site and the supplied Semrush export. "After" = the local production build with the changes applied.** Semrush cannot crawl localhost and nothing is deployed, so this is **not a Semrush re-audit and no Semrush score is claimed to have changed**. Where the "after" value is a local measurement it says so. The live Semrush counts will change only after deployment and a new full crawl (the supplied crawl was incomplete, 18 of 43 pages).

## Final issue status

Occurrences are Semrush's; "verified current" is what I could measure directly.

| SEO category | Original count | Verified current count | Fixed | Remaining | Reason |
|---|---|---|---|---|---|
| Broken external links | 153 occurrences / 47 URLs | **Genuinely broken destinations: 4 before** (3 layout-image URLs, 1 unreachable MahaRERA link). WhatsApp: 20 distinct URLs, **all HTTP 200** | 1 destination (MahaRERA, 3 text places), plus 1 shared-component 404 (footer sitemap prefetch) | 3 image URLs (database data); about 150 WhatsApp occurrences that Semrush counts but which work | Probable crawler limitation for `wa.me`; cannot be confirmed without Semrush's raw response. Not changed on purpose |
| Broken internal images | 3 | 3 real failures before (2 Webflow 403, 1 ImageKit 400). After: **0 broken images shown on the page** (component fallback), source URLs unchanged | UI fixed on 3 pages | 3 source URLs wrong in the database | The data fix is prepared (`scripts/fix-masterplan-urls.ts`, dry run) but writes to the live database, so it needs authorisation. Happy Business Park's real layout file is missing |
| Broken external images | 1 | 1 before (the ImageKit 33 MP file); after: not shown on the page | UI fixed | 1 source URL | Same as above (owner must supply a layout under 25 MP) |
| Content not optimized | 10 | Not re-measurable (Semrush gives no reason; no target keyword is set on these pages) | 3 location pages gain a client-stories block; JDA patta guide surfaced; contact title/description | 7 pages unchanged | Legal pages left alone on purpose; location body text is database content |
| Pages with only one internal link | 9 | **0 content pages** with one inbound link or fewer (local crawl, 41 pages). Before: 4 case studies at 1 | 4 case-study pages (1 -> 2 inbound links each) | 5 parameter variants (`?city=`, `?budget=`) | Variants are canonicalised copies, not pages; excluded by design |
| Resources formatted as page links | 10 | Root cause fixed on all 10 project pages (label and attributes). Links to image files still exist by design | Label "Download PDF" removed for image files; `download` only for same-origin files | Semrush may still note links to image files | A link to an image file is legitimate; a re-crawl will show whether Semrush still flags it |
| External HTTP 403 | 2 | 2 real before (Webflow CDN refuses all visitors, so **not** a crawler-only block). After: link and image hidden in the UI | UI fixed | 2 source URLs | Same data fix |
| Low text-to-HTML ratio | 47 | Unchanged | 0 | 47 | Not a Google ranking factor; no filler text added; mostly RSC data and component markup |

## SEO Optimizer items

| Item | Before | After (local) |
|---|---|---|
| JavaScript errors | Live: hydration error #418 on `/`; 404 prefetch error on every page | 0 uncaught errors over 90 page loads; no prefetch 404 |
| Analytics | None | Events + optional GA4 loader added (not active without an ID) |
| Address on site | Missing | Present (not live until deployed) |
| Google Business Profile | None linked | Manual action (set the profile's website) |
| DMARC / SPF | Not detected | DKIM and Resend SPF exist; DMARC missing; recommendation in report 13 |
| X / LinkedIn | None | Manual; only if profiles exist |
| Facebook Pixel | None | Not added |

## Technical measurements

| Measure | Before | After (local build) |
|---|---|---|
| Uncaught JS errors per page load | 1 on `/` (live) | 0 |
| Console 404 on every page | Yes (`sitemap.xml?_rsc`) | None |
| `/properties` H1 hidden at first paint | Yes (opacity 0 until JavaScript) | No (visible in server HTML) |
| `/properties` LCP minus FCP | 1,912 ms (same-browser test) | 0 ms |
| Sitemap pages with one H1, canonical, unique title | 41 of 41 | 41 of 41 (no regressions) |
| Pages with horizontal overflow (5 widths) | not tested live | 0 of 90 runs |
| Pages with raw ISO timestamp in visible text | Jaipur, Bhiwadi, Navi Mumbai, Panvel pages | 0 |
| Inbound links to the JDA patta guide | 2 | 13 |
| MahaRERA link reachable | No | Replaced with the official site |
| Layout-image failures shown to visitors | 3 broken images / dead links | 0 (message shown) |

## What this does not show

- No Semrush score change, no ranking change and no traffic change are claimed. Rankings must be measured in Search Console after deployment and indexing.
- Core Web Vitals field data: none available.
- The live hydration error is confirmed fixed only locally; deploy and recheck on `/`.
