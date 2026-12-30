import React from "react";
import { getMetadata } from "@/lib/seo";
import { privacyPolicyData } from "@/data/legal/privacyPolicyData";
import { privacyPolicyRevisionData } from "@/data/legal/legalRevisions";
import { legalApproval } from "@/config/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

export const metadata = getMetadata({
  slug: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPageLayout data={legalApproval.revision ? privacyPolicyRevisionData : privacyPolicyData} />;
}
