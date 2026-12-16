# 13. Remaining manual actions

Date: 2026-12-09. Nothing below was done by me. Items marked **authorisation** change live data or settings.

## Needs your decision or approval first

| # | Action | Why | Command / where |
|---|---|---|---|
| 1 | **Review, commit, push and deploy** the local changes (list in report 14) | The brief forbids committing, pushing or deploying without explicit authorisation | `git status`; nothing is committed in this pass |
| 2 | **Apply the masterplan fix** for Bhumija Green and Riyasat Heritage Extension (authorisation) | Their layout images are on a blocked Webflow CDN (403 for everyone) | Dry run: `npx tsx --env-file=.env.local --conditions=react-server scripts/fix-masterplan-urls.ts`; apply with `--apply`. Edits two records in the database named in `.env.local`. Resolve item 4 first for Bhumija |
| 3 | **Supply the real Happy Business Park layout map** (under 25 MP) | The ImageKit copy is 33 MP (rejected, HTTP 400) and the local "layout" file is a 3D gate render, not a layout | Upload to ImageKit under `/dreamestate/projects/ajmer/happy-business-park/`; fix the gallery alt text that calls the gate image a "Master Layout Plan" |
| 4 | **Confirm Bhumija Green Block A's registration and location** | The layout map says Nindar, RERA `RAJ/P/2025/4536`; the page says Sikar Road, `RAJ/P/2025/4362` | Rajasthan RERA portal |

## Account and settings work

| # | Action | Notes |
|---|---|---|
| 5 | Connect Search Console to the app | Service account + `GSC_PROPERTY` in Vercel (report 02 of the audit set). Exports already analysed |
| 6 | Create GA4, set `NEXT_PUBLIC_GA_MEASUREMENT_ID`, add a consent banner | See report 10 |
| 7 | Google Business Profile: set the profile's **website** to `https://www.ratiwaldreamestates.com/`, confirm the address `Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station), Jaipur 302020`, hours Mon-Sun 10:00-19:00 (only if the office is staffed), category, and send me the Maps share link | The SEO Optimizer report found no profile linked to the website, although the owner says one exists |
| 8 | Check Vercel environment variable `NEXT_PUBLIC_BUSINESS_EMAIL` (**updated 2026-12-09**) | The owner changed the official business email to `ratiwaldreamrealty@gmail.com` and the code default now matches. If Vercel still has this variable set to the old address it overrides the code. Also confirm `RESEND_REPLY_TO` and `OWNER_ALERT_EMAIL` |
| 9 | Email authentication (DNS, **needs your permission**) | Findings: DKIM exists (`resend._domainkey`), SPF exists on the `send.` subdomain (Resend), **no DMARC**, no root-domain SPF or MX. The app sends from `info@ratiwaldreamestates.com` through Resend. Recommended: add `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:<owner mailbox>` and monitor first. Do **not** add a root SPF unless mail is also sent from the root domain through another provider |
| 10 | Re-run the Semrush crawl after deployment | The supplied crawl was **incomplete (18 of 43 pages)**; the numbers cannot be treated as final until a full crawl completes |

## Business information to confirm (carried over from the audit)

RERA agent number (`RAJ/A/2019/983` on the site vs the `RAJ/A/2026/...` format), project RERA numbers on the portal, whether the Jaipur office is staffed daily, evidence for "100% verified", "250+ families", "50,000+ sq yds", testimonial consent, and whether the Bhiwadi, Navi Mumbai and Panvel pages should show projects (details needed).

## Off-page work (cannot be done in code)

White-hat link building plan, in order of effort and safety. No spam, purchased or fake links.

1. Claim and complete the Google Business Profile; link back to the site.
2. Verified directory listings only where the business is real and NAP matches: RERA agent listing, Justdial, Sulekha, IndiaMART, Housing.com and 99acres agent profiles (the projects already appear on portals under developer names).
3. Local business and real-estate bodies in Jaipur (membership pages that link to members).
4. Developer partners (Riyasat, Happy Group, Bhumija): ask for a "sales partner" mention linking to the matching project page.
5. Useful guides that others cite: the 90-A and JDA patta guides already earn impressions; offer them to legal and property blogs, with a named reviewer first.
6. Local press: new project launches, with owner-approved facts.
7. Link the three social profiles and create X and LinkedIn pages only if the business wants them (the SEO Optimizer report flagged their absence).

## Optional

- Serve **410 Gone** instead of 404 for the four retired project URLs that still get impressions (`/properties/royal-palms-township-ajmer-road-jaipur`, `/ring-road-logistics-commercial-hub-jaipur`, `/dmic-industrial-commercial-logistics-bhiwadi`, `/aerotropolis-prime-plotted-node-navi-mumbai`). Do not redirect them to unrelated pages.
- A real MahaRERA/RERA verification link for each project once the owner supplies numbers.
