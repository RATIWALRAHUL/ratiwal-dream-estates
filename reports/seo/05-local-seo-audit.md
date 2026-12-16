# 05. Local SEO audit

Date: 2026-12-09. Earlier local score: 40/100 (heuristic, before the owner's answers). Updated below with facts the owner confirmed in this session.

## Owner-confirmed facts (2026-12-09)

- Office: Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station), Jaipur, Rajasthan 302020.
- Open seven days, 10:00 AM to 7:00 PM IST.
- "Suresh Ratiwal" is the brand name; "Suresh Kumawat" is the real (legal/RERA) name.
- A Google Business Profile exists. Its URL, verification status, category, hours and reviews are **not known** to this audit.
- Facebook, Instagram and YouTube profiles in the schema are the business's.
- Real inventory and advisory work exist in Bhiwadi, Navi Mumbai and Panvel (no projects published yet).

Still unconfirmed: whether the Jaipur office is staffed during the stated hours; RERA number (`RAJ/A/2019/983` on the site vs the `RAJ/A/2026/...` format in project notes); GBP details.

## Findings

| Area | Finding | Evidence | Label |
|---|---|---|---|
| Address on the site | Until today the site published no street address. The confirmed address is now set in `src/config/site.ts` (footer, contact page, legal card, `llms.txt`, Markdown pages, Organization schema) and has **not** been deployed. | code diff, live site | Observed |
| Map | The live contact-page map is a generic "Jaipur" view and the links search "Jaipur, Rajasthan, India". The local change points both at the real address. Not yet live. | live page, code | Observed |
| NAP consistency | Phone `+91-9929533436` is consistent everywhere. Email casing varied (`Sureshkumawat6917@...` in the founder schema and one mailto). Phone shown in three formats. Opening hours: schema said seven days, `/contact` said Monday to Saturday; code now says seven days everywhere. | live pages, schema | Observed |
| Business name | "Ratiwal Dream Estates" used consistently. The legal-entity wording "Private Limited" was removed from admin defaults, the dashboard footer and the receipt footer (the owner did not confirm a company). | code | Observed |
| Local schema | Type `RealEstateAgent` is correct. Missing: `hasMap`, `geo`, `contactPoint`; `areaServed` omits Ajmer, Kishangarh, Dholera and Bhiwadi while listing Navi Mumbai/Panvel; `priceRange` "₹₹₹" has no basis. Street address and PIN are now in the code (not live). | live schema, code | Observed |
| GBP link from site | None. Cannot add a `sameAs`/`hasMap` link until the owner sends the profile's Google Maps share link (the search link supplied contains personal login tokens and was not used). | owner message | Observed |
| Reviews | No review widget and no review schema (correct: none are verifiable). Site has four case studies with initials only. No review-request flow. | live site | Observed |
| Local landing pages | Seven location pages. Jaipur (4 projects), Ajmer (3), Kishangarh (2), Dholera (1) have projects. Bhiwadi, Navi Mumbai and Panvel have none. Under the 30-page warning level, so no volume gate applies. Kishangarh is thin (677 words, 33 to 50% unique). | crawl | Observed; uniqueness is a text-overlap estimate |
| Internal links to locations | Every location page has 45 inlinks (header/footer). Project pages 6 to 12. | crawl | Observed |
| Citations | Not researched on live directories in this audit (Justdial, Sulekha, 99acres, MagicBricks, Housing.com, IndiaMART). One project (Aero Crystal) already appears on 1acre and Square Yards under the developer's name. | search results | Observed (partial) |
| Mansarovar relevance | The confirmed office is near Mansarovar Metro Station in Badarwas. No page mentions Mansarovar today. | live site | Observed |

## Google Business Profile readiness

This is guidance to check against Google's current Business Profile guidelines before acting (they change); it is not a claim about the actual profile.

1. **Eligibility.** A profile should represent a real business that meets customers at a staffed address during the hours listed, or a service-area business that hides its address. Confirm the Badarwas office is staffed seven days, 10:00 to 19:00, before keeping those hours on the profile. If it is by appointment only, use the "by appointment" hours option instead of showing open hours that are not staffed.
2. **Name.** Use the real-world name "Ratiwal Dream Estates" with no added keywords such as "Best Property Dealer in Jaipur".
3. **Category.** Primary category should describe the business (for example real estate agency or real estate consultant); choose from Google's list in the profile editor. Which exact category fits is a decision for the owner; this audit did not see the current one.
4. **Details to check on the profile:** exact address and pin placement matching the site, phone `+91-9929533436`, website `https://www.ratiwaldreamestates.com/`, hours, service areas if it is a service-area business, a short honest description, real photos of the office and projects, and verification status.
5. **Reviews.** Share the profile's own review link (from the Business Profile dashboard under "Get more reviews") with real buyers after a visit. No incentives, no review gating, no fake reviews. Reply to every review.
6. **Posts and updates.** Only real project updates, with no unconfirmed prices or approvals.

## Opportunities (hypotheses, not measured)

- **[Hypothesis]** Local relevance for "property dealer in Mansarovar" may improve with the real address in the footer, schema and contact page, and consistent NAP across directories. Google ranks local results using relevance, distance and prominence; distance cannot be changed.
- **[Hypothesis]** A page for Mansarovar would be thin: the business has no Mansarovar project. Mention the office location on `/contact` and `/about` instead.
- **[Hypothesis]** Consistent profiles on the major Indian real-estate and business directories may help entity recognition; only claim ones that exist and match the NAP exactly.

## Not checked

GBP contents and verification state; live Google Maps ranking; citations on third-party directories; whether the office is actually staffed; MahaRERA status for the Maharashtra work.
