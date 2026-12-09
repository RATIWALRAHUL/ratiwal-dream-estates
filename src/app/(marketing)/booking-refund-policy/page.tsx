import React from "react";
import { notFound } from "next/navigation";
import { getMetadata } from "@/lib/seo";
import { bookingRefundPolicyData } from "@/data/legal/bookingRefundPolicyData";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { legalApproval } from "@/config/legal";

// Draft policy: noindex while unapproved, and the page itself returns 404 (below).
export const metadata = getMetadata({
  title: "Booking, Brokerage & Refund Policy",
  description:
    "What a website enquiry or site visit does and does not do, and how booking amounts, brokerage and consultancy charges, cancellations and refunds are treated.",
  slug: "/booking-refund-policy",
  noIndex: !legalApproval.bookingPolicy,
});

export default function BookingRefundPolicyPage() {
  // Not approved by counsel or by the owner's confirmation of actual practice: do not publish.
  if (!legalApproval.bookingPolicy) notFound();
  return <LegalPageLayout data={bookingRefundPolicyData} />;
}
