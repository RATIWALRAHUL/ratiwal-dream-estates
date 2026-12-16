# Location and project verification (2026-12-09)

Method: read the live pages, then searched the web. Third-party portals (Square Yards, 1acre, RealEstateIndia, Housing, travel blogs) are **not** official records. The Rajasthan RERA portal was not queried, so nothing below is "verified on RERA". Status words: **Corroborated** = at least two independent third-party pages agree; **Conflict** = sources disagree; **Unverified** = nothing found either way.

## Projects by city (from the live `/properties` catalogue)

| City page | Projects the site lists |
|---|---|
| Jaipur | Neelkanth Nagar (Chaksu), Riyasat Paradise II (Vatika), **Bhumija Green Block A (Sikar Road)**, Riyasat Heritage Extension (Salagrampura-Dahar) |
| Ajmer | Happy Business Park (Gagwana), Balaji Puram (Chandiyawas), Vrindavan Viihaar (Gagwana) |
| Kishangarh | **Aero Crystal (Kishangarh B, residential plots)** and **One Kishangarh (Madanganj, commercial mall)** |
| Dholera | Happy Greenova City (Pipli) |
| Bhiwadi, Navi Mumbai, Panvel | **None** |

Corrections to earlier work: (1) the site does have a Sikar Road project, so my earlier "no Sikar Road project" was wrong; (2) Kishangarh has two projects, a plot layout and a mall, so the content agent's "only listing is a commercial mall" was wrong.

## Projects

| Project | Site says | Search result | Status |
|---|---|---|---|
| Aero Crystal, Kishangarh | RERA RAJ/P/2026/4620, 77 plots, about 4.8 acres, NH-8, 1 km from the airport | Square Yards and 1acre both give RAJ/P/2026/4620, 77 plots, 4.8 acres, Kishangarh; developer Priya Construction And Services; 1acre shows proposed completion 15 Aug 2026 (as per RERA), Square Yards shows possession Dec 2026 | Number, plot count and area **corroborated**. "1 km from the airport" **unverified**. Status (completed vs upcoming) is **Conflict**. |
| Bhumija Green Block A, Sikar Road | RAJ/P/2025/4362, JDA approved, Sikar Road (NH-52) | One listing gives the same RERA number and Sikar Road. A similarly named "Bhumija Greens" is placed in Nindar with a different RERA number (RAJ/P/2025/4536), so the names are easy to confuse | RERA number **corroborated** once. "JDA approved" **unverified**. |
| Riyasat Paradise II | RAJ/P/2026/5205, Vatika | Square Yards gives the same number and Vatika; 1acre gives Sanganer Mandal. Plot count: 723 vs 794; area 37 acres. Developer Riyasat Infra Developers Private Limited | RERA number **corroborated**. Location: owner confirmed 2026-12-09 that it is in **both** Vatika (locality) and Sanganer (tehsil/Mandal), so there is no real conflict. Plot count (723 vs 794) is still unconfirmed. |
| Neelkanth Nagar, Chaksu | RAJ/P/2026/5056, Nagar Palika approved | A Riyasat Infra Developers project in Chaksu with the same RERA number (Phase 1). Size varies by source (133 bigha, 182 acres, 82 acres) and plot count (1,109 to 1,205); one page says Kalyanpura | RERA number and Chaksu **corroborated**. Size and plot count **Conflict**; do not publish a plot count until the owner confirms it. |
| One Kishangarh | RAJ/P/2022/2205 | Not searched | **Unverified** |

## Location facts on the pages

| Claim on the page | Finding | Action |
|---|---|---|
| Navi Mumbai: "upcoming commercial operationalization of NMIA" | NMIA began commercial operations on 25 Dec 2025 (several news reports). Air India Express began an Abu Dhabi route on 15 Jul 2026 (one blog; recheck) | **Outdated: fix the wording** |
| Navi Mumbai: operational Atal Setu | Opened Jan 2024 (general knowledge; not re-searched) | Keep |
| Panvel / Navi Mumbai: "master-planned CIDCO TPS" | As of Sept 2026, only NAINA schemes TPS 1 and 2 have State-sanctioned final plots; TPS 8 to 12 are preliminary or awaiting sanction (a single dated source) | Do not imply sanctioned plots. Name the scheme status or drop the claim. |
| Kishangarh: "rapidly growing airport hub" | Kishangarh Airport (KQH) exists, opened about Oct 2017 (one source), about 4.5 km from the city, 25-27 km from Ajmer; one guide says only about 40,000 passengers in 2023 and thin scheduling | **Soften.** Say the airport is nearby, with limited scheduled service. |
| Kishangarh / Aero Crystal: "NH-8" | The highway is now NH-48 (the airport sits on NH-48 with a spur, NH-448, to Ajmer) | Change "NH-8" to "NH-48" |
| Kishangarh: marble capital | Not covered in the searches | Keep as is; not confirmed here |
| Bhiwadi: RIICO, NH-48, DMIC, MNCs such as Honda | No closure of the Honda Tapukara plant found; sources are developer sales pages and undated | Plausible, **unverified**. Cite an official source or soften. |
| Kishangarh, Bhiwadi, Panvel: "Every parcel carries complete documentation" | Absolute claim; Bhiwadi and Panvel have no parcels | Remove |
| Bhiwadi, Navi Mumbai, Panvel: "100% Verified Land Advisory" pill and raw timestamp "verified... 2026-08-15T00:00:00.000Z" | Seen on live pages | Fix as C2; drop "100% verified" until proven |

## Decision

1. **Kishangarh: enrich, keep indexed.** It has two real projects and real searches (airport, marble hub). The page is thin (677 words) mostly because the guide sections are generic. Add: the two projects with their RERA numbers (after the owner checks them on the portal), the airport facts above, NH-48, a plot-vs-commercial explanation, and an FAQ. Use only sourced and dated facts.
2. **Bhiwadi, Navi Mumbai, Panvel: noindex for now, do not delete.** They have no listings and no office, yet say "view properties" and "every parcel". The pages stay reachable, and they flip back to indexable automatically when a project is published there. If you do have real inventory or an advisory service in those places, tell me and I will keep them indexed and enrich them instead.
3. Fix the outdated NMIA sentence either way.

## How the noindex would be done (needs approval)

`src/lib/location-indexability.ts` returns indexable when a location has FAQs, micro-markets or infrastructure items, even with no properties. Proposed change (C7): a location is indexable only if it has at least one published property. Effect today: Bhiwadi, Navi Mumbai and Panvel become noindex and leave the sitemap; Jaipur, Ajmer, Kishangarh and Dholera are unaffected. No data changes. Risk: low; fully reversible. The text fixes (NMIA, "every parcel", "NH-8") live in the database for the location pages (change via the dashboard) and in the project record for Aero Crystal, so they are content edits, not code.
