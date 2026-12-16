/**
 * @file markdown-generator.ts
 * @description Generates factual, data-driven Markdown representations of public pages
 * for AI crawlers and clients requesting `Accept: text/markdown`.
 */

import { siteConfig } from "@/config/site";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Property } from "@/models/Property";
import { Location } from "@/models/Location";
import { formatPaiseToRupeeString } from "@/lib/utils/currency";
import { sqFtToSqYards } from "@/lib/utils/area";
import { PROPERTY_TYPE_LABELS } from "@/lib/utils/catalog-labels";
import { getLocationIdsWithProperties, isLocationIndexable } from "@/lib/location-indexability";
import { getAllApprovedArticles, getArticleBySlug } from "@/data/insights";
import { getAllPublishedCaseStudies, getCaseStudyBySlug, getAllPublishedTestimonials } from "@/data/testimonials";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Doc = Record<string, any>;

const baseUrl = siteConfig.url.replace(/\/$/, "");

export class MarkdownGenerator {
  public static async getHomepageMarkdown(): Promise<string> {
    return `# ${siteConfig.name}
> ${siteConfig.tagline}

## Executive Summary
${siteConfig.name} is a Rajasthan RERA-registered (${siteConfig.agent.reraNo}) real estate consultancy and land advisory practice based in Jaipur, India, specializing in residential and commercial plotted land evaluations, revenue documentation checks, and accompanied site visits.

## Covered Markets
- **Active Property Listings:** Jaipur, Ajmer, Kishangarh (Rajasthan); Dholera (Gujarat)
- **Advisory Coverage (Custom Mandates):** Bhiwadi (NCR), Navi Mumbai & Panvel (Maharashtra)

## Core Due-Diligence Process
1. **Title & Revenue Review:** Examination of available Jamabandi, Khasra, 7/12 extracts, and prior conveyance deeds before payment.
2. **Sanction & Registration Check:** Reviewing authority sanctions (JDA, ADA, Nagar Palika, CIDCO where applicable) and RERA registration numbers.
3. **Physical Site Inspection:** Verifying plot boundary demarcation, sector road access, and utilities on site.
4. **Transparent Pricing Breakdown:** Clarifying base price status, preferential location charges, stamp duty, and registration steps.

## Key Actions & Links
- **Browse Properties:** [View Catalog](${baseUrl}/properties)
- **Explore Locations:** [View Location Guides](${baseUrl}/locations)
- **Due-Diligence Guides:** [Read Insights](${baseUrl}/insights)
- **Schedule Advisory Call:** [Book Consultation](${baseUrl}/contact)
- **Helpline:** ${siteConfig.contact.phone} | **Email:** ${siteConfig.contact.email}
`;
  }

  public static async getPropertiesCatalogMarkdown(): Promise<string> {
    await connectToDatabase();
    const propList = (await Property.find({ publicationStatus: "PUBLISHED", archivedAt: null, "seo.noIndex": { $ne: true } })
      .populate("locationId", "name city state")
      .lean()) as Doc[];
    if (propList.length === 0) throw new Error("markdown: 0 published properties");

    let md = `# ${siteConfig.name} — Published Properties Catalog
> Active residential and commercial plotted land listings with plot area ranges, RERA details, and price status.

## Active Listings (${propList.length} Properties)

`;

    propList.forEach((p, idx) => {
      const title = p.title || "Plotted Land Development";
      const price =
        p.pricing?.priceVisibility === "PUBLIC" && p.pricing?.startingPricePaise
          ? `Starting from ${formatPaiseToRupeeString(p.pricing.startingPricePaise)}`
          : "Price on Request";
      const area =
        p.area?.minimumAreaSqFt && p.area?.maximumAreaSqFt
          ? p.inventoryMode === "COMMERCIAL_INVENTORY" || p.propertyType === "COMMERCIAL_PLOT"
            ? `${p.area.minimumAreaSqFt} – ${p.area.maximumAreaSqFt} Sq. Ft`
            : `${sqFtToSqYards(p.area.minimumAreaSqFt)} – ${sqFtToSqYards(p.area.maximumAreaSqFt)} Sq. Yds`
          : "Details on listing page";
      const loc = [p.locality, p.locationId?.city, p.locationId?.state].filter(Boolean).join(", ");
      const pType = PROPERTY_TYPE_LABELS[p.propertyType as keyof typeof PROPERTY_TYPE_LABELS] || p.propertyType || "Plot";

      md += `### ${idx + 1}. ${title}
- **Canonical URL:** ${baseUrl}/properties/${p.slug}
- **Property Type:** ${pType}
- **Location:** ${loc || "India"}
- **Price Status:** ${price}
- **Area Range:** ${area}
${p.rera?.applicable && p.rera?.registrationNumber ? `- **RERA Registered:** ${p.rera.registrationNumber}\n` : ""}- **Summary:** ${p.shortDescription || "Plotted land listing."}

`;
    });

    md += `## Inquire or Schedule a Site Visit
- **Direct Hotline:** ${siteConfig.contact.phone}
- **Email:** ${siteConfig.contact.email}
- **Online Form:** [Submit Enquiry](${baseUrl}/contact)
`;
    return md;
  }

  public static async getPropertyDetailMarkdown(slug: string): Promise<string | null> {
    await connectToDatabase();
    const prop: Doc | null = await Property.findOne({ slug, publicationStatus: "PUBLISHED", archivedAt: null })
      .populate("locationId", "name city state")
      .lean();

    if (!prop) return null;

    const title = prop.title || "Plotted Land Development";
    const headline = prop.shortDescription || "Plotted development listing by Ratiwal Dream Estates.";
    const price =
      prop.pricing?.priceVisibility === "PUBLIC" && prop.pricing?.startingPricePaise
        ? `Starting from ${formatPaiseToRupeeString(prop.pricing.startingPricePaise)}`
        : "Price on Request";
    const area =
      prop.area?.minimumAreaSqFt && prop.area?.maximumAreaSqFt
        ? prop.inventoryMode === "COMMERCIAL_INVENTORY" || prop.propertyType === "COMMERCIAL_PLOT"
          ? `${prop.area.minimumAreaSqFt} – ${prop.area.maximumAreaSqFt} Sq. Ft`
          : `${sqFtToSqYards(prop.area.minimumAreaSqFt)} – ${sqFtToSqYards(prop.area.maximumAreaSqFt)} Sq. Yds`
        : "Details on listing page";
    const locationStr = [prop.locality, prop.locationId?.city, prop.locationId?.state].filter(Boolean).join(", ") || "India";
    const highlights: string[] = Array.isArray(prop.highlights) ? prop.highlights : [];

    return `# ${title}
> ${headline}

## Property Specifications
- **Property Name:** ${title}
- **Canonical URL:** ${baseUrl}/properties/${prop.slug}
- **Location:** ${locationStr}
- **Pricing:** ${price}
- **Plot Sizes:** ${area}
- **RERA Registration:** ${prop.rera?.applicable && prop.rera?.registrationNumber ? prop.rera.registrationNumber : "Check project documentation with advisor"}

## Overview
${prop.fullDescription || headline}

${highlights.length > 0 ? `## Project Highlights\n${highlights.map((h) => `- ${h}`).join("\n")}\n` : ""}
## Advisory & Site Visit Booking
- **Request Documents or Site Visit:** [${baseUrl}/contact](${baseUrl}/contact)
- **Direct Helpline:** ${siteConfig.contact.phone}
- **Office Email:** ${siteConfig.contact.email}
`;
  }

  public static async getLocationsCatalogMarkdown(): Promise<string> {
    await connectToDatabase();
    const locList = (await Location.find({ publicationStatus: "PUBLISHED", archivedAt: null }).lean()) as Doc[];
    if (locList.length === 0) throw new Error("markdown: 0 published locations");
    const withProperties = await getLocationIdsWithProperties();

    let md = `# ${siteConfig.name} — Location & Corridor Guides
> Covered real estate markets, infrastructure status, and buyer considerations.

## Covered Locations

`;

    locList
      .filter((l) => isLocationIndexable(l, withProperties.has(String(l._id))))
      .forEach((l, idx) => {
        md += `### ${idx + 1}. ${l.name}${l.state ? `, ${l.state}` : ""}
- **Canonical URL:** ${baseUrl}/locations/${l.slug}
- **Overview:** ${l.shortDescription || `Location guide for ${l.name}.`}

`;
      });

    md += `## Advisory Contact
- **Phone:** ${siteConfig.contact.phone}
- **Email:** ${siteConfig.contact.email}
- **Consultation Form:** [Contact Us](${baseUrl}/contact)
`;
    return md;
  }

  public static async getLocationDetailMarkdown(slug: string): Promise<string | null> {
    await connectToDatabase();
    const loc: Doc | null = await Location.findOne({ slug, publicationStatus: "PUBLISHED", archivedAt: null }).lean();

    if (!loc) return null;

    const infra: Doc[] = Array.isArray(loc.infrastructureHighlights) ? loc.infrastructureHighlights : [];
    const faqs: Doc[] = Array.isArray(loc.faq) ? loc.faq : [];

    return `# ${loc.name} — Market & Buyer Guide
> ${loc.tagline || loc.shortDescription || `Real estate overview for ${loc.name}.`}

## Corridor Overview
${loc.longDescription || loc.shortDescription || `Market information for ${loc.name}.`}

${infra.length > 0 ? `## Infrastructure Context\n${infra.map((item) => `- **${item.title || item.name}** (${item.status || "Listed"}): ${item.description || ""}`).join("\n")}\n` : ""}
${faqs.length > 0 ? `## Frequently Asked Questions\n${faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}\n` : ""}
## Next Steps
- **Browse All Properties:** [${baseUrl}/properties](${baseUrl}/properties)
- **Schedule Advisory Briefing:** [${baseUrl}/contact](${baseUrl}/contact)
`;
  }

  public static async getInsightsCatalogMarkdown(): Promise<string> {
    const articles = getAllApprovedArticles();
    return `# ${siteConfig.name} — Property Insights & Legal Guides
> Research and due-diligence guides on plot conversion, JDA patta verification, RERA compliance, revenue records, and site inspections.

## Published Guides (${articles.length})

${articles
  .map(
    (a, i) => `### ${i + 1}. ${a.title}
- **URL:** ${baseUrl}/insights/${a.slug}
- **Category:** ${a.category}
- **Published:** ${a.publishedAt} | **Updated:** ${a.updatedAt || a.publishedAt}
- **Summary:** ${a.excerpt}`
  )
  .join("\n\n")}
`;
  }

  public static async getInsightDetailMarkdown(slug: string): Promise<string | null> {
    const article = getArticleBySlug(slug);
    if (!article) return null;

    const sectionsMd = article.sections
      .map((sec) => {
        const parts: string[] = [`## ${sec.heading}`, ...sec.paragraphs];
        if (sec.statusColumns?.length) {
          for (const col of sec.statusColumns) {
            parts.push(`### ${col.label}\n` + col.items.map((it) => `- **${it.title}**${it.detail ? ` (${it.detail})` : ""}`).join("\n"));
          }
        }
        if (sec.bullets?.length) {
          parts.push(sec.bullets.map((b) => `- ${b}`).join("\n"));
        }
        if (sec.subsections?.length) {
          for (const sub of sec.subsections) {
            parts.push(`### ${sub.heading}`, ...sub.paragraphs);
          }
        }
        if (sec.checklist?.length) {
          parts.push(sec.checklist.map((c, idx) => (sec.numberedChecklist ? `${idx + 1}. ${c}` : `- [ ] ${c}`)).join("\n"));
        }
        const resolvedFaqs = sec.faqs?.length ? sec.faqs : sec.useArticleFaqs ? article.faqs : undefined;
        if (resolvedFaqs?.length) {
          parts.push(resolvedFaqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n"));
        }
        if (sec.quoteNote) {
          parts.push(sec.quoteNote);
        }
        if (sec.closingParagraphs?.length) {
          parts.push(...sec.closingParagraphs);
        }
        if (sec.callout) {
          parts.push(`> **${sec.callout.title}:** ${sec.callout.text}`);
        }
        return parts.join("\n\n");
      })
      .join("\n\n");

    const takeawaysMd =
      article.keyTakeaways && article.keyTakeaways.length > 0
        ? `## Key Takeaways\n${article.keyTakeaways.map((k) => `- ${k}`).join("\n")}\n\n`
        : "";

    return `# ${article.title}
> ${article.excerpt}

- **Author:** ${article.author.name}
- **Category:** ${article.category}
- **Published:** ${article.publishedAt} | **Updated:** ${article.updatedAt || article.publishedAt}
- **Canonical URL:** ${baseUrl}/insights/${article.slug}

${article.leadParagraphs?.length ? `${article.leadParagraphs.join("\n\n")}\n\n` : ""}${takeawaysMd}${sectionsMd}

${article.sources?.length ? `## Sources\n${article.sources.map((s) => `- [${s.title}](${s.url}) — ${s.publisher}`).join("\n")}\n` : ""}
`;
  }

  public static async getTestimonialsCatalogMarkdown(): Promise<string> {
    const stories = getAllPublishedCaseStudies();
    const quotes = getAllPublishedTestimonials();

    return `# ${siteConfig.name} — Client Stories & Case Studies
> Documented, consent-backed buyer experiences and acquisition workflows.

## Client Case Studies (${stories.length})
${stories
  .map(
    (cs, i) => `### ${i + 1}. ${cs.title}
- **URL:** ${baseUrl}/testimonials/${cs.slug}
- **Location:** ${cs.location} | **Property Type:** ${cs.propertyType}
- **Summary:** ${cs.summary}`
  )
  .join("\n\n")}

## Client Feedback Quotes (${quotes.length})
${quotes
  .map(
    (q) => `- **${q.clientDisplayName}** (${q.city || q.state || "Client"}): "${q.quote}"`
  )
  .join("\n")}
`;
  }

  public static async getCaseStudyMarkdown(slug: string): Promise<string | null> {
    const cs = getCaseStudyBySlug(slug);
    if (!cs) return null;

    return `# ${cs.title}
> ${cs.summary}

- **Client:** ${cs.clientDisplayName} (${cs.clientProfile})
- **Location:** ${cs.location} | **Property Type:** ${cs.propertyType}
- **Canonical URL:** ${baseUrl}/testimonials/${cs.slug}

## Objective
${cs.objective}

## Challenge
${cs.challenge}

## Advisory Approach
${cs.advisoryApproach.map((s) => `- ${s}`).join("\n")}

## Verification Steps
${cs.verificationSteps.map((s) => `- ${s}`).join("\n")}

## Outcome
${cs.outcome}
`;
  }

  public static async getWhyChooseUsMarkdown(): Promise<string> {
    return `# Why Choose ${siteConfig.name}
> Document review, boundary checks, and direct pricing clarity for plotted land acquisitions.

## Our Verification Workflow
- **Title & Revenue Chain Review:** Checking available Jamabandi, Khasra, 7/12 extracts, and encumbrance records prior to booking.
- **Sanction & RERA Checks:** Reviewing planning authority approvals (JDA, ADA, Nagar Palika where applicable) and RERA registration numbers.
- **Physical Demarcation Review:** Inspecting plot boundaries, road widths, and utility readiness on site.
- **Cost Clarity:** Explaining base rate status, preferential charges, stamp duty, and registration steps upfront.

## Speak with an Advisor
- **Advisor:** ${siteConfig.agent.legalName} (RERA: ${siteConfig.agent.reraNo})
- **Contact:** [${baseUrl}/contact](${baseUrl}/contact)
`;
  }

  public static async getInvestmentMarkdown(): Promise<string> {
    return `# Land Investment Strategy — ${siteConfig.name}
> Frameworks for evaluating plotted corridors, infrastructure delivery stages, and holding timelines.

## Investment Evaluation Pillars
1. **Verified Title Before Appreciation:** Legal clarity, conversion orders (e.g. Section 90-A in Rajasthan), and clean mutation eligibility come before return projections.
2. **Infrastructure Stage Verification:** Distinguishing gazetted/under-construction expressways and hubs from unconfirmed proposals.
3. **Transparent Cost Modeling:** Factoring PLC, development charges, stamp duty, and registration fees into acquisition calculations.

## Explore Corridors & Listings
- **Active Properties:** [${baseUrl}/properties](${baseUrl}/properties)
- **Location Guides:** [${baseUrl}/locations](${baseUrl}/locations)
- **Advisory Contact:** [${baseUrl}/contact](${baseUrl}/contact)
`;
  }

  public static async getAboutMarkdown(): Promise<string> {
    return `# About ${siteConfig.name}
> ${siteConfig.tagline}

## Practice Overview
Led by Principal Advisor ${siteConfig.agent.legalName} (RERA Reg: ${siteConfig.agent.reraNo}), ${siteConfig.name} focuses on plotted residential and commercial land advisory with clear document verification and accompanied site inspections.

## Connect with Us
- **Location:** ${siteConfig.contact.address}
- **Phone:** ${siteConfig.contact.phone}
- **Email:** ${siteConfig.contact.email}
`;
  }

  public static async getContactMarkdown(): Promise<string> {
    return `# Contact & Consultation — ${siteConfig.name}
> Connect with our advisory team for property documentation, pricing details, or a site visit.

## Official Contact Channels
- **Direct Phone Hotline:** ${siteConfig.contact.phone}
- **Official WhatsApp Support:** ${siteConfig.contact.whatsapp}
- **Email:** ${siteConfig.contact.email}
- **Location:** ${siteConfig.contact.address}
- **Office Hours:** ${siteConfig.contact.officeHours}

## Online Inquiry
Submit a direct inquiry or site visit request at: [${baseUrl}/contact](${baseUrl}/contact)
`;
  }
}
