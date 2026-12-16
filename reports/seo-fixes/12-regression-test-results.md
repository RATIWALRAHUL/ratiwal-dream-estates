# 12. Regression test results

Date: 2026-12-09. Environment: Windows, Node, Next.js 16.3.0, production build served locally on port 3100 against the database in `.env.local`. Nothing was submitted to a form, no lead was created and no email was sent.

## Code quality

| Check | Result |
|---|---|
| `npx tsc --noEmit` | **Pass** (no errors) |
| `npm run build` | **Pass**, five times; the final build generated all 94 static pages |
| ESLint on every file I changed or added | **Pass for new errors.** Remaining output is 3 unused-import warnings in files that had them before (`Sparkles`, `Compass`). One error I introduced (setState in an effect) was fixed |
| `npm run lint` on the whole repository | **Fails with 952 problems (490 errors, 462 warnings), pre-existing** (mostly `no-explicit-any` in files I did not touch). Not fixed: outside this task's scope |
| Existing `npm run test:*` scripts | **Not run.** They connect to the database in `.env.local`, which is the production database, and several create or modify records. Running them would risk production data |

## SEO checks (41 sitemap URLs, local build)

| Check | Result |
|---|---|
| Status 200 | 41 of 41 |
| Canonical equals own URL | 41 of 41 |
| Title and meta description present | 41 of 41 |
| Duplicate titles | 0 |
| Exactly one H1 | 41 of 41 |
| noindex on a sitemap page | 0 |
| Unknown route | 404, `noindex`, title "Page not found" |
| robots.txt, sitemap.xml | 200; sitemap lists 41 URLs |
| JSON-LD parses | Yes on all pages sampled |
| Organization schema | Address, 7 days, 8 `areaServed` entries, `contactPoint`, no `priceRange`, no duplicate `sameAs` |

## Browser tests (Chromium, 18 pages x 5 widths = 90 runs)

Pages: home, properties, 4 location pages, 5 project pages, contact, about, 2 guides, testimonials and one case study, privacy policy. Widths 360, 390, 768, 1024, 1440.

| Check | Result |
|---|---|
| HTTP status | 90 of 90 = 200 |
| Horizontal overflow | **0** |
| Uncaught page errors | **0** (including the home page, where the live site throws one) |
| H1 count / visible | 1 each; opacity 1 |
| Broken images displayed | 0 |
| `target="_blank"` without `noopener` | 0 |
| Console messages | Only the Vercel script (localhost-only, 180 messages) and the 3 layout-image requests (403 / 400) on 3 pages |

## Functional checks

| Flow | Result |
|---|---|
| Property listing | `/properties` lists 10 projects |
| City filter URL | `/properties?city=Ajmer` loads, shows the full list, canonical to `/properties` (existing behaviour, unchanged) |
| Property detail pages | 10 of 10 return 200 (5 tested in browser at all widths) |
| Hero slider | Slide 1 shows the new Happy Business Park image (loaded, 2560 px source); the next control advances |
| Masterplan block | Failing layouts show the fallback message with no broken image or dead link (3 pages); a working layout shows the image, "View full layout" and the enlarge modal, which opens and closes |
| Mobile navigation | Opens, navigates to `/properties`, "Home" dot appears after mount, no errors |
| Contact page | 2 forms render, honeypot present, address and map embed shown. **Submission not tested** (would create a real lead) |
| WhatsApp links | 20 distinct URLs all HTTP 200 (302 then 200); click fires one `whatsapp_click` event |
| Phone link | Click fires one `phone_click` event |
| Site-visit booking flow | Form renders; **submission not tested** |
| Admin dashboard, authentication | **Not tested** (no credentials, out of scope; no dashboard code was changed apart from a text preview component and default values) |
| Search (homepage search bar) | Not tested beyond rendering |

## Blockers and limits

- The project's own test scripts could not be used safely (shared production database).
- No staging database or test credentials are available.
- Form success events (`property_inquiry_submit`, `contact_form_submit`, `site_visit_request`) are type-checked but were not triggered; test them with a test number and email after deployment.
- Lighthouse is not installed here; a repeatable Lighthouse comparison was not possible.
- A Semrush re-crawl of localhost is impossible.

## Overall

No regression found in the paths tested. Everything not listed above was neither tested nor changed.
