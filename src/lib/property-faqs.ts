import type { Property } from "@/types/property";
import { summarizePlotSizes } from "@/lib/utils/plot-sizes";

/**
 * Single source for the property FAQ. Used by the visible <PropertyFAQ /> and by the
 * FAQPage JSON-LD, so the markup always matches the on-page text exactly.
 */
export function buildPropertyFaqs(property: Property): { q: string; a: string }[] {
  return [
    {
      q: `What plot dimensions and configurations are available at ${property.name}?`,
      a: `This development features plot dimensions ranging across ${summarizePlotSizes(property.plotSizes)}.${
        property.verified ? " Both regular rectilinear plots and dual-frontage corner plots are planned with wide sector road access." : ""
      }`,
    },
    {
      q: `Is ${property.name} RERA registered?`,
      a: property.reraInfo?.reraNumber
        ? `The RERA registration number shown for ${property.name} is ${property.reraInfo.reraNumber}. You can check it on the RERA portal. Ask our team for the layout plan and approval documents available for this project.`
        : `A RERA number is not listed for ${property.name} yet. Ask our team which documents are available for this project.`,
    },
    // A property without a public price must not answer as if a rate were displayed ("Price on Request").
    property.publicPriceInr
      ? {
          q: `Are the calculated prices and square yard rates final quotations?`,
          a: `The prices and rates displayed (${property.priceLabel}) represent indicative base rates for available inventory. Final registration charges, stamp duty, Preferential Location Charges (PLC), and municipal fees are finalized at the time of legal agreement execution.`,
        }
      : {
          q: `What is the price of plots in ${property.name}?`,
          a: `Prices are available on request. Ask our team for current rates for your preferred plot size. Registration charges, stamp duty, Preferential Location Charges (PLC) and municipal fees are finalised at the time of legal agreement execution.`,
        },
    {
      q: `Can I schedule a physical site visit or virtual due diligence for ${property.name}?`,
      a: property.verified
        ? `Yes. Our local land advisory team provides escorted site inspections at ${property.name} with boundary demarcation confirmation, physical revenue map cross-referencing, and developer meetings. You can schedule a visit directly using the booking form or on WhatsApp.`
        : `Yes. Our team can arrange a site visit at ${property.name}. You can schedule a visit directly using the booking form or on WhatsApp.`,
    },
  ];
}
