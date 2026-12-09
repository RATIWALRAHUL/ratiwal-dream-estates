/**
 * Approval gates for legal text that has been drafted but NOT approved by qualified Indian legal counsel.
 *
 * Both default to OFF. While OFF the site shows only the previously published Terms of Service, Disclaimer and
 * Privacy Policy, the Booking, Brokerage & Refund Policy page returns 404, is not in the sitemap and is not linked.
 *
 *   NEXT_PUBLIC_LEGAL_REVISION_APPROVED=true   shows the revised Terms, Disclaimer and Privacy Policy
 *                                              (src/data/legal/legalRevisions.ts) and the matching form notices.
 *                                              The three revised documents are approved together because they must
 *                                              not contradict each other.
 *   NEXT_PUBLIC_BOOKING_POLICY_APPROVED=true   publishes /booking-refund-policy, adds it to the sitemap, the footer
 *                                              and the form notices. Requires the owner to confirm actual brokerage,
 *                                              fee, refund and payment-handling practice first.
 *
 * Set these in the hosting environment only after the approval is recorded in docs/legal-review/.
 */
const on = (value: string | undefined) => value?.trim().toLowerCase() === "true";

export const legalApproval = {
  revision: on(process.env.NEXT_PUBLIC_LEGAL_REVISION_APPROVED),
  bookingPolicy: on(process.env.NEXT_PUBLIC_BOOKING_POLICY_APPROVED),
} as const;
