# SEO audit: ratiwaldreamestates.com (2026-12-23)

## Health score: 70 / 100

| Category | Weight | Score | 2026-12-09 | Detail |
|---|---|---|---|---|
| Technical SEO | 22 | 85 | 88 | `findings/technical.md` |
| Content quality | 23 | 56 | | `findings/content.md` |
| On-page SEO | 20 | 79 | | `findings/content.md` |
| Schema | 10 | 78 | 74 | `findings/schema.md` |
| Performance (lab) | 10 | 62 | | `findings/performance.md` |
| AI search readiness | 10 | 71 | 67 | `findings/geo.md` |
| Images | 5 | 38 | not scored | `findings/content.md` |

The 2026-12-09 total was 71 without an image score. On that same basis this audit is 72, so the overall level is essentially unchanged. Scores are judgement-weighted and do not predict rankings.

Outside the total: Local SEO 52 (was 40), search-intent gap 58, agent experience 96. Backlinks have no score (insufficient free data).

**Pages:** 49 crawled, all 200, no broken internal links, no orphans. 44 sitemap URLs, all indexable and self-canonical.

**Not measured:** real-user Core Web Vitals, INP, search volumes, third-party backlinks, Google Business Profile details, RERA and JDA records.

## Top findings

| # | Severity | Finding | Checked by hand |
|---|---|---|---|
| 1 | Critical | `/faq` publishes AI-written answers with no human review, up to 2 a day | Code: `src/lib/services/trending-faq.service.ts:389` saves `PUBLISHED`. Live cron state not checked. **Update 2026-12-23:** the 2 generated answers live so far came from the pre-written list, not AI. Fixed and live (54ba0ee): new answers are saved as drafts |
| 2 | Critical | Several images appear synthetic; the Panvel image carries a project name ("Aditya Hills") while no Panvel inventory is listed | Panvel label confirmed. AI origin is a visual judgement, not proven |
| 3 | High | Local images are served full size; homepage lab LCP went from 4.9 s to 17.7 s and weight from 1,056 to 4,610 KiB | Code: `src/lib/imagekit/next-loader.ts` adds `?w=`, which static files ignore |
| 4 | High | A personal Gmail address is published next to the official one, including in schema and agent files | Seen in live homepage HTML. Likely cause (`NEXT_PUBLIC_BUSINESS_EMAIL` in hosting) not verified |
| 5 | High | Riyasat Paradise II's card image is a temple, not the main gate | Image viewed |
| 6 | High | Unverified claims: "100% Verified Titles", "guarantee zero encumbrances", RERA RAJ/A/2019/983 (project notes say RAJ/A/2026/...), Ratiwal/Kumawat name split, unsourced testimonials | Not verified against records |
| 7 | High | City pages do not match what searchers expect: 1 to 4 listings, no prices, no JDA section; Kishangarh has blank fields | Not checked by hand |
| 8 | Medium | Four pages compete for "plots in Jaipur" (`/`, `/properties`, `/locations/jaipur`, `/locations`) | Not checked by hand |
| 9 | Medium | All 10 property schema entries lack `image`, `provider` and a link to their place | Not checked by hand |
| 10 | Medium | Cookie banner covers 145 of 844 px on mobile, hiding search and the WhatsApp button | Not checked by hand |

## Search Console (2026-09-22 to 2026-12-20)

Connected after the scores above were set; the scores do not include it.

**Traffic:** 64 clicks, 3,465 impressions, 1.85% click rate, average position 8.5. Google hides most rare queries: the listed ones cover 409 of the impressions.

| Page | Clicks | Impressions | Click rate | Position |
|---|---|---|---|---|
| `/insights/section-90a-land-conversion-rajasthan` | 32 | 1,848 | 1.73% | 6.4 |
| `/insights/types-of-jda-patta-jaipur-verification` | 7 | 690 | 1.01% | 6.4 |
| `/` | 8 | 73 | 11.0% | 5.1 |
| `/locations/jaipur` | 0 | 68 | 0% | 22.7 |
| `/locations/kishangarh` | 0 | 22 | 0% | 24.5 |

Two legal guides bring 73% of impressions and 61% of clicks. Location pages get almost no visibility.

**Indexing of the 44 sitemap URLs:** 31 indexed, 13 not.

- **Discovered, not crawled (9):** `/testimonials` and its 4 detail pages, `/properties/balaji-puram`, `/properties/vrindavan-viihaar`, and the two newest articles (15 and 22 December).
- **Unknown to Google (4):** `/faq` (added 22 December), `/properties/happy-greenova-city`, `/locations/ajmer`, `/locations/dholera`.

Google has not crawled any of the 13, so their content has not been judged yet. The newest pages may only need time.

`/properties/royal-palms-township-ajmer-road-jaipur` had 6 impressions and 1 click but now returns 404.

## Progress since 2026-12-09

**Fixed:** office address and PIN, 7-day hours, social links, schema service areas, raw timestamp on `/locations/jaipur`.

**Still open:** absolute claims, RERA and identity mismatch, testimonials, location pages with no inventory, `?city=` and `?budget=` duplicate URLs, thin property schema.

**New:** full-size local images, FAQ auto-publishing, personal email, temple image on Riyasat Paradise II.

## Smaller findings

- No Content-Security-Policy header. `/properties/Neelkanth-Nagar` (capital letters) returns 200.
- Some sitemap `lastmod` dates look stale or bulk-written.
- `/faq` schema lists 11 questions while the page shows 20.
- `auth.md` and the API catalog declare a Content-Signal that the live site does not send; `POST /api/enquiries` is advertised although `robots.txt` blocks `/api`.
- Dholera article citations link to site homepages instead of the articles.
- `/properties/riyasat-heritage-extension` says Salagrampura-Dahar in metadata and Chaksu in image text.
- Brand and domain appeared in 0 of 6 web search test queries. These are a stand-in, not real Google results.
- Ready-to-paste schema drafts are in `fixes/`. Read their TO CONFIRM items first.
