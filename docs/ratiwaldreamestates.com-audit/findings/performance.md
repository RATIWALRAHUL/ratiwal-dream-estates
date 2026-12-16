# Performance findings - ratiwaldreamestates.com (2026-12-09)

Method: lab only. No Google API key, so PSI hit the keyless rate limit and CrUX/field data was NOT available (no 75th-percentile pass/fail is possible). Lighthouse 13.5.0 mobile (simulated throttling) was run locally via the guarded wrapper, one run per page, plus header and HTML analysis. Rendered with sandbox enabled.
Caveat: single run each on a Windows dev machine; TBT/LCP are noisy and TBT is likely inflated. Treat as directional.

## Lab results (mobile)
| Page | Perf score | FCP | LCP | TBT | CLS | TTFB (curl) | Transfer |
|---|---|---|---|---|---|---|---|
| / | 54 | 1.6s | 4.9s (poor) | 1,860ms | 0 | 0.28s | 1,056 KiB |
| /properties | 58 | 1.4s | 5.3s (poor) | 950ms | 0 | 0.32s | 970 KiB |
| /properties/riyasat-paradise-ii | 52 | 1.6s | 4.4s (poor) | 3,930ms | 0 | 0.68s (cache HIT) | 941 KiB |
Other runs of the same pages scored 51-53, so the score band is about 50-58.

Field CWV status: UNKNOWN (no CrUX). Lab proxy: LCP fail, INP-risk high (TBT poor on all three), CLS pass (0, no shifts).

## LCP
- LCP is NOT a network problem. Subparts (home): TTFB 151ms, load delay 86ms, load duration 135ms, element render delay 1,188ms. Detail page: TTFB 151, load delay 333, load duration 171, render delay 1,533ms. /properties: TTFB 181, render delay 2,213ms.
- Render delay = main thread busy with hydration (about 320 KB transferred JS across 31-36 script requests; main bundle chunk 0p6zdjaz7osvp.js = 75 KB br, about 1.0-1.1s scripting) and JS-gated reveal animations.
- /properties LCP element is the H1 (`#properties-hero-title`), wrapped in `.reveal` which is `opacity:0` in globals.css until a script adds `.is-visible` (Reveal.tsx). The H1 is invisible until hydration finishes. Fix: render the above-the-fold H1 without `.reveal` (or make `.reveal` visible by default and animate only after JS).
- Home LCP is the first slide of HeroSlider (`img.hero-slide-image`, /images/hero/hero-township-gate.jpg via /_next/image). It is preloaded (link rel=preload as=image with srcset) and not lazy, but Lighthouse flags no `fetchpriority=high` on it. Slides 2-4 are lazy (good). The hero also runs a drone-zoom scale animation layer that delays paint stability.
- Detail page LCP is the main gate image (ImageKit original via /_next/image, w=~384-750). No preload, no `fetchpriority=high`/`priority` found in the markup, discovery insight failed (priorityHinted=false). Resource load delay 333ms.
- Hero and primary property images are served from /images/... local files through the Next image optimizer, while card/gallery images are ImageKit URLs wrapped by /_next/image. That is a double hop (Vercel optimizer fetches ImageKit; ImageKit originals are about 288 KB). Either use an ImageKit loader (transformations `tr=w-...,f-auto`) or keep the optimizer, but not both. Also note CLAUDE.md says all media lives on ImageKit; hero images are local (policy point, not a perf one).

## Render-blocking / CSS / fonts
- 2 render-blocking CSS files: 0i3wk-iizh-ay.css (45 KB br) and 3-33g3vwhsmn-.css (2 KB). Lighthouse est. 300ms FCP/LCP wasted (render-blocking insight score 0-0.5). Likely mostly Tailwind plus a large globals.css (~700+ lines of hand CSS). Inline critical CSS or purge unused CSS.
- Six Google fonts are loaded in app/layout.tsx (Fraunces, Plus Jakarta Sans, Instrument Serif, JetBrains Mono, Playfair Display, Alex Brush); 4 are preloaded. Two preloaded files are 150 KB and 121 KB woff2 (about 270 KB, more than 25% of page weight) and compete with the hero image on mobile bandwidth. Cut to 2-3 families, subset, limit weights, drop preload for non-critical fonts (mono, script).
- Two brand SVG logos are preloaded as images (white + dark); only one is visible at a time. Remove one preload.

## JavaScript / INP risk
- TBT 950-3,930ms; 9-12 long tasks per page. Largest: the document itself 400-800ms (parsing/hydrating 94 KB inline RSC payload on home, 59 KB on detail), shared chunk 0p6zdjaz7osvp.js up to 393ms, detail-page chunk 1191lj8_x8otc.js 425ms, and one 2.9s "unattributable" task on the detail page (likely hydration of a ~1,690-element tree plus map/gallery/forms).
- Legacy JavaScript insight: about 14 KiB of polyfills/transpilation (update browserslist/target).
- Legacy "max potential FID" values are not used; INP is the metric. Real INP unknown. Risk drivers: heavy hydration on first interactions, reveal/IntersectionObserver per section, count-up animation, hover scale transitions, filter UI in PropertiesFilterSection (client-side filtering of the catalog).
- Detail page has ~1,693 elements (above the 1,500 guideline). Home is about 1,030.
- No third-party scripts besides @vercel/analytics (small). Good: no tag-manager or chat widget main-thread cost.

## Document / server / caching
- Home HTML 221 KB raw, about 31 KB brotli. TTFB 0.28s (home), 0.32s (/properties), 0.68s on detail (Vercel HIT, bom1). Good; below 0.8s. `Cache-Control: public, max-age=0, must-revalidate` with `X-Nextjs-Prerender` (static, revalidated at edge). Fine for HTML. 221 KB is mostly inlined RSC flight data (94 KB scripts) - not a blocker, but trim props passed to client components.
- Brotli enabled, HTTP static assets are `immutable`.

## CLS
- 0 on all three pages in lab; no layout shifts reported. Images use next/image fill with sized parents. Keep it.

## Images
- Homepage images: 11 requests, about 238 KB; 11 of 14 imgs lazy-loaded below the fold. Est. savings: 23 KiB (hero-heritage-park.jpg and others at q=75-85; a q=85 insight-placeholder.jpg 30 KB). Also /images/placeholders/insight-placeholder.jpg is loaded on the homepage: a placeholder image, conflicting with the project's no-dummy-image rule.
- Next image formats avif/webp are enabled (good).

## Prioritized recommendations (impact order)
1. (High, LCP/INP) Cut hydration cost: lazy-load/dynamic-import below-the-fold client components (gallery, map, forms, FAQ, filter), keep the shared chunk smaller, and reduce RSC payload passed to client components. Target TBT < 300ms.
2. (High, LCP) Make LCP elements visible without JS: remove `.reveal` from the /properties H1 and other above-the-fold copy; no opacity:0 until hydration.
3. (High, LCP) Add `priority` / `fetchPriority="high"` plus `sizes` to the detail-page main gate image and the first hero slide; add a preload for the detail hero. Stop the zoom animation on the LCP image or delay it.
4. (Medium, FCP/LCP) Reduce fonts from six families to 2-3; subset and drop the 150 KB + 121 KB preloads for non-critical faces. Expected: about 150-270 KB less on mobile.
5. (Medium) Trim CSS (45 KB br), inline critical CSS; remove the unused brand-logo preload.
6. (Low) Update browserslist to drop 14 KiB legacy JS; compress q=85/80 images to q=70-75; remove the placeholder image from the homepage.
7. (Low) Consider an ImageKit loader to avoid the double image hop.

## Confidence
Medium-low overall: one lab run per page, no field data. Directionally confident that LCP is limited by main-thread render delay (not network), and that fonts, JS hydration and `.reveal` gating are the main levers. Re-run with a Google API key for CrUX/PSI before reporting CWV pass/fail.
