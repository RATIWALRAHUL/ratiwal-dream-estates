import { NextRequest, NextResponse } from "next/server";
import { MarkdownGenerator } from "@/lib/markdown/markdown-generator";

export async function GET(req: NextRequest) {
  const targetPath = req.nextUrl.searchParams.get("path") || "/";
  const cleanPath = targetPath === "/" ? "/" : targetPath.replace(/\/+$/, "");

  let mdContent: string | null = null;

  if (cleanPath === "/") {
    mdContent = await MarkdownGenerator.getHomepageMarkdown();
  } else if (cleanPath === "/properties") {
    mdContent = await MarkdownGenerator.getPropertiesCatalogMarkdown();
  } else if (cleanPath.startsWith("/properties/")) {
    const slug = cleanPath.replace("/properties/", "");
    mdContent = await MarkdownGenerator.getPropertyDetailMarkdown(slug);
  } else if (cleanPath === "/locations") {
    mdContent = await MarkdownGenerator.getLocationsCatalogMarkdown();
  } else if (cleanPath.startsWith("/locations/")) {
    const slug = cleanPath.replace("/locations/", "");
    mdContent = await MarkdownGenerator.getLocationDetailMarkdown(slug);
  } else if (cleanPath === "/insights") {
    mdContent = await MarkdownGenerator.getInsightsCatalogMarkdown();
  } else if (cleanPath.startsWith("/insights/")) {
    const slug = cleanPath.replace("/insights/", "");
    mdContent = await MarkdownGenerator.getInsightDetailMarkdown(slug);
  } else if (cleanPath === "/testimonials") {
    mdContent = await MarkdownGenerator.getTestimonialsCatalogMarkdown();
  } else if (cleanPath.startsWith("/testimonials/")) {
    const slug = cleanPath.replace("/testimonials/", "");
    mdContent = await MarkdownGenerator.getCaseStudyMarkdown(slug);
  } else if (cleanPath === "/about") {
    mdContent = await MarkdownGenerator.getAboutMarkdown();
  } else if (cleanPath === "/why-choose-us") {
    mdContent = await MarkdownGenerator.getWhyChooseUsMarkdown();
  } else if (cleanPath === "/investment") {
    mdContent = await MarkdownGenerator.getInvestmentMarkdown();
  } else if (cleanPath === "/contact") {
    mdContent = await MarkdownGenerator.getContactMarkdown();
  }

  if (!mdContent) {
    return new NextResponse("# 404 Not Found\nThe requested resource does not exist or is not publicly published.", {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept",
      },
    });
  }

  return new NextResponse(mdContent, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Vary": "Accept",
    },
  });
}
