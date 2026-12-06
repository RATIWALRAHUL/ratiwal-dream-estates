import { notFound } from "next/navigation";
import { getMetadata, pickFittingText } from "@/lib/seo";
import {
  getAllProperties,
  getPropertyBySlug,
  getRelatedProperties,
} from "@/lib/data/properties";
import { PropertyDetailPageClient } from "@/components/property/detail/PropertyDetailPageClient";
import { siteConfig } from "@/config/site";
import { buildPropertyFaqs } from "@/lib/property-faqs";
import { getRelatedGuides } from "@/lib/related-guides";

export const revalidate = 120;
// dynamicParams = true so a property published AFTER the build is reachable without a redeploy.
// Verified with a throwaway app on this Next version: dynamicParams=false returned 404 forever
// for post-build slugs. Unknown slugs still get a real 404 via notFound(), as long as there is
// NO loading.tsx in this route segment (a loading.tsx makes unknown slugs a streamed 200 soft-404).
export const dynamicParams = true;

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  // Primary image (isPrimary media sorts first). No image -> getMetadata's default.
  const rawImage = property.images && property.images.length > 0 ? property.images[0] : "";
  const primaryImage = rawImage.startsWith("http")
    ? rawImage
    : rawImage
    ? `${siteConfig.url}${rawImage}`
    : undefined;

  const isPlot = /plot/i.test(property.propertyType);
  const place = [property.location, property.city]
    .filter((part, i, all) => part && all.findIndex((x) => x?.toLowerCase() === part.toLowerCase()) === i)
    .join(", ");

  // Title: "[Name] Plots in [Locality], [City]" trimmed to fit 60 chars with the brand suffix.
  // Non-plot types keep "[Name] in [City]". Avoid "One Kishangarh in Kishangarh".
  const nameHasCity = property.city
    ? property.name.toLowerCase().includes(property.city.toLowerCase())
    : true;
  const maxTitle = 60 - ` | ${siteConfig.name}`.length;
  const titleCandidates = isPlot
    ? [
        `${property.name} Plots in ${place}`,
        `${property.name} Plots in ${property.location}`,
        `${property.name} Plots, ${property.location}`,
        `${property.name} Plots in ${property.city}`,
        `${property.name} Plots`,
      ]
    : [nameHasCity ? `${property.name} — ${property.propertyType}` : `${property.name} in ${property.city}`];
  const title =
    titleCandidates.find((t) => t && t.length <= maxTitle) ?? titleCandidates[titleCandidates.length - 1];

  const sizes = describePlotSizeRange(property.plotSizes);
  const kind = pluralizePropertyType(property.propertyType);
  const forSale = isPlot ? `${kind} for sale` : kind;
  const tails = [
    "View documents, connectivity and book a free site visit.",
    "View documents, connectivity and book a site visit.",
    "View documents and book a site visit.",
    "Book a site visit.",
  ];
  const descCandidates = tails.map(
    (tail) =>
      `${property.name} in ${place}: ${forSale}${sizes ? ` from ${sizes}` : ""}. ${property.priceLabel}. ${tail}`
  );
  // Prefer 140-160 chars; otherwise the first that fits 160.
  const description =
    descCandidates.find((d) => d.length >= 140 && d.length <= 160) ?? pickFittingText(descCandidates);

  return getMetadata({
    title: property.seoTitleExact || title,
    absoluteTitle: Boolean(property.seoTitleExact),
    description,
    slug: `/properties/${property.slug}`,
    image: primaryImage,
    imageAlt: primaryImage ? `${property.name}, ${property.city}` : undefined,
  });
}

/** "88 to 200 Sq. Yds" from strings like ["100 Sq. Yds", "88 Sq. Yds"]. Same unit only. */
function describePlotSizeRange(sizes: string[]): string {
  const parsed = sizes
    .map((s) => {
      const m = s.match(/^\s*([\d.,]+)\s*(Sq\.?\s*(?:Yds?|Ft))/i);
      return m ? { value: parseFloat(m[1].replace(/,/g, "")), unit: m[2].replace(/\s+/g, " ") } : null;
    })
    .filter((x): x is { value: number; unit: string } => !!x && Number.isFinite(x.value));
  if (parsed.length === 0) return "";
  const unit = parsed[0].unit;
  const values = parsed.filter((p) => p.unit.toLowerCase() === unit.toLowerCase()).map((p) => p.value);
  const fmt = (n: number) => String(Math.round(n * 100) / 100);
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? `${fmt(min)} ${unit}` : `${fmt(min)} to ${fmt(max)} ${unit}`;
}

function pluralizePropertyType(type: string): string {
  const lower = type.toLowerCase();
  return lower === "farm land" || lower === "other" ? lower : `${lower}s`;
}

// Fails the build (instead of returning []) if the database is unreachable or empty.
// An empty list would mean no property is prebuilt, so fail the build rather than ship that.
export async function generateStaticParams() {
  const properties = await getAllProperties();
  if (properties.length === 0) {
    throw new Error("generateStaticParams(properties): 0 published properties; refusing to build a site where every property 404s.");
  }
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const [property, relatedProperties] = await Promise.all([
    getPropertyBySlug(slug),
    getRelatedProperties(slug, 3),
  ]);

  if (!property) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${siteConfig.url}/properties/${property.slug}#place`,
        name: property.name,
        description: property.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: property.location,
          addressLocality: property.city,
          addressRegion: property.state,
          addressCountry: "IN",
        },
        // No geo: the Property record stores no coordinates of its own (property.coordinates is the
        // location/city centroid), so publishing it as the plot's position would be wrong. Add geo here
        // once real site coordinates are stored per property (see docs/owner-todo.md).
      },
      {
        "@type": "RealEstateListing",
        "@id": `${siteConfig.url}/properties/${property.slug}#listing`,
        name: property.name,
        url: `${siteConfig.url}/properties/${property.slug}`,
        description: property.shortDescription,
        datePosted: property.createdAt,
        dateModified: property.updatedAt,
        category: property.propertyType,
        // Offer only when a price is publicly shown (all current properties are "Price on Request").
        ...(property.publicPriceInr
          ? {
              offers: {
                "@type": "Offer",
                price: property.publicPriceInr,
                priceCurrency: "INR",
                url: `${siteConfig.url}/properties/${property.slug}`,
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/properties/${property.slug}#faq`,
        // Same Q&A as the visible <PropertyFAQ /> (single source: buildPropertyFaqs).
        mainEntity: buildPropertyFaqs(property).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Properties",
            item: `${siteConfig.url}/properties`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: property.name,
            item: `${siteConfig.url}/properties/${property.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Luxury Property Detail Client Experience */}
      <PropertyDetailPageClient
        property={property}
        relatedProperties={relatedProperties}
        guides={getRelatedGuides(property.city)}
      />
    </>
  );
}
