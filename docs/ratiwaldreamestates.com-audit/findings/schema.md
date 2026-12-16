# Schema / Structured Data Audit: ratiwaldreamestates.com

Audit date: 2026-12-09. Score: **74 / 100**.
Method: `raw/homepage.html` reused; other 7 pages fetched with `render_page.py --mode never` (site is Next.js with server-rendered JSON-LD, so no JS render was needed; no sandbox warnings). The crawl summary (`raw/crawl-summary.json`, 46 pages) was used for site-wide type inventory.

## Detection results

Format: all JSON-LD, `https://schema.org` context, `@graph` pattern, absolute URLs, ISO 8601 dates. No Microdata/RDFa. All blocks parse as valid JSON.

| Page | Blocks / types |
|---|---|
| `/` | (1) Organization graph: RealEstateAgent+Organization, Person (founder), WebSite. (2) FAQPage (6 Q) |
| `/about` | Org graph + AboutPage, BreadcrumbList |
| `/contact` | Org graph + ContactPage, BreadcrumbList |
| `/locations/jaipur` | Org graph + Place (geo), BreadcrumbList, FAQPage (3 Q), ItemList (4 properties) |
| `/properties` | Org graph + CollectionPage, BreadcrumbList, ItemList (10) |
| `/properties/riyasat-paradise-ii` | Org graph + Place, RealEstateListing, FAQPage (4 Q), BreadcrumbList |
| `/insights/section-90a-land-conversion-rajasthan` | Org graph + BlogPosting, BreadcrumbList |
| `/testimonials/clarity-in-jda-patta-and-plot-shortlisting-jaipur` | Org graph + Article, BreadcrumbList |

Site-wide (crawl): the Org graph is on all 46 pages; FAQPage is on 18 pages (home, /why-choose-us, 6 locations, 10 properties). No `AggregateRating`, `Review`, `Rating`, `HowTo`, `SpecialAnnouncement` or `Product` markup anywhere in the crawl or the 8 pages checked.

## Validation results

| Block | Result |
|---|---|
| Org / RealEstateAgent graph | PASS structurally; FAIL on data accuracy (see High/Medium) |
| WebSite | PASS (no SearchAction, which is fine; sitelinks searchbox was retired) |
| AboutPage / ContactPage / CollectionPage | PASS |
| BreadcrumbList (all pages) | PASS: positions sequential, absolute URLs, last item has `item` |
| Place (location) | PASS, has geo; not linked to a page node |
| Place + RealEstateListing (property) | PASS syntactically; weak (see Medium) |
| ItemList (locations, properties) | PASS (`numberOfItems` 10 matches 10 entries) |
| BlogPosting / Article | PASS for required Google properties; weak author/image (see Low) |
| FAQPage | Valid markup, no Google SERP benefit (Info) |

## Findings, severity-ranked

### Critical
None. No fabricated ratings, reviews or prices found; no deprecated types in use.

### High
1. **Opening hours in schema contradict the site.** Org JSON-LD declares Monday to Sunday 10:00-19:00. `/contact` visible text says "Mon - Sat: 10:00 AM - 7:00 PM IST". Fix: Saturday-end, drop Sunday (see `fixes/01-organization-schema.jsonld`). Source: Org `openingHoursSpecification`.
2. **`sameAs` profiles are unverifiable.** Facebook, Instagram, YouTube URLs (`https://facebook.com/ratiwaldreamestates` etc.) are in schema, but the homepage HTML has no outbound links to any of them. If these profiles do not exist or belong to someone else, this is false entity data. Removed from the fix file; list under TO CONFIRM. Re-add only after the owner confirms the exact URLs and links them in the footer.
3. **Credential / experience claims inside JSON-LD need owner confirmation.** Founder node carries `identifier: "RAJ/A/2019/983"`, `jobTitle`, and "RERA Registered Property Advisor ... 8+ Years experience". The registration and "8+ years" also appear on-page (about/contact), so they are consistent, but CLAUDE.md lists the RERA format as `RAJ/A/2026/...` and the number could not be verified against the Rajasthan RERA portal from here. Per the verified-facts gate, the fix file omits `identifier` and the experience description.

### Medium
4. **Email casing mismatch.** Org uses `sureshkumawat6917@gmail.com` (correct), but the nested founder Person uses `Sureshkumawat6917@gmail.com`. Same mailbox in practice but not the official string; fixed. Phone `+91-9929533436` matches everywhere (Org, Person, `tel:` links, WhatsApp link).
5. **`areaServed` is inconsistent with the site.** Schema lists only Jaipur, Rajasthan, and "Navi Mumbai / Panvel, Maharashtra" (two places in one name). The site and meta description cover Ajmer, Kishangarh, Bhiwadi, Dholera (Gujarat), Navi Mumbai and Panvel. Fix file lists them as separate `City` entries. Note the `/locations/*` and `/properties/*` pages exist for all of them.
6. **LocalBusiness address is incomplete.** `PostalAddress` has locality/region/country only: no `streetAddress`, `postalCode`. If the Jaipur advisory office is a public, visitable address, add it (TO CONFIRM). If it is not public, keep the service-area form but do not claim "Flagship Advisory Lounge" visits in schema. The Org also has no `geo`.
7. **Unverified marketing field `priceRange: "₹₹₹"`.** No basis on the site; removed in the fix.
8. **Property RealEstateListing is thin and disconnected.** `Place` and `RealEstateListing` are siblings with no link; the listing has no `image`, `address`, `provider`/`broker`, or `about`. Pages show real photography, so an `image` can be added once the ImageKit URL is chosen. No `offers` is correct (price is "on request"); do not invent a price. Fix: `fixes/02-property-riyasat-paradise-ii-schema.jsonld`.
9. **`dateModified`/`datePosted` on listings look like seed timestamps.** `dateModified` = `2026-12-08T10:26:47.770Z` is the same value shared by ~27 percent of sitemap lastmods (bulk reseed). Misleading freshness signal. Omitted from the fix; emit only when a listing's content really changes. `datePosted` `2026-10-08T02:38:32.938Z` is likewise unconfirmed.
10. **RERA project number and approvals in JSON-LD description.** `RAJ/P/2026/5205` and "JDA approved / RERA registered" appear in Place `description` (and FAQ). Not verifiable here; check each of the 10 property numbers on the Rajasthan RERA portal. Fix file drops the number from the structured data.
11. **Property description in `Place` includes literal `\n\n` and is a full marketing paragraph.** Place description should be a short factual sentence.

### Low
12. **Article/BlogPosting `author` is an Organization** ("Ratiwal Dream Estates Editorial Team"). Valid for Google, but a named, real Person author (with `@id` pointing to the Person node, only if the owner agrees) is stronger. `publisher` is an inline Organization duplicating `#organization`; reference it by `@id` instead.
13. **Shared generic `image`** (`/images/locations/jaipur.jpg`) on the BlogPosting and the testimonial Article. Use an article-specific, genuine image (zero-AI policy); add `url`, `inLanguage`, and `image` as an array with 16:9, 4:3, 1:1 crops if available.
14. **Testimonial pages typed `Article`.** Acceptable and safe: it avoids `Review`/`AggregateRating`, which would be self-serving and not eligible for rich results for an organization's own site. Keep it. Page text quotes "Sunil & Rashmi K." and says the case study is an "authentic consulting engagement"; confirm client consent and that the outcome ("200 sq. yd corner plot in Royal Palms Township", "45-day engagement") is real, because it is published as fact.
15. **Org `@type` is `["RealEstateAgent","Organization"]`.** `RealEstateAgent` already inherits LocalBusiness and Organization; the extra type is redundant. Fix file uses `RealEstateAgent` only.
16. **Location pages**: `Place` and `ItemList` have no page node and no `mainEntity` link; `Place` for "Jaipur, Rajasthan" has no `@id` link to the Org `areaServed`. Add a `CollectionPage`/`WebPage` node with `about` pointing to the Place.
17. **Content consistency between FAQ answers**: home says "30-year revenue search" and about says "6-stage protocol", Jaipur FAQ says "4-step due diligence". Align the wording; structured answers should match visible text and each other.
18. **Plot sizes**: Riyasat Paradise II FAQ lists `100, 111.11, 120, 150, 180, 250, 200` (unordered); CLAUDE.md master sheet names 277.77 and 500 Sq. Yds as the upper options. Confirm against the DB; this is a data check, not a schema error.
19. **Time-sensitive statutory facts in home FAQ** (stamp duty 6 percent male / 5 percent female, registration 1 percent). Rajasthan rates change by budget; re-verify before keeping.

### Info
20. **FAQPage on 18 pages.** Google retired FAQ rich results for all sites on 2026-05-07, so there is no SERP benefit; any AI/GEO value is unconfirmed. Not an error; do not add more. No removal is required, but removal also carries no SEO risk and cuts markup maintenance. Genuine user Q&A pages would use QAPage, not FAQPage.
21. **No rating/review markup exists.** Keep it that way unless real third-party-verified reviews are collected, and note self-serving org review snippets do not earn rich results.

## Missing opportunities (all low value, only if verified)

- Standalone `Person` node for the advisor, already in the fix file with `worksFor`; add `sameAs` only for confirmed profiles.
- `Organization.foundingDate`: TO CONFIRM, not guessed.
- `RealEstateListing.image` per property from the ImageKit main-gate asset (CLAUDE.md invariant), and `broker`/`provider` link to `#organization`.
- `WebPage` nodes with `@id`s on location pages so Place/ItemList/FAQ attach to a page.
- Do not add: HowTo, SpecialAnnouncement, AggregateRating, Review, Product/Offer with price, new FAQPage.

## TO CONFIRM (not in any `.jsonld`)

- Facebook / Instagram / YouTube profile URLs (`sameAs`)
- RERA agent registration `RAJ/A/2019/983` (vs the `RAJ/A/2026/...` format in CLAUDE.md) and the "8+ years" claim
- Project RERA numbers (e.g. `RAJ/P/2026/5205`) for all 10 listings
- Office `streetAddress`, `postalCode`, geo, and whether the office is open to walk-in visits
- Opening days (site says Mon-Sat; schema said 7 days; fix assumes Mon-Sat per contact page)
- `foundingDate`, `priceRange`
- Real `datePosted` / `dateModified` per listing
- Client consent and authenticity of the testimonial case studies

## Implementation notes

- The Org graph is injected in the root layout (`<head>`); correct the Org once and every page updates. Page-level graphs repeat it as `@id` only elsewhere, which is correct.
- Use `@id` references (`#organization`, `#advisor`, `#website`) for publisher/founder/provider instead of inline duplicates.
- After changes, validate with the Rich Results Test (Organization, Breadcrumb, Article) and Schema.org validator for RealEstateListing/Place (no Google rich result).
- Fix files: `fixes/01-organization-schema.jsonld`, `fixes/02-property-riyasat-paradise-ii-schema.jsonld`.
- No code was edited; this audit is read-only.
