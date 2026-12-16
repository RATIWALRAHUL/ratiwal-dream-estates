# Keyword map and code-change proposal (awaiting approval)

Date: 2026-12-09. Status: nothing in this file has been applied to the code. Each change has an ID; approve by ID.

## 1. Evidence status (what is confirmed and what is not)

| Item | Status |
|---|---|
| Crawl, metadata, headings, canonicals, sitemap, robots, schema, redirects, mobile, lab Core Web Vitals | Done (see FULL-AUDIT-REPORT.md). Confirmed by crawl, live fetch or Lighthouse. |
| Search Console data (impressions, CTR, positions 5-30) | **Not available.** GSC is not connected, so "pages with impressions but poor CTR" and "ranking 5-30" cannot be found yet. Nothing below claims either. |
| Keyword volume, difficulty, rankings | **Not available.** No paid tool or GSC. All fields are marked "unmeasured". |
| Field Core Web Vitals (CrUX) | Not available (no Google API key). Lab only. |

To unlock the missing data: connect Search Console in the dashboard SEO section (the sync route already exists) and add a Google API key.

## 2. Keyword map

Intent: C = commercial, T = transactional, I = informational. "Data" is always unmeasured. Competition is the observed result mix (portals vs developers), not a score.

| Keyword | Intent | Observed results | Target page (existing) | Decision |
|---|---|---|---|---|
| plots for sale in Jaipur | C/T | Portals dominate (Housing, RealEstateIndia, Square Yards, 1acre) | `/properties` (title already "Plots for Sale in Jaipur & More") | Keep. Supporting term only; do not expect to win the head term. |
| residential plots in Jaipur | C | Portal listings (~90% by agent estimate) | `/locations/jaipur` | Improve existing page (see C3). No new page. |
| JDA approved plots Jaipur | C | Portal listing pages; claims inconsistent | `/locations/jaipur` + `/insights/types-of-jda-patta-jaipur-verification` | Add a "where to verify" block only. **Never state a project is JDA approved without owner proof.** |
| residential plots in Chaksu | C | Portal pages; Neelkanth Nagar appears under Chaksu/Tonk Road | `/properties/neelkanth-nagar` + Tonk Road section of `/locations/jaipur` | No new Chaksu page. Needs owner-confirmed area, plot count, approval for the project page. |
| plots in Vatika Jaipur | C | Portals list Riyasat Paradise II as "Vatika" or "Sanganer" | `/properties/riyasat-paradise-ii` | **Unblocked:** owner confirmed the project is in both Vatika and Sanganer. Use "Vatika, Sanganer, Jaipur" on the project page (content edit, wording to approve). |
| plots on Sikar Road Jaipur | C | Portal listings | `/properties/bhumija-green-block-a` (Sikar Road, RERA RAJ/P/2025/4362 on the page) | **Correction:** the site does have a Sikar Road project. No new page; make sure the project page and `/locations/jaipur` use "Sikar Road". RERA and "JDA approved" still need your check on the portal. See LOCATION-VERIFICATION.md. |
| property dealer in Mansarovar | C (local) | Not researched in live Google | `/contact`, `/about` | The confirmed office (Badarwas, near Mansarovar Metro) is now on the site. Mention it naturally in the contact meta description (C4). No Mansarovar landing page. |
| real estate consultant Jaipur | C | Mixed, not measured | `/` and `/about` | Already in home H1 and /about title. No change needed beyond schema consistency. |
| ratiwal dream estates (brand) | N | Owner says a Google Business Profile exists; my web-search tool is not live Google | `/` | Check in GSC once connected. |
| types of patta in jaipur, 90a conversion rajasthan, rera check rajasthan plot | I | Legal blogs, 1acre guides | existing `/insights/*` guides | Internal links and named reviewer (D1, owner). |
| is dholera investment safe | I | Promotional pieces | none | New guide opportunity (needs sourced facts and legal review). Not in this batch. |

## 3. Existing pages vs proposed

| Page | Now | Proposed |
|---|---|---|
| `/` | Title "Ratiwal Dream Estates \| Plots in Jaipur, Ajmer & More"; H1 "Trusted Real Estate Consultant & Verified Plots in Jaipur." | No change. |
| `/properties` | Title "Plots for Sale in Jaipur & More"; H1 hidden until JS runs; uppercase "VERIFIED..." pill | C1: H1 visible on first paint; pill restyled. Title and description stay. |
| `/locations/jaipur` | Title "Plots & Property in Jaipur"; raw ISO timestamp shown | C2 (timestamp), C3 (title/meta via DB field if available). |
| `/contact` | Description has no location detail | C4: add office location to the meta description. |
| `/about` | Fine | No change. |
| Property pages | Schema lacks image/address/provider | C6 after owner confirms facts. |

## 4. Proposed code changes (none applied)

### Group A: evidence-confirmed fixes, low risk

| ID | File | Change | Evidence | Risk |
|---|---|---|---|---|
| C1 | `src/components/sections/properties/PropertiesHero.tsx` | Remove the `Reveal` wrapper from the eyebrow and H1 so they render visible on first paint. Replace the uppercase shield pill "VERIFIED PLOTTED ASSETS..." with a sentence-case label and the 6px emerald dot from CLAUDE.md section 5. New label text: "Residential and commercial plots" (drops the unproven "verified" claim). | Lighthouse: LCP element on /properties is the H1 hidden by `.reveal` (render delay 2.2s). CLAUDE.md section 5 forbids the pill. | Low. Lose a fade-in on the hero only. |
| C2 | `src/components/locations/detail/LocationDetailHero.tsx` (line 119) | Format `lastVerifiedAt` as "15 Aug 2026" (it currently prints the raw ISO string). Also `src/components/locations/LocationCard.tsx` (line 108): remove the hardcoded fallback "Aug 2026" so a missing date shows nothing instead of an invented one. | Seen live on /locations/jaipur. | Low. |
| C5 | `src/app/(marketing)/page.tsx` (line 134) | Remove the `insight-placeholder.jpg` dummy image (CLAUDE.md section 2). I will read the surrounding block first; if a real insight image exists in data I will use it, otherwise render the card without an image. | Network log on the home page. | Low-medium: depends on the layout of that card. I will show you the exact diff before saving. |

### Group B: metadata

| ID | File | Change | Risk |
|---|---|---|---|
| C3 | `src/app/(marketing)/locations/[slug]/page.tsx` | The title is generated for every location as `Plots & Property in {name}`. I propose to read an optional per-location title/description from the database record if the field exists, and fall back to today's text. Then set Jaipur's title to "Residential Plots in Jaipur: Projects & Approvals" through the dashboard or seed (not hardcoded), per the brief in CONTENT-BRIEF-residential-plots-jaipur.md. If the Location record has no such field, I stop and ask you before adding one. | Low if the field exists; medium if I would have to extend the data model. |
| C4 | `src/app/(marketing)/contact/page.tsx` | Meta description: "Visit our Jaipur office near Mansarovar Metro Station, Badarwas, or book an accompanied site visit. Call or WhatsApp +91-9929533436." (about 140 characters). Uses only confirmed facts. | Low. |

### Group C: structured data (confirmed facts only)

| ID | File | Change | Risk |
|---|---|---|---|
| C6a | `src/config/site.ts` | Founder email to the official lowercase `sureshkumawat6917@gmail.com` (schema currently has a capital S). | None. |
| C6b | `src/components/seo/JsonLd.tsx` | `areaServed`: add Ajmer, Kishangarh and Dholera (the site has real projects there). Remove `priceRange: "₹₹₹"` (no basis). Add `contactPoint`. Keep Navi Mumbai/Panvel for now (owner decision pending). Do not touch the founder `identifier` (RERA) until the owner confirms the number. | Low. |
| C6c | `src/config/site.ts` + `JsonLd.tsx` | When you send the Google Business Profile share link, add it to `sameAs` and as `hasMap`. | Waiting on the link. |

### Group D: needs your decision before any code

| ID | Item | Why it is not in the batch |
|---|---|---|
| D1 | Named author/reviewer and last-reviewed date on legal guides | Needs a real person and legal review. |
| D2 | Footer wording "Direct Landowner Pricing", "View All Verified Listings", and the "8+ Years of Trust" tile | Claims with no proof shown. Approve softer wording or provide proof. |
| D3 | RERA number (`RAJ/A/2019/983` vs `RAJ/A/2026/...`) and project RERA numbers | Cannot be verified from here. |
| D4 | Kishangarh page enrichment, Dholera geo, Bhiwadi/Navi Mumbai/Panvel pages | Content lives in MongoDB. Needs owner-supplied facts, or your decision to consolidate/noindex. |
| D5 | Parameter URLs (`/properties?city=`, `/contact?budget=`): the links are useful (city filter, calculator prefill) and canonicals are already correct. I recommend **no code change**; Search Console will show whether Google treats them as duplicates. | A change would remove working features for a low-risk issue. |

### Added after location research (see LOCATION-VERIFICATION.md)

| ID | File | Change | Risk |
|---|---|---|---|
| C7 | `src/lib/location-indexability.ts` | A location is indexable only if it has at least one published property. Today this sets noindex (and removes from the sitemap) on Bhiwadi, Navi Mumbai and Panvel only. Reversible, no data change. **Owner answered 2026-12-09:** real inventory and advisory work exist in Bhiwadi, Navi Mumbai and Panvel, so **C7 is cancelled**; those pages stay indexed and get enriched instead. Still needed from the owner: project names, RERA/MahaRERA numbers, and the services offered there, then the projects must be published in the dashboard. | Low |
| Content (dashboard, not code) | Location records and Aero Crystal project | Fix the outdated NMIA wording, remove "every parcel carries complete documentation", change "NH-8" to "NH-48", soften "rapidly growing airport hub", enrich Kishangarh with sourced facts. | Needs your approval of exact wording |

### Performance (separate batch, after C1)

Hydration cost, six Google fonts (four preloaded), render-blocking CSS and the property-detail hero image priority are real findings but each needs a measured before/after. I propose to do them one at a time after C1, only with your approval of each, so a regression can be traced to a single change.

## 5. What I will not do

- Create pages for Chaksu, Vatika, Sikar Road or Mansarovar. There is no verified inventory or approval data for them; they would be thin pages.
- Write any price, JDA/RERA approval, ownership detail or availability that you have not confirmed.
- Add keyword-stuffed copy, or promise ranking positions.
- Deploy or publish anything.

## 6. QA I will run after approved changes

`npx tsc --noEmit`, `npm run lint` on changed files, `npm run build`, then local render checks of `/`, `/properties`, `/locations/jaipur`, `/contact` (desktop and mobile), a re-run of Lighthouse on the same three URLs for before/after, schema validation, and a crawl for broken links. Results go into a before/after report.
