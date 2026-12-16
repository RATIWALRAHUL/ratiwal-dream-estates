# 01. Technical SEO audit

> **Correction (2026-12-09, later in the session):** the Lighthouse figures in this file came from a local run on a Windows development machine with simulated throttling and are pessimistic. Google's own PageSpeed run (inside the SEO Optimizer report supplied later) gave **mobile 95, desktop 100, LCP 2.5 s, TBT 0.01 s, CLS 0**. Treat the local figures as indicative only; the real-user (field) data still do not exist. See `reports/seo-fixes/09-performance-and-js-fixes.md`.

Date: 2026-12-09. Site: https://www.ratiwaldreamestates.com/. Mode: audit only.

Evidence labels used in every report: **[Observed]** seen directly in the code, a live response or a tool run; **[Calculated]** derived from observed numbers; **[Estimate]** judgement without measurement; **[Hypothesis]** an idea to test.

## 1. Architecture and coverage (Phase 1)

| Item | Finding | Label |
|---|---|---|
| Framework | Next.js 16.3.0, React 19.2.8, App Router, TypeScript | Observed (package.json) |
| Hosting | Vercel (`Server: Vercel`, `x-vercel-cache`) | Observed |
| Data | MongoDB Atlas via Mongoose; properties, locations, case studies and insights come from the database | Observed |
| Media | ImageKit plus local `/images/...`; `next/image` with avif and webp enabled | Observed |
| Rendering | Server-rendered HTML. Homepage has about 968 to 1,256 words, an H1 and JSON-LD in the first response, no JavaScript needed to read content | Observed |
| Metadata | One helper, `getMetadata()` in `src/lib/seo.ts`: title suffix " \| Ratiwal Dream Estates", canonical, Open Graph, Twitter, robots | Observed |
| Sitemap | `src/app/sitemap.ts`, database-driven, throws if the database returns 0 properties or locations (build fails instead of shipping a degraded sitemap) | Observed |
| robots | `src/app/robots.ts`; blocks `/admin /dashboard /portal /partner /kyc /payments /preview /api /internal` | Observed |
| Middleware | `src/middleware.ts`: auth redirects, database-driven slug-change redirects, Markdown content negotiation, Link headers | Observed |
| Location indexing rule | `isLocationIndexable()`: a location is indexable if it has FAQs, micro-markets or infrastructure, or any published property | Observed |
| Structured data | `src/components/seo/JsonLd.tsx` and `src/lib/schema.ts` | Observed |
| Analytics | `@vercel/analytics` only. No GA4, GTM or ad pixels in `src` | Observed |
| Existing SEO tooling | A Search Console dashboard, models and sync routes exist in the repo (`src/lib/seo-analytics`, `/api/dashboard/seo/sync`), but it is not connected (see report 02) | Observed |

**Integrations available in this audit:** Claude SEO skills and agents (used), local Lighthouse 13.5 (used), Playwright (used), own crawler `crawl_site.py` (46 pages, depth 4), WebSearch (not live Google). **Not available:** Search Console MCP and data, PageSpeed Insights and CrUX (no API key; PSI quota returned 429), Chrome DevTools MCP, Screaming Frog, any paid keyword tool, Moz, Bing Webmaster, DataForSEO. Nothing below relies on them.

## 2. Crawling and indexing (Phase 4)

| Check | Result | Evidence | Label |
|---|---|---|---|
| robots.txt | Valid; allows Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot; blocks GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended (training bots) | `/robots.txt` | Observed |
| XML sitemap | One valid `urlset`, 41 URLs, 0 duplicates, all 200, none noindex, canonical equals loc; 42 image URLs all 200 | `/sitemap.xml` | Observed |
| Sitemap index | None; not needed at 41 URLs | 404 on common index paths | Observed |
| Submitted to Google | **Unknown** (no Search Console access) | - | Not verifiable |
| Canonicals | Present and correct on all sampled pages; parameter URLs canonicalise to the clean URL | crawl | Observed |
| Noindex | Only on 404 and private routes | crawl, headers | Observed |
| Redirect chains | None. http to https is one 308; apex to www one 308; `/properties/` to `/properties` | curl | Observed |
| Broken internal links | 0 of the 46 crawled pages | crawl | Observed |
| 404 and 500 | Unknown routes return a real 404 with noindex | live fetch | Observed |
| Orphan pages | 0 | crawl vs sitemap | Observed |
| Parameter URLs | `/properties?city=Ajmer\|Dholera\|Jaipur\|Kishangarh` and `/contact?budget=..&location=..` return 200 with the same title, description and H1 as the parent; 1 internal link each; not in the sitemap; an invalid city value also returns 200 | crawl | Observed |
| Listing pagination | Not applicable today: all 10 properties are on one `/properties` page | `/properties` | Observed |
| Mixed-case slug | `/properties/Neelkanth-Nagar` returns 200 with a canonical to the lowercase slug | curl | Observed |
| Dynamic URL discoverability | Every property and location URL is in the sitemap and linked from `/properties` or `/locations` | crawl | Observed |
| Mobile-first readiness | Viewport meta set, no horizontal scroll, same content on mobile and desktop | Playwright | Observed |
| 11 identical `lastmod` values | `2026-12-08T10:26:47.770Z` on 8 property pages and 3 location pages looks like a database seed time, not an edit date | sitemap | Observed (cause is a hypothesis) |
| `priority` and `changefreq` | Present on all 41 URLs; Google ignores both | sitemap | Observed |

**Indexing result:** nothing found that blocks crawling, indexing or rendering. There is no P0 issue.

## 3. Next.js specifics

- Metadata is generated per route through `getMetadata()`; locations and properties use `generateMetadata`. Revalidate is 60 to 120 seconds on catalogue and location routes. [Observed]
- Open Graph and Twitter tags are present. Several articles and blog posts use the shared image `/images/locations/jaipur.jpg`. [Observed]
- JavaScript-dependent content: the `Reveal` component renders content with class `reveal` (opacity 0) in the server HTML and reveals it after hydration. Text is in the HTML, so Google can read it, but it is invisible to users until JavaScript runs (see section 5). [Observed]
- Important property facts (name, location, RERA line, plot sizes, narrative) are in the initial HTML. [Observed on Aero Crystal, Bhumija Green Block A, Riyasat Paradise II, Neelkanth Nagar]
- Markdown delivery via `Accept: text/markdown`, `llms.txt`, `/.well-known/api-catalog`, `mcp.json`, `agent-skills.json` already exist. [Observed]

## 4. Security headers

HSTS (preload-eligible), `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` present. **No Content-Security-Policy.** The certificate (Let's Encrypt) expires 2027-02-17 and Vercel renews it automatically. [Observed]

## 5. Performance: laboratory data only

**No real-user (CrUX / Search Console) Core Web Vitals data is available.** Everything below is lab data from local Lighthouse 13.5, mobile, simulated throttling, one run per page, on a Windows development machine. TBT is probably inflated by the machine. Treat as directional.

| URL | Perf score | LCP | TBT | CLS | TTFB |
|---|---|---|---|---|---|
| `/` | 54 | 4.9 s | 1,860 ms | 0 | 0.28 s |
| `/properties` | 58 | 5.3 s | 950 ms | 0 | 0.32 s |
| `/properties/riyasat-paradise-ii` | 52 | 4.4 s | 3,930 ms | 0 | 0.68 s |

- Lab LCP fails (over 2.5 s) on all three pages. [Observed]
- LCP is not a network problem: TTFB, load delay and load duration are each under about 350 ms. Element render delay is 1.2 s on the home page, 2.2 s on `/properties` and 1.5 s on the detail page. Cause: hydration cost, about 320 KB of JavaScript over 31 to 36 requests. [Observed; cause is the agent's reading of the trace]
- On `/properties` the LCP element is the H1, which sits inside `.reveal` (opacity 0 until JavaScript adds `is-visible`). [Observed]
- The detail-page main gate image has no `priority`, `fetchpriority` or preload. The home hero is preloaded but has no `fetchpriority` and runs a zoom animation. [Observed]
- Fonts: `layout.tsx` imports six Google font families; four preload; two preloaded files are 150 KB and 121 KB. [Observed]
- Two render-blocking CSS files (45 KB brotli + 2 KB), about 300 ms estimated. [Estimate]
- INP: not measurable. Risk is high because 9 to 12 long tasks per page and one 2.9 s task on the detail page (about 1,690 DOM nodes). [Observed lab proxy; INP itself unknown]
- Fine: CLS 0, TTFB under 0.8 s, brotli, immutable static assets, avif/webp, no heavy third-party scripts (only `@vercel/analytics`). Home HTML 221 KB raw, 31 KB brotli. [Observed]
- Hero and primary property images use local `/images/...` paths, not ImageKit (conflicts with project rule), and `/images/placeholders/insight-placeholder.jpg` loads on the home page (conflicts with the no-dummy-image rule). [Observed]

## 6. Mobile usability (Playwright, `/`, `/properties`, `/locations/jaipur`)

Passes: no horizontal scroll, one H1 per page, 16 px base font, primary CTA above the fold, navbar clearance 84 px desktop and 62 px mobile, CLS below 0.001. Problems: the chatbot button overlaps the Location dropdown (home) and the search input end (`/properties`) on mobile; 23 to 32 tap targets per page under 24 x 24 px (an upper bound: counts include off-screen links); raw ISO timestamp visible on `/locations/jaipur`. [Observed]

## 7. Findings

| ID | Finding | Evidence | Severity |
|---|---|---|---|
| T1 | Parameter URLs duplicate parent title, description and H1 and are linked internally | crawl (5 URLs) | Medium. Canonicals are correct, so index risk is low. Both parameters power working features (city filter, calculator prefill). |
| T2 | Lab LCP 4.4 to 5.3 s on three pages | Lighthouse | High (lab) |
| T3 | `.reveal` hides the `/properties` H1 until hydration | Lighthouse LCP element | High |
| T4 | No CSP header | curl | Low |
| T5 | 404 title is the brand tagline; mixed-case slug returns 200 | live fetch | Low |
| T6 | Identical sitemap `lastmod` on 11 URLs | sitemap | Low |
| T7 | Local `/images/...` hero and property images; placeholder image on home | network, sitemap | Medium (project-rule conflict) |
| T8 | Images missing width/height on 6 of 14 homepage images (next/image `fill`; CLS is 0) | crawl | Low |
| T9 | Raw ISO timestamp on location pages | Playwright | Medium (user-visible) |
| T10 | IndexNow not set up | not detected | Low |

## 8. Not checked

Field Core Web Vitals; INP; Search Console coverage and sitemap submission status; touch targets at real device sizes; IndexNow key file; hreflang (single-language site).
