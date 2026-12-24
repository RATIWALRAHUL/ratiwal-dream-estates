# Visual and mobile findings (2026-12-23)

Viewports: 390x844 (mobile) and 1920x1080 (desktop). Pages: /, /properties, /faq, /locations/jaipur, /contact. Screenshots: ../raw/screenshots/. Non-GET requests were blocked; no forms submitted.

## Findings

- **High** (all pages; home_mobile-atf.png, home_mobile-end-banner.png): Cookie banner covers 145px of 844 (17%) on mobile until dismissed: hides home price filter and Search, /properties filter tabs, and the floating WhatsApp button (also hidden on desktop). At the end of home scroll the footer legal row stays behind it (no bottom padding). Fix: Make it shorter on mobile, lift the WhatsApp button above it, add body bottom padding equal to banner height while visible.
- **Medium** (home hero): Hero slide dots are 8x8px (active 24x8), below the WCAG 2.5.8 24px size (dot spacing about 16px, so the spacing exception likely does not apply). Fix: Give each dot a 24px or larger hit area.
- **Medium** (contact, jaipur, footer): Text links 16px tall: phone, email and Google Maps links on /contact; inline section links on /locations/jaipur. Footer links are 20px tall; card titles 22px. Menu toggle and save hearts are 38px, header Enquire 86x30. The 24px minimum may be met by spacing for some; all are under the 44-48px guideline. Fix: Add vertical padding to these links; enlarge toggle and Enquire to 44px.
- **Medium** (/): Home H1 is a typewriter over city names: captures show it truncated ('Ajme.', 'Kisha...'). Server HTML H1 says Jaipur. Visitors and renderers can see a partial or differing city. Fix: Consider a static H1; animate a non-heading line if wanted.
- **Medium** (footer, /contact): Two different emails are published: ratiwaldreamrealty@gmail.com (contact) and sureshkumawat6917@gmail.com (footer and contact office blocks). Project rule requires the former only. Fix: Use one email everywhere after owner confirmation.
- **Medium** (/ hero, /locations/jaipur hero): Hero slides and the Jaipur city image look like synthetic renders (visual judgement only, not verified). Project policy forbids AI imagery. Fix: Owner to confirm the source of each image.
- **Low** (/properties, /contact): On mobile first screen: /properties shows no listing and /contact shows only the phone card (no WhatsApp/form action besides header Enquire); large headings push content down. Fix: Tighten hero spacing; move trust tiles below the listings.
- **Low** (all pages): Many text elements under 12px on mobile (16-27 per page). Fix: Raise meaningful text to 12px or more.
- **Low** (navigation): /faq is not in the desktop nav or mobile menu (footer and in-page links only). Fix: Add if FAQ is meant to be a main page.

## Passed

- All 10 page/viewport loads returned 200; no broken images, HTTP errors or page errors seen; no img missing alt attribute.
- No horizontal scroll (scrollWidth 390 on all mobile pages).
- No navbar collision with breadcrumbs or H1 at top of any page.
- No lead modal or dialog appeared during about 20s plus scroll (exit intent not tested).
- Mobile menu opens and is usable; home primary CTAs are above the fold.

## Not checked

Laptop and tablet widths, layout-shift measurement, accessibility tree, exit-intent popup, real devices. Tap-target counts include off-screen drawer and hidden native selects, so treat raw counts as upper bounds.
