# Local SEO findings: ratiwaldreamestates.com (2026-12-23)

Sources: live fetch of home, contact, about, testimonials (+4 case studies), faq, locations + 7 city pages, llms.txt; rendered /contact; raw/ crawl (49 URLs); read of src/config/site.ts.

## Score: 52 / 100 (2026-12-09: 40)

| Dimension | Weight | Points | Was | Basis |
|---|---|---|---|---|
| GBP signals | 25 | 9 | 6 | Office-address map embed; GBP exists (owner) but not linked |
| Reviews and reputation | 20 | 6 | 6 | No third-party rating or review link seen |
| Local on-page | 20 | 16 | 13 | Full address, hours, city pages; Kishangarh thin |
| NAP and citations | 15 | 10 | 6 | Address and hours fixed; two emails; citations unverified |
| Local schema | 10 | 8 | 6 | Full PostalAddress, areaServed, contactPoint; no geo/hasMap |
| Links and authority | 10 | 3 | 3 | Social links now visible; no backlink data |

Business type: hybrid (office address plus multi-state service area). Vertical: real estate. Proximity is outside the site's control and not scored.

## NAP comparison

| Field | JSON-LD (Organization) | Visible pages | llms.txt | Verdict |
|---|---|---|---|---|
| Name | Ratiwal Dream Estates; Suresh Kumawat / Ratiwal | same | same | Consistent (owner confirmed both names) |
| Address | Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas, Jaipur 302020 | same | same | Consistent (owner confirmed) |
| Phone | +91-9929533436 | +91-9929533436 and +91 99295 33436 | +91-9929533436 | Same number |
| Email | sureshkumawat6917@ (org, contactPoint); ratiwaldreamrealty@ (founder) | both, incl. on /contact and footer | sureshkumawat6917@ | **Conflict** |
| Hours | Mon-Sun 10:00-19:00 | same | same | Consistent (owner confirmed) |

**Email cause:** `src/config/site.ts:32` reads `NEXT_PUBLIC_BUSINESS_EMAIL` and falls back to ratiwaldreamrealty@gmail.com. Line 42 (`agent.email`) is hard-coded to the latter. The live contact email is the other address, so the hosting variable is evidently overriding it (env not inspected). CLAUDE.md section 6 requires ratiwaldreamrealty@gmail.com. Fix: correct or remove the variable and redeploy. Check: no page or llms.txt contains sureshkumawat6917. The 12-09 audit wrongly called that address official.

## Changes since 2026-12-09
- Fixed: street address and PIN published; hours aligned at 7 days; schema areaServed covers all served cities and has contactPoint; map embed and directions use the office address; social links visible in pages.
- Open: GBP link and review flow; Organization geo and hasMap; Dholera Place geo; Kishangarh page; response-time conflict; Royal Palms case study; unconfirmed claims and RERA number.

## GBP checklist
| Item | Status |
|---|---|
| Listing exists | Yes, per owner (2026-12-09) |
| URL, verification, category, hours, reviews, posts, photos | Unknown |
| Site map embed | Present on /contact, address query (`maps?q=...&output=embed`), not a place/CID embed |
| Place link / review link / review widget | Missing |
| sameAs includes GBP | No |
| Phone and WhatsApp CTAs | Present |

## Reviews
No star rating, count, third-party platform or review link found. No AggregateRating markup (correct). Velocity and response rate cannot be assessed. Four on-site case studies. /testimonials/clarity-in-jda-patta-and-plot-shortlisting-jaipur still names "Royal Palms"; 12-09 audit found no such project in inventory. "250+ families", "50,000+ sq. yards", "8+ years", "100% Verified" remain unconfirmed by the owner. /contact shows both "Under 2-Hour Response" and "Average response: Under 15 mins".

## Citations
No status verified for GBP, Justdial, Sulekha, 99acres, MagicBricks, Housing.com, IndiaMART or the Rajasthan RERA register. Yelp and BBB are not relevant for this market and were not checked. Facebook, Instagram and YouTube profiles are owner confirmed.

## Schema
`["RealEstateAgent","Organization"]` is the correct subtype. Present: name, url, logo, image, telephone, email, address (full), areaServed, contactPoint, openingHoursSpecification, sameAs, founder. Missing: `geo` (5 decimals, from the real pin), `hasMap` (GBP place URL). `priceRange` is absent (optional). City `Place` geo is 4 decimals (city centroid, acceptable); Dholera has none.

## Location pages

| City | Main words | Unique 6-word shingles vs other city pages | Listings in ItemList |
|---|---|---|---|
| Dholera | 2194 | 84% | 1 |
| Jaipur | 1720 | 77% | 4 |
| Navi Mumbai | 1480 | 71% | 0 |
| Ajmer | 1409 | 74% | 3 |
| Bhiwadi | 1287 | 66% | 0 |
| Panvel | 1227 | 63% | 0 |
| Kishangarh | 673 | 50% | 2 |

All are index,follow with self canonicals. Kishangarh still has blank "Strategic Micro-Markets" and "Primary Highway & Freight Vectors" fields, a generic "Competent Development Authority" and no FAQPage. Bhiwadi, Navi Mumbai and Panvel have real work per the owner (keep indexed) but show no local proof, and their "View available properties in ..." CTA leads with zero listings.

## Top actions
1. High: fix the production email variable (above).
2. High: get the GBP URL; confirm verification, category (Real estate agent or consultant), address, hours and phone match the site.
3. High: add GBP link to sameAs, hasMap and "Get directions"; use the place embed.
4. High: add a Google review link and request reviews at a steady cadence.
5. Medium: add Organization geo from the GBP pin.
6. Medium: fill Kishangarh fields and add local content and FAQ.
7. Medium: add real projects or case evidence to Bhiwadi, Navi Mumbai, Panvel; change the CTA while there are no listings.
8. Medium: verify or remove Royal Palms and the unconfirmed claims; keep one response-time promise.
9. Medium: claim India directory citations with identical NAP.
10. Low: add Dholera Place geo; use one phone display format.

## Limitations
No DataForSEO, search or GBP access: listing details, map-pack rank, reviews, citations and backlinks were not verified. Shingle uniqueness is an estimate on main-content text and is not comparable to a plagiarism tool. Only /contact was browser-rendered (sandbox on); other pages are raw HTML. Social URLs return 200 regardless of handle validity.
