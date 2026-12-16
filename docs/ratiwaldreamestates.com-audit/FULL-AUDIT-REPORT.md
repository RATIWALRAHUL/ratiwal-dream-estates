# Full SEO Audit: ratiwaldreamestates.com

Audit date: 2026-12-09. Business type: real estate, plotted land advisory (Jaipur-led, appointment-only). Scope: 46 pages crawled, 41 in the sitemap. Findings are read-only: no source code was changed.

## Health score: 71 / 100

| Category | Weight | Score | Confidence |
|---|---|---|---|
| Technical SEO | 23 | 88 | High |
| Content quality and on-page | 45 | 66 | Medium (12 pages sampled) |
| Schema / structured data | 11 | 74 | High |
| Performance (lab only) | 11 | 55 | Medium-low (no field data) |
| AI search readiness | 10 | 67 | Medium (heuristic) |

Images were not scored by any agent, so the weights were rescaled to total 100. The score is a weighted aggregate, not a prediction of rankings.

Sub-scores outside the weighted aggregate: Local SEO 40/100, SXO gap 63/100, E-E-A-T 56/100, agent-UX heuristic 96/100, sitemap 88/100. Backlinks: no score (insufficient data).

## What the data does not cover

- No Search Console, GA4, CrUX or paid keyword data. Keyword volumes, positions and indexing status are unmeasured.
- PageSpeed Insights hit its keyless quota, so there is no Lighthouse Agentic Browsing fraction and no field Core Web Vitals.
- Backlinks: the domain is absent from Common Crawl. That means "small or new", not "zero backlinks".
- Google Business Profile, citations and social profiles were not verified.
- No RERA number, JDA approval, gazette date or testimonial identity was verified externally.

## Owner confirmations received 2026-12-09

- **Social profiles:** the Facebook, Instagram and YouTube URLs in schema are the business's. (The repo already marked them owner-confirmed on 2026-11-29.) Still not linked from the site UI; `siteConfig.social` is `#`.
- **Names:** "Suresh Ratiwal" is the brand name; "Suresh Kumawat" is the real (legal/RERA) name. Not a conflict, but the site never explains it; add one line on /about so visitors and the RERA record connect.
- **Hours:** open seven days, 10:00 AM to 7:00 PM. Applied in `src/config/site.ts` and the contact hero.
- **Office address:** Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station), Jaipur, Rajasthan 302020. Applied to `siteConfig` (feeds footer, contact, legal card, llms.txt, Markdown and Organization schema) and the contact-page map.
- **Google Business Profile:** exists (per owner, who shared a Google search link for the brand name). This contradicts the earlier "brand not found" test, which used WebSearch and not live Google, so treat that result as wrong for brand queries.
- Also: Its URL, verification state, category and review count are still not known, and the site does not link to it yet.
- Items 2, 5 and 6 below are therefore resolved, and item 3 is partly resolved (the profile exists; the details are not known). Item 1 (RERA number/year), 4 (whether the office is staffed, and the Navi Mumbai desk), 7-12 remain open.

## TO CONFIRM (owner decisions; nothing below was published or changed)

1. Current RERA number for the agent: site and llms.txt say RAJ/A/2019/983; CLAUDE.md gives the format RAJ/A/2026/... Check the Rajasthan RERA portal. Also confirm whether it is held by the firm or by the individual, and MahaRERA status for the Maharashtra work.
2. Registered name: "Suresh Kumawat" (schema, email, RERA) vs "Suresh Ratiwal" (site pages).
3. Whether a Google Business Profile exists, is verified, and its category and review count.
4. Whether a real staffed Jaipur office exists, and its street address and PIN. Same for the Navi Mumbai desk.
5. Opening hours: Monday to Saturday (contact page) or seven days (schema).
6. Whether the Facebook, Instagram and YouTube profiles in schema belong to the business.
7. Evidence for: "100% verified", "250+ families", "50,000+ sq yds", "8+ years", "reject over 65%", "average response under 15 minutes".
8. Consent and authenticity records for the testimonials and case studies; whether "Royal Palms Township" exists.
9. Each project RERA number (for example RAJ/P/2026/5205) checked against the portal.
10. Whether the Bhiwadi, Navi Mumbai and Panvel pages should stay indexed with no inventory.
11. Whether the homepage hero (`hero-township-gate.jpg`) is real developer photography, per the zero-AI image rule.
12. Owner-approved price bands, if any are to be published.

## Critical: none

## High

| # | Finding | Evidence | Fix |
|---|---|---|---|
| H1 | Unproven absolute claims | Homepage and /about; /why-choose-us hedges the same process | Substantiate or soften (owner) |
| H2 | RERA number and founder-name conflict | Schema, llms.txt, site pages, CLAUDE.md | Verify on RERA portal; make every surface agree |
| H3 | Testimonials unverifiable but badged "Verified" | /testimonials and 4 case studies; Panvel claim with no Panvel inventory | Confirm consent; remove badge and absolutes |
| H4 | Project RERA numbers and "JDA approved" stated without source | Property pages; portals show conflicting data for the same projects | Publish only owner-verified numbers with verified-on date |
| H5 | Schema hours contradict /contact | Schema Mon-Sun, page Mon-Sat | Align after owner confirms |
| H6 | `sameAs` profiles unverified and not linked from the site | Schema; homepage has 0 social links | Confirm, link visibly, or remove |
| H7 | Lab LCP fails on all 3 pages | / 4.9s, /properties 5.3s, detail 4.4s; ~320 KB JS, 31-36 requests | Cut hydration cost; re-measure with CrUX |
| H8 | Above-the-fold H1 hidden by `.reveal` until JS runs | /properties LCP element | Remove `.reveal` from above-the-fold text |
| H9 | Raw timestamp shown to visitors | /locations/jaipur: "verified for Jaipur: 2026-08-15T00:00:00.000Z" | Format or remove; confirm the claim |

## Medium

- Local presence: no street address or PIN anywhere; the contact-page map is a generic "Jaipur" view; schema has no streetAddress, postalCode, geo or hasMap.
- Kishangarh location page is thin (663-677 words, 33-50% unique, no FAQ, blank fact fields, no image entry in the sitemap). Bhiwadi, Navi Mumbai and Panvel have no listings but carry "View available properties" and "every parcel" wording.
- Property-approval wording on /properties groups JDA / CIDCO / ADA / Section 90A/90B for all cities; Dholera is in Gujarat under a different regulator and Neelkanth Nagar's card says Nagar Palika and RERA, not JDA.
- Parameter URLs (`/properties?city=`, `/contact?budget=`) are linked internally and duplicate title, description and H1; canonicals are correct.
- Internal contradictions: 6-stage vs 7-stage process; plot sizes differ between cards and detail pages; "4 Verified Listings" vs "1 Available Parcel" on /locations/jaipur.
- Legal guides have no named author, reviewer or last-reviewed date; four of eight are 650-850 words.
- Schema: founder email has a capital S; `areaServed` omits Ajmer, Kishangarh, Bhiwadi, Dholera; `priceRange` has no basis; `RealEstateListing` lacks image, address and provider; listing `dateModified` looks like a database reseed timestamp (shared by 11 of 41 sitemap URLs).
- Design rules (CLAUDE.md section 5): uppercase shield pill "VERIFIED PLOTTED ASSETS & LAND HOLDINGS" on /properties; uppercase CTAs on /locations/jaipur.
- Mobile: the chatbot button covers the Location dropdown (home) and the search input end (/properties). 23-32 tap targets per page are under 24x24px (upper bound).
- Performance: detail-page gate image has no priority hint; six Google fonts with four preloaded (~270 KB); two render-blocking CSS files; 9-12 long tasks per page.
- Media rules: three property sitemap image entries (`bhumija-green-block-a`, `riyasat-heritage-extension`, `happy-business-park`) and the hero and primary property images use local `/images/...` paths, not ImageKit; `/images/placeholders/insight-placeholder.jpg` loads on the home page (CLAUDE.md forbids dummy placeholders).
- Page-type mismatch for head terms: results are about 90% portal listing pages (agent estimate). Every card says "Price on Request"; there is no budget filter.

## Low and Info

- No Content-Security-Policy header; generic 404 title; mixed-case slug returns 200; 11 sitemap `lastmod` values identical; `priority`/`changefreq` ignored by Google.
- Newsletter email input has no label; api-catalog rate-limit claim needs checking; api-catalog is not RFC 9727 form; Content-Signal documented but not live in robots.txt.
- Four testimonial detail pages have one inlink each. Two JDA/legal guides are under-linked (JDA patta guide: 2 inlinks).
- FAQPage appears on 18 pages: Info only. Google retired FAQ rich results on 2026-05-07; no removal needed, add no more.
- Several images lack width/height (low CLS risk; CLS is 0).

## What works

HTTPS with single-hop redirects; valid sitemap with full coverage and no orphans or broken internal links; server-rendered content; strong security headers; unique titles; correct canonicals; no fabricated ratings or reviews; search bots allowed and training bots blocked on purpose; llms.txt, Markdown negotiation and `.well-known` discovery files already in place; navbar clearance and the 3-card home grid meet the CLAUDE.md rules; layout shift near zero.

## Strategy summary

Head terms such as "plots in Jaipur" are portal territory. The winnable angle is (1) project and brand queries, (2) verification-led guides (JDA patta, 90-A conversion, RERA, documents), and (3) hypothesised NRI remote-purchase intent. None of this guarantees rankings. Credibility comes first: fixing the RERA, name, claim and testimonial issues is a precondition for any content push, because the audit's biggest risk is publishing unverified business information.

## Files

All under `docs/ratiwaldreamestates.com-audit/`: `findings/*.md|json` (11 agents), `fixes/01-organization-schema.jsonld`, `fixes/02-property-riyasat-paradise-ii-schema.jsonld`, `fixes/04-titles-and-descriptions.csv`, `raw/` (corpus, Lighthouse-free screenshots), `audit-data.json` (validated), `ACTION-PLAN.md`. Fix drafts are not applied to the source.
