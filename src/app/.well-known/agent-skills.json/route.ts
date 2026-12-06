import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const skillsIndex = {
    $schema: "https://agent-skills.org/schema/v1/skills.json",
    version: "1.0.0",
    serviceName: siteConfig.name,
    serviceUrl: baseUrl,
    skills: [
      {
        id: "fetch-property-catalog",
        name: "Fetch Public Properties Catalog",
        description: "Retrieve active, published plotted land listings with plot area ranges and current price status.",
        endpoint: `${baseUrl}/properties`,
        supportedFormats: ["text/markdown", "text/html"],
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: false,
        status: "active",
      },
      {
        id: "fetch-property-detail",
        name: "Read Single Property Details",
        description: "Retrieve specifications, listed documents, connectivity, and RERA registration numbers for a published property slug.",
        endpointPattern: `${baseUrl}/properties/{slug}`,
        supportedFormats: ["text/markdown", "text/html"],
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: false,
        status: "active",
      },
      {
        id: "fetch-location-intelligence",
        name: "Read Location Market Guide",
        description: "Access infrastructure overview, connectivity context, and due-diligence notes for a covered market slug.",
        endpointPattern: `${baseUrl}/locations/{slug}`,
        supportedFormats: ["text/markdown", "text/html"],
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: false,
        status: "active",
      },
      {
        id: "fetch-insights-guides",
        name: "Read Legal & Due-Diligence Guides",
        description: "Retrieve guides covering Section 90-A land conversion, JDA patta verification, RERA, and plot buying due diligence.",
        endpointPattern: `${baseUrl}/insights/{slug}`,
        supportedFormats: ["text/markdown", "text/html"],
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: false,
        status: "active",
      },
      {
        id: "read-knowledge-catalog",
        name: "Read Complete LLMs Knowledge Base",
        description: "Fetch the full structured Markdown catalog containing active properties, locations, and due-diligence insights.",
        endpoint: `${baseUrl}/llms-full.txt`,
        supportedFormats: ["text/markdown"],
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: false,
        status: "active",
      },
      {
        id: "submit-buyer-inquiry",
        name: "Submit Buyer Inquiry / Site Visit Request",
        description: "Submits client contact details and property interest to the advisory team.",
        endpoint: `${baseUrl}/api/enquiries`,
        method: "POST",
        authentication: "none",
        rateLimited: true,
        requiresHumanConfirmation: true,
        status: "active",
      },
    ],
  };

  return NextResponse.json(skillsIndex, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
