# Technical SEO findings - https://www.ratiwaldreamestates.com/
Date 2026-12-23. Sources: raw/ corpus (49 URLs crawled, all 200; 44 in sitemap), transport_check.py, page_checks.py (homepage, 45 checks; 2 header checks not run), live fetch of all 44 sitemap URLs.

## Score: 85/100
| Category | Status | Score |
|---|---|---|
| Crawlability | Pass | 94 |
| Indexability | Pass with notes | 87 |
| Security | Pass (no CSP) | 90 |
| URL structure / redirects | Pass | 93 |
| Mobile | Viewport only, not render-tested | 85 |
| Core Web Vitals (potential) | Fail risk (LCP) | 60 |
| Structured data | Pass (0 invalid JSON-LD) | 92 |
| JS rendering | Pass (SSR) | 96 |
| IndexNow | Not detected | n/a |

## Issues

### Critical
None.

### High
1. NEW (missed or introduced since 12-09). Local `/images/...` files are never resized. `src/lib/imagekit/next-loader.ts` appends `?w=&q=`, which static files ignore, so every srcset width returns the original. `/images/hero/hero-heritage-park.jpg?w=750&q=80` returns 913,408 bytes (JPEG), same as w=1920. This is the preloaded, initially active hero slide (likely the LCP element). Homepage hero transfer: heritage-park 892 KB, plotted-layout 837 KB, divine-enclave 687 KB, business-park-gate 361 KB (about 2.7 MB). The other three slides are `loading="lazy"` but stacked in the viewport, so they are likely fetched on first load too (not verified in a browser). Also large: bhumija-green-block-a-hero.jpg 435 KB, riyasat-heritage-extension-park.jpg 324 KB, riyasat-paradise-demarcated-plots.jpg 295 KB, suresh-kumawat.jpg 274 KB.
   Fix: move these to ImageKit (the loader already resizes and serves f-auto there, and CLAUDE.md requires property media on ImageKit), or commit pre-compressed WebP/AVIF at 2-3 widths. Mount or set `src` on inactive slides only when due. Verify: `curl -s -o /dev/null -w "%{size_download}" "<hero url with w=750>"` should be roughly 100 KB or less.

### Medium
2. OPEN. Parameter URLs return 200, indexable, internally linked, with duplicate title/description/H1: `/properties?city=Ajmer|Dholera|Jaipur|Kishangarh`, `/contact?budget=...&location=Jaipur`. `/properties?city=Nowhere` also returns 200. Canonicals correctly point to the clean URL, so impact is small. Fix: link to the existing /locations/<city> pages instead.

### Low
3. PARTLY FIXED. 404 titles: `/this-does-not-exist-xyz`, `/insights/x1`, `/locations/x1`, `/testimonials/x1` now say "Page not found". `/properties/<bad-slug>` still returns the brand tagline title (status 404 + noindex are correct). Fix: return the not-found title from the property route's generateMetadata.
4. OPEN. No Content-Security-Policy header (transport_check csp-missing).
5. OPEN. `/properties/Neelkanth-Nagar` returns 200 (canonical is lowercase). Optional 308.
6. OPEN. Testimonial pages are thin-ish (361-430 words). Above the crawler's 300-word threshold.
7. NEW. `http://ratiwaldreamestates.com/about` takes 2 hops to reach https://www. Every other variant is 1 hop (308). Platform-level (Vercel) and needed for HSTS; leave it.
8. OPEN. IndexNow: no reference in src/ or scripts/. Optional (Bing/Yandex; Google does not use it).
9. Sitemap lastmod: 11 of 44 share the timestamp 2026-12-08T10:26:47.770Z, likely a build or bulk-update stamp. Use real content dates.
10. Watch: cert (Let's Encrypt, SAN = www only) expires 2027-02-17, 55 days. Apex redirects without TLS error; auto-renewal expected.

### Not real issues (tool flags)
- page_checks `first-image-lazy-loaded`: false positive. The lazy first DOM image is slide 1; the carousel starts on slide 2 (`INITIAL_SLIDE_INDEX = 1`), which is eager and preloaded.
- page_checks `images-missing-dimensions` (6 of 14): next/image `fill` images in sized containers. Low CLS risk. Same as 12-09.

## Passes
- robots.txt 200. Search and user-fetch bots (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) allowed; private paths disallowed. GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended blocked: a deliberate-looking training opt-out, not an error, and it does not affect Search ranking.
- Sitemap: valid urlset, 44 URLs (was 41), no duplicates; all 44 return 200 with no redirect, self-canonical, no noindex; titles <=60 and descriptions 70-160 characters. The 5 crawled URLs beyond the sitemap are the parameter URLs.
- Crawl: 0 broken internal links, redirect chains, orphans, missing titles or descriptions. /faq has 48 inlinks; insights articles 4-27.
- Redirects: http to https, apex to www, and trailing slash are 308.
- Headers: HSTS preload, nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy. TLS 1.3, verified.
- On-page (homepage): one title (53), description (158), one H1, no heading skips, 14/14 images have alt, complete Open Graph, lang=en, viewport, 947 words, 975 DOM nodes. Note the extracted H1 reads "Jaipur ." in one parser and "Jaipur." in the crawler (markup spacing only).
- Rendering: server-rendered; rendered HTML matches raw (14 images, same size). No inline opacity:0 content in raw HTML. /llms.txt and /.well-known/api-catalog return 200 and are advertised by Link headers.
- Structured data: Organization/RealEstateAgent, WebSite, BreadcrumbList, FAQPage, Article, BlogPosting, RealEstateListing and others parse cleanly. FAQPage will not earn Google rich results for a commercial site.

## Changes since 2026-12-09
| Previous finding | Status |
|---|---|
| Parameter duplicate URLs | Open |
| Images without width/height | Open, low real risk |
| No CSP | Open |
| Generic 404 title | Fixed except /properties/<bad-slug> |
| Mixed-case slug 200 | Open |
| Thin testimonials | Open |
| Cert expiry watch | Same cert, 55 days left |
| IndexNow | Open |

## Not measured
- LCP, INP, CLS: no lab or field data. PageSpeed Insights API returned 429 (daily quota). The CWV score is from source and byte sizes only.
- Mobile layout and touch targets: no viewport render test.
- Search Console indexing status: not connected for this pass.
- IndexNow key file at an arbitrary filename cannot be discovered from outside.
- hreflang: none present (single language), nothing to validate.
