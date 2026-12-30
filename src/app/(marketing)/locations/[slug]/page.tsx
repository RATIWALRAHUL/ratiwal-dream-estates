import { notFound } from "next/navigation";
import { getMetadata, pickFittingText } from "@/lib/seo";
import { getAllLocations, getLocationBySlug } from "@/lib/data/locations";
import { getAllProperties } from "@/lib/data/properties";
import { getPropertiesForLocation } from "@/lib/utils/location-stats";
import { LocationDetailHero } from "@/components/locations/detail/LocationDetailHero";
import { LocationOverview } from "@/components/locations/detail/LocationOverview";
import { MicroMarketSection } from "@/components/locations/detail/MicroMarketSection";
import { InfrastructureTimeline } from "@/components/locations/detail/InfrastructureTimeline";
import { ConnectivityGrid } from "@/components/locations/detail/ConnectivityGrid";
import { MarketSnapshot } from "@/components/locations/detail/MarketSnapshot";
import { LocationPropertyGrid } from "@/components/locations/detail/LocationPropertyGrid";
import { LocationProjectTable } from "@/components/locations/detail/LocationProjectTable";
import { BuyerConsiderations } from "@/components/locations/detail/BuyerConsiderations";
import { LocationFAQ } from "@/components/locations/detail/LocationFAQ";
import { LocationFinalCTA } from "@/components/locations/detail/LocationFinalCTA";
import { siteConfig } from "@/config/site";
import { sanitizeJsonLd } from "@/lib/schema";
import { getLocationIdsWithProperties, isLocationIndexable } from "@/lib/location-indexability";
import { getRelatedGuides } from "@/lib/related-guides";
import { RelatedGuides } from "@/components/shared/RelatedGuides";
import { LinkGroups } from "@/components/shared/LinkGroups";
import { projectLinkGroups } from "@/lib/link-groups";
import { RelatedCaseStudies } from "@/components/shared/RelatedCaseStudies";
import { getCaseStudiesForLocation } from "@/data/testimonials";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = await getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  // heroImage may be empty (e.g. no photo uploaded yet), a site path, or an absolute URL.
  const hero = location.heroImage?.trim();
  const image = hero ? (hero.startsWith("http") ? hero : `${siteConfig.url}${hero}`) : undefined;
  const state = location.state?.split("/")[0].trim();
  const withProperties = await getLocationIdsWithProperties();

  return getMetadata({
    // Cities with listings lead with the projects; the rest are buying guides, so they do not promise plots for sale.
    title: withProperties.has(location.id)
      ? `Plots in ${location.name}: Projects & Guide`
      : `${location.name} Plot Buying Guide`,
    description: pickFittingText([
      `Explore residential and commercial plots, micro-markets, infrastructure, connectivity and buyer guidance for ${location.name}${state ? `, ${state}` : ""}. Book a site visit.`,
      `Explore residential and commercial plots, micro-markets, infrastructure, connectivity and buyer guidance for ${location.name}${state ? `, ${state}` : ""} with ${siteConfig.name}.`,
      `Explore residential and commercial plots, micro-markets, infrastructure, connectivity and buyer guidance for ${location.name}${state ? `, ${state}` : ""}.`,
      `Explore residential and commercial plots, micro-markets, infrastructure and buyer guidance for ${location.name}.`,
    ]),
    slug: `/locations/${location.slug}`,
    // Thin records (no FAQ / micro-markets / infrastructure) are noindex until content exists.
    noIndex: !isLocationIndexable(location, withProperties.has(location.id)),
    image,
    imageAlt: image ? `${location.name}${state ? `, ${state}` : ""}` : undefined,
  });
}

// Generate static routes at build time for all known locations
// Fails the build (instead of returning []) if the database is unreachable or empty.
export async function generateStaticParams() {
  const locations = await getAllLocations();
  if (locations.length === 0) {
    throw new Error("generateStaticParams(locations): 0 published locations; refusing to build a site where every location 404s.");
  }
  return locations.map((loc) => ({ slug: loc.slug }));
}

export const revalidate = 120;
// dynamicParams = true so a location published after the build is reachable without a redeploy.
// Unknown slugs still get a real 404 via notFound(); do NOT add a loading.tsx to this segment
// (it turns unknown slugs into a streamed 200 soft-404).
export const dynamicParams = true;

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { slug } = await params;
  
  // Parallel fetch: remove waterfall
  const [location, allProperties] = await Promise.all([
    getLocationBySlug(slug),
    getAllProperties(),
  ]);

  if (!location) {
    notFound();
  }

  // Filter properties for this specific location
  const regionalProperties = getPropertiesForLocation(allProperties, location.name);

  // Structured Data (JSON-LD) for Place & ItemList
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${siteConfig.url}/locations/${location.slug}#place`,
        name: `${location.name}, ${location.state}`,
        description: location.shortDescription,
        ...(location.coordinates
          ? { geo: { "@type": "GeoCoordinates", latitude: location.coordinates.latitude, longitude: location.coordinates.longitude } }
          : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: location.name,
          addressRegion: location.state,
          addressCountry: "IN",
        },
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
            name: "Locations",
            item: `${siteConfig.url}/locations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: location.name,
            item: `${siteConfig.url}/locations/${location.slug}`,
          },
        ],
      },
      ...(location.faq && location.faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${siteConfig.url}/locations/${location.slug}#faq`,
              // Same Q&A as the visible <LocationFAQ /> (location.faq).
              mainEntity: location.faq.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
      ...(regionalProperties.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${siteConfig.url}/locations/${location.slug}#properties`,
              name: `Properties in ${location.name}`,
              itemListElement: regionalProperties.map((prop, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: prop.name,
                url: `${siteConfig.url}/properties/${prop.slug}`,
              })),
            },
          ]
        : []),
    ],
  };

  const propertyGrid = <LocationPropertyGrid properties={regionalProperties} locationName={location.name} />;

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLd) }}
      />

      {/* 1. Location Detail Hero */}
      <LocationDetailHero location={location} propertyCount={regionalProperties.length} />

      {/* 2. Listings come first when there are any; otherwise they follow the guide content */}
      {regionalProperties.length > 0 && propertyGrid}
      <LocationProjectTable properties={regionalProperties} locationName={location.name} />

      {/* 3. Market Overview & Buyer Profiles */}
      <LocationOverview location={location} />

      {/* 4-6. Guide sections: skipped when the record has no data for them */}
      {location.microMarkets.length > 0 && (
        <MicroMarketSection location={location} allLocationProperties={regionalProperties} />
      )}
      {location.infrastructure.length > 0 && (
        <InfrastructureTimeline infrastructure={location.infrastructure} locationName={location.name} showVerified={location.hasVerifiedDate} />
      )}
      {location.connectivity.length > 0 && (
        <ConnectivityGrid connectivity={location.connectivity} locationName={location.name} />
      )}

      {/* 7. Market benchmark snapshot (renders nothing without data) */}
      <MarketSnapshot marketData={location.marketData} locationName={location.name} />

      {regionalProperties.length === 0 && propertyGrid}
      {regionalProperties.length === 0 && allProperties.length > 0 && (
        <section
          aria-labelledby="other-city-projects-heading"
          className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1100px] mx-auto py-12 sm:py-16"
        >
          <h2 id="other-city-projects-heading" className="font-heading text-2xl sm:text-3xl text-[#031C2B] font-normal mb-5">
            Current projects in other cities
          </h2>
          <LinkGroups groups={projectLinkGroups(allProperties)} />
        </section>
      )}

      {/* 8. Buyer Due Diligence Considerations & Disclosures */}
      {location.buyerConsiderations.length > 0 && (
        <BuyerConsiderations considerations={location.buyerConsiderations} locationName={location.name} />
      )}

      {/* 9. Location-Specific FAQs */}
      <LocationFAQ faq={location.faq} locationName={location.name} />

      {/* 9b. Internal links: buying guides for this market */}
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1100px] mx-auto pt-12 sm:pt-16">
        <RelatedGuides
          id="location-guides-heading"
          heading={`Buying guides before you buy in ${location.name}.`}
          guides={getRelatedGuides(location.slug)}
        />
        <RelatedCaseStudies
          id="location-case-studies-heading"
          heading={`Client stories from ${location.name}.`}
          caseStudies={getCaseStudiesForLocation(location.slug)}
        />
      </div>

      {/* 10. Location Final Advisory CTA */}
      <LocationFinalCTA locationName={location.name} />
    </>
  );
}
