"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Compass, MapPin, Building2, ShieldCheck, MessageCircle } from "lucide-react";
import { Location } from "@/types/location";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { formatVerifiedDate } from "@/lib/utils/verified-date";

interface LocationDetailHeroProps {
  location: Location;
  propertyCount: number;
}

export function LocationDetailHero({ location, propertyCount }: LocationDetailHeroProps) {
  const hasCommercialPlots = location.propertyTypes.some((type) => type.startsWith("Commercial"));
  const headlinePrefix =
    propertyCount === 0 ? "A Plot Buyer’s Guide to" : hasCommercialPlots ? "Residential & Commercial Plots in" : "Residential Plots in";

  // The shared <Breadcrumbs> component already renders the leading "Home" link.
  const breadcrumbItems = [
    { label: "Locations", href: "/locations" },
    { label: location.name, href: `/locations/${location.slug}` },
  ];

  const whatsappUrl = generateWhatsAppUrl({
    type: "location",
    locationName: location.name,
  });

  return (
    <section
      className="relative pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 overflow-hidden border-b border-[rgba(7,26,40,0.06)]"
      aria-labelledby="location-detail-hero-heading"
    >
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(66,183,232,0.1),transparent_70%)] blur-3xl" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs Navigation */}
        <div className="mb-6 sm:mb-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Location Info */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Location Tag */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-[#087fc3] text-xs font-semibold border border-sky-100/80 shadow-2xs">
                <MapPin size={13} className="text-[#087fc3]" />
                <span>{location.name}, {location.state}</span>
              </span>
              {location.region && (
                <span className="text-xs text-slate-500 font-medium">
                  • {location.region}
                </span>
              )}
            </div>

            {/* Headline */}
            <h1
              id="location-detail-hero-heading"
              className="font-instrument text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] text-[var(--midnight)] font-normal leading-[1.08] tracking-tight mb-4"
            >
              {headlinePrefix}{" "}
              <span className="italic text-[#087fc3]">{location.name}.</span>
            </h1>

            {/* Short Tagline & Editorial Description */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl mb-6 font-normal">
              {location.shortDescription}
            </p>

            {/* Badges Bar: Available listings & Property categories */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              {propertyCount > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[rgba(7,26,40,0.1)] text-xs text-[var(--midnight)] font-semibold shadow-xs">
                  <Building2 className="w-3.5 h-3.5 text-[var(--ratiwal-blue)]" />
                  <span>{propertyCount} {propertyCount === 1 ? "listed project" : "listed projects"}</span>
                </div>
              )}

              {location.propertyTypes.map((type, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-[var(--mist-blue)] border border-[rgba(8,127,195,0.15)] text-xs font-medium text-[var(--ratiwal-blue)]"
                >
                  {type}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#properties"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--midnight)] hover:bg-[#082B3B] text-white font-semibold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>View properties in {location.name}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1fb355] text-[#031C2B] text-xs font-bold shadow-xs transition-all"
                aria-label={`Speak with an advisor about ${location.name} on WhatsApp (opens in a new tab)`}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Speak with an advisor</span>
              </a>
            </div>

            {/* Verification Timestamp */}
            {location.hasVerifiedDate && (
              <p className="text-[11.5px] text-[var(--text-muted)] mt-5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10b981]" />
                <span>
                  Page facts last checked: {formatVerifiedDate(location.lastVerifiedAt)}
                </span>
              </p>
            )}
          </div>

          {/* Right Column: Hero Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-[rgba(7,26,40,0.1)] shadow-lg bg-[#072435]">
              {location.heroImage?.trim() ? (
                <Image
                  src={location.heroImage.trim()}
                  alt={`Planned plotted development in ${location.name}, ${location.state}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              ) : (
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#071a28] via-[#0c314a] to-[#087fc3]/60 flex items-center justify-center p-6 text-center"
                  aria-label={`${location.name}, ${location.state} investment corridor`}
                >
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-[#52BDE9]">
                      {location.state}
                    </span>
                    <p className="font-instrument text-2xl sm:text-3xl text-white">
                      {location.name}
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(3,28,43,0.75)] via-transparent to-transparent opacity-80" />

              {/* Coordinates Pill */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[rgba(3,28,43,0.92)] backdrop-blur-md border border-[rgba(255,255,255,0.14)] flex items-center justify-between text-xs text-white">
                <span className="flex items-center gap-1.5 text-[#52BDE9] font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  {location.name}, {location.state}
                </span>
                {location.coordinates && (
                  <span className="text-[#a0b6c6] font-mono text-[11px]">
                    {location.coordinates.latitude.toFixed(4)}° N, {location.coordinates.longitude.toFixed(4)}° E
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
