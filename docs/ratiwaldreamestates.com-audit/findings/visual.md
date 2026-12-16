# Visual audit - 2026-12-09 (read-only, live site)

Pages: `/`, `/properties`, `/locations/jaipur`. Viewports: desktop 1920x1080, laptop, tablet, mobile 375x812 (2x).
Screenshots: `raw/screenshots/{home,properties,locations_jaipur}/www_ratiwaldreamestates_com_{desktop,laptop,tablet,mobile}.png`.
Raw data: `raw/visual-*.json` (analyze_visual.py), `raw/visual-dom-probe.json` (custom DOM/CLS probe). Browser sandbox: true.

## Summary
Layout is sound: no horizontal scroll, one H1 per page, viewport meta set, 16px base font, CTA above the fold on all three pages, CLS ~0 (<0.001), LCP 0.7-3.5 s (home desktop 3.5 s is the slowest, hero image `/images/hero/hero-township-gate.jpg`). Navbar clearance is fine. Main issues are design-guideline violations and one visible data bug.

## Findings
| # | Sev | Page | Finding |
|---|-----|------|---------|
| V1 | High | /locations/jaipur | Raw ISO timestamp shown to users: "Statutory zoning & infrastructure data verified for Jaipur: 2026-08-15T00:00:00.000Z" (desktop + mobile, under hero CTAs). Format the date (e.g. "15 August 2026") or drop the line. Also a trust claim ("verified") - owner must confirm it is true. |
| V2 | Med | /properties | Uppercase tracked pill with shield icon: "VERIFIED PLOTTED ASSETS & LAND HOLDINGS" (mobile: "VERIFIED PLOTTED ASSETS"). Exactly the pattern CLAUDE.md section 5 forbids. Use sentence case, no shield. |
| V3 | Med | /locations/jaipur | Uppercase shouting labels: CTA "VIEW PROPERTIES IN JAIPUR", "EXPLORE ALL JAIPUR LISTINGS", pill "MARKET FUNDAMENTALS" (with icon). Conflicts with sentence-case guideline. |
| V4 | Med | /, /properties, /locations/jaipur (mobile) | Chat-bot FAB (bottom-right, ~56px) overlaps page content: covers the Location dropdown chevron on the home search bar and the right end of the search input on /properties. Reserve bottom/right space or shrink the FAB on mobile. |
| V5 | Med | all | Tap targets: 23-32 interactive elements per page are under 24x24 CSS px (WCAG 2.5.8): footer/mega-menu links (~20px tall: About Us, Ajmer, Jaipur...), breadcrumb links (Home, Locations ~20px), "View all properties" (21px), "Read all client story" (18px), "Full contact page" (21px), Jaipur-page text links (16px tall: "RERA Disclaimer", "Our Verification Process", "1 Available Parcel"). 60-90 of ~90-110 targets are under 44px on mobile. Note: counts include off-screen drawer/footer links, so treat as upper bound; the visible above-fold targets (Enquire, hamburger, hero CTAs, tabs) are fine. analyze_visual.py reported touch_targets_ok=true for all pages (its check is coarse). |
| V6 | Low | /locations/jaipur | Count inconsistency: hero says "4 Verified Listings", card section says "1 Available Parcel". Confirm against DB. |
| V7 | Low | all | 10 of 14 (home/properties) and 5 of 9 (Jaipur) `<img>` lack width/height attributes. CLS is currently ~0 so not a live problem; add dimensions for safety. |
| V8 | Info | / | Hero is a high-impact rendered gate image; mobile hero + CTAs fit within first viewport, search bar starts at the fold (mobile). Hero image provenance (real developer render vs. AI) cannot be verified visually - owner to confirm per Zero-AI policy. |
| V9 | Info | / | Home shows exactly 3 property cards (bhumija-green-block-a, neelkanth-nagar, riyasat-paradise-ii) and a "View all properties" link, per spec. Riyasat Heritage Extension is not in the home grid. Card gate-image invariant not verified here. |

## Navbar clearance (pt-28 sm:pt-32 md:pt-36)
Fixed floating header bottom: 84px desktop, 62px mobile. First content: /properties breadcrumb at ~157px desktop / ~135px mobile; /locations/jaipur same. H1 top: 255 and 262px desktop, 203 and 222px mobile. No collision on either page (73px+ gap desktop). Home hero H1 starts at 189px desktop / 165px mobile under a transparent header - clear. `<main>` has padding-top 0, so clearance comes from inner section padding, not `<main>`; not verifiable from computed style which class is applied, but visual result passes.

## Above the fold / CTA
- Home: H1, "Explore All Properties", "Talk to an expert", header "Talk to an Expert"/"WhatsApp Us" all visible (desktop). Mobile: both hero CTAs and "Enquire" visible.
- /properties: H1 + filter tabs + search visible; no primary CTA button in hero body, only header "Talk to an Expert"/"Enquire"; first property cards begin at the fold (desktop). Acceptable for a catalogue.
- /locations/jaipur: H1, two CTAs (view properties, WhatsApp advisor) visible desktop and mobile.

## Layout shift
CLS: home 0.00001 desktop / 0.0002 mobile; properties 0; Jaipur 0.00001 / 0. No issues.
