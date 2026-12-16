# SERP and competitor research notes (audit input)

Date of research: 2026-12-09 (system date). Date caveats are flagged inline.
Scope: read-only; WebSearch + WebFetch only; no repo files edited.

## 0. Method limits (read first)

- WebSearch is NOT live Google. It is an LLM-assisted search tool, US-only, that returns result links plus a model-written summary. It does not show Google ranking order, location-personalised results, map pack, PAA, featured snippets or AI Overviews. "Order" below is the order returned, not a rank.
- Search-result summaries were written by the tool and some say they did not open pages. Anything marked "(fetched)" was read via WebFetch; everything else is snippet-level.
- WebFetch returns converted markdown, so JSON-LD, meta tags and canonical tags are usually NOT visible. "Schema not visible" means unconfirmed, not absent.
- Search volume: unavailable. Keyword difficulty: unavailable. Traffic: unavailable. Backlinks / referring domains: unavailable. Ranking positions of ratiwaldreamestates.com: unavailable (no domain results appeared for the query "ratiwaldreamestates.com"; the tool returned unrelated luxury-real-estate magazines, so indexing status cannot be inferred from this).
- A WebFetch of https://ratiwaldreamestates.com/ returned only a restated nav (Browse Properties, Explore Locations, Due-Diligence Guides, Schedule Advisory Call) and could not confirm the site is live. Treat the own-site state as not audited here.
- Date uncertainty: listing pages carry mixed "last updated" dates (2024 to Aug 2026). Some tool-summary dates (e.g. "Aug 2026") come from snippets and were not independently confirmed. Prices are listing-asserted and unverified.

## 1. SERP page types by query (what WebSearch returned)

Legend: P = portal listing/category (Housing.com, Square Yards, RealEstateIndia, IndiaMART, 99acres-type), D = developer site, C = dealer/consultant site, B = blog/guide, G = official/gov, DIR = directory (GoodFirms, Clutch). No GBP/map-pack results are visible in this tool at all.

| Query | Page types returned | Recurring domains |
|---|---|---|
| plots for sale in Jaipur | P (almost all); one developer page (Emaar Vaikunth, in.emaar.com) | squareyards.com/sale/plots-for-sale-in-*, housing.com, realestateindia.com, indiamart.com |
| residential plots in Jaipur | P only; individual listing pages (housing.com/buy-*-residential-plot-in-*) | housing.com, realestateindia.com, indiamart.com, squareyards.com |
| JDA approved plots in Jaipur | P (housing.com listings), one cake.me portfolio page, one Square Yards blog (JDA Rs 575 crore projects) | housing.com, indiamart.com, squareyards.com/blog |
| real estate consultant in Jaipur | DIR + P company profiles | indiamart.com, realestateindia.com/profile/*, goodfirms.co, clutch.co |
| best property dealer in Jaipur | P area-wise "Trusted Real Estate Agents / Property Dealers in {area}" pages | realestateindia.com/agents-brokers-in-*, indiamart.com |
| property investment in Jaipur | B (finance and housing-company blogs); one listing | bajajfinserv.in, wintwealth.com, ashianahousing.com blog, housing.com/news, tatacapital.com blog, houssed.com blog |
| land for sale in Jaipur | P listings, Mahapura-heavy | housing.com, squareyards.com |
| affordable residential plots Jaipur | P listings; houssed.com category | housing.com, squareyards.com, houssed.com |
| property dealer in Mansarovar Jaipur | P dealer profile pages ("{name} in mansarovar jaipur {id}") | realestateindia.com/profile/*, indiamart.com |
| plots in Chaksu Jaipur | P listings and project pages | housing.com, squareyards.com, realestateindia.com |
| plots in Vatika Jaipur | P listings; project page | housing.com, realestateindia.com |
| plots on Sikar Road Jaipur | P listings, locality guide | realestateindia.com, housing.com, houssed.com (incl. /location-review/ guide), ghar.tv |
| residential plots Ajmer Road Jaipur | P category and listing pages | housing.com, realestateindia.com, indiamart.com |
| plots near Mansarovar Jaipur | P | housing.com, squareyards.com, realestateindia.com |
| Neelkanth Nagar Chaksu | P project/listing pages; Wikipedia Chaksu; unrelated Nagpur "Neelkanth Nagar" projects (name collision) | realestateindia.com, squareyards.com (Riyasat Neelkanth Nagar), housing.com |
| Riyasat Paradise II | P (Square Yards only); rest unrelated (Pakistani TV series Riyasat, Omaxe Riyasat Noida, hotels) | squareyards.com/riyasat-paradise-ii-vatika-jaipur-npd-345179 |
| Bhumija Green Sikar Road | P (houssed.com, realestateindia.com) plus bhumijagroup.com blog posts (?p=9561, ?p=9573) | houssed.com, realestateindia.com, bhumijagroup.com |
| Happy Business Park Ajmer | P (squareyards.com, realestateindia.com, ghar.tv, 1acre.in) | squareyards.com (Happy Realearth project pages), ghar.tv, realestateindia.com, 1acre.in |

Extra queries run (to find non-portal competitors; portals were blocked via blocked_domains):
- "JDA approved plots Jaipur township developer official site" returned D/C sites: jdaapproved.com, shyamashish.com, jdaapprovedplotsjaipur.in, jaipurjdaplots.in, gurukripajaipur.com, alokitplots.com, shrikrishnagroup.net, plus JDA/JMC government pages (service.jaipurjda.org, jda.rajasthan.gov.in, jaipurmc.org).
- "real estate consultant Jaipur plots property advisory services" returned C sites: jaipurpropertyconsultant.in, jaipurplots.com.in, royalrajasthanproperties.com, kaushalyarealestate.com, shubhkamna.in, realtormohitmaheshwari.com, propertyadvisor.co.in, akshayajain1494.github.io.
- "plots in Chaksu Jaipur township" returned D/C sites: jdaapproved.com, bhoomireturns.com, tovenabuildcon.com, loveleshmathuriyarealty.in, vkreality.in, fdrgroup.in, shrianandsniveshnestrealty.in, plus olx.in, realtyofindia.com, homeonline.com.

### Cross-query observations
1. Transactional/commercial queries (plots for sale, residential plots, land for sale, area+plots) are saturated with portal listing and category pages. Housing.com, Square Yards, RealEstateIndia recur in nearly every query. Source: result lists for the queries above (e.g. https://www.squareyards.com/sale/plots-for-sale-in-jaipur, https://www1.housing.com/buy-plots-in-jaipur-for-sale-srpid-M3kP268dw8h2rtw7ykpy, https://www.realestateindia.com/jaipur-property/residential-land-for-sale.htm).
2. Dealer/consultant queries return directory/profile pages (RealEstateIndia profiles, IndiaMART storefronts, GoodFirms/Clutch), not dealer websites. Dealer sites only surfaced when portals were excluded.
3. Informational/"investment" queries return blogs from lenders and big builders (Bajaj Finserv, WintWealth, Tata Capital, Ashiana, Housing.com news). Source: https://bajajfinserv.in/why-to-invest-in-jaipur, https://www.wintwealth.com/blog/jaipur-residential-real-estate-investment/, https://www.ashianahousing.com/real-estate-blog/residential-property-in-jaipur/.
4. Project/brand queries (Riyasat Paradise II, Happy Business Park) resolve to portals; the developers' own domains did not appear. The search for "Riyasat Infra Developers official website" returned only third-party sites; "Happy Group official website" also returned none. The tool therefore cannot confirm that these developers' own sites exist or rank.
5. Name collisions: "Neelkanth Nagar" (Nagpur, Mumbai projects), "Riyasat" (TV series, Noida, Pakistan). Project-name queries need city/locality qualifiers on page titles and H1s to disambiguate.
6. Locality coverage in portal results shows heavy use of Mahapura, Chaksu, Vatika, Sikar Road/Nindar, Ajmer Road, Mansarovar, Bagru, Jhotwara. Source: query results above.
7. Official JDA/JMC pages appear only for the "JDA approved" intent (https://service.jaipurjda.org/JDAMicroPortalProject/LandBank/MapsofApprovedBuildingPlan?Length=8, https://jaipurmc.org/Presentation/MsterBlock/SchemeAllotment.aspx, https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/town-planning/zonal-development-plan.html).

### Third-party data about the user's projects (portal snippets, unverified, conflicting)
- Riyasat Neelkanth Nagar: portals disagree on size (182.46 acres / 1,109 plots vs 133 bighas / 1,205 units), RERA dates (30 Apr 2028 vs 30 Apr 2029) and RERA number is quoted as RAJ/P/2026/5056 by two sites. Sources: https://www.squareyards.com/riyasat-neelkanth-nagar-kalyanpura-jaipur-npd-344491, https://jdaapproved.com/properties/plots/jaipur/jda-approved-plots-available-in-neelkanth-nagar-chaksu-jaipur/ (fetched), https://bhoomireturns.com/projects/neelkanth-nagar-chaksu-jaipur-largest-rera-approved-gated-township/ (fetched). Square Yards also places it at "Kalyanpura". Locality naming inconsistency to be aware of.
- Riyasat Paradise II: Square Yards lists it as Vatika, Jaipur South, 37 acres, RERA ref RAJ/A/2018/648 (an "A" number, which is the agent/promoter pattern, not a project "P" number; flag for verification). https://www.squareyards.com/riyasat-paradise-ii-vatika-jaipur-npd-345179
- Riyasat Heritage Extension: Square Yards places it in Saligrampura. https://www.squareyards.com/riyasat-heritage-extension-saligrampura-jaipur-npd-346281
- Bhumija Green Block A: houssed.com lists 610-2,445 sq ft, 10-55 lakh, RERA RAJ/P/2025/4362, possession 30 Mar 2027; RealEstateIndia lists "Bhumija Greens" in Nindar with different data. https://houssed.com/land/jaipur/bhumija-group/bhumija-green-block-a-152992, https://www.realestateindia.com/projects/bhumija-greens-in-nindar-jaipur-pjid-62051/
- Happy Business Park (Gagwana, Ajmer): commercial plots, 80 units on 4.32 acres, RERA RAJ/P/2026/5282; developer entity named inconsistently (Happy Realearth Colonizer Pvt Ltd vs Happy Realearth LLP vs Happy Real Square LLP). https://www.squareyards.com/happy-business-park-gagwana-ajmer-npd-346448, https://www.realestateindia.com/ajmer-property/new-projects.htm
- Balaji Puram appears as "Chachiyawas" and Vrindavan Vihaar / Happy Aerocity appear on portals under the Happy brand. https://www.squareyards.com/happy-balaji-puram-chachiyawas-ajmer-npd-346414, https://www.squareyards.com/happy-vrindavan-vihaar-gagwana-ajmer-npd-346426, https://1acre.in/rera-approved-layouts/rajasthan/happy-aerocity-kishangarh-38131
- Implication for audit: the brief spells "Chandiyawas" while portals spell "Chachiyawas" (also "Chachiyawas" for Happy Vidhyashry); check the spelling against RERA before use. Entity naming for the developer varies across portals, so a single canonical developer/advisor naming on-site matters for consistency.

## 2. Competitor comparison (fetched public pages)

Selected because they are non-portal developer/dealer/channel sites that appeared for the user's target intents. Operator relationships (who is a developer vs channel partner) are as stated on each site, not verified.

### A. Jaipur Plots (jaipurplots.com.in) - dealer/advisor
- Page fetched: https://www.jaipurplots.com.in/jda-approved-plots-in-jaipur (fetched). Sitemap: https://www.jaipurplots.com.in/sitemap.xml (fetched; 49 URLs).
- Title: "JDA Approved Plots in Jaipur | Secure Land Investment". H1 "Verified JDA Approved Plots". About 23 H2s, many near-duplicates of "JDA Approved Plots in Jaipur" (keyword repetition).
- Page types / URL structure (from sitemap): 9 x /plot-for-sale-in-{area}-jaipur; 7 x /land-for-sale-on-{road}-jaipur; 4 x /flat-for-sale-in-{area}-jaipur; 3 x /flat-villas-duplex-for-sale-in-{area}-jaipur; ~7 category/service pages (/jda-approved-plots-in-jaipur, /commercial-plots-in-jaipur, /jv-land-deal-in-jaipur, /real-estate-jaipur); 10 blog posts under /blogs/ (e.g. /blogs/jda-patta-apply-online); 1 tool page (/bigha-to-acre-land-converter); policy pages. No named-project pages.
- Content structure: hero, six listing cards, long copy, advisor/process, testimonials, comparison table (direct vs online platforms), FAQ, footer.
- FAQs (verbatim, 7): "How is a JDA approved plot defined in Jaipur?"; "Where in Jaipur are JDA approved plots available?"; "How do you verify JDA approvals and titles?"; "Can banks finance JDA approved plots?"; "What is the typical price range for plots on Agra Road?"; "Why choose Jaipur Plots for JDA-approved purchases?"; "what is jda approved property?"
- Prices: shown on cards (45 lakh to 9.1 crore) plus Agra Road range 15,000-55,000 per sq yd; disclaimer that prices are subject to seller confirmation.
- Schema: not visible. NAP shown: Vivekanand Marg, behind Khetri House, Jaipur 302016 (office is not near Mansarovar).
- Trust claims: five-star rating without review source, "Trusted by 100+ Buyers", "10+ years", unsourced. Includes a "does not guarantee investment returns" disclaimer.

### B. Royal Rajasthan Properties (royalrajasthanproperties.com) - consultant / township marketer
- https://royalrajasthanproperties.com/ (fetched).
- Title "ROYAL RAJASTHAN PROPERTIES - Luxury Real Estate Consultant Jaipur | Residential & Commercial Plots". H1 "Find Your Dream Property in Jaipur & Rajasthan". 14 H2s including 300 Bigha Mega Township, Prime Real Estate Corridors, Find Your Property by Budget & Purpose, FAQ.
- URL structure: root-relative, mixed styles (/projects/, /catalog/, /advisor/, /inquiry/, project pages as .html such as /projects/300-bigha-mega-township.html). Location handled as homepage corridor sections with Google Maps links, no dedicated location pages.
- FAQs (verbatim, 6): "Are all plots and township projects approved by JDA and RERA?"; "What is the registry process and timeline for land plots in Jaipur?"; "Can I get a bank loan on residential and commercial plots?"; "How do I book a physical site visit with free transport?"; "What are the key appreciation corridors in Jaipur right now?"; "Does Royal Rajasthan Properties charge any brokerage on direct developer projects?"
- Prices shown: yes (26,950/gaj residential, 46,000/gaj commercial; "From 85 Lakh" apartments).
- Schema: not visible in fetch. Observed weaknesses (as fetched, may be rendering artefacts): no RERA numbers shown despite "100% RERA/JDA approved"; inconsistent return claims (~18% CAGR vs 15-20% vs 12%+); stock imagery; placeholder links and empty filters.
- NAP: Opposite Knowledge City, Diggi Road, Jaipur.

### C. JDA Approved LLP (jdaapproved.com) - channel/advisory listing site
- Page: https://jdaapproved.com/properties/plots/jaipur/jda-approved-plots-available-in-neelkanth-nagar-chaksu-jaipur/ (fetched). This is a direct competitor for the "Neelkanth Nagar Chaksu" query and ranks in non-portal search results for it.
- Title "Approved Plots Available in Neelkanth Nagar, Chaksu, Jaipur - JDA Approved"; H1 same. Thin heading use (H3 Features/Details/Services).
- URL structure: WordPress taxonomy /properties/plots/jaipur/{slug}/, /city/jaipur/, /pin-code/303901/, /neighborhood/{slug}/, /street/200-feet/, /property-type/plots/, plus service pages (/property-verification/, /sale-purchase/).
- Content: attribute list, features (11 items), details block (plot sizes, total plots, promoter, approving authority, RERA number, completion date), amenities paragraph, distances (railway station 500 m, bus stand 5 km), overview paragraph.
- FAQs: none visible. Prices: not shown ("Contact for price").
- Schema: not visible. Discloses it is not associated with government departments and tells buyers to verify RERA. Shows company RERA agent number (RAJ/A/2022/4375) and RERA project number with a link to the RERA project page. This is the strongest trust-signal pattern among those fetched (verifiable numbers + official link).

### D. Bhoomi Returns (bhoomireturns.com) - channel-partner advisory, project page
- https://bhoomireturns.com/projects/neelkanth-nagar-chaksu-jaipur-largest-rera-approved-gated-township/ (fetched). Published 12 Jun 2026 per page; no last-modified shown.
- H1 "Neelkanth Nagar Chaksu Jaipur - Jaipur's Largest RERA Approved Gated Township (2026)"; title around 150 characters (likely truncated in SERPs). H2s: Where is Neelkanth Nagar Located?; Why is Neelkanth Nagar a Smart Investment in 2026?; Infrastructure & Road Network; About The Project; Flexible Plot Sizes for Every Budget; 15+ Premium Amenities; Well Connected to Everyday Essentials; Frequently Asked Questions; Who Should Invest in Neelkanth Nagar?; Book Your Free Site Visit Today. Several sections duplicated.
- FAQs (verbatim): "Is Neelkanth Nagar RERA approved?"; "What plot sizes are available in Neelkanth Nagar?"; "Where exactly is Neelkanth Nagar located?"; "Is it approved by Nagar Palika Chaksu?"; "What amenities are available in Neelkanth Nagar?"; "How do I book a free site visit?"; "What is the investment potential of Neelkanth Nagar?"
- Prices: not shown (sizes 100-1,169 sq yd only; "Early Stage Pricing" no figures). Unsourced "3X-5X appreciation" claim.
- URL structure: /projects/{slug}/ with /category/projects/; WordPress.
- Schema: not visible. Contact data inconsistent between header and footer WhatsApp numbers. Identifies itself as authorized channel partner of the project, developer Riyasat Infra Developers Pvt. Ltd. (page claim, unverified).

### E. Others noted from search results only (not fetched)
- Kaushalya Real Estate Advisory (https://www.kaushalyarealestate.com/, fetched): locality pages /localities/{slug} (jagatpura, vaishali-nagar, mansarovar, ajmer-road), /jda-news, /calculator; no FAQs, no blog; shows price per sq yd ranges per locality; internal contradictions on years of experience (15 years vs 2+ years vs Est. 2021); unsourced stats (892+ RERA projects, "Zero Fraud Record"). Office Jagatpura Main Road 302025.
- Bhumija Group (https://bhumijagroup.com/?p=9591, fetched): developer site, blog/"Insights" article "JDA approved vs non-approved plots" with H2/H3 structure (What is a JDA Approved Plot?, How to Verify if a Plot is Approved, Common Mistakes to Avoid...), no FAQ section on the article, no prices, no RERA numbers on that page, offices in Jhotwara, Mansarovar and Vaishali Nagar; /faq/ page exists in nav; WordPress-style ?p= URLs surface in search.
- Alokit Housing (https://alokitplots.com/) cites JDA approval "BPC Meeting No. 232 dated 10 Dec 2015" per search summary (not fetched).
- Shyamashish (http://shyamashish.com/), Aadharshila (https://jdaapprovedplotsjaipur.in/), Shri Krishna Group (https://shrikrishnagroup.net/), Tovena Buildcon (https://tovenabuildcon.com/areas/plots-in-chaksu-jaipur; location-page pattern /areas/plots-in-{area}-jaipur) - snippet-level only.

### Comparison summary (patterns across A-D plus Kaushalya and Bhumija)
| Dimension | Observation |
|---|---|
| Page types | Home, category (JDA approved, commercial), area/road landing pages (A, Kaushalya, Tovena), single-project pages (C, D), blog (A, Bhumija); none showed per-project pages for Ajmer/Kishangarh/Dholera |
| URL structure | Keyword-rich flat slugs (A: /plot-for-sale-in-{area}-jaipur); WP taxonomies (C); /projects/{slug}/ (D); .html legacy (B); ?p= IDs (Bhumija) |
| Prices | Shown by A, B, Kaushalya; hidden by C, D, Bhumija (contact for price) |
| FAQs | A (7), B (6), D (7); none on C, Kaushalya, Bhumija article |
| Location pages | Present on A, Kaushalya, Tovena; B uses homepage corridor sections; C/D only via project page |
| Verifiable trust data | Only C shows verifiable RERA numbers plus a RERA link. A, B, Kaushalya make unsourced approval/rating claims. D gives a RERA number but has contact inconsistencies |
| Schema | Not visible in any fetch (limit of tool, unconfirmed) |
| Gaps competitors leave open | RERA numbers with verification steps; Mansarovar-Metro proximity entity (no competitor fetched has Badarwas/Mansarovar Metro NAP: A is Vivekanand Marg, B is Diggi Road, C is Pratap Nagar, Kaushalya is Jagatpura); named projects for Ajmer/Kishangarh/Dholera are absent from these dealer sites; honest, consistent, dated content |

## 3. Question-style queries seen (NOT Google PAA; none was observed as PAA)

Source of each is a visible FAQ heading or H2 on a competitor page, or the user-supplied target list. None was taken from Google's People Also Ask, because WebSearch does not expose PAA.

From jaipurplots.com.in FAQ (fetched):
- How is a JDA approved plot defined in Jaipur?
- Where in Jaipur are JDA approved plots available?
- How do you verify JDA approvals and titles?
- Can banks finance JDA approved plots?
- What is the typical price range for plots on Agra Road?
- what is jda approved property?

From royalrajasthanproperties.com FAQ (fetched):
- Are all plots and township projects approved by JDA and RERA?
- What is the registry process and timeline for land plots in Jaipur?
- Can I get a bank loan on residential and commercial plots?
- How do I book a physical site visit with free transport?
- What are the key appreciation corridors in Jaipur right now?
- Does ... charge any brokerage on direct developer projects?

From bhoomireturns.com (fetched):
- Is Neelkanth Nagar RERA approved?
- What plot sizes are available in Neelkanth Nagar?
- Where exactly is Neelkanth Nagar located?
- Is it approved by Nagar Palika Chaksu?
- What is the investment potential of Neelkanth Nagar?

From headings on bhumijagroup.com article (fetched):
- What is a JDA Approved Plot? / What is a Non-Approved Plot? / How to Verify if a Plot is Approved / Why Do Buyers Still Consider Non-Approved Plots?

From other result titles/snippets:
- "Jaipur real estate market: is it worth investing" (https://housing.com/news/jaipur-real-estate-market-is-it-worth-investing)
- "Why investing in Jaipur's real estate market is lucrative" (https://bajajfinserv.in/why-to-invest-in-jaipur)
- "What to keep in mind before buying property in Jaipur region for residential purposes" (https://blog.ipleaders.in/what-to-keep-in-mind-before-buying-property-in-jaipur-region-for-residential-purposes/)
- "JDA Patta apply online" (blog URL slug at https://www.jaipurplots.com.in/blogs/jda-patta-apply-online, from sitemap)
- Related themes seen in snippets (as topics, not questions): RERA vs JDA registration are separate checks; Nagar Palika vs JDA approval for outer areas like Chaksu; 80% loanable plots; registry/no brokerage claims.

Two queries I ran myself (labelled as mine, not observed in the wild): "how to check if a plot is JDA approved in Jaipur" returned guides at https://1acre.in/guides/rajasthan/building-plan-approval-rajasthan, https://blog.ipleaders.in/..., https://www.bajajfinserv.in/what-is-jaipur-development-authority and a Bhumija article; "which area is best to buy plot in Jaipur" returned only portal listing pages (no editorial guide), which suggests an informational gap in the tool's results (not proof of a gap in Google).

## 4. Implications to consider for the audit (hypotheses, not data)

- Head terms (plots for sale / residential plots / land for sale in Jaipur) are portal-dominated in this tool; a developer/advisor site is more plausible to appear on project-name, locality+JDA/RERA, and verification-guide queries. Ranking is unavailable and not promised.
- Non-portal competitors lean on keyword-stuffed duplicate H2s, unsourced ratings, inconsistent claims and hidden prices. Verifiable RERA numbers, honest metrics and consistent NAP are differentiators already present on only one competitor (jdaapproved.com).
- Project names collide with unrelated entities (Neelkanth Nagar Nagpur, Riyasat) so titles/H1s need locality + city qualifiers.
- Third-party portals disagree on project facts (size, plot counts, RERA dates, developer entity name, locality spelling). The site's own project pages are the only place where these can be stated consistently; every figure must be verified against Rajasthan RERA before publishing (CLAUDE.md rule: never publish unverified business information).
- Verify before use: the portal-sourced RERA numbers quoted above were not checked against the RERA portal.

## 5. Metrics status

| Metric | Status |
|---|---|
| Search volume per query | unavailable |
| Keyword difficulty | unavailable |
| Organic traffic (own or competitor) | unavailable |
| Backlinks / referring domains | unavailable |
| Google ranking positions (own or competitor) | unavailable |
| PAA / featured snippet / AI Overview / map pack presence | unavailable (tool does not return them) |
| Indexed page counts | unavailable (only jaipurplots.com.in sitemap count = 49 URLs, fetched) |
| Schema presence on competitors | unconfirmed (not visible through fetch) |
