# 10. 30-day SEO roadmap

> **Correction (2026-12-09, later in the session):** this summary says no Search Console data existed. Exports did exist and are analysed in `02-search-console-analysis.md` (34 clicks, 1,705 impressions, 32 days). Other corrections: the site **does** have a Sikar Road project (Bhumija Green Block A), and the Rajasthan / Gujarat / Maharashtra wording is **not** an error. The implemented fixes are in `reports/seo-fixes/`.

Date: 2026-12-09. Nothing is implemented. The roadmap is conditional on your approval of the reports and on the owner inputs listed below. It promises no ranking position or traffic figure.

## Owner inputs that unblock the work

| # | Input | Unblocks |
|---|---|---|
| 1 | Verify on the Rajasthan RERA portal: agent number (`RAJ/A/2019/983` or `RAJ/A/2026/...`), each project's RERA number and approving authority | P1-2, P1-9, project pages |
| 2 | Google Business Profile: Maps share link, verification state, category, hours, review count | P1-6 |
| 3 | Search Console: service account added, env variables set (or CSV exports supplied) | P1-1 and all measurement |
| 4 | Whether the Jaipur office is staffed 10:00 to 19:00 daily | GBP hours, schema |
| 5 | Evidence or approval to soften: "100% verified", "250+ families", "50,000+ sq yds", "8+ years", response times | P1-2 |
| 6 | Testimonial consent records | P1-2 |
| 7 | Project names, RERA/MahaRERA numbers, sizes and photos for Bhiwadi, Navi Mumbai and Panvel | P1-4 |
| 8 | Confirmed area and plot counts for Neelkanth Nagar and Riyasat Paradise II; whether Riyasat Paradise II's agent-style number is correct | project pages |
| 9 | Price decision: publish approved, dated bands or keep "on request" everywhere | P1-10 |
| 10 | Analytics choice (Vercel custom events or GA4 with consent) | P1-7 |

## Week 1 (days 1 to 7): measure and verify

- Approve or amend these reports.
- Connect Search Console; submit the sitemap; add a Google API key; run the dashboard sync.
- Review the uncommitted working-tree changes (listed in report 09); commit and deploy only what you approve.
- Complete owner inputs 1, 2, 4 and 5.
- Verify the Google Business Profile details and add the Maps link once supplied.

**Done when:** Search Console shows `CONNECTED` and data; the profile and the site show the same name, address, phone and hours; every RERA number on the site has been checked.

## Week 2 (days 8 to 14): fix what is visibly wrong

- Fix the raw timestamp, count mismatch and hardcoded date fallback on location pages.
- Correct location text (Navi Mumbai airport wording, "every parcel" claim, NH-48, Kishangarh airport wording) in the dashboard.
- Remove unproven absolute claims or add evidence.
- Remove the `Reveal` wrapper from above-the-fold text on `/properties`; replace the uppercase pill; take a Lighthouse before/after.
- Replace the home placeholder image.

**Done when:** a re-crawl shows no raw timestamps, no placeholder image, no contradicting counts; `/properties` H1 is visible without JavaScript.

## Week 3 (days 15 to 21): keyword-focused pages

- Apply the titles, descriptions and H1s in report 04 to the Jaipur, contact, Bhumija Green, Riyasat Paradise II and Kishangarh pages.
- Add the plot-size table and corridor comparison to `/locations/jaipur` (brief supplied).
- Enrich `/locations/kishangarh` with sourced facts.
- Add RERA portal links and "verified on" dates to each verified project page.
- Add links from location and project pages to the JDA patta, RERA and 90-A guides; assign one primary keyword per legal guide.
- Apply the schema corrections after the owner confirms facts.

**Done when:** each target page has a unique title, description and H1; the JDA patta guide has more than the current 2 internal links; schema validates.

## Week 4 (days 22 to 30): conversion and first review of real data

- Add the conversion events and UTM capture (report 08), tested with a controlled test number and email, not real customers.
- Start the Google review request flow with real buyers.
- Publish Bhiwadi, Navi Mumbai and Panvel project pages if inputs arrived.
- Run the first Search Console review: queries, pages, positions 4 to 20, impressions without clicks, mobile vs desktop; update reports 02 and 03 with real numbers.
- Rerun Lighthouse on the three URLs and compare with the baseline in report 01.
- Recheck the six grounding queries from `findings/geo.md` (due 2027-01-08).

**Done when:** conversion events appear in analytics; the first Search Console analysis is written; the next 30-day plan is based on data.

## Measurements to track (no targets set)

| Measure | Source | Baseline today |
|---|---|---|
| Impressions, clicks, CTR, position (branded and non-branded) | Search Console | Unmeasured |
| Indexed pages and reasons not indexed | Search Console | Unmeasured |
| Enquiries by page and source | Analytics events and CRM | Unmeasured |
| Business Profile views, calls, direction requests, reviews | Business Profile | Unknown |
| Lab LCP on `/`, `/properties`, detail page | Lighthouse | 4.9 s, 5.3 s, 4.4 s |
| Internal links to the JDA patta guide | Crawl | 2 |

Set 3-, 6- and 12-month targets only after the first month of Search Console data.

## Risks

- Publishing an unverified RERA number, approval or claim. Mitigation: the owner-input gate above.
- Over-optimising for portal-dominated head terms. Mitigation: target project, verification and local terms.
- Changing many things at once, hiding what worked. Mitigation: one change group per week with before/after checks.
- Deploying without review. Nothing deploys without your explicit approval.
