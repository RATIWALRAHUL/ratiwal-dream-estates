import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const discoveryCard = {
    $schema: "https://modelcontextprotocol.io/schema/server.json",
    name: "ratiwal-dream-estates-knowledge",
    title: `${siteConfig.name} Knowledge Discovery Card`,
    description:
      "Read-only knowledge discovery metadata for Ratiwal Dream Estates public Markdown resources. This site does not expose an interactive MCP RPC or SSE endpoint.",
    version: "1.0.0",
    status: "metadata-only",
    interactiveMcpServer: false,
    provider: {
      name: siteConfig.name,
      url: baseUrl,
      contact: siteConfig.contact.email,
    },
    resources: [
      {
        uri: "properties://catalog",
        name: "Published Properties Catalog",
        description: "Markdown catalog of active published plotted listings.",
        mimeType: "text/markdown",
        url: `${baseUrl}/properties`,
      },
      {
        uri: "locations://guides",
        name: "Location Market Guides",
        description: "Covered locations, infrastructure context, and buyer due-diligence guides.",
        mimeType: "text/markdown",
        url: `${baseUrl}/locations`,
      },
      {
        uri: "insights://articles",
        name: "Property Due-Diligence & Legal Insights",
        description: "Guides on Section 90-A conversion, JDA patta verification, RERA, and revenue records.",
        mimeType: "text/markdown",
        url: `${baseUrl}/insights`,
      },
      {
        uri: "llms://knowledge-base",
        name: "Complete Markdown Knowledge Base",
        description: "Machine-readable knowledge summary and full catalog.",
        mimeType: "text/markdown",
        url: `${baseUrl}/llms-full.txt`,
      },
    ],
    termsOfService: `${baseUrl}/terms-of-service`,
    privacyPolicy: `${baseUrl}/privacy-policy`,
  };

  return NextResponse.json(discoveryCard, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
