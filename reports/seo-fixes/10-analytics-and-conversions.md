# 10. Analytics and conversions

Date: 2026-12-09.

## What existed (Observed)

| Question | Answer |
|---|---|
| GA4, GTM, Meta Pixel installed? | **No.** No `gtag`, GTM, GA ID or pixel anywhere in `src` |
| Any analytics? | `@vercel/analytics` page views only (`<Analytics />` in `src/app/layout.tsx`) |
| Conversion events? | None |
| Consent banner? | None |
| Search Console | Real exports exist (report 02); the in-app integration is `NOT_CONFIGURED` |
| Duplicate scripts | None |

## What was implemented

All of it is local and not deployed.

| Piece | File | Behaviour |
|---|---|---|
| Event helper | `src/lib/analytics.ts` (new) | `trackEvent(name, props)` sends to Vercel Analytics (cookieless) and, only if GA4 has loaded, to `gtag`. Fixed event names: `property_inquiry_submit`, `contact_form_submit`, `site_visit_request`, `whatsapp_click`, `phone_click`. Never throws. Properties are limited to non-personal values (page type, property slug). |
| Click tracking | `src/components/analytics/ConversionTracker.tsx` (new), mounted once in `src/app/layout.tsx` | One document-level click listener. Any link to `wa.me` / `api.whatsapp.com` fires `whatsapp_click`; any `tel:` link fires `phone_click`. Covers header, footer, floating button, property cards and detail pages without editing each component. One listener means no double counting. |
| Form events | `src/components/forms/EnquiryForm.tsx`, `SiteVisitForm.tsx` | Fire **only after the server returns success**: `property_inquiry_submit` (when the form has a property slug) or `contact_form_submit`; `site_visit_request` for the visit form. No name, phone, email or message is sent. |
| Optional GA4 | `src/components/analytics/GoogleAnalytics.tsx` (new) | Loads only if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set and matches `G-XXXXXXXX`. **No ID is built in.** Consent Mode defaults to every storage type denied and `anonymize_ip` on, so GA4 sets no cookies until a consent banner grants `analytics_storage`. That banner does not exist yet. |

## Verified (local production build, real browser)

| Test | Result |
|---|---|
| Click a `wa.me` link on the home page | Exactly one event queued: `["event",{"name":"whatsapp_click","data":{"page_type":"home"}}]` |
| Click a `tel:` link | Exactly one event: `phone_click`, `page_type: home` |
| Form success events | **Not exercised.** Submitting a form creates a real lead and sends real emails, which the brief forbids. The wiring is type-checked and sits after the success check; verify with a test number and email after deployment. |
| GA4 off by default | Yes: no `googletagmanager` request in the local build (no ID set) |
| Events carry personal data | No: properties are `page_type` and `property` (slug) only |

## Still needed (manual)

1. Create a GA4 property, set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel, and add a consent banner that grants `analytics_storage` (without it GA4 stays in cookieless mode and will under-count). The legal text on the site was not reviewed for this.
2. Custom events on Vercel Analytics depend on the Vercel plan; check they appear in the dashboard after deployment.
3. Capture campaign parameters: the lead API accepts `utm` fields but the forms do not send them (report 08 of the audit set). Not changed: it touches the lead payload and CRM.
4. Facebook Pixel: not added (needs a Pixel ID and consent).
