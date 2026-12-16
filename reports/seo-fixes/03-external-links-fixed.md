# 03. External links: investigation and fixes

Date: 2026-12-09. Method: every `<a>`, `<img>`, `<link>`, `<script>`, `<source>` and `<iframe>` URL was extracted from the 51 live page URLs in the Semrush export (HTML as served, no JavaScript), then each external destination was requested twice (browser user agent and a Semrush-bot user agent). 60 unique destinations were found, plus `mailto:` and `tel:` links.

## Result in one paragraph

The Semrush "Broken external links" finding (47 URLs, 153 occurrences) is **mostly the WhatsApp link**: the number reported for each page equals the number of distinct `wa.me` URLs on it (33 of the 38 pages compared match exactly; the rest differ by one). All 20 distinct `wa.me` URLs return a 302 to `api.whatsapp.com`, then HTTP 200, for a browser, for a Semrush user agent and for a HEAD request. They work for visitors. This is therefore classified as an **external crawler limitation, probable**: Semrush's raw response could not be seen, so it is not proven. All 20 links are built by one function (`generateWhatsAppUrl`, `src/lib/whatsapp.ts`), so there is one source, not 153 problems. They were **not changed**: the brief says to preserve working WhatsApp CTAs and not to remove valid links because a crawler failed on them.

Genuinely broken destinations found: **3 image URLs** (2 Webflow, 1 ImageKit; report 04) and **1 unreachable government link** (MahaRERA, fixed).

## Inventory of non-WhatsApp destinations

Source for the government and news links: `src/data/insights.ts`, `src/data/locations.ts` and `src/data/legal/*`. Source for the three image links: the `masterplan` field of three property records in MongoDB.

| Class | Destination | Pages | Browser | Bot UA | Example source pages |
|---|---|---:|---|---|---|
| BROKEN for users | `https://cdn.prod.website-files.com/67b6bb5106e0b321737746fb/6a116960ab1112b07709b114_layout....` | 1 | 403 | 403 | /properties/bhumija-green-block-a |
| BROKEN for users | `https://cdn.prod.website-files.com/67b6bb5106e0b321737746fb/6a116a8dab1112b0770a09e0_layout....` | 1 | 403 | 403 | /properties/riyasat-heritage-extension |
| BROKEN for users | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/ajmer/happy-business-park/hap...` | 1 | 400 | 400 | /properties/happy-business-park |
| OK | `https://aai.aero` | 1 | 200 | 200 | /locations/ajmer |
| OK | `https://apnakhata.rajasthan.gov.in` | 1 | 200 | 200 | /insights/understanding-property-documentation |
| OK | `https://cea.nic.in` | 1 | 200 | 200 | /insights/site-visit-inspection-framework |
| OK | `https://cidco.maharashtra.gov.in` | 2 | 200 | 200 | /locations/navi-mumbai, /locations/panvel |
| OK | `https://egazette.servantsofknowledge.in/details/in.gazette.rajasthan_extraordinary.2026-11-1...` | 2 | 200 | 200 | /insights/section-90a-land-conversion-rajasthan, /insights/types-of-jda-patta-jaipur-verification |
| OK | `https://epanjiyan.rajasthan.gov.in` | 1 | 200 | 200 | /insights/types-of-jda-patta-jaipur-verification |
| OK | `https://igrs.rajasthan.gov.in` | 1 | 200 | 200 | /insights/demystifying-land-pricing-additional-charges |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/ajmer/balaji-puram/balaji-pur...` | 1 | 200 | 200 | /properties/balaji-puram |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/ajmer/vrindavan-viihaar/vrind...` | 1 | 200 | 200 | /properties/vrindavan-viihaar |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/dholera/happy-greenova-city/h...` | 1 | 200 | 200 | /properties/happy-greenova-city |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/jaipur/neelkanth-nagar/neelka...` | 1 | 200 | 200 | /properties/neelkanth-nagar |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/jaipur/riyasat-paradise-ii/ri...` | 1 | 200 | 200 | /properties/riyasat-paradise-ii |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/kishangarh/aero-crystal/aero-...` | 1 | 200 | 200 | /properties/aero-crystal |
| OK | `https://ik.imagekit.io/ratiwaldreamestate/dreamestate/projects/kishangarh/one-kishangarh/one...` | 1 | 200 | 200 | /properties/one-kishangarh |
| OK | `https://indianexpress.com/article/business/cabinet-okays-134-km-semi-high-speed-rail-line-be...` | 1 | 200 | 200 | /locations/dholera |
| OK | `https://landrevenue.rajasthan.gov.in` | 1 | 200 | 200 | /insights/section-90a-land-conversion-rajasthan |
| OK | `https://landrevenue.rajasthan.gov.in/content/landrevenuenew/en/rajasthan-revenue-department/...` | 1 | 200 | 200 | /insights/section-90a-land-conversion-rajasthan |
| OK | `https://mahabhumi.gov.in` | 1 | 200 | 200 | /insights/understanding-property-documentation |
| OK | `https://ncrtc.in` | 1 | 200 | 200 | /locations/bhiwadi |
| OK | `https://nhai.gov.in` | 3 | 200 | 200 | /insights/evaluating-corridor-infrastructure-claims, /locations/bhiwadi, /locations/jaipur |
| OK | `https://rera.rajasthan.gov.in` | 2 | 200 | 200 | /disclaimer, /insights/rera-fundamentals-for-plot-buyers |
| OK | `https://transport.rajasthan.gov.in/jmrc` | 1 | 200 | 200 | /locations/jaipur |
| OK | `https://urban.rajasthan.gov.in` | 2 | 200 | 200 | /insights/section-90a-land-conversion-rajasthan, /insights/types-of-jda-patta-jaipur-verification |
| OK | `https://urban.rajasthan.gov.in/content/raj/udh/jda-jaipur/en/home.html` | 2 | 200 | 200 | /insights/essential-guide-plot-buying, /insights/types-of-jda-patta-jaipur-verification |
| OK | `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113888.16738914619!2d75.72051792942468...` | 1 | 200 | 200 | /contact |
| OK | `https://www.google.com/maps/search/?api=1&query=Jaipur%2C%20Rajasthan%2C%20India` | 1 | 200 | 200 | /contact |
| OK | `https://www.google.com/maps/search/?api=1&query=Navi%20Mumbai%2C%20Maharashtra%2C%20India` | 1 | 200 | 200 | /contact |
| OK | `https://www.patrika.com/jaipur-news/rajasthan-land-conversion-rules-from-november-2-instant-...` | 1 | 200 | 200 | /insights/section-90a-land-conversion-rajasthan |
| TLS chain (host side) | `https://igrmaharashtra.gov.in` | 1 | no response | no response | /insights/demystifying-land-pricing-additional-charges |
| TLS chain (host side) | `https://jda.urban.rajasthan.gov.in` | 1 | no response | no response | /locations/jaipur |
| TLS chain (host side) | `https://mmrda.maharashtra.gov.in` | 2 | no response | no response | /insights/evaluating-corridor-infrastructure-claims, /locations/navi-mumbai |
| TLS chain (host side) | `https://mohua.gov.in` | 1 | no response | no response | /insights/essential-guide-plot-buying |
| TLS chain (host side) | `https://msrdc.in` | 1 | no response | no response | /locations/navi-mumbai |
| TLS chain (host side) | `https://nicdc.in` | 1 | no response | no response | /locations/bhiwadi |
| bot-only block | `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2233516&lang=1&reg=3` | 1 | 200 | 403 | /locations/dholera |
| bot-only block | `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284609&lang=2&reg=48` | 1 | 200 | 403 | /locations/dholera |
| unreachable from here | `https://maharera.mahaonline.gov.in` | 1 | no response | no response | /insights/rera-fundamentals-for-plot-buyers |

Class meanings: **OK** = 200 for both agents. **bot-only block** = 200 for a browser, 403 for the bot (`pib.gov.in`, two press releases): crawler restriction, not fixed on purpose. **TLS chain (host side)** = the government host fails certificate verification in Python's trust store but answers with `curl -k` (their certificate chain is incomplete); browsers that fetch missing intermediates normally open them; not fixed. **unreachable from here** = no response from this network. **BROKEN for users** = 403 or 400 for everybody.

## Changes made

| Item | Files | Fix |
|---|---|---|
| MahaRERA link | `src/data/insights.ts` (3 places), `src/data/legal/disclaimerData.ts` (1 place) | `maharera.mahaonline.gov.in` timed out from this network and the sources disagree about its status; replaced with the main official site `https://maharera.maharashtra.gov.in`, which responds (HTTP 403 to a scripted request, i.e. alive and bot-protected). One-line text change, same purpose. |
| Footer "Sitemap" link | `src/components/layout/Footer.tsx` | A Next `<Link>` to `/sitemap.xml` caused a **404 prefetch request on every page** (`/sitemap.xml?_rsc=...`) and a console error. Replaced with a plain `<a>`. Confirmed on the live site, gone in the local build. |
| Founder email case | `src/config/site.ts`, `src/components/home/DigitalVisitingCard.tsx` | `Sureshkumawat6917@...` to the official lowercase address (one `mailto:` on one page). |
| WhatsApp prefilled text | `src/data/insights.ts` | The unescaped apostrophe in "my plot's 90-A documents" is now percent-encoded so the URL is strictly valid. |
| Masterplan file link | `src/components/property/detail/PropertyMasterplan.tsx` | Cross-origin file links now open with `target="_blank" rel="noopener noreferrer"` and no misleading `download` attribute; label shows the real file type. See report 04 for the image failures. |

## Not changed, with reasons

- **20 WhatsApp URLs:** work for users; probable Semrush limitation (above).
- **`pib.gov.in` (2 links):** 403 only to automated requests.
- **6 government hosts with certificate-chain errors** (`mmrda.maharashtra.gov.in`, `nicdc.in`, `msrdc.in`, `jda.urban.rajasthan.gov.in`, `igrmaharashtra.gov.in`, `mohua.gov.in` behaves as a redirect): these are the official sites; replacing them would be wrong. They work in normal browsers; a link checker may flag them.
- **`egazette.servantsofknowledge.in`:** returns 200; it is a third-party archive of a Rajasthan gazette PDF, so confirm it is the source the owner wants to cite (see manual actions).
- **Social links:** the three social URLs now render in the footer; their destinations were not requested because social sites return generic 200 for any handle. The owner confirmed the profiles belong to the business.

## Acceptance check

| Criterion | Status |
|---|---|
| Every reported destination checked | Yes, 60 unique destinations plus `mailto:` and `tel:` |
| Shared root causes fixed centrally | Footer prefetch fixed; WhatsApp source identified (no change by decision) |
| No confirmed broken links remain where a safe fix exists | MahaRERA fixed; the three image URLs need a database change (script prepared, not applied) |
| Unavoidable external failures documented | Yes |
