# 06. Competitor analysis

Date: 2026-12-09. Source: public pages fetched on this date and search results (full notes in `reports/seo/_research-notes.md`). The search tool is not live Google, so "appears" means "was returned", not "ranks". **Competitor traffic, backlinks, rankings, schema and indexed-page counts are unavailable.** Schema shows as "not visible" because the fetch tool strips JSON-LD; that means unconfirmed, not absent.

## Who competes, by query type

| Query type | Who was returned |
|---|---|
| Head terms and locality + plots | Portals: Housing.com, Square Yards, RealEstateIndia, IndiaMART, Houssed, 1acre |
| Dealer / consultant | Directory profiles: RealEstateIndia, IndiaMART, GoodFirms, Clutch |
| Investment | Lender and builder blogs: Bajaj Finserv, WintWealth, Ashiana, Housing.com news, Tata Capital |
| Neelkanth Nagar Chaksu | Portals plus non-portal advisory sites: jdaapproved.com, bhoomireturns.com |
| JDA approved plots | Portals, advisory sites, official JDA pages |

Portals are not realistic page-for-page competitors for a 10-project developer/advisor site. The non-portal sites below are the useful comparison.

## Comparison of four fetched non-portal sites

| Dimension | jaipurplots.com.in (dealer) | royalrajasthanproperties.com (consultant) | jdaapproved.com (advisory listings) | bhoomireturns.com (channel partner) |
|---|---|---|---|---|
| Page types | Home, category, area pages, road pages, blog, converter tool; 49 sitemap URLs; no named-project pages | Home with corridor sections, project pages, catalogue | WordPress taxonomy listing pages, service pages | One project page per project, blog |
| URL pattern | Flat keyword slugs `/plot-for-sale-in-{area}-jaipur` | Mixed, some `.html` | `/properties/plots/jaipur/{slug}/` plus city, pin and neighborhood archives | `/projects/{slug}/` |
| Content structure | About 23 H2s, many near-duplicates (keyword repetition); listing cards; comparison table; FAQ | 14 H2s; township and corridor sections; FAQ | Attribute list, features, details block, overview; thin headings | H2 per question; some sections duplicated |
| FAQs | 7 | 6 | none seen | 7 |
| Prices | Shown (cards and a per-sq-yd range) with a "subject to seller confirmation" disclaimer | Shown (per gaj) | Hidden ("contact for price") | Hidden |
| Trust data | Unsourced "5-star", "100+ buyers", "10+ years" | Claims "100% RERA/JDA" with no RERA numbers shown; inconsistent return claims | **Shows agent and project RERA numbers with a link to the RERA project page** (strongest trust pattern) | Shows a RERA number; contact numbers inconsistent between header and footer |
| Local NAP | Vivekanand Marg | Diggi Road | Pratap Nagar | not stated |
| Internal linking, backlinks | Not assessed / unavailable | Not assessed / unavailable | Not assessed / unavailable | Not assessed / unavailable |

Smaller observations: kaushalyarealestate.com has locality pages and price-per-sq-yd ranges but no FAQs and contradictory experience claims; bhumijagroup.com publishes a "JDA approved vs non-approved plots" article with no RERA numbers or FAQ and has offices in Jhotwara, Mansarovar and Vaishali Nagar.

## Where Ratiwal Dream Estates stands against them (observed)

| Dimension | Ratiwal Dream Estates | Comparison |
|---|---|---|
| Named project pages | 10 pages, 1,756 to 4,332 words each, with RERA reference, plot sizes in Sq. Yds / Sq. Ft, layout note, FAQ on several | More depth than any of the four; the dealer sites have none |
| Projects outside Jaipur | Ajmer, Kishangarh, Dholera pages exist | None of the four fetched sites has named pages for these |
| Guides | 8 `/insights` guides, 650 to 2,670 words; the 90-A guide is strong | Comparable to or better than the dealers' blogs; legal guides lack a named reviewer |
| FAQ | On home, why-choose-us, 6 locations and 10 projects (18 pages) | More coverage than most. Note FAQ rich results no longer exist in Google |
| Prices | "Price on Request" on cards | Three of the six competitors show prices; SXO scoring flags this for price-comparing visitors |
| Trust data | RERA numbers shown, but **unverified and with an unresolved agent-number question**; absolute claims ("100% Verified", "250+ families") unproven | jdaapproved.com's verifiable RERA link pattern is the benchmark to match |
| Local entity | Confirmed office near Mansarovar Metro; no GBP link on site yet | No fetched competitor has a Badarwas or Mansarovar-Metro address |
| Page speed (lab) | LCP 4.4 to 5.3 s on three pages | Competitor speed not measured |

## Opportunities (hypotheses, not measured)

1. **[Hypothesis]** Match the best trust pattern: for every project, show the RERA number with a link to the RERA project page and a "checked on" date, after the owner verifies each one. Competitors' RERA data conflict across portals, so a consistent verified page is a real difference.
2. **[Hypothesis]** Compete on project and verification queries, not on head terms: named project pages with locality in the title (name collisions exist), and clear guides on JDA vs RERA vs Nagar Palika approval.
3. **[Hypothesis]** Own the Mansarovar-Metro / Badarwas local signal through the Google Business Profile, `/contact` and `/about`, since no fetched competitor uses it.
4. **[Hypothesis]** Publish honest, dated, sourced content where competitors use repetitive H2s and unsourced claims; keep the existing "does not guarantee returns" tone.
5. **[Hypothesis]** Add plot-size explainers in Sq. Yds / Sq. Ft / gaj (competitors mix the units).
6. **Decision for the owner:** whether to show price bands. Without them the site cannot serve budget-led searches; with them they must be approved and dated.

## Not done

No backlink comparison (data unavailable; Common Crawl has no entry for the site). No competitor crawl beyond the fetched pages. No per-competitor ranking. Competitor claims are as stated on their sites and not verified.
