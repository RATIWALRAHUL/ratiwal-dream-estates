import React from "react";
import { getMetadata } from "@/lib/seo";
import { disclaimerData } from "@/data/legal/disclaimerData";
import { disclaimerRevisionData } from "@/data/legal/legalRevisions";
import { legalApproval } from "@/config/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

export const metadata = getMetadata({
  slug: "/disclaimer",
});

export default function DisclaimerPage() {
  return <LegalPageLayout data={legalApproval.revision ? disclaimerRevisionData : disclaimerData} />;
}
