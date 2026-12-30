import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPublishedCaseStudies } from "@/data/testimonials";
import { getAllApprovedArticles } from "@/data/insights";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Property } from "@/models/Property";
import { Location } from "@/models/Location";
import { staticPageDate } from "@/lib/page-dates";
import { legalApproval } from "@/config/legal";
import { getLocationIdsWithProperties, isLocationIndexable } from "@/lib/location-indexability";
import { getLatestPublishedFaqDate } from "@/lib/data/faqs";

type Entry = MetadataRoute.Sitemap[number];

const MAX_IMAGES_PER_URL = 10;

/**
 * Sitemap. Only indexable, canonical (www) URLs; every lastmod comes from data.
 *
 * FAILS LOUDLY: if the database is unreachable, or returns no published properties
 * or locations, this throws. A build must fail rather than ship a sitemap that has
 * silently lost every property URL (the old behaviour fell back to stale static data).
 * There is deliberately no fallback.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  // Never fall back to "now": a record without a real date is a data error.
  const dateOf = (d: Date | undefined, what: string) => {
    if (!d) throw new Error(`sitemap: ${what} has no updatedAt`);
    return new Date(d);
  };
  const abs = (u: string) => (u.startsWith("http") ? u : `${baseUrl}${u.startsWith("/") ? "" : "/"}${u}`);

  // 1. Static pages (dates from src/lib/page-dates.ts, never `new Date()`)
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/properties", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/locations", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/investment", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/why-choose-us", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/testimonials", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/insights", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
    // Unapproved policy: listed only once NEXT_PUBLIC_BOOKING_POLICY_APPROVED=true.
    ...(legalApproval.bookingPolicy ? [{ path: "/booking-refund-policy", priority: 0.3, changeFrequency: "yearly" as const }] : []),
  ];
  // 2. Published properties (database only)
  await connectToDatabase();
  const latestFaqDate = await getLatestPublishedFaqDate();
  const latestInsightDate = new Date(
    Math.max(...getAllApprovedArticles().map((a) => new Date(a.updatedAt || a.publishedAt).getTime()))
  );

  const props = await Property.find(
    { publicationStatus: "PUBLISHED", archivedAt: null, "seo.noIndex": { $ne: true } },
    { slug: 1, updatedAt: 1, media: 1 }
  ).lean();
  if (props.length === 0) {
    throw new Error("sitemap: database returned 0 published properties; refusing to emit a degraded sitemap.");
  }
  const locs = await Location.find(
    { publicationStatus: "PUBLISHED", archivedAt: null },
    { slug: 1, updatedAt: 1, heroImage: 1, faq: 1, microMarkets: 1, infrastructureHighlights: 1 }
  ).lean();
  if (locs.length === 0) {
    throw new Error("sitemap: database returned 0 published locations; refusing to emit a degraded sitemap.");
  }
  const newest = (records: { updatedAt?: Date }[]) =>
    new Date(Math.max(...records.map((r) => new Date(r.updatedAt ?? 0).getTime())));
  const hubDates: Record<string, Date | null> = {
    "/faq": latestFaqDate,
    "/insights": latestInsightDate,
    "/properties": newest(props),
    "/locations": newest(locs),
  };

  const staticUrls: Entry[] = staticRoutes.map((r) => {
    const baseStaticDate = staticPageDate(r.path);
    // Hub pages also change when their own content does.
    const contentDate = hubDates[r.path];
    const lastModified = contentDate && contentDate > baseStaticDate ? contentDate : baseStaticDate;

    return {
      url: `${baseUrl}${r.path}`,
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      // Homepage carries the current logo as its sitemap image (same file as the JSON-LD logo).
      ...(r.path === "" ? { images: [`${baseUrl}/images/brand/ratiwal-logo-square.png`] } : {}),
    };
  });
  const propertyUrls: Entry[] = props.map((p) => {
    const images = [...(p.media ?? [])]
      .filter((m) => m.publicationStatus === "ACTIVE" && m.url && m.type !== "VIDEO")
      .sort((a, b) => (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0) || (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      .slice(0, MAX_IMAGES_PER_URL)
      .map((m) => abs(m.url));
    return {
      url: `${baseUrl}/properties/${p.slug}`,
      lastModified: dateOf(p.updatedAt, `property ${p.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(images.length > 0 ? { images } : {}),
    };
  });

  // 3. Published, indexable locations (thin records are noindex and excluded)
  const withProperties = await getLocationIdsWithProperties();
  const locationUrls: Entry[] = locs
    .filter((l) => isLocationIndexable(l, withProperties.has(String(l._id))))
    .map((l) => ({
      url: `${baseUrl}/locations/${l.slug}`,
      lastModified: dateOf(l.updatedAt, `location ${l.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      ...(l.heroImage?.url ? { images: [abs(l.heroImage.url)] } : {}),
    }));

  // 4. Case studies and insights (dates from their own data)
  const caseStudyUrls: Entry[] = getAllPublishedCaseStudies().map((cs) => ({
    url: `${baseUrl}/testimonials/${cs.slug}`,
    lastModified: new Date(cs.lastReviewedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const insightUrls: Entry[] = getAllApprovedArticles().map((art) => ({
    url: `${baseUrl}/insights/${art.slug}`,
    lastModified: new Date(art.updatedAt || art.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 5. De-duplicate (first occurrence wins)
  const seen = new Set<string>();
  return [...staticUrls, ...propertyUrls, ...locationUrls, ...caseStudyUrls, ...insightUrls].filter((e) => {
    if (seen.has(e.url)) return false;
    seen.add(e.url);
    return true;
  });
}
