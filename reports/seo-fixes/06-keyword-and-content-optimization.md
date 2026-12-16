# 06. Keyword and content optimization

Date: 2026-12-09. No search volumes, difficulty or CPC values exist and none are used. Evidence is Search Console (report `reports/seo/02`), the SERP research (`reports/seo/03` and `06`) and the page reads.

## What the data says about intent

- Almost all impressions are **non-branded and informational or project-name**: legal guides (90-A: 818 impressions, 15 clicks; JDA patta: 314 impressions, 2 clicks) and project names (Happy Business Park, Riyasat Heritage Extension, Neelkanth Nagar, Aero Crystal, Bhumija Greens).
- The broad buyer terms in the brief ("plots for sale in Jaipur", "residential plots in Jaipur", "real estate consultant Jaipur", "property dealer Mansarovar") **do not appear in Search Console at all** yet. Portals fill those results.
- So the realistic path is: win the project-name and verification queries now, make the guides lead buyers to the projects, and keep the broad terms as supporting targets.

## Changes made (code, local)

| Page or group | Change | Evidence |
|---|---|---|
| Location pages (all 7) | New "Client stories from {location}" block linking to published, consented case studies | `/locations/jaipur` shows 2 case-study links |
| Jaipur location and 4 Jaipur project pages | The JDA patta guide, which had 314 impressions and only 2 internal links, now appears in the related-guides block (`getRelatedGuides` tie-break by specificity) | Inbound links to the guide: 2 before, 13 after (local crawl of 41 pages) |
| `/contact` | Title "Book a Site Visit in Jaipur"; description names the Badarwas office near Mansarovar Metro Station and the phone number | Rendered `<title>` and meta description |
| `/properties` | Sentence-case label "Residential and commercial plots"; H1 visible without JavaScript | Server HTML; browser opacity 1 |
| Organization schema | Service areas, address, contact point | Parsed JSON-LD |
| Homepage hero slide 1 | Happy Business Park entrance image with accurate alt text | Browser check |

## Intentionally not changed

| Item | Reason |
|---|---|
| Privacy Policy, Disclaimer, Terms of Service | Legal pages are not keyword-optimised. The only edit is replacing one unreachable official URL (MahaRERA) in the Disclaimer's list of RERA portals; legal meaning is unchanged |
| Titles of property pages | They are generated from the property record (`seo.metaTitleExact` is editable in the dashboard). Proposed values are in `reports/seo/04`: "Bhumija Green Plots on Sikar Road", "Riyasat Paradise II" with "Vatika, Sanganer, Jaipur" in the H1 and description |
| Titles of location pages | Generated from the location record; the location `seo` field is not read by the page, and exposing it would need a data-model change. Proposed "Residential Plots in Jaipur" is in the content brief |
| Location page body copy | Lives in MongoDB; changing it edits live data. Draft wording and facts are in `LOCATION-VERIFICATION.md` and `CONTENT-BRIEF-residential-plots-jaipur.md` |
| New landing pages for Chaksu, Vatika, Sikar Road, Mansarovar | No separate verified inventory; the projects already have pages. A page per locality would be thin |
| "JDA approved" claims | Not added anywhere without owner proof |
| Prices | None added; the owner must decide |

## Keyword consistency (SEO Optimizer finding)

The home page's most frequent terms are "jaipur", "ratiwal dream estates", "price on request", "verified land", "sq". Title and H1 already carry "Plots in Jaipur" and "Real Estate Consultant"; the meta description repeats "plots in Jaipur, Ajmer, Kishangarh". The weak spot is the description's states line ("Rajasthan & Gujarat") when the body also lists Maharashtra; the owner confirmed all three states are correct, so this is not an error. No change.

## One-primary-intent map (unchanged from the keyword report)

Catalogue `/properties` = "plots for sale in Jaipur"; guide-style `/locations/jaipur` = "residential plots in Jaipur"; projects = their own names with locality; `/` and `/about` = consultant terms; `/contact` = local office; one primary keyword per legal guide. Watch Search Console for overlap between `/properties` and `/locations/jaipur`.

## Next test (measurable)

The JDA patta guide has 0.64% CTR at position 7. Its metadata was updated on 2026-12-08, after the Search Console window ended, so re-read the guide's CTR after two to four weeks before changing it again.
