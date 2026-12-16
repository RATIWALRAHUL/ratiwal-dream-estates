# 05. Technical SEO fixes

Date: 2026-12-09. Every change is local: uncommitted, undeployed. "Verified" means checked on the local production build with a real browser or HTTP requests.

## Verified-healthy (no change needed)

| Check | Result (local build, 41 sitemap URLs) |
|---|---|
| Status codes | All 41 sitemap URLs return 200; unknown route returns a real 404 with `noindex` |
| Canonical | Present on all 41, each equal to its own `https://www...` URL |
| Titles and descriptions | Present on all 41; **no duplicate titles** |
| H1 | Exactly one on all 41 |
| Robots meta | No sitemap page is noindex |
| robots.txt and sitemap | 200; robots lists the sitemap; sitemap has 41 URLs |
| JSON-LD | Parses on every page checked; 2 blocks per page |
| Redirects, HTTPS, www | Unchanged; single 308 hops confirmed earlier on the live site |

## Fixes

| ID | Issue | Files | Fix | Test evidence |
|---|---|---|---|---|
| T1 | React error #418 on the live home page | `src/components/layout/MobileNavigation.tsx` | Active-link state (which adds a dot element) is now computed only after mount via `useSyncExternalStore`, so the server HTML and first client render match | Live: error reproduced on `/` at 390 and 1440 px; it did not occur on 11 other live pages. Local build: 0 page errors on the home page at 5 widths. **Cannot be confirmed fixed on the live site until deployed** |
| T2 | 404 console error on every page | `src/components/layout/Footer.tsx` | `<Link href="/sitemap.xml">` replaced by `<a>` | Live: `GET /sitemap.xml?_rsc=...` 404 on every page. Local: no `sitemap.xml?_rsc` request |
| T3 | 404 page titled with the brand tagline | `src/app/not-found.tsx` | `title: "Page not found"` through `getMetadata`, still noindex | `/this-page-does-not-exist-xyz` -> 404, title "Page not found \| Ratiwal Dream Estates", noindex |
| T4 | Raw ISO timestamp visible ("verified for Jaipur: 2026-08-15T00:00:00.000Z"); hardcoded "Aug 2026" fallback on location cards | `src/lib/utils/verified-date.ts` (new), `LocationDetailHero.tsx`, `InfrastructureTimeline.tsx`, `MarketSnapshot.tsx`, `LocationCard.tsx` | Dates formatted as "15 Aug 2026"; a missing date now shows nothing instead of an invented one | Browser text of `/locations/jaipur`: "verified for Jaipur: 15 Aug 2026"; no ISO timestamp in visible text on Jaipur, Kishangarh, Bhiwadi |
| T5 | `/properties` H1 hidden until JavaScript runs; uppercase shield pill | `src/components/sections/properties/PropertiesHero.tsx` | Removed the `Reveal` wrapper from the label and H1; replaced the pill with a sentence-case label and a 6 px emerald dot (CLAUDE.md section 5) | H1 present in server HTML and not inside a `reveal` element; browser opacity 1 at all widths |
| T6 | Organization schema gaps | `src/components/seo/JsonLd.tsx`, `src/config/site.ts` | `areaServed` now lists Ajmer, Kishangarh, Dholera, Bhiwadi, Navi Mumbai, Panvel; unfounded `priceRange` removed; `contactPoint` added; confirmed street address and PIN and 7-day hours; `sameAs` de-duplicated | Parsed from the home page JSON-LD: all present, `sameAs` has no duplicates, 7 opening days |
| T7 | Masterplan block: broken image, mislabelled button | `src/components/property/detail/PropertyMasterplan.tsx` | See report 04 | Three pages with failing layouts show a clear message, no broken image, no dead link; a working page keeps its image and shows "View full layout" |
| T8 | Contact metadata with no location | `src/app/(marketing)/contact/page.tsx` | Title "Book a Site Visit in Jaipur"; description names the Badarwas office near Mansarovar Metro | Rendered `<title>` and meta description confirmed |
| T9 | Founder email capitalised in schema and visiting card | `src/config/site.ts`, `src/components/home/DigitalVisitingCard.tsx` | Lowercase official address | No `Sureshkumawat` in rendered HTML |

## Not changed, with reasons

- **Parameter URLs and canonicals:** correct already (report 08).
- **Sitemap `lastmod`, `priority`, `changefreq`:** the sitemap is generated from database dates; the repeated timestamp is data, not code. Google ignores `priority` and `changefreq`.
- **CSP header, mixed-case slug redirect:** low value, not required; deferred.
- **Retired project URLs returning 404:** correct for removed projects.
- **IndexNow:** needs a key file and a decision.
