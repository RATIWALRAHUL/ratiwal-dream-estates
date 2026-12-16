# 03. Review of the existing policies, forms and payment flows

Date: 2026-12-09. Reviewer: Claude Code (a technical review, **not legal advice**). Sources: `src/data/legal/*.ts`, the form components, the API routes and the payment code. Statements about law are flagged for counsel; none is asserted as correct.

## What was reviewed

| Area | Files |
|---|---|
| Terms of Service (19 clauses) | `src/data/legal/termsOfServiceData.ts` |
| RERA & Legal Disclaimer (16 clauses) | `src/data/legal/disclaimerData.ts` |
| Privacy Policy (17 clauses) | `src/data/legal/privacyPolicyData.ts` |
| Enquiry form | `src/components/forms/EnquiryForm.tsx`, `src/app/api/enquiries/route.ts`, `src/lib/validations/lead.ts` |
| Site-visit forms | `src/components/forms/SiteVisitForm.tsx`, `src/components/property/detail/EmbeddedSiteVisit.tsx`, `src/app/api/site-visits/requests/route.ts` |
| Newsletter | footer form, `src/lib/newsletter-consent.ts` |
| Chat assistant (captures leads) | `src/components/chat/ChatWidget.tsx`, `src/lib/ai/chatbot-tools.ts` |
| Payments and bookings | `src/components/payments/PublicPaymentPortal.tsx`, `src/app/payments/pay/[token]`, `src/lib/services/{booking,payment-*,refund,deal}.service.ts`, `src/lib/payments/razorpay.ts`, models `Booking`, `PaymentTransaction`, `PaymentReceipt`, `RefundRequest`, `PaymentRefund`, `PaymentDispute` |

## Findings

### Policies (published text)

| # | Finding | Where | Risk | Status in proposal |
|---|---|---|---|---|
| P1 | Browsing treated as agreement | Terms 01 and summary | Browsewrap; overbroad | Replaced (doc 04 sec. 3) |
| P2 | Browsing/access treated as consent to data processing | Privacy 01 | DPDP-style consent should follow a clear action and a stated purpose | Replaced |
| P3 | Browsing treated as "explicit acknowledgement" | Disclaimer 15 | Overbroad | Replaced |
| P4 | WhatsApp click treated as "explicit consent" to send materials | Privacy 05 | Scope unclear | Limited to materials requested; no promotional messages |
| P5 | Absolute liability exclusions | Terms 14, Disclaimer 14, Disclaimer 01 | May be unenforceable against consumers; conflicts with statutory duties | Qualified, non-excludable liability preserved |
| P6 | One-sided indemnity | Terms 15 | Unfair-term risk | Qualified; counsel to decide whether to keep |
| P7 | Exclusive Jaipur jurisdiction | Terms 18 | Cannot override statutory jurisdiction (RERA authority, consumer commissions) | Narrowed |
| P8 | Amendments by sole discretion, effective at once, acceptance by continued use | Terms 17, Privacy 16 | Weak notice | Replaced by "material changes communicated where legally required" |
| P9 | No statement that an enquiry does not create an allotment, agreement or transfer | Terms | Enquiry could be misread as a booking | Added (draft clause 4); also shown on forms |
| P10 | No statement on brokerage, consultancy charges or refunds | Terms 19 callout says terms "are established via formal mandate agreements" | The Terms promise nothing; the draft policy adds commitments | Draft policy added behind an approval gate |
| P11 | RERA agent/advertisement disclosure duties not mentioned | Terms | Advertisement disclosures sit with each project page and ad | Clause added; actual page content is a separate duty (item A8 in doc 08) |
| P12 | Statutory claim "sub-500 sq. metre plots exempt under Section 3(2) of RERA" | Disclaimer 03 | Possible misstatement of a threshold or a state rule | **Not changed; flagged for counsel** |
| P13 | Terms say the firm "does not collect property purchase consideration" | Terms 07 | Conflicts with what the software can do (below) | **Cannot be fixed by editing text; owner to state actual practice** |
| P14 | Privacy policy states "regular vulnerability audits" and encryption measures | Privacy 12 | Factual claims about practice | Not changed; owner to confirm they are true |
| P15 | Privacy 17 and Terms 19: statutory review notices say final wording is subject to validation by counsel | Both | Admission on a live page that text is unreviewed | Not changed |
| P16 | Privacy policy names the grievance contact but gives no officer name | Privacy 17 | DPDP-style grievance officer detail may be expected | Counsel/owner |
| P17 | Cookie statement describes essential and analytics cookies; the site uses Vercel Analytics (cookieless) and, if enabled later, GA4 | Privacy 07 | Statement must match reality once GA4 is on | Revisit when a GA4 ID is set |

### Forms and consent

| # | Finding | Evidence | Risk | Status |
|---|---|---|---|---|
| F1 | **No consent or policy text on the enquiry form or either site-visit form** | No "privacy", "terms", "consent" or "agree" wording in `EnquiryForm.tsx`, `SiteVisitForm.tsx`, `EmbeddedSiteVisit.tsx` | No notice at the point of collection | **Fixed locally:** `FormPolicyNotice` above each submit button with links to Privacy Policy and Terms |
| F2 | **Consent recorded as granted although nothing was displayed** | `consentGranted` defaults to `true` in `validations/lead.ts` and in both API routes; text version "1.0.0" recorded; purposes `INQUIRY_PROCESSING` and `SITE_VISIT_SCHEDULING` | The consent record does not match what the user saw | **Partly fixed:** a notice is now shown and the recorded version is 1.1.0; the server default was left so submissions are not blocked. Whether a tick-box is required is a question for counsel |
| F3 | Chat assistant creates leads with `consentGranted: true`, purpose `PROPERTY_ENQUIRY`; no notice in the chat | `chatbot-tools.ts`; `ChatWidget.tsx` | Same as F1 | **Fixed locally:** notice added below the chat input |
| F4 | Newsletter: tick-box text exists and is stored as the consent record; double opt-in; no link to the Privacy Policy | `newsletter-consent.ts`, footer | Missing link only | **Fixed locally:** Privacy Policy link added |
| F5 | No marketing messages are sent automatically to enquiry leads, in code | No call from the enquiry, site-visit or chat code to the newsletter | Staff may still market manually | Owner to confirm (A6 in doc 08) |
| F6 | Enquiry form requires email "for instant email acknowledgement" | `validations/lead.ts` | Data minimisation question | Counsel |
| F7 | Honeypot and rate limits exist | `enquiries/route.ts` | None | Fine |

### Payment and booking flows

| # | Finding | Evidence | Risk | Status |
|---|---|---|---|---|
| B1 | **The system can collect payments in the firm's name** | Razorpay checkout (`PublicPaymentPortal.tsx`, `razorpay.ts`), payment plans and installments, manual payment submissions, official receipts "issued by Ratiwal Dream Estates" | Conflicts with Terms 07 ("does not collect property purchase consideration") and the draft policy ("must not receive or hold purchase consideration unless lawfully authorized") | **Unresolved: owner must state actual use** |
| B2 | Receipt text says the receipt "does not constitute a Tax Invoice or a legal title deed. Final conveyance is subject to... full payment of all dues" | `PaymentReceipt.ts` default `disclaimerText` | Implies dues toward the property price | Owner/counsel |
| B3 | Public payment page shows amount, "Purchasing Entity" and channel but **not the payee, the purpose, or any refund or cancellation terms** | `PublicPaymentPortal.tsx` | The draft policy requires payee, purpose, refund terms to be communicated before payment | Links added (Terms, Privacy; booking policy when approved). **Showing payee, purpose and refund terms needs business information and a code change** |
| B4 | Page claimed "RBI & PCI-DSS Compliant" | `PublicPaymentPortal.tsx` | Unsupported compliance claim | **Removed** |
| B5 | Refund, dispute and receipt-void workflows exist in code | `refund.service.ts`, `PaymentDispute`, `RefundRequest` | The policy says refund rules depend on agreements; the code has its own refund reason codes and amounts | Counsel/owner to reconcile with the policy |
| B6 | Gateway mode (test or live) is stored in the database; no Razorpay keys are in the local `.env.local` | `PaymentTransaction.ts` (default `test`), `.env.local` | Cannot tell from the repository whether live collection is happening | Owner to confirm (A2 in doc 08) |
| B7 | Customer portal has bookings, payments, receipts, refunds pages behind login | `src/app/portal/*` | Terms do not mention the portal's payment features | Counsel/owner |

### RERA and project advertisement disclosures (task 8)

- Project pages show a "RERA registered: <number>" line. The numbers were **not verified on the RERA portal** in this review (several third-party portals disagree on project facts; Bhumija Green's layout map shows a different number from the page; see `reports/seo-fixes/04-images-fixed.md`).
- Advertisement disclosures are a duty attached to each project page, brochure and other advertisement. They are **separate** from the Terms and cannot be satisfied by a clause. The proposed Terms and Disclaimer say so; they do not list the required items because that needs counsel for each project and channel.

## What this review did not do

Test forms by submitting them, test the payment flow, read the database, check live gateway settings, or verify any statute. No legal conclusion is offered.
