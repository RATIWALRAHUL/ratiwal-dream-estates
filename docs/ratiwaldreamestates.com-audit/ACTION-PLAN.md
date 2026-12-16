# Action Plan: ratiwaldreamestates.com (2026-12-09)

Nothing here has been applied. Per CLAUDE.md section 8, each code change needs its own implementation plan before it is made.

## Phase 0: Owner confirmations (blocks everything that publishes facts)

| Action | Surface | Effort | Unblocks | Verify / falsify |
|---|---|---|---|---|
| Check RERA portal: registered name, agent number and year, project numbers | Owner | Low | H2, H4, schema credentials, llms.txt | Portal record matches every surface; if the number differs, all pages change |
| Confirm hours, office address and PIN, GBP existence | Owner | Low | Local schema, contact map, GBP | Real address answers a postal check; GBP found in Maps |
| Confirm social profiles are the business's | Owner | Low | `sameAs`, footer links | Each profile shows the business name and contact |
| Provide evidence or approve softer wording for absolute claims; testimonial consent | Owner | Low-Med | H1, H3 | Each claim traces to a record |
| Decide fate of Bhiwadi, Navi Mumbai, Panvel pages; approve any price bands | Owner | Low | Content plan, SXO price gap | Decision recorded |

## Quick wins (about 1 day of code, after Phase 0 where noted)

| Action | Surface | Effort | Depends on | Verify | Leading indicator |
|---|---|---|---|---|---|
| Format or remove raw timestamp on /locations/jaipur | Codebase | Low | Claim confirmed | Page shows no ISO string | Fewer "verified" mismatch complaints |
| Remove `.reveal` from above-the-fold text | Codebase | Low | none | H1 visible with JS off; lab LCP drops | Lab LCP on /properties |
| Align hours in schema, /contact, llms.txt | Codebase | Low | Hours confirmed | All three match | n/a |
| Stop internal links to `?city=` and `?budget=` URLs (or give unique routes) | Codebase | Low | none | Crawl: 0 internal links to them | Duplicate-title count in crawl |
| Reword blanket approval line on /properties to project-specific | Codebase | Low | RERA verified | Each project shows its own regulator | n/a |
| Replace uppercase shield pill and CTAs with sentence case | Codebase | Low | none | Visual re-check | n/a |
| Apply fixes/04 metadata CSV (6 rows) | Codebase | Low | none | Unique titles on re-crawl | CTR in GSC once connected |
| Label the newsletter input; fix chatbot overlap on mobile | Codebase | Low | none | Screenshot at 390px | n/a |

## Strategic investments (this quarter)

| Action | Surface | Effort | Depends on | Verify | Leading indicator |
|---|---|---|---|---|---|
| Connect Search Console (also gives Links report); add a Google API key | Owner/Hosting | Low | none | GSC verified; PSI returns data | Indexed pages, impressions |
| Cut hydration cost: dynamic-import below-the-fold components, trim RSC payload, reduce fonts to 2-3, preload gate images | Codebase | High | none | Lab LCP under 2.5s; field p75 once available | CrUX LCP/INP |
| Apply schema drafts (fixes/01, 02) after confirmations; extend to other 9 properties | Codebase | Medium | Phase 0 | Schema validator clean | Rich-result report |
| Move local `/images/...` hero and property images to ImageKit per CLAUDE.md; remove placeholder | Codebase | Medium | Authentic photo sources | Sitemap image URLs all ImageKit | n/a |
| Enrich Kishangarh with sourced, dated facts; add Dholera geo; no new city pages | Codebase | Medium | Source data | Unique-content gate met | n/a |
| Named author/reviewer and review date on legal guides; expand RERA guide; add Dholera and Ajmer/Kishangarh approval guides | Codebase | Medium | Legal review | Guides show reviewer; internal links added | Impressions for guide queries |
| Real Google review flow and genuine citations (GBP, RERA listing, reputable directories) | Off-site | Medium | GBP confirmed | Profiles match NAP | Review count (not a ranking promise) |
| Serve robots.txt from a route handler with Content-Signal, or correct the doc | Codebase | Low | Decision | Live robots.txt matches doc | n/a |

## 30-day recheck (2027-01-08)

Re-run the 6 grounding queries from `findings/geo.md`, re-run Lighthouse on the same 3 URLs, re-crawl for parameter-URL links and raw timestamps, and compare GSC indexing once connected. No ranking outcome is promised for any item.
