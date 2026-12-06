# Owner TODO: items only the owner can provide

Status as of **2026-11-29**. Nothing here has been guessed. Values live in `src/config/site.ts` (`siteConfig.entity`) and are **omitted from the page and from JSON-LD while empty**.

## 1. Business entity (schema, `sameAs`, local SEO): all empty

| Item | Where it goes | Status |
|---|---|---|
| Verified **Google Business Profile** URL | `siteConfig.entity.sameAs` | ☐ TODO_OWNER |
| Verified **Facebook** URL | `siteConfig.entity.sameAs` | ✅ added: facebook.com/ratiwaldreamestates |
| Verified **Instagram** URL | `siteConfig.entity.sameAs` | ✅ added: instagram.com/ratiwaldreamestates |
| Verified **LinkedIn** URL | `siteConfig.entity.sameAs` | ☐ TODO_OWNER |
| Verified **YouTube** URL | `siteConfig.entity.sameAs` | ✅ added: youtube.com/@ratiwaldreamestates |
| **RERA registration page** URL for the agent registration | `siteConfig.entity.sameAs` | ☐ TODO_OWNER |
| Confirmed **office street address** | `siteConfig.entity.streetAddress` | ☐ TODO_OWNER |
| Confirmed **PIN code** | `siteConfig.entity.postalCode` | ☐ TODO_OWNER |
| Office **coordinates** (optional) | `siteConfig.entity.geo` | ☐ TODO_OWNER |

Current output: `Organization.sameAs` now lists the 3 confirmed profiles; `streetAddress`, `postalCode` and `geo` stay absent from the HTML until filled. `siteConfig.social` still holds `"#"` placeholders; the schema ignores them. The database `organizationsettings.general` holds an apex `websiteUrl`, a `support@` email and social links that were never verified (see `SEO_COMBINED_REPORT.md`, section SEO_CANONICAL_DATABASE_CLEANUP_PLAN, D7).

## 2. RERA

- ☐ Confirm every number in `docs/rera-to-verify.md` on the Rajasthan RERA portal (agent + 9 projects).
- ☐ Provide the registration-page URL per project so a visible "RERA Reg. No." link can be added. None is shown until you supply one.

## 3. Prices

- All 9 properties are `ON_REQUEST`, so **no `Offer` schema is emitted** (and no price is shown).
- ☐ Tell me which properties will show a public starting price; the code is ready (`Offer` is emitted automatically once a property is set to a public price with a numeric starting price).

## 4. Content facts

- ☐ **Kishangarh** (`/locations/kishangarh`): the record has about 34 words. The page is **now `noindex` and out of the sitemap**, automatically, until it has FAQs, micro-markets or infrastructure items. Facts needed are in `docs/content-needed.md`.
- ☐ Shorter insight articles (all under 1,000 words): suggested sections in `docs/content-needed.md`.
- ☐ Approve or edit the proposed location answers in `docs/location-answers-proposed.md` (Jaipur, Navi Mumbai, Ajmer, Panvel, Bhiwadi). Not published.

## 5. Claims to confirm

- ☐ **"JDA approved".** The homepage **title** no longer claims it (it is now "Ratiwal Dream Estates | Plots in Jaipur, Ajmer & Kishangarh"), because Neelkanth Nagar's page says "Nagar Palika and RERA approved". **The hero text on the homepage still reads "Discover JDA & RERA-approved plotted developments…"** and a visible-copy change needs your say-so. Confirm JDA approval for every featured project, or tell me to soften that line.
- ☐ **Three different logos exist** (see section 7). Pick the official one.

## 6. Search Console (not connected)

Steps are in `SEO_COMBINED_REPORT.md` (section SEO_GSC_INTEGRATION_READINESS). Status: `NOT_CONFIGURED`.

- ☐ Google Cloud project, **Search Console API** enabled
- ☐ Service account created (no IAM roles) and its JSON key stored safely
- ☐ Service account added as a user on the Search Console property
- ☐ Vercel env vars: `GOOGLE_SERVICE_ACCOUNT_JSON` (base64, sensitive) and `GSC_PROPERTY` (`sc-domain:ratiwaldreamestates.com` recommended)
- ☐ Redeploy, then `POST /api/dashboard/seo/sync` `{ "mode": "verify" }` as SUPER_ADMIN
- ☐ Export the **Page Indexing** CSV from the Search Console UI (the only way to see the indexed URL list)
- ☐ After deploy: submit `https://www.ratiwaldreamestates.com/sitemap.xml`, request indexing for the homepage and top property pages

## 7. Brand / favicon

- The site icons are now generated from the **header logo mark** (the blue roof-and-pillars symbol in `public/images/brand/ratiwal-logo.svg`). The repo contains **three different logo designs**:
  1. `ratiwal-logo.svg`: blue roof-and-pillars (shown in the header and footer)
  2. `logo.png`: a navy "R" house monogram (previously used as the favicon and as the publisher logo in schema)
  3. `logo.jpg`/`favicon.svg`: older variants (`logo.jpg` is still the publisher logo in insight and case-study schema)
- ☐ Confirm design 1 is the official logo. If you prefer the "R" monogram, change one constant in `scripts/generate-icons.ts` and re-run it.
- ☐ Decide whether the schema publisher logos (`logo.jpg` / `logo.png`) should match.

## 8. Database approvals (nothing has been written)

- ☐ **D5**: update the 9 `seo.canonicalUrl` placeholders and fix the two seed scripts (`SEO_COMBINED_REPORT.md`, section SEO_CANONICAL_DATABASE_CLEANUP_PLAN).
- ☐ **D6**: placeholder uploader email `admin@dreamestate.in` on 44 media assets (needs the real email).
- ☐ **D7**: unverified `organizationsettings.general` values.

## 9. Homepage statistics (counters removed until confirmed)

The homepage "metrics" strip (four animated counters) was removed because none of the numbers come from the database and they render as "0+" in the server HTML (the counter starts at 0 and animates in the browser). The values are typed into the code:

| Counter | Value in code | Where |
|---|---|---|
| Years of Experience | 8+ | `firmStats.yearsExperience` in `src/config/site.ts` |
| Families Guided | 250+ | `firmStats.familiesGuided` in `src/config/site.ts` |
| Verified Projects | 500+ | typed in `src/app/(marketing)/page.tsx` (the database holds 9 properties) |
| Transparency Always | 100% | typed in `src/app/(marketing)/page.tsx` (a slogan, not a statistic) |

- ☐ Confirm each figure is true and can be defended. "500+ Verified Projects" in particular does not match the 9 listed properties.
- ☐ The same figures still appear elsewhere and were NOT changed: the homepage marquee ("8+ Years Experience", "500+ Verified Projects", "100% Transparency Always"), the advisor section, the About page (`AboutMilestones`) and the `RealEstateAgent` schema (via `firmStats`). Decide whether they stay, are reworded, or are removed.
- ☐ Once confirmed, move the numbers to a dashboard-editable setting and restore the strip with server-rendered final values (no 0 -> N animation for crawlers).

## 10. Happy Greenova City, Dholera, Gujarat (created as DRAFT, not public)

The location and property exist in the database as DRAFT / UNVERIFIED (404 on the site, not in listings or the sitemap). Plot sizes come from the developer's marketing layout; no price, plot status, facing or verification date was recorded.

- ☐ Gujarat RERA registration number (the property shows no RERA claim until it is stored).
- ☐ Approving authority and approval number (none is shown until you confirm).
- ☐ Whether to publish survey numbers; real coordinates (property schema has no geo until then).
- ☐ Plot prices; plot availability (all 213 plots are stored as "On Request"); project dates; developer's official legal name (currently "Happy Group").
- ☐ Two plots left out until confirmed: P-137 (source inconsistent) and P-192 (147.95 Sq. Yds on two sources vs 146.90 in the plot table).
- ☐ The marketing layout covers P-1 to P-215; the approved plan describes a larger layout with more units. Confirm how many plots the project has and which are being sold.
- ☐ Meaning of CP-1 to CP-6 on the layout.
- ☐ Written permission from Happy Group to use its branding, layout map and company video.
- ☐ Connectivity map: only a crop is on the site (site marker and roads; the developer's "Location Benefits" box with Metro / Airport / Express Highway minutes and a third-party project label are removed; Google My Maps watermark kept). Those minute claims stay off the site until you confirm them: a Dholera metro is not in the Dholera deck, the airport is under construction and the expressway is open for testing.
- ☐ The approved layout sheet carries a Gujarati stamp "Opinion" (abhiprāy) of the Town Planner, Ahmedabad, subject to conditions, with a handwritten letter number and date that could not be read reliably. It is not shown on the site; tell me if and how the authority should be named.
- ☐ The Dholera location data (infrastructure, expressway, announced projects) comes from the supplied Dholera deck; each item states its stage and source. It was not independently re-checked online.
- ☐ Publish: the page-template fixes for an unverified, non-Rajasthan listing are committed (no default facing, plot-size range, grouped plots table, trust copy only for verified listings, no Jaipur map fallback). Deploy them first, then run `npx tsx scripts/publish-happy-greenova.ts --apply --confirm-data-checked` (take offline again with `--revert --apply`). The page then shows no RERA, authority, price, availability or verification claim until the items above are confirmed.
