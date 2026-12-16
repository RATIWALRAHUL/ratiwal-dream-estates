# 07. Local SEO improvements

Date: 2026-12-09. All verified facts below were supplied by the owner in this session. Nothing was invented. Code changes are local and undeployed.

## Business facts used (owner-confirmed)

Name "Ratiwal Dream Estates"; "Suresh Ratiwal" is the brand name and "Suresh Kumawat" the real name; office `Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station), Jaipur, Rajasthan 302020`; open Mon to Sun, 10:00 to 19:00; phone `+91-9929533436`; Facebook, Instagram and YouTube profiles; a Google Business Profile exists; real work in Rajasthan, Gujarat (Dholera) and Maharashtra. **Not confirmed:** whether the office is staffed daily, RERA agent number, GBP details.

## What changed in code

| Area | Change | File |
|---|---|---|
| Address | Real address and PIN in the single source of truth; flows into footer, contact page, legal card, `llms.txt`, Markdown pages and schema | `src/config/site.ts` |
| Hours | Mon to Sun 10:00 to 19:00 in schema (already), contact hero, footer, legal card, `llms.txt` | `src/config/site.ts`, `ContactHero.tsx` |
| Map | Contact-page map embed and both "Open in Google Maps" / "Get Directions" links use the real address (they showed a generic "Jaipur" view) | `ContactOffices.tsx` |
| Schema | `streetAddress`, `postalCode`, `contactPoint`, `areaServed` (6 more places), no `priceRange`, de-duplicated `sameAs` | `JsonLd.tsx` |
| Footer | Facebook and YouTube icons added next to Instagram, linked to the confirmed profiles | `Footer.tsx`, `src/config/site.ts` |
| Contact metadata | Title "Book a Site Visit in Jaipur"; description names the office near Mansarovar Metro | `contact/page.tsx` |
| Internal links | Each location page now links to its published, consented client stories (new `RelatedCaseStudies`); the JDA patta guide now surfaces on Jaipur location and project pages | `locations/[slug]/page.tsx`, `src/lib/related-guides.ts` |
| Placeholder company data | "Private Limited", placeholder CIN and GST removed from admin defaults, dashboard footer and receipts; fake phone and old Tonk Road address removed from an unused schema helper and the dashboard preview | `OrganizationSettings.ts`, `AuthBrandPanel.tsx`, `payment-receipt.service.ts`, `seo-metadata.service.ts`, `SeoAuditView.tsx` |

Verified on the local build: contact page shows the address, Mon-Sun and the new map embed; org schema address and `areaServed` as above.

## SEO Optimizer local findings

| Finding | Status |
|---|---|
| Address missing | Fixed in code (not live until deployed) |
| Business schema present | Yes |
| Google Business Profile not found linking to the site | **Manual:** set the profile's website to `https://www.ratiwaldreamestates.com/`; the audit tool could not associate a profile with the domain |
| X and LinkedIn profiles not linked | **Manual:** only if the profiles exist |

## Google Business Profile: eligibility guidance (check against Google's current guidelines)

- A storefront profile must represent a location where customers can be met during the listed hours, and the hours must be real. If the office is by appointment, say so in the profile rather than listing open hours.
- Use the real business name without added keywords; choose the primary category from Google's list in the profile editor.
- Do not publish a service-area business with an address it does not serve customers at. Do not create duplicate profiles.
- Share the profile's Maps share link and review link with me so they can be added to `sameAs`, `hasMap` and a "Review us on Google" link.
- Ask real buyers for reviews after a visit; no incentives, no review gating, no purchased reviews.

## Local keyword position (from Search Console, report `reports/seo/02`)

"property dealer in Mansarovar Jaipur" and similar local terms do not appear in Search Console yet. The address and map changes create the on-site signal; ranking depends on the Business Profile, proximity and reviews, which are outside the code.

## Backlinks and citations

White-hat plan: see report 13, section "Off-page work". Backlink authority is weak (the SEO Optimizer report shows domain strength 1, no backlinks found; Common Crawl has no entry). Code cannot fix this.
