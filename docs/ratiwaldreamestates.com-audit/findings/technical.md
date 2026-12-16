# Technical SEO findings - https://www.ratiwaldreamestates.com/
Date 2026-12-09. Sources: raw/ corpus (46 pages crawled, all 200), transport_check.py, page_checks.py (homepage, 45 checks), live curl spot checks. Source-inspection only; no lab/field CWV data (CrUX/Lighthouse not run, so LCP/INP/CLS are potential-risk flags, not measurements).

## Scores
Technical score: 88/100
| Category | Status | Score |
|---|---|---|
| Crawlability | Pass | 92 |
| Indexability | Pass w/ notes | 85 |
| Security | Pass (CSP missing) | 90 |
| URL structure / redirects | Pass | 95 |
| Mobile | Pass (viewport only, no render test) | 90 |
| Core Web Vitals (potential) | Needs lab data | 80 |
| Structured data | Pass | 92 |
| JS rendering | Pass (SSR) | 95 |
| IndexNow | Not detected | n/a |

## Findings (severity-ranked)
No Critical or High issues.

### Medium
1. Parameter URLs are crawled/linked but are duplicates (canonical is correct). `/properties?city=Ajmer|Dholera|Jaipur|Kishangarh` and `/contact?budget=%E2%82%B925+Lakhs&location=Jaipur` return 200, same title/description/H1 as the clean URL, but canonical points to the clean URL (verified in crawl-summary). Each has only 1 inlink, so the site itself links them. Even an invalid value `/properties?city=Nowhere` returns 200 with the full list. Impact is low (canonical consolidates), but they inflate crawl and the duplicate-title report. Fix: if the city filter is useful, either give it a unique title/H1 on a real route (e.g. dedicated /locations/<city> pages already exist) or keep canonical and drop internal links to the parameter URLs (use the location pages). Do not add them to the sitemap (they are not there).
2. 6 of 14 homepage images lack width/height (page_checks images-missing-dimensions). Evidence: next/image `fill` images in cards/hero on https://www.ratiwaldreamestates.com/. These are in absolutely positioned, sized containers, so real CLS risk is low; confirm with a Lighthouse/CrUX run. 

### Low
3. No Content-Security-Policy header (transport_check csp-missing). Present and good: HSTS max-age 63072000 + includeSubDomains + preload, nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy.
4. 404 pages return correct status 404 + `noindex` (https://www.ratiwaldreamestates.com/this-page-does-not-exist-xyz, /properties/nonexistent-slug) but the 404 title is a generic brand tagline ("Ratiwal Dream Estates | Lifelong Property Consultancy...") and no canonical. Cosmetic; give the 404 a "Page not found" title.
5. Mixed-case slug `/properties/Neelkanth-Nagar` returns 200 (canonical -> lowercase). Fine for indexing; optionally 308 to lowercase.
6. Two testimonial pages are 361-376 words (https://www.ratiwaldreamestates.com/testimonials/scenic-retreat-villa-plot-ajmer-pushkar and .../commercial-logistics-land-banking-jaipur-ring-road): above the 300-word threshold used by the crawler, no thin-content flag; monitor, and the 4 testimonial pages have only 1 inlink each (least-linked).
7. All 46 pages carry identical Organization + RealEstateAgent + WebSite JSON-LD (sitewide, acceptable). Homepage canonical has no trailing slash vs `/`: treated as self-referencing, fine.
8. Cert is Let's Encrypt, SAN covers www only; expires 2027-02-17 (69 days). Apex https://ratiwaldreamestates.com/about 308s to www and works without TLS error (Vercel auto-renews; just confirm renewal).

### Informational / passes
- robots.txt (https://www.ratiwaldreamestates.com/robots.txt): 200; Googlebot/Bingbot/OAI-SearchBot/ChatGPT-User/Claude-SearchBot/Claude-User/PerplexityBot allowed with only private paths disallowed (/admin /dashboard /portal /partner /kyc /payments /preview /api /internal). GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended fully blocked (training opt-out: intentional policy choice; Google-Extended and Applebot-Extended do not affect Search ranking; note blocking Applebot-Extended does not block Applebot search). Declares `Host:` (ignored by Google, harmless) and Sitemap.
- Sitemap https://www.ratiwaldreamestates.com/sitemap.xml: valid urlset, 41 URLs, 0 duplicates, 0 cross-host, lastmod on all 41 (27% share identical lastmod: possibly build-time stamp, not true content dates). Crawl found 46 pages; the 5 not in the sitemap are exactly the 5 parameter URLs above, and 0 sitemap URLs were uncrawled. Coverage is clean. No sitemap index (not needed at this size).
- Redirects: http -> https single 308 hop; apex -> www 308 single hop; `/properties/` -> `/properties` 308. 0 redirect chains, 0 broken internal links, 0 orphans, 0 missing titles/descriptions in crawl. Titles <=60, descriptions <=160 on all pages.
- Rendering: homepage is server-rendered (968 words, H1, 71 links, JSON-LD in initial HTML). No SPA-shell risk; no Playwright render needed.
- Mobile: viewport `width=device-width, initial-scale=1` present; lang=en; touch-target/layout not tested (no rendering done).
- CWV potential: LCP hero image is preloaded with responsive srcset and is not lazy; the 3 other hero slides are lazy (good). Page HTML 221 KB, DOM 1,038 nodes (healthy), 26 script tags (all same-origin, Next chunks; no third-party script hosts found in HTML) - low INP risk from third parties; hero carousel + client components should be checked with real INP field data (CrUX/GSC) once GSC is connected. Fonts self-hosted woff2 and preloaded (4 preloads; consider trimming if not all used above the fold).
- Agent UX: `Link` headers advertise /llms.txt (200, text/markdown), /.well-known/api-catalog and sitemap.
- Open Graph complete (1200x630 og:image with alt). Structured data: 0 invalid JSON-LD blocks; types seen: Organization, RealEstateAgent, WebSite, BreadcrumbList (42), FAQPage (18), Place, ItemList, RealEstateListing (10), CollectionPage, BlogPosting (8), Article, ContactPage, AboutPage. Note FAQPage rich results are restricted to gov/health sites in Google; keep for AI/semantic value only.
- IndexNow: no key file checked/detected; optional for Bing/Yandex/Naver (Medium-Low opportunity; Google does not use it).
- Not checked: hreflang (none, single-language site), field CWV, browser sandbox flag (no rendering was performed).
