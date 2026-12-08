import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Property } from "@/models/Property";
import { Location } from "@/models/Location";
import { getAllApprovedArticles } from "@/data/insights";
import { getLocationIdsWithProperties, isLocationIndexable } from "@/lib/location-indexability";
import { formatPaiseToRupeeString } from "@/lib/utils/currency";
import { sqFtToSqYards } from "@/lib/utils/area";
import { PROPERTY_TYPE_LABELS } from "@/lib/utils/catalog-labels";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Doc = Record<string, any>;

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  await connectToDatabase();
  const propertyList = (await Property.find(
    { publicationStatus: "PUBLISHED", archivedAt: null, "seo.noIndex": { $ne: true } },
    { title: 1, slug: 1, shortDescription: 1, locality: 1, propertyType: 1, inventoryMode: 1, pricing: 1, area: 1, rera: 1, locationId: 1 }
  )
    .populate("locationId", "name city state")
    .lean()) as Doc[];
  if (propertyList.length === 0) throw new Error("llms-full: 0 published properties");

  const locationList = (await Location.find(
    { publicationStatus: "PUBLISHED", archivedAt: null },
    { name: 1, slug: 1, city: 1, state: 1, shortDescription: 1, faq: 1, microMarkets: 1, infrastructureHighlights: 1 }
  ).lean()) as Doc[];
  if (locationList.length === 0) throw new Error("llms-full: 0 published locations");

  const withProperties = await getLocationIdsWithProperties();
  const articles = getAllApprovedArticles();

  let content = `# ${siteConfig.name} — Full Machine-Readable Knowledge Catalog

> ${siteConfig.tagline}
> Complete public catalog of active plotted listings, covered corridors, and property due-diligence guides.

---

## 1. Published Properties (${propertyList.length} Listings)

`;

  propertyList.forEach((p, idx) => {
    const title = p.title || "Plotted Land Development";
    const price =
      p.pricing?.priceVisibility === "PUBLIC" && p.pricing?.startingPricePaise
        ? `Starting from ${formatPaiseToRupeeString(p.pricing.startingPricePaise)}`
        : "Price on Request";
    const areaText =
      p.area?.minimumAreaSqFt && p.area?.maximumAreaSqFt
        ? p.inventoryMode === "COMMERCIAL_INVENTORY" || p.propertyType === "COMMERCIAL_PLOT"
          ? `${p.area.minimumAreaSqFt}–${p.area.maximumAreaSqFt} Sq. Ft`
          : `${sqFtToSqYards(p.area.minimumAreaSqFt)}–${sqFtToSqYards(p.area.maximumAreaSqFt)} Sq. Yds`
        : "Details on property page";
    const loc = [p.locality, p.locationId?.city, p.locationId?.state].filter(Boolean).join(", ");
    const pType = PROPERTY_TYPE_LABELS[p.propertyType as keyof typeof PROPERTY_TYPE_LABELS] || p.propertyType || "Plot";
    const reraLine = p.rera?.applicable && p.rera?.registrationNumber
      ? `RERA Registered: ${p.rera.registrationNumber}`
      : "RERA details not yet listed";

    content += `### ${idx + 1}. ${title}
- **URL:** ${baseUrl}/properties/${p.slug}
- **Type:** ${pType}
- **Location:** ${loc || "India"}
- **Pricing:** ${price}
- **Area Range:** ${areaText}
- **Registration:** ${reraLine}
- **Summary:** ${p.shortDescription || "Residential or commercial plotted listing."}

`;
  });

  content += `---

## 2. Location Guides

`;

  locationList
    .filter((l) => isLocationIndexable(l, withProperties.has(String(l._id))))
    .forEach((l, idx) => {
      content += `### ${idx + 1}. ${l.name}${l.state ? ` (${l.state})` : ""}
- **URL:** ${baseUrl}/locations/${l.slug}
- **Overview:** ${l.shortDescription || `Property market and due-diligence guide for ${l.name}.`}

`;
    });

  content += `---

## 3. Property Due-Diligence & Legal Insights (${articles.length} Guides)

`;

  articles.forEach((a, idx) => {
    content += `### ${idx + 1}. ${a.title}
- **URL:** ${baseUrl}/insights/${a.slug}
- **Category:** ${a.category}
- **Updated:** ${a.updatedAt || a.publishedAt}
- **Summary:** ${a.excerpt}

`;
  });

  content += `---

## 4. Contact & Bot Policy
- **Advisor:** ${siteConfig.agent.legalName} (RERA Reg: ${siteConfig.agent.reraNo})
- **Phone / WhatsApp:** ${siteConfig.contact.phone} | **Email:** ${siteConfig.contact.email}
- **Consultation Form:** ${baseUrl}/contact
- **Sitemap:** ${baseUrl}/sitemap.xml
- **AI Policy:** Search & User-Triggered Retrieval = YES | AI Model Pre-Training Crawlers = NO
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Vary": "Accept",
    },
  });
}
