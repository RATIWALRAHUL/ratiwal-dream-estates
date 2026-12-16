# 00. Baseline findings (Semrush + SEO Optimizer + Search Console)

Date: 2026-12-09. This file records what each source reported, what I verified against the live site and the code, the root cause, and whether a code fix is possible. "Live" means https://www.ratiwaldreamestates.com fetched on 2026-12-09.

## Sources read

| File | Read? | What it contains |
|---|---|---|
| `docs/seo-input/www.ratiwaldreamestates.com_mega_export_20261209.xlsx` | Yes | Semrush export: 55 URL rows, one sheet, **counts per URL only** (no list of the broken destinations) |
| `docs/seo-input/report.pdf` (18 pages) | Yes (text extracted) | SEO Optimizer report: grade A-, 14 recommendations |
| `docs/seo-input/SEO Crawls.pdf` (1 page) | Yes | Semrush crawl summary: 43 pages, 19 issues, **status "In progress on page 18 of 43"** (the crawl was incomplete) |
| Search Console export (Downloads, 2026-12-08, data to 2026-12-06) | Yes | See report 02 |

Limits: the Semrush export has no destination URLs, so each "broken external link" had to be reconstructed by extracting every link from the live pages and testing it. A Semrush re-audit cannot be run from here.

## Semrush: counts reproduced

| Issue | URLs | Occurrences | Matches your baseline |
|---|---:|---:|---|
| Broken external links | 47 | 153 | Yes |
| Low text-to-HTML ratio | 47 | 47 | Yes |
| Content not optimized | 10 | 10 | Yes |
| Resources formatted as page links | 10 | 10 | Yes |
| Pages with only one internal link | 9 | 9 | Yes |
| Broken internal images | 3 | 3 | Yes |
| External resources returning HTTP 403 | 2 | 2 | Yes |
| Broken external images | 1 | 1 | Yes |

**All 55 URL rows classified (Calculated):** 42 content pages with findings, 4 content pages with none, 5 parameter URLs with findings (`/properties?city=Ajmer|Dholera|Jaipur|Kishangarh` and `/contact?budget=...&location=Jaipur`), and 4 PDFs under `/documents/` with none. Three rows repeat the homepage (`https://www.ratiwaldreamestates.com`, the same with a trailing slash, and the apex `https://ratiwaldreamestates.com/`), so there are **44 distinct page paths**. The eight categories add up to **235 occurrences**, which come from far fewer root causes (see below): one WhatsApp link generator, one masterplan component and one footer link, plus three data records.

## Issue-by-issue

### B1. Broken external links (47 URLs, 153 occurrences)

| Field | Result |
|---|---|
| Original evidence | Per-URL counts only. Page `/properties` 10, project pages 4 to 5, location pages 2 to 6, most other pages 1 |
| Verification | **The count per page equals the number of unique `wa.me` (WhatsApp) URLs on that page** on 33 of 38 compared pages (the rest differ by one). `/properties` has 10 project WhatsApp links and Semrush reports 10; pages with only the header or footer WhatsApp link report 1. Pages with 4 to 5 government or news links but one WhatsApp link report 1. So the 153 occurrences are WhatsApp links, not the government or news links. |
| Actual response from `wa.me` | **Not broken.** Every `wa.me` URL returns HTTP 302 to `api.whatsapp.com/send/...` and 200 for a browser user agent, a Semrush user agent and a HEAD request (tested 2026-12-09) |
| Root cause | **External crawler limitation (probable):** WhatsApp's service does not answer Semrush's bot in a way Semrush counts as OK. Cannot be confirmed without Semrush's raw response. One source component (`generateWhatsAppUrl` in `src/lib/whatsapp.ts`) produces every link, so there is a single root cause, not 153. |
| Real broken external links found | Only the two Webflow-hosted layout images (see B6) and one ImageKit layout image (B7). Government and news destinations: 40 return 200; `pib.gov.in` (2 pages) returns 403 only to a bot UA; 6 government hosts fail Python's TLS check but answer with `curl -k` (certificate chain issue on their side); `maharera.mahaonline.gov.in` times out from here (1 link, 2 pages) |
| Severity | P2 (crawler noise) with 3 genuine P1 image failures |
| Code fix possible | WhatsApp links: no change recommended (working CTAs must be preserved). Images: yes (see B6, B7) |

### B2. Low text-to-HTML ratio (47 URLs)

Root cause: the Next.js page includes about 94 KB of inline RSC data and a large amount of markup per card. Homepage HTML is 221 KB raw but 31 KB brotli. Not a Google ranking factor. **No filler text will be added.** Classified "not actionable" apart from general markup hygiene.

### B3. Content not optimized (10 URLs)

Pages: `/locations/jaipur`, `/locations/ajmer`, `/locations/navi-mumbai`, `/insights`, `/testimonials`, `/why-choose-us`, `/properties/happy-greenova-city`, `/disclaimer`, `/privacy-policy`, `/terms-of-service`. Semrush gives no reason (it ties this to a target keyword, which is not set for these pages). Treated per page type: three legal pages are not changed; location pages and the insights index are improved with verified content only (see report 06).

### B4. Resources formatted as page links (10 URLs)

All ten are the project pages. **Root cause found in code:** `PropertyMasterplan.tsx` renders a button labelled "Download PDF" with the `download` attribute that points to the layout **image** file (`.jpg` or `.webp`), not a PDF; for a cross-origin file the `download` attribute is ignored. Fixed (label by actual file type, `download` only for same-origin files, `target=_blank rel=noopener noreferrer` otherwise).

### B5. Pages with only one internal link (9 URLs)

Not in the export per URL (the sheet shows 1 for nine pages). Crawl (46 pages, live) shows pages with exactly one inbound link: the 4 testimonial case-study pages, the 4 `?city=` filter URLs and 1 `?budget=` contact URL. The parameter URLs are canonicalised variants (not separate pages). The case studies had a single inbound link from `/testimonials`; `getCaseStudiesForLocation()` existed but was never used. Fixed: location pages now link to their case studies.

### B6. Broken internal images (3) and B8. HTTP 403 (2)

| Page | Failing image | Response | Root cause |
|---|---|---|---|
| `/properties/bhumija-green-block-a` | `cdn.prod.website-files.com/.../6a116960ab1112b07709b114_layout.jpg` | **403** to every visitor (also via `/_next/image` 502) | The layout map is hosted on the developer's Webflow CDN, which refuses other sites (hotlink protection). The URL is stored in the property's `masterplan.imageUrl` and `fileUrl` in MongoDB. The same page's gallery already uses a local copy. |
| `/properties/riyasat-heritage-extension` | `.../6a116a8dab1112b0770a09e0_layout.jpg` | **403** | Same |
| `/properties/happy-business-park` | `ik.imagekit.io/.../happy-business-park-layout.webp` | **400, header `ik-error: ELIMIT - Exceeds image resolution limit of 25.0 MP`** | The file is 7680 x 4320 (33 MP), above ImageKit's 25 MP limit. This is also the one "broken external image" |

Extra finding: the local file `public/images/properties/happy-business-park-layout.webp` is **not** a layout map. It is a 3D render of the entrance gate (identical to `happy-business-park-hero.webp`), so it cannot be used as the layout. The real layout file is missing.

Extra finding: `public/images/properties/bhumija-green-block-a-layout.webp` is headed "BHUMIJA GREEN, Village Nindar, RERA RAJ/P/2025/4536" while the property page says Sikar Road and RERA `RAJ/P/2025/4362`. Owner must confirm.

### B7. Not in Semrush: React hydration error and prefetch 404 (SEO Optimizer "JavaScript errors")

Reproduced on the live site with a headless browser:
- **Every page:** `GET /sitemap.xml?_rsc=...` returns **404** and logs a console error. Cause: the footer used a Next `<Link href="/sitemap.xml">`, which prefetches the file as a page. Fixed with a plain `<a>`.
- **Home page only:** one uncaught `Minified React error #418` (hydration mismatch). Investigated below in report 09.

## SEO Optimizer findings (all 14)

| Recommendation | Verified | Result |
|---|---|---|
| Execute a link building strategy | Backlinks: weak, domain strength 1 | Off-page; plan in report 07 of `seo-fixes` (manual actions) |
| Use keywords across HTML tags | Keyword table shows "jaipur", "ratiwal dream estates", "pricing price on request", "verified land" | Partly addressed (metadata and headings, report 06) |
| Defer render-blocking resources | PSI says 0.6 s estimated saving | Report 09 |
| Create Google Business Profile | Report says none linked to the site. **Owner says one exists.** | Ensure the profile's website field is set to `https://www.ratiwaldreamestates.com/`; manual |
| Implement an analytics tracking tool | None found (true) | Events and optional GA4 added (report 10) |
| Install a Facebook Pixel | None | Not added: needs consent and a Pixel ID; manual |
| Resolve JavaScript errors | Confirmed (B7) | Fixed in part |
| Remove inline styles | Present | Not changed; low value |
| Remove clear-text email addresses | `mailto:` links and visible emails | Not changed; the business email is a deliberate contact method |
| Add DMARC / SPF | DNS checked | See report 07 manual actions: DKIM and a Resend SPF exist; no DMARC; no root SPF |
| Create and link X / LinkedIn profile | None linked | Manual: only if profiles exist |
| Add business address and phone to site | Address was missing | **Done in code** (owner-confirmed address); not live until deployed |
| Core Web Vitals | "Insufficient real-world data" | Expected for a new site |
| PageSpeed (US servers) | **Mobile 95, desktop 100; LCP 2.5 s, TBT 0.01 s, CLS 0** | Earlier local Lighthouse (mobile 52 to 58) was a pessimistic dev-machine measurement; see correction in report 09 |

## Search Console (real data) in one paragraph

34 clicks, 1,705 impressions, 1.99% CTR, average position 9.8 over 2026-11-05 to 2026-12-06; impressions doubled in the last week. Nearly all visibility is non-branded, mostly legal-guide queries and project names; broad "plots in Jaipur" terms do not appear. Details in `reports/seo/02-search-console-analysis.md`.
