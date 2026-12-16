# Local SEO Findings: ratiwaldreamestates.com

Audit date: 2026-12-09. Read-only audit. Sources: raw/ crawl (46 pages), live raw fetch of /contact, /about, /testimonials (+2 case studies), /locations + 7 location pages, /why-choose-us, /llms.txt, homepage JSON-LD.
Anything not directly observed is marked **TO CONFIRM**. No GBP, citation or review-platform data was verified (see Limitations).

## Local SEO Score: 40 / 100

| Dimension | Weight | Score | Basis |
|---|---|---|---|
| GBP Signals | 25 | 6 | Maps embed is a generic "Jaipur" city view (no business place ID); no GBP/CID/g.page link, no review widget. GBP existence TO CONFIRM |
| Reviews & Reputation | 20 | 6 | No third-party reviews or star ratings on site; 4 consent-based case studies only; correctly no aggregateRating schema |
| Local On-Page SEO | 20 | 13 | Strong city pages and unique content; no street address; 3 of 7 city pages have zero listings; Kishangarh thin |
| NAP Consistency & Citations | 15 | 6 | Phone/email consistent; address is city-only; opening-hours conflict; citations TO CONFIRM |
| Local Schema | 10 | 6 | Correct subtype (RealEstateAgent); no streetAddress/postalCode/geo/hasMap on Organization; odd areaServed |
| Local Links & Authority | 10 | 3 | No evidence of directory/backlink profile; social links in schema only, not visible on site |

Proximity (about 55% of rank variance per cited study) is outside the site's control and not scored.

## Business type
**Appointment-only hybrid, leaning service-area business (SAB).** "Jaipur Flagship Advisory Office" and a "Navi Mumbai / NCR Liaison Desk" are named on /contact ("Visit our offices", "Private consultations by appointment"), but no street address, PIN code or building is published anywhere. Map embed and "Open in Google Maps" links point to the city ("Jaipur, Rajasthan, India", "Navi Mumbai, Maharashtra, India"), not to a business listing.
Vertical: **Real estate** (plotted land advisory/brokerage; RERA agent registration, JDA/ADA/CIDCO approvals, listings, site visits).

## NAP consistency audit

| Element | Homepage JSON-LD | Contact page | Footer (all pages) | llms.txt | Verdict |
|---|---|---|---|---|---|
| Name | Ratiwal Dream Estates | same | same | same | Consistent. Person is "Suresh Kumawat" (schema, llms) vs "Suresh Ratiwal" (about, contact); RERA line reads "Regd: Suresh Kumawat" |
| Address | locality Jaipur, region Rajasthan, IN only | "Jaipur, Rajasthan, India" | "Jaipur, Rajasthan, India" | "Jaipur, Rajasthan, India" | Consistent but **incomplete**: no street, PIN, no geo on Organization |
| Phone | +91-9929533436 | +91-9929533436, "+91 99295 33436", tel:+919929533436 | same | +91-9929533436 | Same number; 3 display formats (cosmetic). Matches official number |
| Email | sureshkumawat6917@gmail.com (org); Sureshkumawat6917@gmail.com (founder) | mailto both cases | lower-case | lower-case | Matches official email; mixed capitalisation in schema founder + one mailto (harmless but normalise). Gmail address, not domain email |
| Hours | Mon-Sun 10:00-19:00 | Mon-Sat 10:00-19:00 (hub card: Navi Mumbai desk "By Appointment") | 10:00-19:00 IST | 10:00-19:00 | **Conflict**: schema says 7 days, visible text says Mon-Sat |
| Service area | Jaipur, Rajasthan, Navi Mumbai/Panvel | n/a | n/a | Inventory: Jaipur, Ajmer, Kishangarh, Dholera; custom: Bhiwadi, Navi Mumbai, Panvel | **Conflict**: schema omits Ajmer, Kishangarh, Dholera, Bhiwadi (where inventory exists) |
| RERA | RAJ/A/2019/983 (founder identifier) | same | same | same | Consistent, but differs from the project-guide format "RAJ/A/2026/..." -> **TO CONFIRM** which number is the current agent registration |

Other internal inconsistency: /contact says "Under 2-Hour Response" and "Average response: Under 15 mins" in the same page. Pick one verifiable claim.

## GBP optimisation checklist

| Item | Status |
|---|---|
| GBP listing exists / claimed / verified | **TO CONFIRM** (no WebSearch available to this agent; no GBP link on site) |
| Primary category (real estate agent / real estate consultant) | **TO CONFIRM** |
| Maps embed on site | Present on /contact, but city-level ("Jaipur, Rajasthan" place), cached embed stamp 4v1700000000000 = placeholder, not the business |
| "Get directions" / place link | City search link only; no CID/place URL |
| Review widget / Google review link / review request link | Missing |
| GBP posts / photos evidence | None on page (photos are project photography, not office) |
| Service area defined in GBP | **TO CONFIRM** (should be Jaipur + served cities; hide address if no walk-in) |
| Hours consistent between GBP and site | **TO CONFIRM** (site itself conflicts) |
| WhatsApp / tel CTAs | Present (wa.me/919929533436, tel:) |
| Messaging/Q&A seeded | **TO CONFIRM** |

## Review health snapshot
- Public rating / count: **none on site**. No Google, Justdial, or other review count shown. TO CONFIRM whether any exist off-site.
- Schema: no Review/AggregateRating anywhere (good, avoids self-serving review markup risk).
- Testimonials: 4 "Verified Case Study" pages (/testimonials/*, 361-430 words each) plus one pull quote ("Sunil & Rashmi K."). Anonymised/initials. Page states consent, "Zero Fabricated Reviews", "Verified" badge. None can be verified from outside; no dates, no outbound proof, no third-party platform.
- Authenticity flags (TO CONFIRM, owner to substantiate or soften): (a) "Yes, 100%" authenticity claim on /testimonials; (b) case study 1 says the client bought "a 200 sq. yd corner plot in Royal Palms Township", a name that is not in the current property roster; (c) "250+ families", "50,000+ Sq. Yards transacted", "8+ years" (RERA reg. year 2019); (d) "Loading client stories..." placeholder visible in server HTML means some testimonial content is client-rendered.
- Velocity / response rate: cannot be assessed (no data).

## Citations (Tier 1 and India-relevant)
Yelp/BBB are not meaningful for an Indian plotted-land advisory; the relevant set is Google Business Profile, Justdial, Sulekha, 99acres, MagicBricks, Housing.com, IndiaMART, Facebook, Instagram, YouTube, plus Rajasthan RERA agent register.
- Status of all: **TO CONFIRM** (not verified; WebSearch unavailable).
- Site's own links: no visible social/directory links found in homepage, /contact or /about HTML. JSON-LD sameAs lists facebook.com / instagram.com / youtube.com `/ratiwaldreamestates` (youtube uses @ratiwaldreamestates). They resolve (HTTP 200 after redirect to www) but those platforms return 200 for non-existent handles too, so profile existence is TO CONFIRM.
- Rajasthan RERA agent record for RAJ/A/2019/983 should be cross-checked on the official portal: **TO CONFIRM**.

## Local schema validation
Homepage `@graph`: `["RealEstateAgent","Organization"]` + WebSite + FAQPage.
- Subtype: correct (RealEstateAgent is the right LocalBusiness subtype).
- Present: name, url, logo, image, telephone, email, priceRange, openingHoursSpecification, sameAs, areaServed, founder Person (+ RERA identifier).
- Missing / weak: `address.streetAddress`, `postalCode`; `geo` on the Organization; `hasMap`; `contactPoint`; `foundingDate`; `areaServed` omits 4 served markets and includes Navi Mumbai/Panvel as "AdministrativeArea" names with a slash; hours (7 days) contradict visible Mon-Sat.
- Per-location pages: `Place` + BreadcrumbList + FAQPage + ItemList. Place geo is 4-decimal (recommend 5) and is city centroid, fine for Place. Dholera Place has **no geo**. Kishangarh has no FAQPage. Bhiwadi, Navi Mumbai, Panvel ItemList are empty (0 items).
- Same Organization graph repeated on every page with consistent @id: good. No multi-location `branchOf` needed unless a real second office is confirmed.

## Location page quality (7 pages: ajmer, bhiwadi, dholera, jaipur, kishangarh, navi-mumbai, panvel)

Method: body text of `<main>` (nav/footer/script removed), 6-word-shingle overlap between pages, doorway swap test.

| Page | Words (main) | Unique 6-grams vs other 6 | Listings | FAQ schema | Notes |
|---|---|---|---|---|---|
| jaipur | 1,619 | 74.6% | 4 | yes | Home market, best page |
| dholera | 1,879 | 80.4% | 1 | yes | Sourced infra tracker, no geo in schema |
| ajmer | 1,363 | 74.2% | 3 | yes | OK |
| navi-mumbai | 1,428 | 68.0% | 0 | yes | No inventory, no confirmed office |
| bhiwadi | 1,271 | 66.5% | 0 | yes | No inventory, no confirmed office |
| panvel | 1,219 | 63.0% | 0 | yes | No inventory, no confirmed office |
| kishangarh | 663 | **49.5%** | 2 | **no** | Thinnest; fact-sheet fields blank ("Strategic Micro-Markets", "Primary Highway & Freight Vectors" empty, "Competent Development Authority" generic) |

- Pairwise Jaccard 0.09-0.18 (low), but containment of Kishangarh in others is 0.40-0.48: shares a lot of template text.
- Shared template: identical H2 skeleton (9 H2s with city name swapped), same CTA/buyer-protection block. Structure swap test: **partial pass**. Unique parts are the infrastructure trackers (sourced, with verified dates) and fact sheets, which are genuinely local; the generic sections would survive a city-name swap.
- Doorway risk: Bhiwadi, Navi Mumbai, Panvel have no inventory and no local office, yet show "View available properties in X" CTAs. Content is substantial and non-duplicate, so not thin, but they sit at the "service-area page without local proof" edge. Keep only if each carries real, verifiable local value (project, case, on-ground contact) -> TO CONFIRM with owner. Kishangarh is the page failing the thin/duplicate gate.
- Internal linking: all 7 reachable from /locations and the nav; no orphans in crawl; city pages link to properties and insights. Good.
- Does not apply: no per-location NAP/office address on these pages (all share Jaipur contact).

## Map-pack readiness
**Low.** Blockers: (1) no public street address/PIN, so no proximity anchor for the map pack (acceptable only if configured as a SAB in GBP with the address hidden); (2) GBP not evidenced; (3) no reviews on any platform shown; (4) generic city embed. Proximity is outside control. Organic local (city pages, dedicated service/market pages) is the stronger lever for this site.

## Top 10 prioritised actions
1. **Critical** - Confirm GBP exists, is verified, and category = Real estate agent (or consultant); record the listing URL/CID. TO CONFIRM.
2. **Critical** - Decide address policy: if a real, staffed Jaipur office exists, publish full street address + PIN consistently (site, schema, GBP, citations); if not, set GBP as SAB with address hidden and stop wording like "Visit our offices". Do not publish an unverified address.
3. **High** - Fix hours conflict: schema (Mon-Sun) vs visible (Mon-Sat); align schema, page, llms.txt and GBP.
4. **High** - Fix Organization schema: add streetAddress/postalCode (only if confirmed), geo (5 decimals), hasMap (real place URL), contactPoint; correct areaServed to match actual inventory (Jaipur, Ajmer, Kishangarh, Dholera) and treat Bhiwadi/Navi Mumbai/Panvel as advisory-only.
5. **High** - Replace the generic Jaipur Maps embed with the real GBP place embed (or remove it) and use a place/CID link for "Get Directions".
6. **High** - Reviews: build a real Google review flow (short link on contact/thank-you pages); show only reviews that exist off-site; do not add aggregateRating unless it mirrors a visible, genuine rating.
7. **High** - Substantiate or soften claims (250+ families, 50,000+ sq yd, 8+ yrs, "100% verified", "Under 15 mins" vs "2-hour"); verify "Royal Palms Township" case study against records. Never publish unverified business info.
8. **Medium** - Location pages: expand Kishangarh (fill blank fact-sheet fields, add FAQ + schema, reach about 1,200 words of unique content); add geo to Dholera Place; for Bhiwadi/Navi Mumbai/Panvel either add real local proof or noindex/merge until inventory exists. Confirm MahaRERA/legal position for Maharashtra advisory (compliance, not SEO) - TO CONFIRM.
9. **Medium** - Citations: claim/verify Justdial, Sulekha, 99acres, MagicBricks, Housing.com, Facebook, Instagram, YouTube with identical NAP; link social profiles visibly in footer; confirm the sameAs handles exist.
10. **Low** - Normalise email case and phone display; consider a domain email alongside the Gmail address; reconcile "Suresh Kumawat" vs "Suresh Ratiwal" and the RERA number (RAJ/A/2019/983 vs project-guide RAJ/A/2026/...).

## TO CONFIRM list
- GBP: existence, ownership/verification, category, SAB vs storefront setting, hours, review count/rating/velocity/response rate, posts, photos.
- Physical office: does a staffed Jaipur office exist? Street address and PIN to publish. Does a Navi Mumbai/NCR desk exist (appointment-only)?
- Which RERA number is current for the agent (RAJ/A/2019/983 vs RAJ/A/2026/...), and whether it is held by the firm or by Suresh Kumawat personally; MahaRERA status for Maharashtra work.
- Social profiles in sameAs (facebook, instagram, youtube) actually exist and are owned by the business.
- Citations on Justdial, Sulekha, 99acres, MagicBricks, Housing.com, IndiaMART; NAP match on each.
- Testimonial/case-study authenticity and consent records; "Royal Palms Township" reference; 250+/50,000+/8+ claims.
- Hours: 7-day or Mon-Sat?
- Whether Bhiwadi, Navi Mumbai, Panvel pages should stay indexed given no inventory.
- Backlink/local link profile (no data).

## Limitations
- This agent has no WebSearch/MCP tools. GBP, Google Maps/pack presence, citations, reviews on third-party platforms, backlinks, and rankings were NOT verified; nothing about them is invented. No live DataForSEO data was supplied.
- Raw HTML fetch only (no JS render); some client-rendered widgets (testimonial list, review carousels) may not be visible. Page renders were not run in a browser, so no browser-sandbox warning applies.
- Uniqueness % is a shingle estimate on main-content text, not a plagiarism tool.
- Social URL checks return HTTP 200 regardless of handle validity.
