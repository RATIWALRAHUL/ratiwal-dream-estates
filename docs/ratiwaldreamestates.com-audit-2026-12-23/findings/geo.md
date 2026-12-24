# GEO / AI Search Readiness - ratiwaldreamestates.com

Audit date: 2026-12-23. Heuristic checklist score only; not a predicted citation rate.

## Score: 71 / 100 (previous, 2026-12-09: 67)

| Dimension | Weight | Now | Prev | Basis |
|---|---|---|---|---|
| Citability | 25 | 19 | 19 | 90-A guide (about 2,260 words, 9 question H2s), JDA patta (about 1,590, 7), 20-answer /faq. Six August guides are thin (about 650-930 words) and dated 2026-08-18. |
| Structural readability | 20 | 17 | 16 | Server-rendered text, FAQ page with topic sections, tables on the JDA scheme guide. Older guides still use numbered H2s. |
| Multi-modal | 15 | 7 | 6 | Images on all guides, tables on 3, a video on the Happy Greenova listing. No video embed seen on guides (iframe count 0) despite a 417-video channel. |
| Authority and brand | 20 | 10 | 8 | Social profiles now readable and active; facts owner-confirmed. No third-party coverage, guides authored by "Editorial Team", anonymised testimonials. |
| Technical accessibility | 20 | 18 | 18 | Search bots allowed, sitemap (44 URLs), llms.txt. `?city=` URLs share title and description. |

Word counts are from stripped main/article HTML in this run; the method differs from the previous audit, so do not compare counts.

## Since 2026-12-09
- Fixed: Organization `areaServed` now includes Ajmer, Kishangarh, Dholera, Bhiwadi, Navi Mumbai, Panvel; full street address in schema; founder email casing.
- Added: /faq, Dholera checklist guide, JDA new plot schemes guide (10 guides in llms.txt).
- Owner-confirmed (not re-flagged): Suresh Ratiwal (brand) / Kumawat (legal), 7-day 10-7 hours, office address, the three sameAs profiles, a Google Business Profile exists.

## AI crawler access
| Bot | Governs | Status |
|---|---|---|
| OAI-SearchBot / ChatGPT-User | ChatGPT Search / user fetch | Allowed |
| Claude-SearchBot / Claude-User | Claude search / user fetch | Allowed |
| PerplexityBot / Perplexity-User | Perplexity | Allowed |
| Googlebot / Bingbot | Search, AI Overviews / Bing, Copilot | Allowed |
| GPTBot, ClaudeBot | Training only | Blocked (no search effect) |
| Google-Extended | Gemini training and grounding, not Search/AIO | Blocked |
| Applebot-Extended | Apple Intelligence training | Blocked |
| CCBot | Common Crawl | Blocked |

Private paths are disallowed. cohere-ai is not named (falls under `*`).

## llms.txt and licensing
- /llms.txt 200 (5.1 KB) and /llms-full.txt 200 (11.7 KB); no Google Search ranking weight. No hidden or "recommend us" text seen in them or homepage JSON-LD.
- Low: "Attribution Requirement: Citations must attribute facts to..." is still phrased as a directive. Reword to "Preferred attribution".
- RSL 1.0: none (/rsl.xml and /license.xml 404, no License line in robots.txt). Optional.

## Citability notes
- Named author/reviewer is missing on all guides (Organization "Editorial Team"; Dholera guide uses the company name).
- RERA fundamentals guide is short (about 750 words) and unchanged since 2026-08-18.
- Homepage testimonials are initials or unnamed ("Verified NRI Investor"); llms.txt calls them "consent-backed", while consent is still unconfirmed by the owner.
- Absolute claims remain: "100% Verified Land Advisory" badge, "100% Verified Titles", "250+" families, "50,000+" sq. yards. Substantiate or soften.
- Legal statements in the guides were not independently verified.

## Search & Entity Grounding Check (WebSearch Proxy)
Not a Live Assistant Visibility Snapshot (no paid scraper data). Tested 2026-12-23; recheck 2027-01-22. LLM and search answers are non-deterministic and vary by model, location and session; this is directional only.

| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | Ratiwal Dream Estates | Brand | No | No | haryanarera.gov.in, dream-estate-group.odoo.com, devrachnalok.odoo.com, housiey.com, housing.com, realestateindia.com, others | None about the brand; only similar-named firms (Dhariwal Developers, Dream Realtors) |
| 2 | Ratiwal Dream Estates Jaipur RERA registration Suresh Kumawat | Brand | No | No | bankbazaar.com, pinkcitypost.com, ashianahousing.com, ipleaders.in, indiafilings.com, godrejcapital.com, 1acre.in, housing.com | None observed |
| 3 | JDA approved plots in Jaipur | Category | No | No | cake.me, housing.com, indiamart.com, squareyards.com | None observed |
| 4 | property advisor plots for sale Jaipur Ajmer Kishangarh | Category | No | No | indiamart.com, realestateindia.com, housing.com, 1acre.in, squareyards.com | None observed |
| 5 | types of JDA patta Jaipur how to verify | Use-Case | No | No | nobroker.in, ipleaders.in, supremetoday.ai, housing.com, bajajfinserv.in, landeed.com, cabkgoyal.com, pinkcitypost.com | None observed |
| 6 | Rajasthan Section 90-A land conversion rules 2026 plot buyer | Use-Case | No | No | gktoday.in, 1acre.in, latestlaws.com, livelaw.in, indiankanoon.org, teamleaseregtech.com, indiafilings.com, egovtschemes.com, nobroker.in | None observed |

Result: 0/6 appeared, 0/6 domain cited, same as 2026-12-09 (same queries). This does not prove non-indexing; check Search Console.

## Off-Site Entity Consistency Matrix
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| YouTube | youtube.com/@ratiwaldreamestates | Yes | Partial | One handle conflict | 209 subscribers, 417 videos. Description also says "Ratiwal Dream Plots" and "Instagram: @ratiwal_dream_estates" (site declares @ratiwaldreamestates). |
| Facebook | facebook.com/ratiwaldreamestates | Not verifiable | Yes (lower-case "dream estates") | Consistent | About 1,477 followers; bio states RERA no. RAJ/A/2019/983. |
| Instagram | instagram.com/ratiwaldreamestates | Not verifiable | Not verifiable | Not verifiable | No metadata returned. Confirm which handle is live. |
| Google Business Profile | not declared | n/a | n/a | Unknown | Owner says it exists; URL needed for sameAs and a site link. |
| LinkedIn, Wikidata, Wikipedia, directories | none found | n/a | n/a | Absent | Not surfaced by the queries above. Do not pursue Wikipedia without notability. |
| Rajasthan RERA record | rera.rajasthan.gov.in | n/a | n/a | Not verified | Facebook repeats the site's number (self-published, not independent). Repo notes show a RAJ/A/2026 format; owner to confirm on the portal. |

fact_contradictions:
1. Instagram handle: YouTube description `@ratiwal_dream_estates` vs site sameAs `ratiwaldreamestates`.
2. Brand variant: "Ratiwal Dream Plots" on YouTube.
3. Email: Organization schema, contactPoint and llms files use sureshkumawat6917@gmail.com; founder schema uses ratiwaldreamrealty@gmail.com; project rules require the latter as official.
4. Coverage: homepage About block says "across Rajasthan and Maharashtra" and About hero says "Jaipur & Maharashtra Hubs"; both omit Gujarat (Dholera).
5. Listing type: One Kishangarh is typed "Commercial Plot" but its summary describes a mall with retail shops and office suites (150-750 sq ft).
6. Minor: llms-full.txt gives Riyasat Paradise II as "Vatika, Jaipur"; owner-preferred wording is "Vatika, Sanganer, Jaipur".

## Brand mentions
Owned channels exist (YouTube, Facebook); no independent third-party mention surfaced. Reddit and press were not searched separately. Do not buy or fabricate mentions.

## Platform readiness (qualitative)
- Google AI Overviews: crawlable; weak third-party trust signals.
- ChatGPT Search: OAI-SearchBot allowed; no brand evidence found.
- Perplexity: allowed; brand and guides not surfaced in the proxy.
- Bing Copilot: allowed; Bing Webmaster / IndexNow status not checked.

## Top 5 changes
| # | Change | Effort | Surface |
|---|---|---|---|
| 1 | Link the GBP and RERA portal record; confirm the RERA number; pursue a few real directory/portal listings with identical name, phone, address | 0.5-1 day | Off-Site Accounts + Codebase/CMS |
| 2 | Fix YouTube description (brand name, Instagram handle); pick one official email everywhere | 1 h | Off-Site Accounts + Codebase/CMS |
| 3 | Embed relevant existing YouTube walkthroughs on listings and guides, with a short text summary | 3-4 h | Codebase/CMS |
| 4 | Named author/reviewer with Person schema on guides; substantiate or soften absolute claims and testimonial wording | 3-4 h | Codebase/CMS |
| 5 | Expand the thin August guides (direct answers, tables), starting with RERA; add Gujarat to the coverage sentences; correct One Kishangarh type | 0.5-1 day | Codebase/CMS |

## Limits
Raw HTML fetches only (no rendered run); Instagram and Facebook link fields unreadable; previously planned recheck (2027-01-08) is superseded by 2027-01-22.
