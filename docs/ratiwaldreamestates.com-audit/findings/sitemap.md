# Sitemap audit: https://www.ratiwaldreamestates.com/sitemap.xml

Score: 88/100. Read-only. Sources: raw/sitemap-discovery.json, raw/crawl-summary.json, plus a live re-fetch of all 41 URLs (status, meta robots, X-Robots-Tag) and all 42 image URLs.

## Validation

| Check | Result |
|---|---|
| Declared in robots.txt, valid urlset, HTTP 200 | Pass |
| Single file, 41 URLs, 14 KB (limits 50,000 / 50 MB) | Pass |
| Duplicates / invalid locs / cross-host | 0 / 0 / 0, Pass |
| Other sitemap paths (sitemap_index, sitemap-index, wp-sitemap) | 404, expected, no index needed |
| URL status | 41/41 return 200, 0 redirects |
| Noindex | 0 (meta robots "index, follow", no X-Robots-Tag) |
| Canonical = loc | 41/41 match |
| lastmod valid W3C, present on all | Pass; none future-dated (newest 2026-12-08) |
| Image entries | 42/42 return 200 |
| priority / changefreq | On all 41 URLs, ignored by Google, can be removed (Info) |

## Coverage vs crawl (46 pages crawled)
- Missing from sitemap: none. Orphans: none (verified). Uncrawled sitemap URLs: none.
- 5 crawled URLs not in sitemap, all parameter URLs: `/properties?city=Ajmer|Dholera|Jaipur|Kishangarh`, `/contact?budget=...&location=Jaipur`. All canonicalise to the clean URL, so correctly excluded. They are linked internally (1 inlink each) and duplicate title/description/H1 of the parent. Low risk; keep canonical, consider noindex or not linking filter states.
- Broken links, redirect chains: none.

## lastmod sanity
- 11 URLs (8 property pages plus /locations/ajmer, navi-mumbai, panvel) share 2026-12-08T10:26:47.770Z. This looks like a database seed or deploy timestamp, not a real content edit. Low severity: tie lastmod to real content changes (updatedAt of the record).
- Static pages 2026-11-10/29, testimonials 2026-08-01T00:00:00Z, insights 2026-08-18 or 2026-12-08: plausible.

## Location-page quality gates (7 pages)
- 7 < 30: no warning, no hard stop.
- Word counts: dholera 1929, jaipur 1658, navi-mumbai 1463, ajmer 1392, bhiwadi 1293, panvel 1241, kishangarh 677.
- Approx unique 5-gram share vs the other 6 pages (includes shared nav/footer, so a conservative figure): dholera 69%, jaipur 62%, ajmer 60%, navi-mumbai 55%, bhiwadi 53%, panvel 49%, kishangarh 33%. Pairwise overlap 0.18 to 0.31 Jaccard, no city-swap templating.
- Medium: /locations/kishangarh is thin and below the 60% bar (and has no image entry); expand with location-specific content or merge. Bhiwadi and Panvel are borderline on this heuristic, manually confirm.

## Findings
1. Medium: thin /locations/kishangarh.
2. Low: bulk-identical lastmod on 11 URLs.
3. Low: parameter URLs crawlable with duplicate metadata.
4. Info: remove priority/changefreq.
5. Info: some image:loc entries use `?updatedAt=` cache-bust queries (happy-greenova-city), and 3 properties (bhumija, riyasat-heritage, happy-business-park) reference local /images/properties/ rather than ImageKit, which conflicts with the project's ImageKit-hosting rule.
