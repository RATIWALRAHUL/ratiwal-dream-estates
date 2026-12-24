# SXO analysis: ratiwaldreamestates.com (2026-12-23)

## SXO Gap Score: 58/100 (homepage; separate from SEO Health Score)

## Primary finding: page-type mismatch (HIGH for head queries)
Jaipur and Kishangarh SERPs reward listing/category pages (inventory, price, size, locality). The homepage is a consultancy Service Page, and the city pages that should compete (`/locations/*`) are guide-plus-enquiry hybrids with 1-4 listings and no prices. The site appeared in none of the four result sets returned by WebSearch (not a rank measurement).

| Query | Dominant type (approx. share of results) | Target page | Target type | Severity |
|---|---|---|---|---|
| plots for sale in Jaipur | Listing (classified as Product Page, category variant), 9/9 on the first set: 99acres, Square Yards, OLX, RealEstateIndia, Realty of India, Khaliplot, IndiaMART | /locations/jaipur (homepage also targets it) | Hybrid, 4 listings vs portals claiming thousands | HIGH |
| JDA approved plots Jaipur | Listing/category 6/9; rest info (Wikipedia, JDA hub, blog) | no dedicated page or section | n/a | HIGH |
| plots in Kishangarh | Listing 8/9; mixed geography (Ajmer, Renwal, Chandigarh) | /locations/kishangarh | Thin Hybrid, 2 listings | HIGH |
| Dholera plots | Mixed: explainers/wiki 5/9, listing/developer 4/9 | /locations/dholera | Hybrid, about 2,550 words | ALIGNED to MEDIUM (best fit) |

Homepage vs head queries: HIGH. Do not turn the homepage into a portal; keep it brand plus routing, and make the city pages the landing targets.

## SERP features and question signals
WebSearch returns links and a generated summary, not the live SERP layout.

| Feature | Observed |
|---|---|
| AI Overview | Not assessable |
| Featured Snippet | Not assessable |
| PAA | Hidden. Question-mining fallback (live Google PAA box hidden in WebSearch): How do I check JDA approval? JDA vs RERA? Is a Dholera plot safe or a scam? Is the parcel inside the SIR boundary? What is the price per sq yd in this TP scheme? |
| Video / Image packs | Not assessable |
| Local Pack | Not assessable |
| Discussions / Forums | None in returned links |
| Related Searches | Not assessable |
| Ads | Not assessable |
| Price signals | Portals surface prices and counts in titles and text (for example, Jaipur from Rs 5 lakh; Dholera Rs 11.99 lakh to 55.1 lakh). Seller asking prices, unverified |

## User stories
1. Budget buyer (decision): I want plots by price and size, so I know what I can afford, but every card says "Price on Request". Signal: price ranges and listing titles across the Jaipur SERP.
2. Approval checker (consideration): I want to confirm a plot is JDA approved before paying, because I fear an unapproved colony, but the site does not show per-plot approval numbers or a way to verify. Signal: "JDA approved" modifier; fallback questions on checking approval and JDA vs RERA.
3. Kishangarh buyer (consideration): I want Kishangarh residential options near a known landmark, but I find one residential plot, one commercial mall and empty sections. Signal: 8/9 listing results with about 1,500 OLX ads.
4. Dholera sceptic (awareness): I want to know what is built and how to verify a survey number, because of fraud worry. Signal: explainer-heavy Dholera SERP and fraud/verification results.
5. Remote/NRI investor (consideration): I want evidence I can check from abroad, but testimonials are anonymised. Signal: Dholera verification guidance (GPS, RERA, sale deed).

## Persona scores (homepage)
| Persona | Relevance | Clarity | Trust | Action | Total | Rating | Fix |
|---|---|---|---|---|---|---|---|
| Kishangarh buyer | 9 | 8 | 12 | 14 | 43 | Needs Work | Fill /locations/kishangarh; link it from the homepage body |
| Budget buyer | 12 | 8 | 13 | 16 | 49 | Needs Work | Show owner-verified starting price per project and size |
| Dholera sceptic | 8 | 9 | 14 | 14 | 45 | Needs Work | Homepage body barely mentions Dholera; add one link to the guide and city page |
| Approval checker | 17 | 13 | 16 | 16 | 62 | Good | Approval authority, number and RERA ID on each card, with verify link |
| Remote/NRI | 15 | 13 | 12 | 17 | 57 | Needs Work | Named or verifiable testimonials (with consent), sample document checklist |

Weakest first: Kishangarh, Dholera, Budget, Remote/NRI, Approval.

## Gap analysis (homepage)
| Dimension | Score | Evidence |
|---|---|---|
| Page type | 6/15 | Consultancy page against listing SERPs |
| Content depth | 9/15 | About 1,300 words, 3 featured projects, FAQ; no price or locality comparison |
| UX | 10/15 | Search widget, call/WhatsApp CTAs; all prices "on request"; trust marquee text repeated |
| Schema | 12/15 | RealEstateAgent, WebSite, FAQPage; no listing ItemList on homepage. FAQPage rich results are largely limited to government and health sites |
| Media | 9/15 | 14 img tags; quality and above-the-fold view not inspected |
| Authority | 8/15 | RERA agent no. RAJ/A/2019/983, named advisor, address; anonymised testimonials, free-mail address |
| Freshness | 4/10 | No visible or schema date on the homepage |

## City page gaps
- **Kishangarh (about 1,000 words):** "Micro-markets", "Infrastructure shaping" and "Arterial Connectivity" headings have no content; fact-sheet fields "Strategic Micro-Markets" and "Freight Vectors" are blank; authority reads "Competent Development Authority"; no FAQ. One of the two "plots" is a mall with shop sizes of 150-750 sq ft. Fill with verified data or hide empty sections. Highest-value, lowest-effort fix.
- **Jaipur (about 2,080 words):** listings come after long explainer blocks; move them above. No JDA-specific section. The copy says every parcel has statutory approvals, but Neelkanth Nagar is described as Nagar Palika approved, so a JDA filter or section must not include it. Add a "JDA approved plots in Jaipur" section listing only projects the database marks JDA approved (cards show Riyasat Paradise II, Bhumija Green Block A, Riyasat Heritage Extension), with approval numbers once verified. A separate URL only if it has unique content.
- **Dholera (about 2,550 words):** good stage-labelled infrastructure with sources. One listing, no price, no RERA status stated for it. Surface the 7-point checklist inline.

## Consistency issues seen while reading (trust)
- Footer email is sureshkumawat6917@gmail.com; CLAUDE.md requires ratiwaldreamrealty@gmail.com. Owner to confirm.
- "Rajasthan and Maharashtra" (about), "Rajasthan & Gujarat" (trust strip), "Jaipur & Mumbai" (footer) disagree.
- "Suresh Ratiwal" advisor vs registered name "Suresh Kumawat": the label explains it only partly.
- Three testimonials are anonymised or initials only; confirm they are real and consented.

## Priority actions
1. Fix or hide the empty Kishangarh sections.
2. Show verified starting prices or price bands (owner sign-off; never estimate).
3. On city pages, put listings first; add the JDA section on Jaipur.
4. Show approval and RERA identifiers per project with verification links.
5. Resolve email and region-copy inconsistencies.

Cross-skill: `/seo content` (E-E-A-T), `/seo schema` (listing markup), `/seo local` (Jaipur office).

## Limitations
WebSearch is US-based and hides SERP features, positions and ads. SERP result pages were classified from titles, URLs and summaries only, not fetched, so competitor depth, schema and media were not measured. No search volume or GSC data. No visual or mobile inspection. City pages were fetched once in auto mode to the scratchpad. Bhiwadi, Ajmer, Navi Mumbai, Panvel and property detail pages not assessed. No wireframe (not requested).
