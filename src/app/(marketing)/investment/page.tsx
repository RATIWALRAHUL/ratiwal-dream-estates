import { getMetadata } from "@/lib/seo";
import { 
  InvestmentHero, 
  InvestmentThesis, 
  InvestmentCalculator, 
  InvestmentCorridors, 
  InvestmentRiskMitigation, 
  InvestmentProfiles, 
  InvestmentLifecycle, 
  InvestmentCTA 
} from "@/components/sections/investment";
import { buildBreadcrumbSchema, buildWebPageSchema, sanitizeJsonLd } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { RelatedGuides } from "@/components/shared/RelatedGuides";
import { getGuidesBySlug } from "@/lib/related-guides";

export const metadata = getMetadata({
  slug: "/investment",
});

export default function InvestmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageSchema({
        title: "Investment Strategy — Capital Allocation & Growth Corridors | Ratiwal Dream Estates",
        description:
          "Explore Ratiwal Dream Estates' plotted land investment methodology, corridor evaluation criteria, acquisition cost modeling, and documentation verification checks.",
        url: `${siteConfig.url}/investment`,
      }),
      buildBreadcrumbSchema([
        { name: "Home", url: siteConfig.url },
        { name: "Investment Strategy", url: `${siteConfig.url}/investment` },
      ]),
    ],
  };

  return (
    <div className="flex flex-col w-full">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLd) }}
      />
      <InvestmentHero />
      <InvestmentThesis />
      <InvestmentCalculator />
      <InvestmentCorridors />
      <InvestmentRiskMitigation />
      <InvestmentProfiles />
      <InvestmentLifecycle />
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1240px] mx-auto pt-12 sm:pt-16">
        <RelatedGuides
          id="investment-guides-heading"
          heading="Guides to read before you invest in land."
          guides={getGuidesBySlug([
            "evaluating-corridor-infrastructure-claims",
            "demystifying-land-pricing-additional-charges",
            "plot-loan-jda-approved-plots",
          ])}
        />
      </div>
      <InvestmentCTA />
    </div>
  );
}
