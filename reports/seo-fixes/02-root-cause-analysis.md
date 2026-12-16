# 02. Root-cause analysis

Date: 2026-12-09. 235 occurrences in the Semrush export reduce to a small number of causes.

## Unique root causes

| # | Root cause | Reports it explains | Occurrences | Code-fixable? |
|---|---|---|---:|---|
| RC1 | `generateWhatsAppUrl` builds 20 distinct `wa.me` URLs; Semrush's crawler apparently does not accept WhatsApp's redirect (`wa.me` returns 302 then 200 to browsers, bots and HEAD requests) | Broken external links | about 150 of 153 (page-by-page match on 33 of 38 pages) | No: probable crawler limitation; links work |
| RC2 | Property record `masterplan.imageUrl` / `fileUrl` points to a Webflow CDN that returns 403 to everyone (2 projects) | Broken internal images (2), HTTP 403 (2), part of broken external links | 4 | Component hardened in code; the data fix needs database access (script prepared) |
| RC3 | Property record `masterplan` for Happy Business Park points to a 33 MP ImageKit file (limit 25 MP, HTTP 400) | Broken internal image (1), broken external image (1) | 2 | Component hardened; the real layout file is missing (owner) |
| RC4 | `PropertyMasterplan.tsx` labels an image file "Download PDF" and sets `download` on a cross-origin URL | Resources formatted as page links | 10 (all project pages) | **Yes, fixed** |
| RC5 | Four case-study pages receive a single inbound link (`getCaseStudiesForLocation()` existed but was never used) | Pages with only one internal link | 4 of 9 | **Yes, fixed** |
| RC6 | The other 5 "one internal link" rows are parameter URLs (`?city=`, `?budget=`), which are canonicalised variants of existing pages, not separate pages | Pages with only one internal link | 5 of 9 | Not a defect (see report 08) |
| RC7 | Next.js pages ship about 94 KB of RSC data and many nested wrappers per card; the visible text is a small share of the HTML | Low text-to-HTML ratio | 47 | Not meaningfully; not a ranking factor |
| RC8 | Semrush ties "content not optimized" to a target keyword that none of these 10 pages declares; three of them are legal pages | Content not optimized | 10 | Partly (non-legal pages improved with verified content only) |
| RC9 | Footer used a Next `<Link>` for `/sitemap.xml`, so Next prefetched it as a page and got a 404 | SEO Optimizer "JavaScript errors" (console error on every page) | every page | **Yes, fixed** |
| RC10 | `MobileNavigation` computed the active-link dot from `usePathname()` during hydration; on the live site the server HTML had "Home" inactive and the browser had it active, adding an element that React reports as hydration error #418 (home page only) | SEO Optimizer "JavaScript errors" | 1 page | **Yes, fixed** (active state computed after mount with `useSyncExternalStore`) |
| RC11 | The MahaRERA URL in guide and disclaimer data does not respond | Part of broken external links | 3 text places | **Yes, fixed** (replaced with the official site) |

## What the evidence does not support

- **"153 broken links" as 153 separate problems.** It is about 150 repeats of 20 working WhatsApp links plus 3 genuine failures.
- **A shared footer or header component with a bad link.** The only shared-component link problem found was the sitemap prefetch (RC9).
- **The 403s being crawler blocks.** Both are real: the Webflow CDN returns 403 to any visitor.
- **Hardcoded property or location data.** Property and location content comes from MongoDB, so any text or media fix that lives in a database record is a database change, which this task may not make without authorisation.

## Corrections to earlier work in this session

1. My first Search Console report said no data existed; exports did exist (corrected in `reports/seo/02-search-console-analysis.md`).
2. My earlier local Lighthouse run (mobile 52 to 58, LCP 4.4 to 5.3 s) was far more pessimistic than Google's PageSpeed run in the SEO Optimizer report (mobile 95, desktop 100, LCP 2.5 s, TBT 0.01 s). The local run was on a Windows development machine with simulated throttling and should not be treated as representative; the PageSpeed figure is the better lab reference. Neither is field data.
3. I said the site had no Sikar Road project; it does (Bhumija Green Block A).
