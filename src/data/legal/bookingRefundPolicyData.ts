import type { LegalPageData } from "@/types/legal";
import { siteConfig } from "@/config/site";

/**
 * Booking, Brokerage & Refund Policy, as supplied by the owner on 2026-12-09 (docs/legal-review/02-...).
 *
 * NOT APPROVED. The draft's own publication note says the business must verify actual brokerage practices,
 * chargeability, refund commitments and payment-handling arrangements before it is published. The page that renders
 * this data returns 404 unless NEXT_PUBLIC_BOOKING_POLICY_APPROVED=true (src/config/legal.ts).
 *
 * Wording is the owner's draft with only structural changes (section split into paragraphs and bullets).
 * Nothing here states a fee, percentage, timeframe or refund rule: the draft contains none, and none were added.
 */
export const bookingRefundPolicyData: LegalPageData = {
  slug: "/booking-refund-policy",
  category: "Consumer Payments & Refunds",
  title: "Booking, Brokerage & Refund Policy",
  effectiveDate: "Upon publication",
  lastUpdated: "December 9, 2026",
  summary:
    "This policy explains what a website enquiry or site-visit request does and does not do, how booking amounts, brokerage and consultancy charges, cancellations and refunds are treated, and how to stay safe when making any payment.",
  // Owner-confirmed practice (2026-12-09): no customer fees for these services and no payments through the website.
  noticeBanner: {
    badge: "Current practice",
    text: "Ratiwal Dream Estates does not charge customers any brokerage, consultancy or site-visit fee, and no payment is taken through this website. The clauses below also apply if this ever changes.",
  },
  sections: [
    {
      id: "property-enquiries",
      sectionNumber: "01",
      title: "Property Enquiries",
      paragraphs: [
        "Submitting an enquiry, requesting property information, downloading a brochure or requesting a site visit does not constitute a confirmed booking or sale.",
        "No property is allotted or reserved solely through a website form submission.",
      ],
    },
    {
      id: "site-visits",
      sectionNumber: "02",
      title: "Site Visits",
      paragraphs: [
        "Site visits are subject to availability and confirmation.",
        "Any applicable site-visit charges, transport charges or other service fees must be communicated to the customer before confirmation.",
        "No fee will be represented as compulsory unless it is legally and contractually applicable.",
      ],
    },
    {
      id: "property-booking-amounts",
      sectionNumber: "03",
      title: "Property Booking Amounts",
      paragraphs: [
        "Where a customer wishes to book a property, the applicable payment process must be communicated in writing.",
        "Before payment, customers should verify:",
      ],
      bullets: [
        "The identity of the seller or developer.",
        "The relevant project and plot details.",
        "The intended payment recipient.",
        "The payment purpose.",
        "The applicable written agreement.",
        "The relevant regulatory and statutory requirements.",
      ],
      subSections: [
        {
          title: "Who may receive purchase payments",
          paragraphs: [
            "Ratiwal Dream Estates must not receive or hold property purchase consideration unless it is lawfully authorized to do so.",
            "For transactions subject to RERA, applicable restrictions on advance payments and agreement-for-sale requirements must be observed.",
          ],
        },
      ],
    },
    {
      id: "brokerage-consultancy-charges",
      sectionNumber: "04",
      title: "Brokerage and Consultancy Charges",
      paragraphs: [
        "Brokerage or consultancy fees may apply only where legally permissible and appropriately disclosed.",
        "Before a fee becomes payable, the customer should receive written confirmation of:",
      ],
      bullets: [
        "The service provided.",
        "The fee or method of calculation.",
        "The party responsible for payment.",
        "The event triggering the fee.",
        "Applicable taxes.",
        "Cancellation and refund terms.",
      ],
      subSections: [
        {
          title: "Compliance",
          paragraphs: ["Any brokerage terms must comply with applicable law and the agreed contractual arrangement."],
        },
      ],
    },
    {
      id: "cancellations",
      sectionNumber: "05",
      title: "Cancellations",
      paragraphs: [
        "A customer may request cancellation of a scheduled consultation or site visit through the designated contact channel.",
        "Cancellation of an actual property booking is governed by the applicable transaction agreement and statutory requirements.",
        "Website Terms cannot independently override rights granted by law.",
      ],
    },
    {
      id: "refunds",
      sectionNumber: "06",
      title: "Refunds",
      paragraphs: [
        "Refund eligibility depends on the payment type, the relevant contracting party, service delivery, agreed terms and applicable law.",
        "Where a refund is legally or contractually due, it must be handled by the responsible party within the applicable timeframe.",
        "Ratiwal Dream Estates will not describe third-party payments as automatically refundable or non-refundable without verified terms.",
        "Any service fee collected directly by Ratiwal Dream Estates must be supported by a transparent refund and cancellation arrangement communicated before payment.",
      ],
    },
    {
      id: "payment-security",
      sectionNumber: "07",
      title: "Payment Security",
      paragraphs: [
        "Customers should not transfer money to an unverified account based solely on a phone call, social media message or website listing.",
        "Customers should obtain appropriate payment receipts and relevant written transaction records.",
        "We will not ask customers to disclose banking passwords, card PINs or OTPs.",
      ],
      callout: {
        type: "warning",
        title: "Before you pay",
        text: "Verify the payee, the purpose and the written agreement before transferring money to anyone.",
      },
    },
    {
      id: "payment-disputes",
      sectionNumber: "08",
      title: "Payment Disputes",
      paragraphs: [
        "Customers may report suspected incorrect charges, unauthorized payment instructions or disputed fees using the contact details below.",
        "We will investigate concerns relating to our own services and cooperate with lawful requests for relevant records.",
        "Disputes involving a separate developer or landowner may require direct engagement with that contracting party, without affecting any responsibility that Ratiwal Dream Estates itself bears under law.",
      ],
    },
    {
      id: "statutory-rights",
      sectionNumber: "09",
      title: "Statutory Rights",
      paragraphs: [
        "Nothing in this policy limits remedies available under applicable RERA legislation, consumer protection law, contract law or other applicable laws.",
      ],
    },
    {
      id: "contact",
      sectionNumber: "10",
      title: "Contact",
      paragraphs: ["Ratiwal Dream Estates"],
      bullets: [
        `Email: ${siteConfig.contact.email}`,
        `Phone: ${siteConfig.agent.displayPhone}`,
        `Website: ${siteConfig.url}/`,
      ],
    },
  ],
};
