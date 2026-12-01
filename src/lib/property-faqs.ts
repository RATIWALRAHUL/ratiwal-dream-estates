import type { Property } from "@/types/property";

/**
 * Single source for the property FAQ. Used by the visible <PropertyFAQ /> and by the
 * FAQPage JSON-LD, so the markup always matches the on-page text exactly.
 */
export function buildPropertyFaqs(property: Property): { q: string; a: string }[] {
  return [
    {
      q: `What plot dimensions and configurations are available at ${property.name}?`,
      a: `This development features plot dimensions ranging across ${property.plotSizes.join(
        ", "
      )}. Both regular rectilinear plots and dual-frontage corner plots are planned with wide sector road access.`,
    },
    {
      q: `Which government authority has sanctioned the layout plan?`,
      a: `${property.name} is approved under ${
        property.approvalAuthority || "Statutory Planning Authority"
      }${
        property.approvalDetails ? ` (Reference: ${property.approvalDetails})` : ""
      }. Title documents, Section 90A/NA orders, and revenue search reports are reviewed by our advisory desk.`,
    },
    {
      q: `Are the calculated prices and square yard rates final quotations?`,
      a: `The prices and rates displayed (${property.priceLabel}) represent indicative base rates for available inventory. Final registration charges, stamp duty, Preferential Location Charges (PLC), and municipal fees are finalized at the time of legal agreement execution.`,
    },
    {
      q: `Can I schedule a physical site visit or coordinate virtual due diligence?`,
      a: `Yes. Our local land advisory team provides escorted site inspections with boundary demarcation confirmation, physical revenue map cross-referencing, and developer meetings. You can schedule a visit directly using the booking form or on WhatsApp.`,
    },
  ];
}
