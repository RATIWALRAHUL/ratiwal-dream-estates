# Executive summary: SEO audit of ratiwaldreamestates.com

> **Correction (2026-12-09, later in the session):** this summary says no Search Console data existed. Exports did exist and are analysed in `02-search-console-analysis.md` (34 clicks, 1,705 impressions, 32 days). Other corrections: the site **does** have a Sikar Road project (Bhumija Green Block A), and the Rajasthan / Gujarat / Maharashtra wording is **not** an error. The implemented fixes are in `reports/seo-fixes/`.

Date: 2026-12-09. Audit only: nothing implemented, committed or deployed by this audit. Reports: 01 technical, 02 Search Console, 03 keywords, 04 page-wise, 05 local, 06 competitors, 07 content, 08 conversion, 09 priority list, 10 30-day roadmap. Supporting files: `docs/ratiwaldreamestates.com-audit/` (agent findings, drafts, brief) and `reports/seo/_research-notes.md`.

Overall health score from the earlier weighted audit: **71/100** (technical 88, content 66, schema 74, performance 55 lab only, AI readiness 67; local 40 before owner updates). These are heuristic scores, not predictions.

## The biggest limit

**There is no Search Console data.** The integration is `NOT_CONFIGURED` with zero stored rows and no exports were supplied. Real impressions, CTR, rankings and keyword volumes are therefore **unknown**, and nothing in these reports invents them. Connecting Search Console is the first action.

## Current strengths (Observed)

- Clean crawl: 46 pages, 0 broken internal links, 0 orphans, valid 41-URL sitemap, correct canonicals, single-hop redirects, strong security headers.
- Server-rendered content; Next.js metadata and sitemap are database-driven and fail loudly rather than ship an empty sitemap.
- Ten project pages (1,756 to 4,332 words) with Sq. Yds / Sq. Ft, RERA references and disclaimers; eight guides, with the 90-A guide strong.
- No fabricated ratings, reviews or HowTo markup; search bots are allowed and training bots blocked deliberately.
- Agent-readiness already in place (llms.txt, Markdown delivery, discovery files).

## Major problems

1. **Unverified authority claims:** RERA agent number conflict, "100% verified" and similar absolutes, testimonials with no consent record, project approvals stated without portal links.
2. **Slow mobile paint (lab):** LCP 4.4 to 5.3 s; `/properties` H1 hidden until JavaScript runs; about 320 KB JavaScript.
3. **No conversion tracking:** only page views; no events, no UTM capture.
4. **Weak local signal on the live site:** no street address published yet (fixed in uncommitted code), generic map, Google Business Profile not linked.
5. **Visible content errors:** raw timestamp on location pages, outdated Navi Mumbai airport wording, count mismatches, "every parcel documented" on pages with no listings.
6. **Head terms are portal territory:** the search results for "plots for sale/residential plots in Jaipur" are almost all portal listings.

## Most valuable non-branded keywords (qualitative; no volumes exist)

- Project and locality terms where the business has real inventory: plots in Chaksu (Neelkanth Nagar), plots in Vatika/Sanganer (Riyasat Paradise II), plots on Sikar Road (Bhumija Green Block A).
- "JDA approved plots in Jaipur" and approval-verification questions, but only with verified facts.
- "Real estate consultant in Jaipur" and "property dealer in Mansarovar Jaipur" (the office is near Mansarovar Metro; no fetched competitor uses that address).
- Head terms ("plots for sale in Jaipur", "residential plots in Jaipur") are worth keeping as supporting targets, with realistic expectations.

## Pages with the most immediate opportunity

`/locations/jaipur` (title, plot-size table, corridor and approval blocks), `/contact` (location and office), `/properties` (H1 visibility, wording), `/properties/bhumija-green-block-a` and `/properties/riyasat-paradise-ii` (locality wording), `/locations/kishangarh` (thin), the JDA patta guide (2 internal links).

## Recommended new landing pages

Few. No new city or locality pages (Mansarovar, Sikar Road, Vatika, Chaksu are covered by existing project pages and location sections). New pages only where no existing page fits: a JDA / RERA / Nagar Palika approval comparison guide (with a consolidation guard), a Dholera buyer guide, an Ajmer / Kishangarh approvals guide, and project pages for Bhiwadi, Navi Mumbai and Panvel once the owner supplies real project details.

## Technical errors needing attention

No P0 issues. Medium: lab LCP, `.reveal` hiding the `/properties` H1, local images and a placeholder image against project media rules, location-page timestamp. Low: no CSP, generic 404 title, mixed-case slug returns 200, identical sitemap `lastmod` values, parameter URLs with duplicate titles (canonicals correct).

## Local SEO weaknesses

Address and hours were not on the live site; map generic; Google Business Profile exists but its details and link are unknown; no review flow; citations unchecked; name consistency is fine (brand "Ratiwal", legal "Kumawat", owner confirmed).

## Priority order

1. Connect Search Console and a Google API key (report 02).
2. Owner verifies RERA numbers, name, hours, office staffing and claims; soften what cannot be proven.
3. Fix visible content errors and the `/properties` H1 / LCP.
4. Target-keyword titles, descriptions and headings; internal links; schema corrections.
5. Local: review and deploy the address and hours changes, link the Business Profile, start real reviews.
6. Conversion events and UTM capture.
7. New guides and project pages as inputs arrive.

## Uncommitted changes in the working tree

Earlier in this session, at your request, I changed some files (address, hours, social links, removal of "Private Limited" and placeholder defaults). They are uncommitted and undeployed; list in report 09. This audit made no further code changes.

## Approval needed

Please approve, amend or reject the P1 items in report 09 (by ID). I will implement only approved items, test each, report before/after results, and not deploy without explicit approval.
