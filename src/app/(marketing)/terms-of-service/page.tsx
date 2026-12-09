import React from "react";
import { getMetadata } from "@/lib/seo";
import { termsOfServiceData } from "@/data/legal/termsOfServiceData";
import { termsOfServiceRevisionData } from "@/data/legal/legalRevisions";
import { legalApproval } from "@/config/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

export const metadata = getMetadata({
  title: "Terms of Service & Conditions of Use",
  description:
    "Terms and conditions for using the Ratiwal Dream Estates website, including property inquiries, consultation services and corridor intelligence tools.",
  slug: "/terms-of-service",
});

export default function TermsOfServicePage() {
  // The revised text is a draft until counsel approves it (see src/config/legal.ts).
  return <LegalPageLayout data={legalApproval.revision ? termsOfServiceRevisionData : termsOfServiceData} />;
}
