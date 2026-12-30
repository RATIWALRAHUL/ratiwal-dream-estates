import type { Property } from "@/types/property";
import { isBuiltUnits, summarizePlotSizes } from "@/lib/utils/plot-sizes";
import { reraStatusText } from "@/lib/utils/rera";

/**
 * Single source for the property FAQ. Used by the visible <PropertyFAQ /> and by the
 * FAQPage JSON-LD, so the markup always matches the on-page text exactly.
 */
export function buildPropertyFaqs(property: Property): { q: string; a: string }[] {
  const units = isBuiltUnits(property.plotSizes);
  return [
    {
      q: `What ${units ? "shop and office sizes" : "plot dimensions and configurations"} are available at ${property.name}?`,
      a: `This development features ${units ? "shop and office sizes" : "plot dimensions"} ranging across ${summarizePlotSizes(property.plotSizes)}.`,
    },
    {
      q: `Is ${property.name} RERA registered?`,
      a: property.reraInfo?.reraNumber
        ? `The RERA registration number shown for ${property.name} is ${property.reraInfo.reraNumber}.${
            property.reraInfo.projectStatus ? ` Status on the RERA record: ${reraStatusText(property.reraInfo)}.` : ""
          } You can check it on the RERA portal. Ask our team for the layout plan and approval documents available for this project.`
        : `A RERA number is not listed for ${property.name} yet. Ask our team which documents are available for this project.`,
    },
    // A property without a public price must not answer as if a rate were displayed ("Price on Request").
    property.publicPriceInr
      ? {
          q: `Are the calculated prices and square yard rates final quotations?`,
          a: `The prices and rates displayed (${property.priceLabel}) represent indicative base rates for available inventory. Final registration charges, stamp duty, Preferential Location Charges (PLC), and municipal fees are finalized at the time of legal agreement execution.`,
        }
      : {
          q: `What is the price of ${units ? "shops and offices" : "plots"} in ${property.name}?`,
          a: `Prices are available on request. Ask our team for current rates for your preferred ${units ? "unit" : "plot"} size. Registration charges, stamp duty, Preferential Location Charges (PLC) and municipal fees are finalised at the time of legal agreement execution.`,
        },
    {
      q: `Can I schedule a physical site visit or virtual due diligence for ${property.name}?`,
      a: `Yes. Our team can arrange a site visit at ${property.name}. You can schedule a visit directly using the booking form or on WhatsApp.`,
    },
  ];
}
