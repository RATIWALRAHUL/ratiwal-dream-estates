# Content, E-E-A-T and on-page audit, 2026-12-23 (ratiwaldreamestates.com, YMYL)

Scores: Content 56/100, On-Page 79/100, Images 38/100. These are auditor judgement, not Google metrics.
Coverage: all 44 sitemap URLs raw-fetched; content_quality.py on each; metadata_template.py site-wide.
E-E-A-T: Experience 50, Expertise 66, Authoritativeness 40, Trustworthiness 48 (weighted 51). AI citation readiness 62.
content_quality.py: overall 90-99, filler 0, AI-pattern 0, repetition 5-22 (advisory only; says nothing about accuracy).
metadata_template.py: 44 pages, templated_ratio 0.0, site_risk low, no shared CTA, brand-suffix-in-description on 8 pages.

## Findings, by priority

### 1. Critical: apparently synthetic images, some naming projects not in the inventory
(Visual judgement; confirm provenance with owner. Breaks the CLAUDE.md zero-AI rule.)
- /images/locations/panvel.jpg (/locations/panvel): burned-in "Aditya Hills Plotted Development", garbled road labels. No Panvel inventory is listed.
- /images/locations/bhiwadi.jpg (/locations/bhiwadi): burned-in "Bhiwadi Industrial & Logistics Park", duplicated plot numbers.
- /images/locations/jaipur.jpg, navi-mumbai.jpg: idealised renders, unlabeled. jaipur.jpg is also the image on most /insights guides, including the JDA 2026 guide.
- /insights/dholera-plots-2026-buyer-checklist: hero, "Tata fab construction" and site-visit images look generated; alt text presents them as real places.
- Same page, SIR boundary map: the Happy Greenova marker (Pipli) sits well away from the only shaded zone ("lower extract"), and alt says it shows the location within a "SIR boundary" map. The article warns about plots outside the SIR. Verify on DSIRDA TP maps before keeping it.

### 2. High: /faq auto-publishing is a scaled-content and accuracy risk
- src/lib/services/trending-faq.service.ts publishes with status PUBLISHED, reviewedBy = the bot, no human review; cron daily (vercel.json), 2 per day.
- 21 hand-written seeds, then gpt-4o-mini synthesises with no source material, indefinitely, onto one URL (about 730 a year). Checks are length, sentence count, near-duplicate and four banned phrases; no fact check.
- "Updated daily from buyer search trends" and "20 Verified Answers" are not supported: Search Console is unconnected (project memory, not rechecked live) and the visible items are curated seeds.
- FAQPage schema lists 11 questions; page shows 20.
- Fix: save as DRAFT for human approval, stop open-ended synthesis, drop the "daily"/"verified" labels. FAQ rich results are not a reason to scale this.

### 3. High: unverified absolute claims (open from 2026-12-09)
/about: "100% Verified Titles", "guarantee zero encumbrances", "reject over 65%", "250+", "50,000+". / : "250+", "8+ years". /faq: "Every plot and township ... rigorous legal due diligence". /locations/*: "Every parcel in X carries complete revenue documentation, title verification, and statutory approvals", including Panvel, Bhiwadi, Navi Mumbai with no inventory. 7 location pages still show "Verified transactional market benchmarks ... under annual statutory audit" (placeholder).

### 4. High: identity and testimonials (open)
- "Suresh Ratiwal" vs "Regd: Suresh Kumawat" (/, /about, /contact); photo file suresh-kumawat.jpg. Explain the relationship in one visible sentence.
- RERA agent no. RAJ/A/2019/983 vs CLAUDE.md "RAJ/A/2026/..."; owner to confirm.
- /testimonials/*: initials or "Verified NRI Investor", no dates, 350-405 words, "Verification Status: Fully Verified". /testimonials/remote-nri-due-diligence-panvel-naina-node describes a Panvel purchase while no Panvel inventory is listed. Owner to confirm or remove.

### 5. Medium: new articles' sourcing
- /insights/dholera-plots-2026-buyer-checklist: Desh Gujarat, NewKerala and 1acre citations link to site homepages, not the articles, so the fab, airport, rail and hospital claims cannot be checked from the page. Link exact URLs. NewKerala/1acre are weak sources for YMYL.
- /insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala: good hedging. Outlook Money confirms 644 / 106 plots, Rs 11,000 / 15,500 per sq m and the four-year gap. It places Bhojpur in Dudu tehsil. "DLC revised twice in 2026" rests on a third-party site and was not confirmed by this audit. Source image labelled AI on Outlook's page is irrelevant to the figures. Refresh when JDA issues a notice; /faq hardcodes "as of 22 December 2026".
- Byline is "Editorial Team"; no named author or legal reviewer (partly fixed).

### 6. Medium: fact contradictions
- Riyasat Heritage Extension: meta says Salagrampura-Dahar, Jaipur; image alts say Chaksu.
- Ratiwal vs Kumawat; RERA 2019 vs 2026 format.
- 6-stage protocol (/about, /contact) vs earlier 7-stage wording on testimonials (not rechecked).
- Plot cards show "100, 250 Sq. Yds" where /properties/riyasat-paradise-ii lists 7 sizes (reads as two options; low).

### 7. Medium: thin guides (open)
6 guides about 650-930 words (site-visit 681, corridor claims 649, pricing 702, RERA 755, documentation 821, essential guide 928). Word count is not a ranking factor; add first-hand examples and official links where depth is missing.

### On-page
- Good: unique titles (47-60 chars) and descriptions on all 44, one H1 each, no skipped heading levels, self-canonicals, no broken links or orphans, no img without alt.
- Seven /locations/{city} descriptions share one sentence with the city swapped (low).
- 8 descriptions repeat the brand name (low).
- ?city= and ?budget= URLs duplicate parent title/H1; canonicals handle it (per crawl summary).
- /properties/one-kishangarh: 150-750 Sq. Ft commercial units titled and described as "Plots"; confirm the unit type.
- /properties/happy-greenova-city: about 3,800 words, mostly plot lists (open).
- Image alts on property cards are only the project name; home image alt "JDA approved demarcated residential plots" asserts approval in alt text.
- Home CTA typo "Read all client story".

## 2026-12-09 findings status
Fixed: mojibake / raw ISO timestamp (none found); office address and hours now visible.
Partly fixed: authorship (editorial byline); 90-A/patta guides are sourced.
Open: absolute claims, identity/RERA mismatch, testimonials/Panvel, project approvals without verified-on dates, no-inventory location pages and placeholder, contradictions, short guides, Price on Request (keep unless owner supplies rates), Happy Greenova bloat, brand suffix.

## Not verified
RERA numbers, JDA approvals, image provenance, testimonial identities, Dholera claims, live CRON_SECRET/OPENAI_API_KEY state. No titles CSV written (caller limited outputs; no high-severity metadata defect).
