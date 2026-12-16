# 02. Search Console analysis (real data)

**Correction (2026-12-09):** the first version of this report said no Search Console data existed. That was wrong. My file search looked only for the exact names `Queries.csv`, `Pages.csv` and so on, and missed the exports the owner had in `Downloads` and in `docs/seo-input/`. The in-app integration is still `NOT_CONFIGURED` (0 stored rows), but real exports exist. This version uses them.

## Data used

| Source | Content | Label |
|---|---|---|
| `Downloads/ratiwaldreamestates.com-Performance-on-Search-2026-12-08/` (Chart, Queries, Pages, Countries, Devices, Search appearance, Filters CSVs) | Search Console Performance export, search type "Web", dated 2026-11-05 to 2026-12-06 (32 days; the site has no earlier impressions) | Observed |
| `docs/seo-input/ratiwaldreamestates.com-Performance-on-Search-2026-12-06.xlsx` | An earlier export (to 2026-12-04), read once; since removed from that folder. Numbers below use the later CSVs. | Observed |

Limits: Search Console hides rare queries, so the query table (97 rows, 237 impressions) is far smaller than the page table; clicks by query sum to 1 against 34 clicks by day. The site is about a month old in Search Console. Averages are impression-weighted. No search volumes or competitor data are in these files.

## Headline numbers (Calculated from the Chart CSV)

| Metric | Value |
|---|---|
| Period | 2026-11-05 to 2026-12-06 (32 days) |
| Clicks | **34** |
| Impressions | **1,705** |
| Average CTR | **1.99%** |
| Average position (impression-weighted) | **9.8** |
| First 15 days | 8 clicks, 467 impressions |
| Last 17 days | 26 clicks, 1,238 impressions |
| Last 7 days vs the 7 before | 13 clicks / 754 impressions vs 6 clicks / 335 impressions |

Trend: impressions rose from near zero (before 12 Nov) to 50 to 140 a day and doubled in the last week. Clicks are tiny in absolute terms (one to six a day), so percentages move a lot on few clicks.

## Device and country (Observed)

| Segment | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| Mobile | 25 | 1,203 | 2.08% | 7.6 |
| Desktop | 9 | 496 | 1.81% | 15.4 |
| Tablet | 0 | 6 | 0% | 5.7 |
| India | 34 | 1,609 | 2.11% | 8.7 |
| All other countries (about 35) | 0 | 96 | 0% | various |

All clicks are from India. Mobile is about 70% of impressions and ranks much better (7.6) than desktop (15.4), which matches the mobile-first indexing set-up.

## Branded vs non-branded

- **Branded** queries ("ratiwal", "dream estate ajmer") account for **13 of the 237 query-level impressions (about 5%)**, with 0 clicks. **Almost all visibility is non-branded.**
- Many queries are project names (Happy Business Park, Riyasat Heritage Extension, Neelkanth Nagar, Aero Crystal, Bhumija Greens), which are navigational searches for products the business sells, so they count as non-branded but close to branded.
- Queries that are the broad buyer-intent terms from the brief ("plots for sale in Jaipur", "residential plots in Jaipur", "real estate consultant Jaipur", "property dealer Mansarovar") **do not appear in the export at all.** The site has no recorded impressions for them yet. This is the key finding for the keyword strategy.

## What actually brings impressions

| Group | Evidence | Label |
|---|---|---|
| Informational legal queries | 105 of 237 query-level impressions: "90a land conversion rules in rajasthan" (30 impressions, position 12), "90 a eligibility in rajasthan" (7, position 7.6), "jda patta" (9, 11.7), "jda verification" (6, 10.8), "section 90a of rajasthan land revenue act" (5, 7.0) and similar | Observed |
| Project names | 63 impressions: "happy business park" (11, position 7.9), "riyasat heritage extension" (5, 5.2), "bhumija greens" (5, 15.2), "bhumija green sikar road jaipur" (4, position 9.8, **1 click**, the only query-level click), "aero crystal" (4, 4.0), "neelkanth nagar chaksu" (4, 12.8) | Observed |
| Other | Unrelated or odd queries ("luhadia tower", "kawatiya circle", "business bay building") at positions 50 to 80 | Observed |

## Pages (Observed, sorted by impressions)

| Page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| `/insights/section-90a-land-conversion-rajasthan` | 15 | 818 | 1.83% | 7.2 |
| `/insights/types-of-jda-patta-jaipur-verification` | 2 | 314 | 0.64% | 7.0 |
| `/properties/neelkanth-nagar` | 1 | 85 | 1.18% | 10.7 |
| `/properties/happy-business-park` | 2 | 64 | 3.12% | 6.5 |
| `/properties/bhumija-green-block-a` | 1 | 59 | 1.69% | 10.6 |
| `/properties/aero-crystal` | 3 | 58 | 5.17% | 3.9 |
| `/properties/riyasat-heritage-extension` | 2 | 58 | 3.45% | 9.7 |
| `/properties/riyasat-paradise-ii` | 1 | 42 | 2.38% | 12.1 |
| `/locations` | 0 | 41 | 0% | 50.9 |
| `/` | 2 | 34 | 5.88% | 5.8 |
| `/locations/jaipur` | 0 | 31 | 0% | 32.6 |
| `/properties/one-kishangarh` | 1 | 23 | 4.35% | 7.4 |
| `/about` | 1 | 19 | 5.26% | 5.1 |
| `/locations/navi-mumbai`, `/locations/kishangarh`, `/insights/demystifying-land-pricing-additional-charges`, `/insights/rera-fundamentals-for-plot-buyers`, `/contact`, `/insights` | 0 | 11 to 18 each | 0% | 15 to 31 |
| `/properties` | 2 | 11 | 18.18% | 11.6 |

## Opportunity lists (Calculated from the page table; at least 10 impressions)

| List | Pages |
|---|---|
| Positions 4 to 10 | 90-A guide (7.2), JDA patta guide (7.0), Happy Business Park (6.5), Aero Crystal (3.9, just above), Riyasat Heritage Extension (9.7), `/` (5.8), One Kishangarh (7.4), `/about` (5.1) |
| Positions 11 to 20 | Neelkanth Nagar (10.7, borderline), Bhumija Green Block A (10.6, borderline), Riyasat Paradise II (12.1), `/properties` (11.6), `/insights/demystifying-land-pricing-additional-charges` (15.0), `/locations/bhiwadi` (17.1), `/disclaimer` (15.6) |
| Impressions but no clicks (at least 15) | `/locations` (41), `/locations/jaipur` (31), `/locations/navi-mumbai` (18), `/locations/kishangarh` (14, just under), the demystifying-pricing guide (17) |
| High impressions, low CTR (at least 50 impressions, CTR below 2%) | **JDA patta guide: 314 impressions, 0.64% at position 7.0**; Neelkanth Nagar 85 / 1.18% / 10.7; Bhumija Green Block A 59 / 1.69% / 10.6; 90-A guide 818 / 1.83% / 7.2 |
| Pages losing visibility | Cannot say: all pages are new in the export, so there is no earlier period to compare |

CTR caveat: a normal CTR at position 7 is a few percent, but with 34 clicks in total these rates carry wide uncertainty.

## What the data says (Hypotheses, labelled)

1. **[Hypothesis]** The JDA patta guide (314 impressions, 0.64% CTR) is the best snippet opportunity: its title and description may not match what searchers of "jda patta", "jda verification" and "jda freehold patta" expect. A clearer title is a low-risk test (code or dashboard field), measured over the next month.
2. **[Hypothesis]** The 90-A guide already draws most clicks (15 of 34). Treat it as an entry point: add clear next steps to the project pages and the consultation CTA, because the visitors it brings are researchers, not yet buyers.
3. **[Observed]** Project-name searches appear for every project but with 0 to 3 clicks. Project pages at position 4 to 10 could earn more clicks with a snippet that names the locality and plot sizes (the earlier metadata proposals).
4. **[Observed]** `/locations` and `/locations/jaipur` have impressions at position 33 to 51 and no clicks. This fits the earlier finding that head terms are portal-dominated.
5. **[Observed]** Four old project URLs still have impressions and two have clicks: `/properties/royal-palms-township-ajmer-road-jaipur` (3 impressions, 1 click), `/properties/ring-road-logistics-commercial-hub-jaipur` (2, 1 click), `/properties/dmic-industrial-commercial-logistics-bhiwadi` (3), `/properties/aerotropolis-prime-plotted-node-navi-mumbai` (2). All return **404** today. The repo lists them as retired. A 404 is correct if those projects no longer exist; do not redirect them to unrelated pages. A 410 may drop them from the index faster (optional).
6. **[Observed]** Only about 5% of visible queries are branded, and no broad buyer-intent terms appear. Visibility today comes from guides and project names, not from "plots in Jaipur" searches.

## Conversion link (not possible yet)

Clicks cannot be joined to enquiries because no conversion events or UTM capture existed (report 08 and the new events added in this fix pass).

## Connecting the live integration (still recommended)

The in-app integration remains `NOT_CONFIGURED`. Steps are unchanged: service account added to the Search Console property, `GOOGLE_SERVICE_ACCOUNT_*` and `GSC_PROPERTY` set in Vercel, then the dashboard sync. Alternatively, keep exporting the CSVs.
