# Action plan: ratiwaldreamestates.com (2026-12-23)

## Status, 2026-12-23

**Live:** FAQ drafts (54ba0ee).

**Done locally, not committed or pushed yet:**
- Homepage images served resized from ImageKit; other hero slides load after the page.
- Property main photo visible before JavaScript; "Property not found" title on bad property links.
- Property schema: images, provider and place link. No empty lists. Organisation type and service area tidied.
- Absolute claims ("100%", "guarantee", "65%", "zero encumbrances") reworded. One response time (2 hours) everywhere.
- Location pages: listings first where there are any, blank sections hidden, guide-style title and H1 for cities without listings.
- New titles and descriptions for the 90A and JDA patta guides. Guides link to their areas and projects.
- Links to `?city=` and `?budget=` removed. Sitemap dates corrected. Dholera article cites exact pages.
- Shorter cookie bar on mobile, WhatsApp button moves above it, larger tap targets.
- Source cards in guides use the full width.

**Checked and not a fault:** /locations, /insights and /testimonials already have breadcrumbs, nested inside their CollectionPage.

**Still open:** everything under "Needs your answer", the Riyasat Paradise II main image and the homepage FAQ wording (both are database changes), the hosting email setting, and the indexing requests.

## Start with these three

| # | Action | Effort | Check it worked |
|---|---|---|---|
| 1 | **Done and live 2026-12-23 (54ba0ee).** The FAQ generator saves drafts for human approval. Still to do: review the 2 generated answers already published | Low | No new public question appears without approval |
| 2 | Fix local image sizing: serve those images from ImageKit (the project rule), and give the first hero image high priority | Low to medium | `?w=750` returns a much smaller file; homepage lab LCP falls sharply |
| 3 | Set the public email to `ratiwaldreamrealty@gmail.com` in hosting and redeploy | Low | No page, schema or agent file shows the personal address |

## Needs your answer before code changes

| Question | Why it matters |
|---|---|
| Which images are real developer photos or approved renders? | The project rules ban AI imagery |
| Is the RERA number RAJ/A/2019/983 correct? | It is published on the site and in schema |
| How do "Ratiwal" and "Kumawat" relate? | One visible sentence would settle it |
| Are the testimonials real and consented? Especially the Panvel one | Unverifiable reviews are a legal and trust risk |
| Keep the Panvel, Bhiwadi and Navi Mumbai pages? | They have no listings but claim every parcel is verified |
| Can any price or price band be published? | Every card says "Price on Request" |

## Next (within a month)

| Action | Effort | Check |
|---|---|---|
| Set Riyasat Paradise II's main image to the gate (exactly one `isPrimary`) | Low | Card shows the gate |
| Remove or soften absolute claims | Low | Each claim traces to a record |
| Add `image`, `provider` and place link to property schema; fix the empty lists on three city pages | Medium | Rich Results Test is clean |
| Give each Jaipur page one job; add a JDA section that excludes Neelkanth Nagar (Nagar Palika approved) | Medium | Titles and headings no longer overlap |
| Fill Kishangarh with sourced facts and check that both listings are plots | Medium | No blank fields |
| Stop linking `?city=` and `?budget=` URLs | Low | Re-crawl finds no internal links to them |
| Shrink the mobile cookie banner; enlarge hero dots and small text links | Low | Search and WhatsApp visible at 390 px |
| Show the property image before scripts load; load fewer hero slides | Medium | Lab LCP on property pages |

## Later

- Link the Google Business Profile (`hasMap`, `geo`, review link) and collect real reviews.
- Add a named author or reviewer to legal guides; link exact sources.
- Add a plot-loan guide, with checked figures.
- Add CSP in report-only mode.

## From Search Console (connected 2026-12-23)

| Action | Effort | Check |
|---|---|---|
| Request indexing in Search Console for `/locations/ajmer`, `/locations/dholera`, `/properties/happy-greenova-city`, `/properties/balaji-puram`, `/properties/vrindavan-viihaar` | Low (owner) | URL Inspection shows "Submitted and indexed" |
| Link to those five pages from the two legal guides and the homepage, where relevant | Low | Crawl shows the new links |
| Test clearer titles and descriptions on the 90A and JDA patta guides | Low | Click rate rises from 1.73% and 1.01% at a similar position |
| Hold indexing requests for `/faq` and `/testimonials` until their content is reviewed | None | Items 1 and the testimonial question are settled |

Check indexing and queries weekly.

**Recheck:** 2027-01-22. SEO changes take weeks to show, and no ranking result is promised.
