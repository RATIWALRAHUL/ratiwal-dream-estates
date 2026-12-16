# SXO Findings: ratiwaldreamestates.com

Date: 2026-12-09. Scope: homepage, /properties, /locations/jaipur, /locations/kishangarh, /properties/riyasat-paradise-ii, plus crawl-summary.json for all 46 crawled URLs. Read-only analysis.

**SXO Gap Score: 63 / 100** (separate from the SEO Health Score)

## 1. Primary finding: page-type mismatch

**Severity: HIGH for head terms ("residential plots in Jaipur", "JDA approved plots Jaipur"). MEDIUM for Ajmer / Kishangarh / Dholera and for project-name queries.**

Every WebSearch result for all five queries was an inventory page: a listing index or a single-listing page showing price, area and locality. These are Housing.com, IndiaMART, RealEstateIndia, SquareYards, 1acre.in RERA layout pages, ghar.tv and cityair auctions. The taxonomy has no marketplace type, so they are classed as **Product Page (listing / aggregator variant)**. Consensus is about 90% listing pages (estimated from result titles and URLs across the 5 queries, not an exact count). The exceptions are one agent portfolio (cake.me), one SquareYards news blog and a block of JDA scheme news.

The site is the right kind of page but fails on the attributes that define that SERP:

| Target page | Taxonomy class | Gap vs SERP |
|---|---|---|
| /properties | Product Page (catalog) | 10 cards against about 7,400 on Housing.com. Every card says "Price on Request". There is no price or budget filter. City filter URLs canonicalise to /properties, so none can rank for a city. |
| /locations/jaipur | Hybrid (guide plus 4 listings) | The SERP wants inventory by locality with price. This page is a 1,658-word market guide with 4 listings, no prices, and locality sections with no per-locality listings or prices (the corridor blocks show an "Upcoming Allocations" label). |
| /properties/riyasat-paradise-ii | Product Page (strong) | Has a 10-row plot table in Sq. Yds and Sq. Ft, a price calculator, a RERA number and an FAQ. Price is "Price on Request", location is "Exact location on request", and the RealEstateListing schema has no offer, price, image or geo data. |
| / | Landing Page | The H1 targets Jaipur, but the portfolio spans Rajasthan, Gujarat and Maharashtra. The page is a consultant-brand page and will not compete with inventory results. |

Ratiwal did not appear in any observed result for any of the five queries. This was WebSearch, not live Google, so rank is unmeasured.

**Strategic read:** a 10-project portfolio will not beat aggregators on head terms. The winnable queries are:
- project and brand queries (Aero Crystal is already ranked via a 1acre.in page, which Ratiwal does not control);
- JDA, RERA and patta verification long-tail;
- NRI remote-purchase queries.

## 2. SERP Features & Question Signals

| Feature | Observed | Note |
|---|---|---|
| AI Overview | Not observable | WebSearch does not expose Google AIO. |
| Featured Snippet | Not observable | |
| People Also Ask | Hidden in WebSearch | See the fallback below. |
| Video / Image packs | Not observable | |
| Local Pack | Not observable | Results look like "plots for sale in [city]" listings, so a local pack is plausible. Check live. |
| Discussions / Forums | None seen | |
| Related searches | Not returned | |
| News / Top Stories-style | Yes, for "JDA approved plots Jaipur" | JDA to launch two plot schemes in December 2026 (Bhojpur, Manpura Tilawala), plus land-pooling and short-lease news. |
| Aggregator dominance | Yes | Housing.com is 60-100% of results per query. |

**Question-mining fallback (live Google PAA box hidden in WebSearch):** a how / what / vs / review search returned only listings and no question strings. The questions below are therefore **inferred** from the results' own caveats and the site's FAQs. They were **not observed** as PAA.
- Is this plot really JDA approved, and how do I check?
- What is the price per Sq. Yd or gaj in [locality]?
- Is a 90A conversion or patta needed?
- Can an NRI buy and register remotely?
- Is it RERA registered (number)?

Signals that are observed:
- Prices differ widely by locality (Chaksu 50 Sq. Yd at about 12.5 lakh, Tonk Road 31 lakh, Mansarovar JDA township 65,000 per gaj).
- Results state "JDA approved", "loanable" and "gated".
- Result pages warn that listings are stale and that approvals must be verified.
- Kishangarh results are RERA layout pages with "Price on Request", plus bank auctions.
- Dholera results show a Rs 5 lakh to over Rs 1 crore range, and RERA IDs are often missing.

## 3. User stories (signal cited)

1. **Awareness, local end-user.** As a Jaipur family planning a 100-150 Sq. Yd home plot, I want per-gaj or per-Sq. Yd prices by locality, because I have a fixed budget. I am blocked by price opacity. (Signal: results show price per gaj and "loanable"; the site shows "Price on Request" on all 10 cards.)
2. **Consideration, approval verifier.** As a cautious buyer, I want to confirm "JDA approved" with a layout or patta number, because I have seen unapproved layouts. I am blocked by a trust gap. (Signal: result caveats say to verify with the JDA; the site shows "Pre-Verified by Ratiwal" but links no documents.)
3. **Consideration, investor.** As a land investor, I want to compare corridors (Ajmer Road, Kishangarh airport, Dholera) with entry prices and approvals, because I need an appreciation case. I am blocked by comparison fatigue. (Signal: Dholera price range of Rs 5 lakh to over Rs 1 crore, and Dholera listings without RERA IDs.)
4. **Decision, NRI.** As an NRI, I want to buy and register remotely with video diligence and a POA or FEMA explanation, because I cannot visit. I am blocked by a process gap. (Signal: the NRI query returned no relevant result, so this is an open gap. The only NRI content is a Panvel testimonial and one bullet on the Jaipur page.)
5. **Decision, Ajmer / Kishangarh / Dholera researcher.** As a buyer from a smaller market, I want RERA-listed layouts with registration numbers, because project pages on 1acre.in set that expectation. I am blocked by thin pages. (Signal: 1acre.in lists Aero Crystal; /locations/kishangarh is 677 words with no FAQ.)

## 4. Gap analysis (SXO Gap Score 63/100)

| Dimension | Score | Evidence |
|---|---|---|
| Page Type | 9/15 | Correct format (catalog and listing pages) but price and locality granularity are missing. |
| Content Depth | 10/15 | Detail pages run 1.8-2.2k words (Happy Greenova 4.3k). Kishangarh is 677 words. Testimonial case studies are 360-430 words. Inventory depth is 10 projects. |
| UX Signals | 9/15 | City and type filters, WhatsApp and call CTAs, 0 images missing alt text. No price filter even though the homepage search offers "Price range". A raw ISO timestamp is shown ("verified ... 2026-08-15T00:00:00.000Z"). Mobile performance was not tested. |
| Schema | 11/15 | Organization/RealEstateAgent, WebSite, BreadcrumbList, ItemList, Place, FAQPage, RealEstateListing and BlogPosting are present. RealEstateListing lacks offers, price, image and address. FAQPage gives no rich result for this site type. |
| Media | 10/15 | 10-14 images per page, alt text complete. No video or virtual tour was verified. Real-photo rule not audited here. |
| Authority | 8/15 | Agent RERA number RAJ/A/2019/983 and a named advisor. No third-party reviews or ratings, and no Google Business Profile or aggregator presence evidence. Not seen in any SERP. |
| Freshness | 6/10 | The detail-page dateModified is 2026-12-08 (it may be auto-set at build), the location verification date is 2026-08-15, and listing datePosted is 2026-10-08. |

## 5. Personas (scored on the best-matching Ratiwal entry pages)

| Persona | Rel | Clar | Trust | Act | Total | Rating |
|---|---|---|---|---|---|---|
| Local end-user buyer (Jaipur) | 18 | 12 | 17 | 18 | 65 | Good |
| Approval / due-diligence verifier | 19 | 14 | 15 | 15 | 63 | Good |
| Investor / land-banker | 15 | 11 | 15 | 14 | 55 | Needs Work |
| Ajmer / Kishangarh / Dholera researcher | 14 | 12 | 14 | 15 | 55 | Needs Work |
| NRI / remote buyer | 12 | 8 | 14 | 12 | 46 | Needs Work |
| Price comparer | 10 | 5 | 12 | 12 | 39 | Critical Mismatch |

Persona evidence: the price comparer, verifier and local buyer come from SERP price and approval signals. The investor and Dholera/Kishangarh personas come from the RERA layout and Dholera price-range results. **The NRI persona was requested by the owner, and the SERP gave no direct evidence for it**. Treat it as an opportunity hypothesis.

**Weakest persona: Price comparer (39).** Top issue: every card shows "Price on Request" and the homepage "Price range" search has nothing to filter. Fix: give each project a verified "indicative from" band per plot size (in Rs per Sq. Yd or lakh), or a clear "price range available on a call" note with the date. Prices need owner approval, because CLAUDE.md forbids unverified business information.

**Next: NRI (46).** Fix: build an NRI remote-purchase guide and page covering POA, registry by video call, FEMA/RBI basics (needs legal review), a document checklist, and a booking link for a video consultation. Link the Panvel NRI case study and add a Jaipur NRI one.

**Systemic:** Clarity (price and location are hidden) and Trust (claims without linked proof).

## 6. Recommended actions (weakest persona first)

1. Add price transparency: price bands per plot size on /properties, on /properties/<slug> and in `RealEstateListing.offers`. This needs owner-approved figures and a "last updated" date.
2. Create an NRI page or guide, and add the Jaipur NRI persona block with real content. Use `/seo content` for E-E-A-T.
3. Build a **"JDA approved plots in Jaipur" hub**. Inline the actual approval and RERA numbers per project and add document links. Review the blanket claim "JDA, CIDCO, or ADA approved / Section 90A/90B Orders - Pre-Verified" on /properties, which also covers Dholera (Gujarat) and Neelkanth Nagar (Nagar Palika, not JDA). Make every approval claim project-specific and provable.
4. Do not build thin locality pages (CLAUDE.md rule). Only add a locality page (Vatika, Sikar Road, Chaksu) if it has real inventory and local data.
5. Expand /locations/kishangarh, add an FAQ, and cover Dholera with GujRERA-aware content. Dholera has one project and is on a different regulator.
6. Fix schema: add price, image and address to `RealEstateListing`. Use `/seo schema`.
7. Fix the raw ISO date on location pages. Show cards in "Sq. Yds / Sq. Ft", per CLAUDE.md.
8. Treat the aggregator pages as distribution channels: claim and optimise listings for Aero Crystal and the others on 1acre.in and Housing.com. Check Google Business Profile with `/seo local`.

## 7. Limitations

- WebSearch is not live Google. SERP features (AI Overview, PAA, snippet, local pack, video) could not be observed. Rankings and volumes are unmeasured, and GSC is not connected.
- At most the first few results per query were examined. No ad copy was visible.
- Pages were fetched with `--mode never` (raw HTML, Next.js server-rendered). No Chromium was used, so the sandbox warning does not apply. No render-time or mobile UX was tested.
- Only 4 pages were deep-parsed (properties, locations/jaipur, locations/kishangarh, riyasat-paradise-ii). The others came from crawl-summary.json. The Ajmer and Dholera location pages and the other project pages were not read in full.
- Approval, RERA and JDA claims on the site were not verified against the registries. Recommendations assume the owner can provide proof.
- Persona scores are analyst judgement from the evidence above.
