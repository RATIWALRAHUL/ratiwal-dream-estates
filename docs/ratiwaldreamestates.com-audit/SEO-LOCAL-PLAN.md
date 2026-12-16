# Local SEO Plan: Ratiwal Dream Estates

Date: 2026-12-09. Template: local-service, adapted for appointment-only real-estate advisory (service-area style, Jaipur-led). Based on this session's audit; nothing is applied. No ranking or traffic outcome is promised, and no KPI targets are given because there is no baseline data (Search Console not connected).

## 1. Discovery

- Business: plotted-land advisory and sales. Projects in Jaipur (4), Ajmer/Kishangarh (3 incl. a commercial mall), Dholera (1), plus Balaji Puram and Vrindavan Viihaar in the sitemap.
- Official contact: sureshkumawat6917@gmail.com, +91-9929533436. No street address published.
- Audience: Jaipur and Rajasthan buyers, investors, and NRI buyers (hypothesis from one case study).
- Competitors: Housing.com, 1acre, RealEstateIndia, Square Yards, IndiaMART (portals); no local developer competitor read in depth.
- Baseline: local score 40/100; brand name not found in 6 test searches; GBP unconfirmed.

## 2. Principle

Local visibility depends on facts a searcher and Google can verify: a real place, consistent name/address/phone, genuine reviews. Those facts are unconfirmed here, so Phase 0 is owner confirmation. Do not publish or schema-mark anything on this list until it is confirmed.

## 3. Phased roadmap

### Phase 0: Confirm facts (week 1; owner)

- Real staffed office? Street address and PIN, or run as a service-area business and hide the address.
- GBP: exists, claimed, verified? Category, hours (Mon-Sat or 7 days), phone, website.
- RERA number and registered name; whether firm or individual holds it.
- Which social profiles are the business's.

### Phase 1: Foundation (weeks 2-4)

| Action | Surface | Depends on |
|---|---|---|
| Claim or create the Google Business Profile (primary category real estate agency; service areas Jaipur, Ajmer, Kishangarh; Dholera only if served) | Off-site | Phase 0 |
| Make NAP identical on site, schema, footer, contact page, llms.txt, GBP (one phone format, lowercase email) | Codebase + off-site | Phase 0 |
| Add `streetAddress`, `postalCode`, `geo` (5 decimals), `hasMap`, `contactPoint`, correct `areaServed`, hours to the Organization schema using `fixes/01-organization-schema.jsonld` | Codebase | Phase 0 |
| Replace the generic "Jaipur" map embed with the real place embed; GBP link on /contact | Codebase | GBP |
| Align hours across schema, /contact, llms.txt | Codebase | Hours confirmed |
| Link only confirmed social profiles in the footer and `sameAs` | Codebase | Phase 0 |
| Connect Search Console and a Google API key | Owner | none |

### Phase 2: On-site local relevance (weeks 5-12)

- Strengthen existing location pages with sourced, dated local facts: Jaipur (corridors, projects), Kishangarh (thinnest: 677 words, no FAQ), Dholera (add geo), Ajmer (ADA vs RERA-only note).
- Owner decides on Bhiwadi, Navi Mumbai, Panvel (no inventory, no office): consolidate or noindex rather than expand. Quality gates: 7 location pages today, under the 30-page warning level; do not add city or locality pages.
- Improve `/locations/jaipur` per `CONTENT-BRIEF-residential-plots-jaipur.md`.
- Per-project approval block with owner-verified RERA number, verified-on date and portal link.
- Substantiate or remove unproven local claims ("under 15 mins" response, "250+ families", "100% authentic").

### Phase 3: Reviews and citations (weeks 13-24)

- Build a genuine review flow: ask real buyers after site visits; link to the GBP review form; never incentivise or gate reviews; reply to each.
- Add review or rating schema only if verifiable reviews exist on the site. Today there are none, which is correct.
- Citations, only where the business is real and NAP matches: RERA agent listing, Justdial, Sulekha, IndiaMART, and the portals where projects already appear (Aero Crystal is on 1acre). Claim and correct existing listings rather than create duplicates.
- Local links from real relationships (developers, associations, local press).

### Phase 4: Authority (months 7-12)

- Verification-led guides with named reviewer (Dholera buyer guide, Ajmer/Kishangarh approvals guide, expanded RERA guide).
- Real walkthrough video from developer-provided footage, only with the owner's permission.
- Repeat the 6-query entity check and a GBP review of insights (GSC, Business Profile data).

## 4. Measurement (no targets until baselines exist)

| Metric | Source | Baseline |
|---|---|---|
| Brand query impressions and clicks | Search Console | Unmeasured (not connected) |
| Indexed pages and parameter-URL handling | Search Console | Unmeasured |
| GBP views, calls, direction requests | Business Profile | No profile confirmed |
| Review count and rating | GBP | None confirmed |
| Lab LCP on /, /properties, detail page | Lighthouse | 4.9s / 5.3s / 4.4s |
| Entity check (6 queries) | WebSearch | 0 of 6 found the brand (2026-12-09); recheck 2027-01-08 |

Set 3-, 6- and 12-month targets after the first month of Search Console data.

## 5. Risks

- Publishing an unverified RERA number, address, review or claim. Mitigation: Phase 0 gate; unconfirmed items stay in TO CONFIRM.
- Publishing a fake or placeholder address or a review gated by incentive: can lead to GBP suspension.
- Thin or doorway city pages. Mitigation: no new location pages.
- Lab-only performance data; rerun with CrUX before reporting pass or fail.

## 6. Dependencies

Phase 0 gates everything. Search Console connection gates measurement. The site changes need an implementation plan per CLAUDE.md before any edit.
