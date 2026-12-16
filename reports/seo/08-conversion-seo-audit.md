# 08. Conversion SEO audit

Date: 2026-12-09. Method: code inspection and live page reads only. **No form was submitted, no lead created, no notification triggered.**

## What exists

| Conversion path | Where | Evidence | Label |
|---|---|---|---|
| Enquiry form | `src/components/forms/EnquiryForm.tsx` posts to `POST /api/enquiries`. Server checks a honeypot, rate limits per IP, normalised phone and normalised email, validates email, generates a reference number, and emails the owner | `src/app/api/enquiries/route.ts` header comments | Observed |
| Site-visit form | `SiteVisitForm.tsx`; the site-visit request now emails the owner (git history: "notifications: email the owner about new site-visit requests") | code | Observed |
| Newsletter | `NewsletterActionForm.tsx`: double opt-in, one response for every address, no stored IP | git history | Observed |
| Chatbot | `ChatWidget.tsx` with lead-capture tools in `src/lib/ai/chatbot-tools.ts` (checks an existing recent lead, registers an inquiry with a reference ID) | code | Observed |
| WhatsApp | Floating button (`FloatingWhatsAppButton.tsx`), header, mobile navigation, footer, contact page, property cards, property detail action bar, sticky enquiry, location and insight CTAs; 9 `wa.me` links on the homepage | code, crawl | Observed |
| Phone | `tel:` links in header, footer, contact hero and direct bar, legal card, advisor sections | code | Observed |
| Property detail CTAs | `PropertyEnquiry.tsx`, `StickyPropertyInquiry.tsx`, `MobilePropertyActionBar.tsx`, `PropertyFinalCTA.tsx` | code | Observed |
| Blog-to-property links | Insight pages have a final CTA (`InsightFinalCTA.tsx`) and related guides; links from guides to specific project pages were not audited in detail | code | Observed (partial) |

## Tracking: what is missing

| Question | Answer | Evidence | Label |
|---|---|---|---|
| GA4 or equivalent installed? | **No.** No `gtag`, GTM, GA measurement ID, Meta pixel or other analytics script in `src` | grep | Observed |
| Analytics at all? | Only `@vercel/analytics` (page views, mounted in `src/app/layout.tsx`) | layout.tsx | Observed |
| Custom conversion events (`track(...)`)? | **None found** | grep | Observed |
| Campaign parameters captured? | The server lead service and validation accept `utm` fields, but the enquiry and site-visit forms do not appear to send them | `lead.service.ts`, form code | Observed |
| Landing-page attribution in CRM? | Not confirmed; the leads dashboard references utm fields | `LeadDetailView.tsx` | Observed (partial) |

Consequence: today there is no way to see which pages, keywords or channels produce enquiries, and Search Console cannot be joined to leads.

## Recommended events (audit only, not implemented)

Names are suggestions; keep them short and consistent. Fire only after the action succeeds, never with personal data in event properties (no name, phone or email).

| Event | Trigger | Properties |
|---|---|---|
| `property_inquiry_submit` | Property enquiry form returns success | property slug, city, form location |
| `site_visit_request` | Site-visit form success | property slug or location, source page |
| `contact_form_submit` | Contact page form success | source page |
| `whatsapp_click` | Click on any `wa.me` link | placement (floating, header, property card, detail bar), page type |
| `phone_click` | Click on any `tel:` link | placement, page type |
| `chat_lead_created` | Chatbot registers an inquiry | page type |
| `newsletter_confirmed` | Double opt-in confirmed | none |

Implementation options (decision for the owner): Vercel Analytics custom events (already installed; custom events depend on the Vercel plan), or GA4 loaded with the user's consent, which also supplies data to Search Console's Google Analytics integration. Whatever is chosen, add UTM and landing-page capture to the form payload so the CRM records the source of each lead. Check the notice the site shows about analytics and consent; this audit did not review the legal text.

## Usability findings (Playwright, mobile and desktop)

| Finding | Evidence | Label |
|---|---|---|
| Chatbot button covers the Location dropdown (home search bar) and the end of the search input (`/properties`) on mobile | screenshots | Observed |
| Primary CTAs are above the fold on `/`, `/properties` and `/locations/jaipur` | screenshots | Observed |
| 23 to 32 tap targets per page are under 24 x 24 px (footer, mega-menu, breadcrumbs, some text links); an upper bound | DOM probe | Observed |
| Newsletter email input has only a placeholder, no label | agent-readiness audit | Observed |
| Contact page claims "Average response: Under 15 mins" and "Under 2-Hour Response" with no evidence | live page | Observed |
| `/investment` calculator links to `/contact?budget=..&location=..` (a parameter URL with the same title as `/contact`). It is a working prefill feature; canonical is correct | code | Observed |
| Every plot is "Price on Request" on catalogue cards while project pages show an indicative price table; SXO analysis rates a price-comparing visitor poorly (persona score 39/100) | live pages | Observed; persona scores are estimates |

## Not tested

Form submission, email delivery, WhatsApp pre-filled messages, call tracking, chatbot behaviour, form error states on mobile, and spam rates. These need a controlled test with a test number and email, which was not authorised.
