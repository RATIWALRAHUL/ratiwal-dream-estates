import React from "react";
import { getMetadata } from "@/lib/seo";
import { termsOfServiceData } from "@/data/legal/termsOfServiceData";
import { termsOfServiceRevisionData } from "@/data/legal/legalRevisions";
import { legalApproval } from "@/config/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

export const metadata = getMetadata({
  slug: "/terms-of-service",
});

export default function TermsOfServicePage() {
  // The revised text is a draft until counsel approves it (see src/config/legal.ts).
  return <LegalPageLayout data={legalApproval.revision ? termsOfServiceRevisionData : termsOfServiceData} />;
}
