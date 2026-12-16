# 09. Performance and JavaScript errors

Date: 2026-12-09. **Lab data only. No field Core Web Vitals (CrUX) exist for this site** (Google's own PageSpeed result says "insufficient real-world speed data"). Nothing below claims a field improvement.

## JavaScript errors (SEO Optimizer: "page is reporting JavaScript errors during load")

Reproduced on the live site with a headless browser and traced to two causes.

| Error | Where | Root cause | Fix | After (local build) |
|---|---|---|---|---|
| `Minified React error #418` (hydration mismatch) | Live `/` only (not on 11 other pages tested) | `MobileNavigation` renders a dot element for the active link; the server HTML had "Home" inactive, the browser had it active | Active state computed after mount (`useSyncExternalStore`); `src/components/layout/MobileNavigation.tsx` | 0 page errors on `/` at 360, 390, 768, 1024, 1440 px. Dot appears after mount (1 dot) |
| `GET /sitemap.xml?_rsc=... 404` console error | Every live page | Footer `<Link>` to an XML file is prefetched as a page | Plain `<a>`; `src/components/layout/Footer.tsx` | No such request |
| Two console errors on localhost (Vercel analytics script 404 and MIME) | Local only | `/_vercel/insights/script.js` is served only on Vercel | None needed | Not a production error |
| Layout-image requests (403 / 400) | 3 project pages | See report 04 | UI hardened; data fix pending | 3 failing requests remain until the database is corrected; no visible breakage |

Over 90 page loads (18 pages x 5 widths) on the final build: **0 uncaught exceptions**.

## Performance: what is and is not comparable

Three measurements exist and they disagree, so read them carefully:

| Measurement | Mobile result | Notes |
|---|---|---|
| Google PageSpeed (inside the SEO Optimizer report, US servers) | **Score 95**, FCP 1.5 s, **LCP 2.5 s**, TBT 0.01 s, CLS 0 (desktop 100, LCP 0.7 s) | The best lab reference we have |
| Local Lighthouse 13.5 run earlier in this audit (Windows dev machine, simulated throttling) | Score 52 to 58, LCP 4.4 to 5.3 s, TBT 0.9 to 3.9 s | Pessimistic; it should not be used for pass/fail. Earlier reports quoting it have been corrected |
| Playwright, same browser and 4x CPU throttle against live and local (below) | See table | Indicative only; local has no network latency |

Same-browser comparison (median of 3 runs, mobile viewport 390 x 844, CPU 4x slower, no network throttle; `transfer` in KB):

| Page | Where | TTFB ms | FCP ms | LCP ms | Long-task time ms | CLS | Transfer KB |
|---|---|---:|---:|---:|---:|---:|---:|
| `/` | live (before) | 151 | 1,856 | 1,856 | 753 | 0 | 1,062 |
| `/` | local (after) | 10 | 528 | 528 | 409 | 0 | 1,052 |
| `/properties` | live (before) | 174 | 1,140 | **3,052** | 335 | 0 | 974 |
| `/properties` | local (after) | 15 | 764 | **764** | 402 | 0 | 964 |
| `/properties/neelkanth-nagar` | live (before) | 154 | 2,180 | 2,180 | 433 | 0 | 977 |
| `/properties/neelkanth-nagar` | local (after) | 12 | 648 | 648 | 469 | 0 | 966 |

What can be said:

- **`/properties`: the gap between first paint and largest paint disappeared** (3,052 vs 1,140 ms live; 764 vs 764 ms local). That is the effect of removing the `Reveal` wrapper, which had hidden the H1 until JavaScript ran. This is the one change here that is clearly attributable.
- **TTFB, FCP and LCP differences between live and local are mostly network latency** (local TTFB 10 ms vs about 150 ms) and must not be read as a speed-up.
- **Transfer size is unchanged** (about 1% lower). **Long-task time is similar.** CLS is 0 everywhere.
- The new analytics code adds a very small client component (one click listener and a helper); it does not add a script request unless a GA4 ID is configured.
- The homepage hero image changed from an 813 KB JPEG to a 361 KB WebP source. It is served through `next/image`, which resizes it, so the transfer total above barely moves.

## Deliberately not changed

The brief says not to rewrite performance that tests well. Not touched: fonts (six families), render-blocking CSS, bundle splitting, hydration cost. Google's PageSpeed (95 / 100) does not call for it. If field data later show a poor LCP or INP, start with the hydration cost and the font preloads.

## Not measured

Field LCP/INP/CLS, a repeatable Lighthouse run on the final build (Lighthouse is not installed in this environment and adding it was outside scope), JavaScript bundle size per route (the build output does not print sizes), and INP.
