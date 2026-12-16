# 09. Priority fix list

> **Correction (2026-12-09, later in the session):** the Lighthouse figures in this file came from a local run on a Windows development machine with simulated throttling and are pessimistic. Google's own PageSpeed run (inside the SEO Optimizer report supplied later) gave **mobile 95, desktop 100, LCP 2.5 s, TBT 0.01 s, CLS 0**. Treat the local figures as indicative only; the real-user (field) data still do not exist. See `reports/seo-fixes/09-performance-and-js-fixes.md`.

Date: 2026-12-09. Nothing below is implemented. Priorities follow the brief: **P0** blocks indexing, crawling, access or rendering; **P1** high impact on buyer-intent visibility, content quality, trust and conversion; **P2** enhancements. Expected benefit is qualitative: there is no Search Console, field Core Web Vitals or conversion data to support a number. Evidence labels: Observed, Calculated, Estimate, Hypothesis.

## P0: Critical

**None found.** The site is crawlable, indexable and server-rendered; robots.txt, sitemap (41 URLs, all 200), canonicals and redirects are sound (report 01). The nearest items are measurement gaps (P1-1).

## P1: High impact

### P1-1. Connect Search Console and a Google API key
- **Problem:** No real Google performance data. The dashboard integration is `NOT_CONFIGURED` with 0 stored rows; PageSpeed returned HTTP 429 without a key.
- **Evidence:** read-only database query on 2026-12-09; PSI 429 (Observed).
- **Affected URLs:** all.
- **SEO impact:** Every keyword, CTR and ranking decision is currently a hypothesis; field Core Web Vitals and the Lighthouse Agentic score are unavailable.
- **Solution:** Create a service account, add it to the Search Console property, set `GOOGLE_SERVICE_ACCOUNT_*` and `GSC_PROPERTY` in Vercel, run the dashboard sync, submit `sitemap.xml`, add a Google API key (report 02).
- **Benefit:** Evidence for all later prioritisation; lets this audit be re-run on real data.
- **Complexity:** Low (configuration, no code).
- **Test:** Dashboard SEO page shows status `CONNECTED` and rows after sync.

### P1-2. Verify legal identity and remove unproven absolute claims
- **Problem:** RERA agent number conflict (`RAJ/A/2019/983` on the site; `RAJ/A/2026/...` format in project notes); "100% Verified", "guarantee zero encumbrances", "reject over 65%", "250+ families", "50,000+ sq yds", "8+ years" shown without evidence; testimonials badged "Verified" with initials only; project RERA numbers and "JDA approved" stated without portal links; contact page response-time claims unproven.
- **Evidence:** live pages `/`, `/about`, `/why-choose-us`, `/testimonials`, project pages; `/why-choose-us` hedges the same process (Observed).
- **Affected URLs:** `/`, `/about`, `/why-choose-us`, `/testimonials` and 4 case studies, 10 project pages, 7 location pages, footer, `llms.txt`, schema.
- **SEO impact:** Trust and E-E-A-T (content agent scored E-E-A-T 56/100, an Estimate); a wrong or unverifiable legal claim is a business risk for a real-estate site.
- **Solution:** Owner checks each number on the Rajasthan RERA portal; add a portal link and "verified on" date per project; substantiate or soften claims in `site.ts` (`firmStats`) and templates; remove the "Verified" badge where there is no record.
- **Benefit:** Credibility for buyers and for quality evaluation; removes contradictions.
- **Complexity:** Low to medium; owner input needed.
- **Test:** Each stated number resolves on the portal to the same project and name; claims match across pages and schema.

### P1-3. Largest Contentful Paint and hydration cost
- **Problem:** Lab LCP 4.9 s (`/`), 5.3 s (`/properties`), 4.4 s (detail page); H1 on `/properties` hidden by `.reveal` until JavaScript runs; about 320 KB JavaScript across 31 to 36 requests; six Google font families (four preloaded); detail-page gate image has no priority.
- **Evidence:** local Lighthouse 13.5 mobile (Observed lab data; field data unavailable).
- **Affected URLs:** `/`, `/properties`, `/properties/*`.
- **SEO impact:** Core Web Vitals are a ranking signal of modest weight and a conversion factor on mobile (Hypothesis for the size of effect).
- **Solution:** Remove `Reveal` from above-the-fold text; dynamic-import below-the-fold client components; add priority to LCP images; cut fonts to 2 or 3 families; one change at a time with before/after runs.
- **Benefit:** Faster first paint and less layout work on mobile.
- **Complexity:** Medium to high.
- **Test:** Lighthouse mobile before/after on the same three URLs; CrUX once available.

### P1-4. Fix location-page content integrity
- **Problem:** Raw ISO timestamp visible ("verified for Jaipur: 2026-08-15T00:00:00.000Z"); hero "4 Verified Listings" vs "1 Available Parcel"; hardcoded "Aug 2026" fallback on location cards; Navi Mumbai says the airport's commercial operation is "upcoming" (it began 25 Dec 2025); "every parcel carries complete documentation" on pages with no parcels; "rapidly growing airport hub" for Kishangarh; "NH-8" should be NH-48; Kishangarh page thin (677 words).
- **Evidence:** Playwright screenshots; live pages; web search (report `docs/.../LOCATION-VERIFICATION.md`) (Observed).
- **Affected URLs:** `/locations/jaipur`, `/kishangarh`, `/bhiwadi`, `/navi-mumbai`, `/panvel`, `/properties/aero-crystal`.
- **SEO impact:** Quality and trust; visible errors reduce credibility.
- **Solution:** Format or remove the timestamp; reconcile counts with the database; edit location text in the dashboard with sourced facts; enrich Kishangarh; publish real Bhiwadi, Navi Mumbai and Panvel projects when the owner supplies details. Keep those pages indexed (owner decision).
- **Benefit:** Accurate pages that match the business.
- **Complexity:** Low (text and one component) to medium (content).
- **Test:** Re-crawl; no raw timestamps; counts match the database; word counts and uniqueness re-measured.

### P1-5. Target-keyword titles, descriptions and headings
- **Problem:** Location titles are one generic template ("Plots & Property in {city}"); Bhumija Green's title omits Sikar Road; Riyasat Paradise II omits Sanganer; `/contact` has no location and does not use the confirmed Mansarovar-area office.
- **Evidence:** crawl titles; report 04 (Observed).
- **Affected URLs:** `/locations/jaipur`, `/contact`, `/properties/bhumija-green-block-a`, `/properties/riyasat-paradise-ii`, `/locations/kishangarh`, `/investment`.
- **SEO impact:** Better match with commercial-intent queries (Hypothesis; no ranking data).
- **Solution:** Apply the proposed titles and descriptions in report 04 through database fields where they exist; no hardcoded text where the database holds it.
- **Benefit:** Clearer relevance and search-result snippets.
- **Complexity:** Low.
- **Test:** View source for title, description, H1, canonical; unique per URL; lengths within limits.

### P1-6. Local presence: deploy address, link the Google Business Profile, start reviews
- **Problem:** The live site still shows no street address (the confirmed address and 7-day hours are changed in code only); the contact map is generic; no link to the Google Business Profile; no review flow; profile details unknown.
- **Evidence:** live `/contact`; `git status` shows uncommitted changes (Observed).
- **Affected URLs:** `/contact`, footer, schema, `llms.txt`.
- **SEO impact:** Local relevance and NAP consistency for "property dealer in Mansarovar Jaipur" (Hypothesis).
- **Solution:** Review and deploy the local changes after approval; add the profile's Maps share link to `sameAs` and `hasMap`; confirm the profile's category, hours and verification; start an honest review request flow (report 05).
- **Benefit:** Consistent entity and a visible local signal.
- **Complexity:** Low.
- **Test:** Rich Results/schema validator; live NAP identical across site, schema and profile.

### P1-7. Conversion tracking
- **Problem:** No GA4 or conversion events; UTM not captured by forms.
- **Evidence:** grep of `src` (Observed). Details in report 08.
- **Affected URLs:** all enquiry, WhatsApp and phone CTAs.
- **SEO impact:** Cannot connect search queries to enquiries; cannot judge which pages produce qualified leads.
- **Solution:** Add the seven events listed in report 08 and capture UTM and landing page in the lead record.
- **Benefit:** Enquiry data per page and per source.
- **Complexity:** Medium.
- **Test:** Events visible in the chosen analytics tool from a controlled test; CRM lead shows the source. No fake leads on production.

### P1-8. Internal links to under-linked guides and case studies
- **Problem:** `types-of-jda-patta-jaipur-verification` has 2 internal links, `evaluating-corridor-infrastructure-claims` 4, each case study 1; four legal guides overlap in topic.
- **Evidence:** crawl inlink counts (Observed).
- **Solution:** Link guides from the relevant location and project pages; assign one primary keyword per legal guide; add related-guide links.
- **Benefit:** Better discovery of the verification content that suits buyer-intent searches (Hypothesis).
- **Complexity:** Low.
- **Test:** Re-crawl inlink counts.

### P1-9. Structured data corrections
- **Problem:** `areaServed` omits Ajmer, Kishangarh, Dholera (Bhiwadi pending); `priceRange` has no basis; no `hasMap`/`contactPoint`; `RealEstateListing` lacks image, address and provider; listing `dateModified` looks like a database seed time; testimonials are `Article`.
- **Evidence:** live schema; schema agent score 74/100 (Observed).
- **Solution:** Apply `docs/.../fixes/01` and `02` drafts after the owner confirms facts; do not add review or rating markup.
- **Benefit:** Accurate entity data for search and AI systems; no rich-result benefit is promised.
- **Complexity:** Low to medium.
- **Test:** Schema validator; values match visible text.

### P1-10. Price information decision
- **Problem:** Every card says "Price on Request"; project pages show an indicative price table; three of the six competitors show prices; budget-led visitors are poorly served.
- **Evidence:** live pages, SXO analysis (price-comparer persona 39/100, an Estimate).
- **Solution:** Owner decides whether to publish approved, dated price bands or keep "on request" consistently.
- **Benefit:** Fewer unanswered budget searches; needs owner approval, so no change until then.
- **Complexity:** Low (content) after approval.

### P1-11. Media-rule violations
- **Problem:** Placeholder `insight-placeholder.jpg` on the home page; hero and primary property images served from local `/images/...` instead of ImageKit; three sitemap image entries use local paths.
- **Evidence:** network log, sitemap (Observed); project rule in `CLAUDE.md`.
- **Solution:** Remove the placeholder; move images to ImageKit under `/dreamestate/projects/{city}/{slug}/` with alt text and captions.
- **Complexity:** Medium (needs real source images).
- **Test:** Sitemap image URLs all ImageKit; no placeholder in network log.

## P2: Enhancements

| ID | Problem and evidence | Solution | Complexity | Test |
|---|---|---|---|---|
| P2-1 | No Content-Security-Policy header (curl) | Report-only CSP first | Medium | Header present, no violations |
| P2-2 | 404 title is the brand tagline; `/properties/Neelkanth-Nagar` returns 200 | "Page not found" title; 308 to lowercase | Low | curl |
| P2-3 | 11 identical sitemap `lastmod`; `priority`/`changefreq` ignored by Google | Use real update dates; drop unused tags | Low | Sitemap check |
| P2-4 | Parameter URLs (`?city=`, `?budget=`) duplicate parent title; both power working features | Leave; watch in Search Console | None | GSC duplicate report |
| P2-5 | Uppercase shield pill on `/properties`; uppercase CTAs on `/locations/jaipur` (project design rule) | Sentence case, 6 px dot style | Low | Visual check |
| P2-6 | Chatbot button overlaps controls on mobile; 23 to 32 tap targets under 24 px | Offset button; enlarge targets | Low to medium | Screenshots at 390 px |
| P2-7 | Newsletter input lacks a label | Add `<label>` | Low | Accessibility check |
| P2-8 | Content-Signal documented but not in live robots.txt; api-catalog not RFC 9727 form; rate-limit claim in api-catalog unverified | Correct doc or serve robots from a route handler | Low | Live robots.txt |
| P2-9 | 6 of 14 homepage images lack width/height (CLS is 0) | Add dimensions where cheap | Low | CLS stays 0 |
| P2-10 | Four legal guides 650 to 850 words; no named reviewer | Expand with sourced content; add reviewer | Medium | Content re-score |
| P2-11 | New guides (Dholera, Ajmer/Kishangarh approvals, NRI) | See report 07 | Medium | Content checklist |
| P2-12 | IndexNow not set up | Add key file and submit on publish | Low | Bing Webmaster |
| P2-13 | Process wording inconsistent ("4-step", "6-stage", "7-stage") | One description | Low | Crawl text |

## Changes already made in the working tree (not committed, not deployed)

These were requested during this session before audit-only mode began. They remain uncommitted and need your review before any deployment. They do not belong to the proposals above.

- `src/config/site.ts`: confirmed office address and PIN, "Mon – Sun" hours, confirmed social profile URLs.
- `src/components/sections/contact/ContactHero.tsx`, `ContactOffices.tsx`: seven-day hours; map link and embed use the real address.
- `src/components/layout/Footer.tsx`: Facebook and YouTube icons (Instagram already existed).
- `src/components/seo/JsonLd.tsx`: `sameAs` de-duplicated.
- `src/lib/services/seo-metadata.service.ts`, `src/components/dashboard/cms/SeoAuditView.tsx`: removed a fake phone number and an old address.
- `src/models/OrganizationSettings.ts`, `AuthBrandPanel.tsx`, `payment-receipt.service.ts`: removed "Private Limited"; blanked placeholder registration and GST defaults; hours and address defaults.
- `docs/ratiwaldreamestates.com-audit/` and `reports/`: documents only.
- Saved database values are unchanged (Mongoose defaults apply to new records only).
