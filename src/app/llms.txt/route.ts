import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { getAllApprovedArticles } from "@/data/insights";

export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const articles = getAllApprovedArticles();

  const content = `# ${siteConfig.name}

> ${siteConfig.tagline}
> Real estate consultancy and land advisory specializing in residential and commercial plotted developments with RERA registration checks, revenue documentation review, and escorted site visits.

## Core Business Summary
- **Organization:** ${siteConfig.name}
- **Principal Advisor:** ${siteConfig.agent.legalName} (RERA Reg: ${siteConfig.agent.reraNo})
- **Operational Base:** ${siteConfig.contact.address}
- **Property Types:** Residential Plots, Commercial Plots
- **Active Inventory Markets:** Jaipur, Ajmer, Kishangarh (Rajasthan); Dholera (Gujarat)
- **Advisory Coverage (Custom Mandates):** Bhiwadi (NCR), Navi Mumbai & Panvel (Maharashtra)
- **Customer Helpline:** ${siteConfig.contact.phone}
- **Official Inquiries:** ${siteConfig.contact.email}
- **Operating Hours:** ${siteConfig.contact.officeHours}

## Main Public Pages
- [Properties Catalog](${baseUrl}/properties): Browse active plotted developments with plot sizes in Sq. Yds and Sq. Ft, RERA numbers, and current price status.
- [Location Guides](${baseUrl}/locations): Explore micro-markets, infrastructure stages, connectivity, and buyer due-diligence notes across covered corridors.
- [Property Insights & Legal Guides](${baseUrl}/insights): Educational guides covering Section 90-A land conversion, JDA patta verification, RERA escrow safeguards, and revenue records.
- [Investment Advisory](${baseUrl}/investment): Plotted land investment considerations, holding horizons, and due-diligence checks.
- [Why Choose Us](${baseUrl}/why-choose-us): Documentation checks, physical boundary inspection, and advisory standards.
- [About Ratiwal Dream Estates](${baseUrl}/about): Practice background, RERA registration, and advisory philosophy.
- [Client Case Studies & Testimonials](${baseUrl}/testimonials): Consent-backed client stories and acquisition workflows.
- [Contact & Site Visit Requests](${baseUrl}/contact): Request property documents or schedule an escorted site visit.

## Legal & Due-Diligence Guides
${articles.map((a) => `- [${a.title}](${baseUrl}/insights/${a.slug})`).join("\n")}

## Machine-Readable Resources
- [XML Sitemap](${baseUrl}/sitemap.xml): Canonical list of indexable public pages and images.
- [Full LLMs Catalog](${baseUrl}/llms-full.txt): Extended Markdown summary of active properties, locations, and guides.
- [API Catalog](${baseUrl}/.well-known/api-catalog): Discoverable API endpoints.
- [Discovery Card](${baseUrl}/.well-known/mcp.json): Static knowledge metadata card (read-only).
- [Agent Skills Index](${baseUrl}/.well-known/agent-skills.json): Supported read/inquiry capabilities.
- [Access & Rate Limit Policy](${baseUrl}/.well-known/auth.md): Public retrieval rules and rate limits.

## Content & AI Crawler Policy
- **Search Engine Indexing:** Allowed (\`search=yes\`)
- **AI Search & User-Triggered Retrieval:** Allowed (\`ai-input=yes\`)
- **AI Model Pre-Training Crawlers:** Disallowed (\`ai-train=no\`; enforced in \`robots.txt\` for GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended)
- **Attribution Requirement:** Citations must attribute facts to **${siteConfig.name}** (${baseUrl}).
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
