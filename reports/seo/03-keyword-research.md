# 03. Keyword research and mapping

Date: 2026-12-09.

## Data status (read first)

| Metric | Status |
|---|---|
| Search volume | **Unavailable.** No paid keyword tool, Keyword Planner or Search Console access. |
| Keyword difficulty | **Unavailable.** Where a difficulty word appears it describes the page types seen in results (portal-heavy or not), not a score. |
| Current ranking of ratiwaldreamestates.com | **Unavailable.** Search Console is not connected (report 02). |
| People Also Ask, featured snippets, AI Overviews, map pack | **Not observable.** The search tool used is not live Google. |

Method: 18 search queries on the target list plus 3 extra queries run with portals blocked to find non-portal sites (full notes in `reports/seo/_research-notes.md`), the earlier 12-query pass (`docs/.../findings/cluster.md`), and the live site's own pages. "Order returned" is not rank.

**Commercial value** below is a qualitative judgement from intent (transactional or commercial intent scores higher than informational). It is not a measured value. **Geographic relevance** compares the query with the business's confirmed footprint: Jaipur projects in Chaksu, Vatika/Sanganer, Sikar Road and Salagrampura-Dahar; an office in Badarwas near Mansarovar Metro; Ajmer-district, Kishangarh and Dholera projects.

## What the results look like

| Query type | What the search returned | Consequence |
|---|---|---|
| Head and locality terms (plots for sale, residential plots, land for sale, plots in Chaksu/Vatika/Sikar Road, Ajmer Road, near Mansarovar) | Portal listing and category pages almost exclusively (Housing.com, Square Yards, RealEstateIndia, IndiaMART, Houssed) | A developer or advisor site is unlikely to displace them on listing volume. Be realistic: target the page types the results reward only where the site has something the listings lack. |
| Dealer and consultant terms | Directory and company-profile pages (RealEstateIndia, IndiaMART, GoodFirms, Clutch); dealer sites only appeared when portals were excluded | Profile and citation work matters here as much as the website. |
| Investment terms | Lender, builder and portal blogs (Bajaj Finserv, WintWealth, Ashiana, Housing.com news, Tata Capital) | Informational competition from large brands. Only a specific, sourced Jaipur angle can compete. |
| Project names | Portals only; developers' own sites did not appear. Name collisions: "Neelkanth Nagar" (Nagpur, Mumbai), "Riyasat" (TV series, Noida) | Titles and H1s need locality and city. |
| "JDA approved" | Portal listings, a few developer and advisory sites, and official JDA pages | Verification content is the credible angle; claiming "JDA approved" without proof is not. |

## Keyword map

Priority: P1 act first, P2 next, P3 later or monitor. All volume, difficulty and ranking fields are **unavailable**.

### A. Primary terms

| Keyword | Intent | Geographic relevance | Commercial value | Target page | One primary page only? | Priority |
|---|---|---|---|---|---|---|
| plots for sale in Jaipur | Commercial / transactional (browse listings) | High | High | `/properties` | Yes: catalogue | P1 |
| residential plots in Jaipur | Commercial (compare areas and approvals) | High | High | `/locations/jaipur` | Yes: location guide. Keep it a guide (corridors, sizes, approvals) so it does not duplicate the catalogue. Check for overlap in Search Console later. | P1 |
| land for sale in Jaipur | Commercial | High | Medium | `/properties` (secondary term) | Shares `/properties` | P2 |
| JDA approved plots in Jaipur | Commercial / verification | High | High | `/locations/jaipur` section "what to review before buying" plus `/insights/types-of-jda-patta-jaipur-verification` | Two pages, two intents: location page = where and which projects; guide = how to verify. **Only claim approval per project after the owner verifies it.** | P1 |
| residential plots near Jaipur | Commercial | Medium (covers Ajmer, Kishangarh) | Medium | `/locations` | Yes | P3 |
| affordable residential plots Jaipur | Commercial | Medium | Medium | `/properties` (plot-size and budget filter once prices are approved) | Shares `/properties` | P3, blocked on price decision |
| real estate consultant in Jaipur | Commercial (service) | High | High | `/` (H1 already targets it) and `/about` | `/` primary, `/about` supporting with "property advisor Jaipur" | P1 |
| best property dealer in Jaipur | Commercial (service) | High | Medium | `/about` | Avoid "best" claims; target "property dealer Jaipur" | P2 |
| property investment in Jaipur | Commercial / informational | High | Medium | `/investment` | Yes | P2 |

### B. Local terms

| Keyword | Intent | Geographic relevance | Commercial value | Target page | Priority and note |
|---|---|---|---|---|---|
| property dealer in Mansarovar Jaipur | Local, commercial | Office is in Badarwas near Mansarovar Metro | High if the profile ranks | `/contact`, `/about`, Google Business Profile | P1. Do not build a Mansarovar landing page: no Mansarovar project. No competitor fetched lists a Badarwas or Mansarovar-Metro address. |
| real estate consultant Mansarovar | Local, commercial | As above | Medium | `/contact`, GBP | P2 |
| plots near Mansarovar Jaipur | Commercial | Low: no project near Mansarovar | Low | none | P3. Do not target. |
| plots in Chaksu Jaipur | Commercial | High: Neelkanth Nagar | High | `/properties/neelkanth-nagar`; Tonk Road section of `/locations/jaipur` | P1. Owner must confirm area and plot count first. |
| plots in Vatika Jaipur | Commercial | High: Riyasat Paradise II (Vatika and Sanganer, owner confirmed) | High | `/properties/riyasat-paradise-ii` | P1 |
| plots on Sikar Road Jaipur | Commercial | High: Bhumija Green Block A | High | `/properties/bhumija-green-block-a` | P1. Not "Bhumija Greens (Nindar)", a different project. |
| residential plots Ajmer Road Jaipur | Commercial | Low to medium: no project confirmed on Ajmer Road | Medium | Corridor section of `/locations/jaipur` | P3. No page; the site's Ajmer projects are in Ajmer district, not on Jaipur's Ajmer Road. |
| property investment near Jaipur | Commercial / informational | Medium | Medium | `/investment` | P3 |

### C. Project-name terms

Add locality and city to every title and H1 because of name collisions. Developer-site results did not appear for any project name in this search tool.

| Keyword | Target page | Note | Priority |
|---|---|---|---|
| Neelkanth Nagar Chaksu | `/properties/neelkanth-nagar` | Competing non-portal pages exist (jdaapproved.com, bhoomireturns.com). Portals disagree on size (133 bigha vs 182 acres) and plot count; publish only owner-confirmed figures. | P1 |
| Riyasat Paradise II Vatika Sanganer Jaipur | `/properties/riyasat-paradise-ii` | One portal quotes an agent-style number (`RAJ/A/2018/648`) while the site shows `RAJ/P/2026/5205`; the owner should confirm on the RERA portal. | P1 |
| Riyasat Heritage Extension Salagrampura | `/properties/riyasat-heritage-extension` | Not researched in depth. | P2 |
| Bhumija Green Block A Sikar Road | `/properties/bhumija-green-block-a` | Similar name "Bhumija Greens" is in Nindar with a different RERA number. | P1 |
| Happy Business Park Gagwana Ajmer | `/properties/happy-business-park` | Commercial plots; a portal gives RERA `RAJ/P/2026/5282` and the developer entity name inconsistently. Owner confirms. | P2 |
| Balaji Puram Chandiyawas Ajmer | `/properties/balaji-puram` | Portals spell the village "Chachiyawas"; check the RERA spelling before keeping "Chandiyawas". | P2 |
| Vrindavan Viihaar Gagwana, Aero Crystal Kishangarh, One Kishangarh, Happy Greenova City Dholera | respective project pages | Aero Crystal `RAJ/P/2026/4620` matches two portals. | P2 |

### D. Question and long-tail terms

None of these is a Google People Also Ask item; each comes from a visible FAQ heading or H2 on a competitor page, or from the earlier pass. Volume unavailable.

| Question | Intent | Where the site answers it | Action | Priority |
|---|---|---|---|---|
| How to check if a plot is JDA approved in Jaipur | Informational | `types-of-jda-patta-jaipur-verification`, `/locations/jaipur` | Add a step list with the official JDA portal links; confirm steps with an advocate | P1 |
| JDA approval vs RERA registration vs Nagar Palika approval | Informational | Partly in the guides | One comparison table; name which approval applies in Chaksu (Nagar Palika) vs Jaipur city (JDA) | P1 |
| Types of patta in Jaipur; society patta vs JDA patta | Informational | Guide exists, 2 internal links | Add links; add comparison table | P1 |
| Is Neelkanth Nagar RERA approved? / approved by Nagar Palika Chaksu? | Commercial | Project page states it | Add RERA portal link and "verified on" date after owner verifies | P1 |
| Can banks finance plots in Jaipur? | Commercial | Not covered | Needs sourced lender facts; do not state loan percentages without a source | P2 |
| Registry process and timeline | Informational | Documentation guide | Add dated, sourced steps | P2 |
| How to book a site visit | Commercial | `/contact`, site-visit form | Add a short how-it-works block | P2 |
| Is Dholera a safe place to invest? | Informational | No guide | New sourced guide, no return claims | P2 |
| ADA vs RERA-only approval near Ajmer and Pushkar | Informational | `/locations/ajmer` partly | Short FAQ | P2 |
| How many sq ft is a 111 sq yd (gaj) plot? | Informational | Conversion note on project pages | Plot-size table on `/locations/jaipur` | P2 |

## Mapping rules to avoid cannibalisation

1. One primary intent per page: catalogue (`/properties`), city guide (`/locations/jaipur`), project (`/properties/{slug}`), verification how-to (`/insights/...`), consultant (`/`, `/about`), local contact (`/contact`).
2. The four legal guides overlap on 90A, titles and patta; assign one primary keyword each: RERA (`rera-fundamentals-for-plot-buyers`), 90A (`section-90a-land-conversion-rajasthan`), patta (`types-of-jda-patta-jaipur-verification`), documents and revenue extracts (`understanding-property-documentation`).
3. Parameter URLs (`?city=`) are not keyword targets.
4. No new pages for Mansarovar, Sikar Road, Vatika or Chaksu: each is already served by a project page or a section of an existing location page.

## Not available

Volumes, difficulty, current rankings, PAA data, seasonality, and any measure of which keywords already bring impressions to the site. Connect Search Console (report 02) and re-run this map against real queries.
