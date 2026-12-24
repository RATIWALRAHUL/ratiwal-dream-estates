# Schema / Structured Data Audit: ratiwaldreamestates.com

Audit date: 2026-12-23. Score: **78 / 100** (2026-12-09: 74).

Method: all 44 non-query crawled URLs fetched without JS rendering (server-rendered JSON-LD); properties in code read-only. Nothing in project code or git changed. Not run: Rich Results Test, schema.org validator, JS-rendered comparison.

## Detected

JSON-LD only, all blocks valid. Organization/RealEstateAgent + WebSite on 44 pages; BreadcrumbList 40; FAQPage 21; Place 17; Article 14; ItemList 10; RealEstateListing 10; CollectionPage 4; WebPage 2; AboutPage, ContactPage, Blog 1 each. No Review, AggregateRating, Product or HowTo.

| Sampled page | Types (beyond Org + WebSite) | Result |
|---|---|---|
| / | FAQPage | Pass; email conflict |
| /properties | CollectionPage, BreadcrumbList, ItemList (10) | Pass |
| /properties/riyasat-paradise-ii | Place, RealEstateListing, FAQPage, BreadcrumbList | Valid, weak |
| /locations/jaipur | Place, ItemList (4), FAQPage, BreadcrumbList | Pass |
| /faq | FAQPage (11), BreadcrumbList | Pass (no rich result) |
| /insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala | Article, FAQPage, BreadcrumbList | Pass; generic image |
| /contact | ContactPage, BreadcrumbList | Pass |
| /about | AboutPage, BreadcrumbList | Pass |

FAQ questions and answer openings matched the served HTML on all 21 FAQPage pages.

## Findings

| ID | Severity | Status | Finding |
|---|---|---|---|
| S1 | High | open | Property RealEstateListing has no image, provider or link to its Place (all 10 pages); Place.description is a full marketing paragraph with literal newlines |
| S2 | High | new | Official email conflict: Organization/contactPoint use sureshkumawat6917@gmail.com, founder Person and CLAUDE.md use ratiwaldreamrealty@gmail.com |
| S3 | High | new | Riyasat Paradise II primary image (hero.jpg, used on cards and og:image) is a temple render, not the main entrance gate required by CLAUDE.md |
| S4 | Medium | open | Founder node publishes unverified RERA number (identifier) and "8+ years" claim sitewide |
| S5 | Medium | open | datePosted/dateModified on listings look like seed timestamps (7 of 10 share dateModified 2026-12-08T10:26:47.770Z) |
| S6 | Medium | new | Empty ItemList (zero itemListElement) on /locations/bhiwadi, /navi-mumbai, /panvel; omit the node when there are no properties |
| S7 | Low | new | No BreadcrumbList on /locations, /insights, /testimonials |
| S8 | Low | open | Article: Organization "Editorial Team" author, generic or location stock-path images, inline publisher instead of @id |
| S9 | Low | open | Organization @type redundantly lists Organization; areaServed mixes "Jaipur, Rajasthan" and "Rajasthan" with cities |
| S10 | Low | open | Location Place/ItemList not attached to a WebPage node |
| S11 | Info | open | FAQPage on 21 pages (was 18): no Google rich result since 2026-05-07; do not add more |

No Critical issues.

## Compared with 2026-12-09

Fixed or resolved:
- Opening hours: site now says Mon-Sun, matching schema; owner confirmed 7 days.
- sameAs: owner confirmed the three profiles and they are now linked on the site.
- areaServed: cities now listed separately, including Kishangarh and Dholera.
- Office streetAddress and postalCode present.
- priceRange removed.
- Old draft's claim that sureshkumawat6917 is the correct email is not supported by CLAUDE.md (see S2).

Still open: property listing thinness (S1), RERA/experience claims (S4), timestamps (S5), Article author/image/publisher (S8), redundant type (S9), location page nodes (S10), FAQPage (S11). Plot-size order in the Riyasat Paradise II FAQ is still unsorted (100, ..., 250, 200). Testimonial consent unconfirmed.

New: S2, S3, S6, S7.

## Implementation notes

- S1: `src/app/(marketing)/properties/[slug]/page.tsx` builds the graph inline. Add `image: property.images`, `about` -> `#place`, `provider` -> `/#organization`, and use `shortDescription` for Place. The unused `buildRealEstateListingSchema` in `src/lib/schema.ts` already emits images but uses the city centroid as plot geo; do not switch to it as is.
- S2: `src/config/site.ts` defaults to ratiwaldreamrealty@gmail.com; `contact.email` is overridden by `NEXT_PUBLIC_BUSINESS_EMAIL`, the likely source of the other address (deploy env not inspected).
- S3: set `isPrimary: true` on the main gate asset in MongoDB. Other properties' hero images were not inspected.
- S4: `src/components/seo/JsonLd.tsx`, founder node.
- S6: `src/app/(marketing)/locations/[slug]/page.tsx`, spread the ItemList only when `regionalProperties.length`.

## Drafts (fixes/)

- `fixes/01-organization-schema.jsonld`
- `fixes/02-property-riyasat-paradise-ii-schema.jsonld`
- `fixes/03-breadcrumb-locations.jsonld`
- `fixes/04-breadcrumb-insights.jsonld`
- `fixes/05-breadcrumb-testimonials.jsonld`

Draft 01 replaces the current Organization and WebSite blocks (do not add alongside). Draft 02 replaces the Place and RealEstateListing nodes. Drafts 03-05 are one per hub page.

## TO CONFIRM (not in any .jsonld)

- Which business email is official: live Organization JSON-LD and footer use sureshkumawat6917@gmail.com; CLAUDE.md requires ratiwaldreamrealty@gmail.com (drafts use the latter)
- RERA agent number RAJ/A/2019/983 (CLAUDE.md format is RAJ/A/2026/...) and the "8+ years" claim; omitted from drafts
- Project RERA numbers on the 9 listings that show one; check each on the Rajasthan RERA portal; omitted from drafts
- JDA/RERA approval wording for Riyasat Paradise II; omitted from draft description
- Riyasat Paradise II listing image: live hero.jpg is a temple render; riyasat-paradise-ii-main-gate.jpg exists on ImageKit but is not on the page. Add as image once the page uses it
- Real datePosted/dateModified per listing (current values look like seed timestamps); omitted
- Office geo coordinates, foundingDate; omitted
- Client consent and authenticity of testimonial case studies
