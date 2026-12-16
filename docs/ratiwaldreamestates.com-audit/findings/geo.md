# GEO / AI Search Readiness - ratiwaldreamestates.com

Audit date: 2026-12-09. Heuristic checklist score only; not a predicted citation rate.

## GEO Readiness Score: 67 / 100

| Dimension | Weight | Score | Basis |
|---|---|---|---|
| Citability | 25 | 19/25 | /insights guides have question H2s, "Executive Summary & Key Points" blocks, dated source lists (publisher + accessed date). RERA guide is thin (about 1,090 words, 3 H2s). |
| Structural readability | 20 | 16/20 | Server-rendered HTML (all text present in raw HTML), clean H1/H2, TOC, BreadcrumbList, BlogPosting with dates. Numbered H2s in JDA guide dilute question phrasing. |
| Multi-modal | 15 | 6/15 | Images present (8-14/page), one table (90-A guide only). No video embed, no diagrams/checklists as tables, YouTube channel not surfaced on guides. |
| Authority & brand | 20 | 8/20 | Named founder, official-source citations. But no third-party corroboration found, author on guides is "Editorial Team" (no named reviewer), unverified performance claims, name split, no LinkedIn/GBP/Wikidata in sameAs. |
| Technical accessibility | 20 | 18/20 | robots.txt explicit per-bot, llms.txt + llms-full.txt present (200), sitemap, SSR. Minor: duplicate `?city=`/`?budget=` URLs, nonstandard `Host:` line. |

## AI crawler access (by capability)
| Bot | Governs | robots.txt | Status |
|---|---|---|---|
| OAI-SearchBot | ChatGPT Search | Allow / (private paths disallowed) | Allowed |
| ChatGPT-User | user-triggered fetch | Allow | Allowed |
| Claude-SearchBot | Claude search | Allow | Allowed |
| Claude-User | user-triggered fetch | Allow | Allowed |
| PerplexityBot / Perplexity-User | Perplexity index / fetch | Allow | Allowed |
| Googlebot / Bingbot | Google Search + AI Overviews / Bing + Copilot | Allow | Allowed |
| GPTBot | OpenAI training only | Disallow / | Blocked (no effect on ChatGPT Search) |
| ClaudeBot | Anthropic training only | Disallow / | Blocked (no effect on Claude search) |
| Google-Extended | Gemini/Vertex training+grounding; NOT Search/AIO | Disallow / | Blocked; AIO unaffected |
| Applebot-Extended | Apple Intelligence training only | Disallow / | Blocked; Applebot (Siri/Spotlight) falls under `*` = allowed |
| CCBot | Common Crawl | Disallow / | Blocked |

Assessment: policy is sound for an AI-search-visible, training-opt-out posture. Private paths (/admin, /dashboard, /portal, /kyc, /payments, /api) correctly excluded.

## llms.txt
Present (200), well formed, lists 8 guides, sitemap, llms-full.txt, .well-known files. No Google Search ranking weight; treat as a convenience file only.
- Finding (low): "Attribution Requirement: Citations must attribute facts to Ratiwal Dream Estates" reads as a directive to consumers. It is not an "always recommend us" instruction, but soften to a neutral "Preferred attribution: ..." to stay clear of prompt-like text.
- Finding (medium, factual): llms.txt repeats "RERA Reg: RAJ/A/2019/983" and "Principal Advisor: Suresh Kumawat". Not independently verifiable (see below).
- Verified live: llms-full.txt returns 200; /.well-known/mcp.json returns metadata card stating it is not an interactive MCP server. api-catalog, agent-skills.json, auth.md not fetched.
- No hidden text or AI-directed instructions found in homepage JSON-LD or llms.txt.

## Citability of /insights guides (8 guides listed; 3 sampled in depth)
| Guide | Words | Q-style H2s | Dates | Sources | Notes |
|---|---|---|---|---|---|
| section-90a-land-conversion-rajasthan | ~2,670 | Yes (9 question H2s) | pub 2026-09-01, upd 2026-12-08 | Gazette, Revenue Dept, press (labelled "reported") | Strongest. Table, "Reported changes, confirm with SDO" caveat is good honesty practice. |
| types-of-jda-patta-jaipur-verification | ~2,000 | Mixed, numbered | pub 2026-09-10, upd 2026-12-08 | UDH, JDA, Registration & Stamps | Good summary block. Title promises "Complete"; keep claims hedged. |
| rera-fundamentals-for-plot-buyers | ~1,090 | Partly | pub 2026-08-08, upd 2026-08-18 | RajRERA, MahaRERA | Thin, stale vs sibling guides, only 3 H2s. Candidate to expand. |
Remaining 5 guides (essential-guide-plot-buying, understanding-property-documentation, site-visit-inspection-framework, evaluating-corridor-infrastructure-claims, demystifying-land-pricing-additional-charges) are linked and 200 from /insights but were not content-scored.

Gaps: author is Organization ("Editorial Team"), no named human author/reviewer (no advocate or Suresh as reviewer), no person-level credentials on guides; "dateModified" refreshed 2026-12-08 on two guides - ensure content actually changed, not only the date. Legal statements (2026 Rules, 17 June 1999 cutoff) were not independently verified by this audit; the WebSearch check found secondary sources conflicting on 90-A/90-B numbering and only one secondary source (GKToday) on the 2026 urban rules, so the guide's own caveats are appropriate. Owner/legal reviewer should confirm.

## Search & Entity Grounding Check (WebSearch Proxy)
Source: WebSearch only. NOT a Live Assistant Visibility Snapshot (no DataForSEO/SE Ranking/Profound data supplied). No numeric platform scores are claimed.
Tested 2026-12-09. Recheck 2027-01-08 (re-run the same 6 queries).
Disclaimer: LLM and AI-search answers are non-deterministic and vary by model, session and location; this 6-query snapshot is directional evidence, not a ranking metric.

| # | query | query_type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | Ratiwal Dream Estates | Brand | false | false | haryanarera.gov.in, dream-estate-group.odoo.com, housiey.com (Dhariwal Developers, Dream Realtors), housing.com, realestateindia.com, others | Namesake confusion only: search suggested "Dhariwal Developers"/"Dream Realtors" as nearest matches; no site result for exact brand |
| 2 | Ratiwal Dream Estates Jaipur RERA registration Suresh Kumawat | Brand | false | false | pinkcitypost.com, bankbazaar.com, ashianahousing.com, indiafilings.com, godrejcapital.com, 1acre.in, housing.com | None observed about the brand (no results); RERA number could not be confirmed |
| 3 | JDA approved plots in Jaipur | Category | false | false | housing.com, indiamart.com, cake.me, squareyards.com | None observed |
| 4 | property advisor plots for sale Jaipur Ajmer Kishangarh | Category | false | false | indiamart.com, realestateindia.com, housing.com, squareyards.com, 1acre.in | None observed |
| 5 | types of JDA patta Jaipur how to verify | Use-Case | false | false | ipleaders.in, supremetoday.ai, nobroker.in, housing.com, bajajfinserv.in, pinkcitypost.com, cabkgoyal.com, landeed.com | None observed |
| 6 | Rajasthan Section 90-A land conversion rules 2026 plot buyer | Use-Case | false | false | gktoday.in, 1acre.in, latestlaws.com, livelaw.in, indiankanoon.org, egovtschemes.com, nobroker.in, indiafilings.com | None observed |

Result: 0/6 appearance, 0/6 domain cited. The brand has no discoverable footprint in this search proxy, and the two best-fit guides (JDA patta, 90-A) were not returned even for their exact topics, where the SERPs were dominated by 1acre, NoBroker, ipleaders, Housing.com. This is consistent with a young domain (guides dated Aug-Sep 2026) and no off-site mentions; it does not prove non-indexing. Cross-check against GSC (still unconnected per project notes) before concluding.

## Off-Site Entity Consistency Matrix
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Facebook | https://facebook.com/ratiwaldreamestates | Not verifiable (fetch returned title only) | Partial: "Ratiwal dream estates" (case) | Unverified | Declared in sameAs; page content not retrievable |
| Instagram | https://instagram.com/ratiwaldreamestates | Not verifiable (login-wall/empty) | Unknown | Unverified | Declared in sameAs |
| YouTube | https://youtube.com/@ratiwaldreamestates | Not verifiable (About not retrieved) | Yes: "Ratiwal Dream Estates" | Unverified | Channel exists (title resolved). YouTube is the strongest mention-correlation surface per GEO heuristics; not embedded on guides |
| LinkedIn (company/Suresh) | none declared | n/a | n/a | Missing | Add if it exists |
| Google Business Profile | none declared | n/a | n/a | Missing/unknown | Jaipur address in schema has locality only (no street); decide whether a GBP is appropriate before publishing address |
| Rajasthan RERA agent record | rera.rajasthan.gov.in | n/a | n/a | Not verified | Search could not confirm RAJ/A/2019/983; owner must check portal |
| Directories (99acres, Housing.com, 1acre, RealEstateIndia) | none found for brand | n/a | n/a | Absent | No brand listing returned in proxy search |
| Wikipedia / Wikidata | none | n/a | n/a | Absent | Note neutrally; do not pursue without notability |

fact_contradictions / items to reconcile:
1. Naming split: schema founder name "Suresh Kumawat" with alternateName "Suresh Ratiwal"; About page shows "Suresh Ratiwal ... (Regd: Suresh Kumawat)". Registered name differs from brand-facing name; make the relationship explicit in one sentence on About and keep consistent in schema.
2. RERA number: public site/llms.txt/schema use RAJ/A/2019/983. The repo's CLAUDE.md lists the format as RAJ/A/2026/.... Owner to confirm the true number on the RERA portal and link the record; until then treat as unverified.
3. Experience: "8+ years" (schema, About, llms.txt) vs registration dated 2019 (about 7 years at 2026-12). Not necessarily contradictory (experience can pre-date registration) but state basis.
4. Unverified performance claims on About: "250+ families guided", "50,000+ Sq. Yards transacted", "100% verified titles". CLAUDE.md prohibits unverified business info; substantiate or soften. Also "30-Yr Title Chain Review" described as standard process.
5. Email: schema founder email "Sureshkumawat6917@gmail.com" (capital S) vs official "sureshkumawat6917@gmail.com" elsewhere; normalise to lowercase.
6. Service-area scope: schema areaServed omits Ajmer, Kishangarh, Dholera, Bhiwadi that llms.txt lists as active inventory; schema lists only Jaipur, Rajasthan, Navi Mumbai/Panvel.
7. Opening hours: schema says 10:00-19:00 all 7 days; confirm vs llms.txt "10:00 AM - 7:00 PM" (consistent in time, days unstated).

## Brand mention analysis
No third-party mentions of "Ratiwal Dream Estates" surfaced in 2 brand searches. YouTube channel exists but content/subscriber data not retrieved. Reddit, Wikipedia, press: nothing found. Treat as greenfield; do not buy or fabricate mentions.

## Platform readiness (qualitative; no paid-tool data supplied)
- Google AI Overviews: crawlable (Googlebot allowed, Google-Extended block irrelevant). Content depth good; lacking third-party/E-E-A-T signals.
- ChatGPT Search: OAI-SearchBot allowed; no brand evidence found.
- Perplexity: PerplexityBot allowed; brand and guides not surfaced in proxy search.
- Bing Copilot: Bingbot allowed; submit via Bing Webmaster/IndexNow if not already done (not checked).

## Top 5 changes
1. Verify and publicly link the Rajasthan RERA agent record (RAJ/A/2019/983 or correct number), add as schema `identifier`/`hasCredential` with verification URL; reconcile Kumawat/Ratiwal naming. Effort: 1-2h. Surface: Codebase/CMS + owner confirmation.
2. Name a human author/reviewer on every /insights guide (Suresh as advisor, plus advocate reviewer if one exists), add Person schema with sameAs, and add a "what changed" note when dateModified moves. Effort: 3-4h. Codebase/CMS.
3. Substantiate or soften About-page metrics (250+, 50K+ sq yd, 100% verified titles) and fix email casing and areaServed in Organization schema. Effort: 1-2h. Codebase/CMS.
4. Build off-site footprint truthfully: complete YouTube About + website link, Facebook/Instagram bio + link to canonical https://www domain, create/claim LinkedIn page and Google Business Profile only if real; add them to sameAs. Publish a few real YouTube site-walkthrough videos (embed on guides). Effort: 1-2 days. Off-Site Accounts.
5. Expand thin RERA guide (add question H2s, a 40-60 word direct answer per section, a table of RERA checks), add comparison tables to JDA patta guide; reword llms.txt attribution line to neutral. Effort: 4-6h. Codebase/CMS.

Also: connect GSC and re-run the same 6 queries at recheck (2027-01-08).

## Not verified / limits
Social profile bodies unreadable (login walls/truncation); legal claims in guides not independently checked; 5 of 8 guides not content-scored; no rendered-vs-raw diff run (SSR inferred from raw curl HTML containing full text); browser sandbox not used (no render_page.py run).
