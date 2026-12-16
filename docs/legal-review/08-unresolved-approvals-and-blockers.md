# 08. Unresolved legal and business approvals, and remaining blockers

Date: 2026-12-09. **Until these are closed, the revised Terms, Disclaimer, Privacy Policy and the Booking, Brokerage & Refund Policy stay switched off** (`NEXT_PUBLIC_LEGAL_REVISION_APPROVED` and `NEXT_PUBLIC_BOOKING_POLICY_APPROVED` unset). Nothing here was invented: every item is a fact or approval only the owner or qualified Indian legal counsel can supply.

## A. Business facts the owner must confirm (nothing was assumed)

| # | Question | Why it matters | Blocks |
|---|---|---|---|
| A1 | **Answered 2026-12-09:** no brokerage, consultancy or site-visit fee is charged to customers. **Still open:** does the firm receive any commission or remuneration from developers or landowners? If yes, how is it disclosed? | The Terms now say customers are not charged; a developer-paid commission, if any, is a separate transparency question | Terms clause on fees; counsel review |
| A2 | **Answered 2026-12-09:** no payment is taken through the website. **Still open:** the codebase still contains Razorpay payment links, receipts and refund tools. Confirm they are not used and that no Razorpay keys are set in the hosting environment, or tell me to disable them. | A public payment page that exists but is "not used" is a risk and contradicts the Terms | Payment page; C2 |
| A3 | **Answered 2026-12-09:** no money is taken for these services, so there is no fee refund. Refunds of anything paid to a developer or landowner follow that party's agreement. **Still open:** counsel to confirm the wording and whether the policy's refund clauses should stay as general protection | Policy clauses 4 and 6 | Booking policy |
| A4 | What is the "designated contact channel" for cancelling a consultation or site visit (phone, WhatsApp, email)? | Policy clause 5 | Booking policy |
| A5 | What is the legal entity and registered or authorised business address? Who holds the RERA agent registration, and what is the correct number (`RAJ/A/2019/983` on the site vs the `RAJ/A/2026/...` format in project notes)? | The supplied draft marks both entity and address "to be verified before publication" | All documents; footer |
| A6 | Does anyone send promotional messages (WhatsApp, email, calls) to people who only submitted an enquiry or booked a visit? Only to those who opted in? | The proposed Terms/Privacy/form notice say an enquiry does not authorise marketing | Terms 20; Privacy 09; form notice |
| A7 | **Answered 2026-12-09:** no site-visit fee. **Still open:** is transport provided free? | Policy clause 2 | Booking policy |
| A8 | Is each project's RERA number correct on the RERA portal, and what advertisement disclosures does each project and channel carry? | Advertisement disclosure is a separate duty from the Terms | Project pages; ads |
| A9 | Are these Privacy Policy statements true: encryption in transit, restricted access controls, "regular vulnerability audits", periodic purging or anonymising of inactive prospect records, deleting minors' data? | Statements of practice | Privacy |
| A10 | Who is the grievance or privacy officer, and what response time will you commit to? | Privacy 17 names a desk only | Privacy |
| A11 | **Resolved 2026-12-09:** the official business email is `ratiwaldreamrealty@gmail.com` everywhere (site, schema, legal documents, CLAUDE.md). Check that the hosting variable `NEXT_PUBLIC_BUSINESS_EMAIL` is unset or equal to it, because the variable overrides the default in the code. | Consistency of contact details | none |
| A12 | Document name: "Terms of Service" (published) or "Terms & Conditions" (your draft)? | Revision currently titles the page "Terms & Conditions" while navigation says "Terms of Service" | Terms |
| A13 | Effective date and last-updated date for each document (the draft says "upon publication" and "to be confirmed") | The page shows the published effective date (January 1, 2025) and a last-updated of December 9, 2026 | All documents |

## B. Approvals that need qualified Indian legal counsel

| # | Item |
|---|---|
| B1 | The merged Terms (27 clauses): every row of document 04, sections 1 to 4, especially the five modified clauses (acceptance, limitation of liability, indemnification, amendments, governing law) |
| B2 | The Disclaimer and Privacy Policy edits listed in document 04, section 3 |
| B3 | The Booking, Brokerage & Refund Policy as a whole, once A1 to A4 are answered |
| B4 | Consent mechanism for the enquiry, site-visit and chat forms: is an informational notice enough, or is a tick-box required? The server currently records `consentGranted = true` by default |
| B5 | Digital Personal Data Protection Act compliance of the Privacy Policy: notice contents, withdrawal of consent, grievance officer, retention, processors and cross-border transfers (hosting, email, WhatsApp, payment gateway), children's data |
| B6 | RERA: duties of a registered agent when promoting or facilitating projects, advertisement disclosure requirements per project, and the statement in Disclaimer 03 that plots under 500 sq. metres are exempt under Section 3(2) (threshold and any state rule to be verified) |
| B7 | Fairness and enforceability of the liability limitation, the user indemnity and the suspension "without prior notice" clause against consumers |
| B8 | The jurisdiction clause and its interaction with RERA authorities and consumer commissions |
| B9 | What a payment page must disclose before a customer pays (payee, purpose, refund terms), and the wording of the receipt disclaimer ("Final conveyance is subject to... full payment of all dues") |
| B10 | Cookie and analytics statements once GA4 is enabled |
| B11 | Whether the "Statutory Review Notice" lines on live pages ("subject to formal validation by qualified Indian legal counsel") should stay |

## C. Technical blockers and follow-up work (not done)

| # | Item | Needs |
|---|---|---|
| C1 | **To publish:** set `NEXT_PUBLIC_LEGAL_REVISION_APPROVED=true` and/or `NEXT_PUBLIC_BOOKING_POLICY_APPROVED=true` in Vercel, then update the `lastmod` dates in `src/lib/page-dates.ts` and rebuild. These are environment settings; I did not set them anywhere | Approvals B1 to B3 |
| C2 | Either disable the payment features (gateway, public payment links, receipts) because no payment is taken through the website, or, if any will be used, show payee, purpose and refund terms on the payment page | A2, B9 |
| C3 | A consent tick-box and server validation, if B4 requires it | B4 |
| C4 | Bump `PRIVACY_POLICY_VERSION` and `CONSENT_TEXT_VERSION` in `src/lib/validations/lead.ts` when the Privacy Policy or the notice text changes | B2 |
| C5 | Policy links in confirmation emails, receipts and the WhatsApp templates | A6, B3 |
| C6 | Update the receipt default disclaimer text | B9 |
| C7 | Reconcile the dashboard refund workflow and reason codes with the policy | A3 |
| C8 | Re-read the cookie and analytics section when GA4 is turned on | B10 |

## D. Not reviewed (out of scope or no access)

- KYC and document-upload flows and their consent screens (`src/app/kyc`, portal KYC).
- Customer portal and channel-partner portal sign-up, claim and privacy pages (`src/app/portal`, `src/app/partner`); the portal has its own privacy route.
- Email and WhatsApp templates sent by the notification system.
- Any form submission, payment, refund or webhook behaviour (not exercised; no test credentials).
- The live database (settings, payment gateway mode, stored consent records).
- The legal accuracy of any statute or rule cited anywhere on the site.

## What was done without waiting for approval

Only changes that reduce risk and state existing facts: a notice above the enquiry, site-visit and chat inputs ("this does not book or reserve a property"; links to the Privacy Policy and Terms), a Privacy Policy link next to the newsletter consent text, Terms and Privacy links on the payment page, and removal of the unsupported "RBI & PCI-DSS Compliant" claim there. The new policy page, the revised legal text, the footer link and the sitemap entry are all gated off.
