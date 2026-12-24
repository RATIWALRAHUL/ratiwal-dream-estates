# Performance findings - ratiwaldreamestates.com (2026-12-23)

**LAB DATA ONLY.** No Google API key, so no CrUX field data and no 75th-percentile pass/fail. INP cannot be measured in this lab run; TBT is a proxy. Lighthouse 13.5.0, mobile, simulated throttling, local Windows machine, run sequentially. Median of 3 runs per URL (range in brackets). One further home run timed out (240 s) and was replaced.

**Score: 62/100** (mean of the three median scores).

## Lab results (mobile)
| URL | Score | FCP | LCP | TBT | CLS | Transfer (KiB) |
|---|---|---|---|---|---|---|
| / | 66 (52-68) | 1.6s | 17.7s (17.4-18.7) | 233ms (197-808) | 0.009 | 4,610 |
| /properties | 67 (46-76) | 1.3s | 6.0s (5.9-6.1) | 411ms (143-2,561) | 0 | 1,602 |
| /properties/riyasat-paradise-ii | 52 (47-52) | 1.7s | 4.8s (4.7-5.0) | 2,125ms (2,052-5,171) | 0 | 878 |

Lab proxy: LCP poor on all three; CLS good; INP unknown (TBT high risk on the property page). TTFB 0.19-0.46s by curl (good).

TBT and score are noisy: Lighthouse warned of a slow test CPU in several runs (benchmarkIndex about 970-2,800). LCP and bytes were stable.

## Compared with 2026-12-09 (single run each then)
| URL | Score | LCP | TBT | Transfer (KiB) |
|---|---|---|---|---|
| / | 54 -> 66 | 4.9 -> **17.7s** | 1,860 -> 233ms | 1,056 -> **4,610** |
| /properties | 58 -> 67 | 5.3 -> 6.0s | 950 -> 411ms | 970 -> **1,602** |
| detail | 52 -> 52 | 4.4 -> 4.8s | 3,930 -> 2,125ms | 941 -> 878 |

TBT and score deltas are within machine noise; do not treat them as proven gains. The home and /properties weight increase is real.
Fixed since 12-09: /properties H1 no longer wrapped in Reveal (element render delay 2,213 -> 924ms); `.reveal` now hides only after JS marks it pending; fewer preloaded fonts.

## Top 5 causes
1. **Local images are served at full size (regression, commit 117f888).** `src/lib/imagekit/next-loader.ts` appends `?w=&q=` to `/images/...` files, which the static server ignores; `next.config.ts` sets `loader: "custom"`, so no optimizer runs. Confirmed by curl: hero-heritage-park.jpg returns 913,408 bytes, image/jpeg, at w=750. Home loads 3.9 MB of images (892, 838, 687, 436, 361, 325, 275 KiB); Lighthouse est. saving 3,123 KiB (home), 653 KiB (/properties).
2. **Three hero slides download during initial load** (heritage-park, plotted-layout, divine-enclave; about 2.4 MB), competing with the LCP image. No `fetchpriority=high` on the LCP image (lcp-discovery fails; `preload` alone does not set it).
3. **Property page LCP image is invisible until JS runs.** `.motion-image{opacity:0}` (globals.css) is lifted only by React state in `components/property/PropertyImage.tsx`. Element render delay 1,663ms of the observed LCP.
4. **Hydration / main-thread work.** Shared chunk 1zptjc2v3doye.js costs 1.0-1.6s CPU; property page has about 1,690 DOM elements and TBT above 2s; about 330-360 KiB of JS. About 14 KiB is legacy polyfills.
5. **Render-blocking CSS and fonts.** 46 KiB CSS, est. 250ms; fonts 126-174 KiB (five families declared in app/layout.tsx).

## Recommendations (impact order)
1. Move local hero, card and advisor images to ImageKit (the loader then resizes them; also matches the media rule), or commit pre-sized WebP files around 750-1200px. Expected: home weight down about 3 MB and LCP back to single-digit seconds. Check: curl an image URL and confirm a much smaller Content-Length.
2. Render only the active hero slide initially, mount the others after load; add `fetchPriority="high"` to the first slide and the property gallery main image.
3. Do not apply `opacity:0` to `preload`/priority images in PropertyImage. Expected: up to about 1.5s less render delay on the property page.
4. Dynamic-import below-the-fold client components on the property page (map, forms, lower gallery) and trim the DOM.
5. Inline or trim critical CSS, drop unused font families, set a modern browserslist.

Confidence: high for causes 1-3 (measured or read in code), medium for 4-5. Re-run with a PSI/CrUX key before reporting CWV pass/fail.
