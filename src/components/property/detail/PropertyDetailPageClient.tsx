"use client";

import { useState } from "react";
import { Property, PlotOption } from "@/types/property";
import { Reveal } from "@/components/home/Reveal";
import { PropertyDetailHero } from "./PropertyDetailHero";
import { PropertyCinematicGallery } from "./PropertyCinematicGallery";
import { PropertyQuickFacts } from "./PropertyQuickFacts";
import { PropertyOverview } from "./PropertyOverview";
import { PlotOptionsTable } from "./PlotOptionsTable";
import { PropertyAreaCalculator } from "./PropertyAreaCalculator";
import { PropertyMasterplan } from "./PropertyMasterplan";
import { PropertyBrochureDownloads } from "./PropertyBrochureDownloads";
import { PropertyDocumentStatus } from "./PropertyDocumentStatus";
import { PropertyAmenities } from "./PropertyAmenities";
import { PropertyConnectivityTimeline } from "./PropertyConnectivityTimeline";
import dynamic from "next/dynamic";
import { PropertyLocationMap } from "./PropertyLocationMap";
import { EmbeddedSiteVisit } from "./EmbeddedSiteVisit";
import { StickyPropertyInquiry } from "./StickyPropertyInquiry";
import { MobilePropertyActionBar } from "./MobilePropertyActionBar";
import { PropertyFAQ } from "./PropertyFAQ";
import { RelatedGuides } from "@/components/shared/RelatedGuides";
import type { GuideLink } from "@/lib/related-guides";
import { LinkGroups } from "@/components/shared/LinkGroups";
import type { LinkGroup } from "@/lib/link-groups";
import { isBuiltUnits } from "@/lib/utils/plot-sizes";
import { RelatedPropertiesGrid } from "./RelatedPropertiesGrid";
import { PropertyFinalCTA } from "./PropertyFinalCTA";

// Code-split heavy interactive modals so they don't block the critical rendering path
const Modal = dynamic(
  () => import("@/components/ui/Modal").then((m) => m.Modal),
  { ssr: false }
);
const EnquiryForm = dynamic(
  () => import("@/components/forms/EnquiryForm").then((m) => m.EnquiryForm),
  { ssr: false }
);
const SiteVisitForm = dynamic(
  () => import("@/components/forms/SiteVisitForm").then((m) => m.SiteVisitForm),
  { ssr: false }
);

interface PropertyDetailPageClientProps {
  property: Property;
  relatedProperties: Property[];
  guides?: GuideLink[];
  otherProjects?: LinkGroup[];
}

export function PropertyDetailPageClient({
  property,
  relatedProperties,
  guides = [],
  otherProjects = [],
}: PropertyDetailPageClientProps) {
  const [selectedOption, setSelectedOption] = useState<PlotOption | null>(
    property.plotOptions && property.plotOptions.length > 0 ? property.plotOptions[0] : null
  );

  const units = isBuiltUnits(property.plotSizes);

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isVisitOpen, setIsVisitOpen] = useState(false);

  const handleSelectOption = (opt: PlotOption) => {
    setSelectedOption(opt);
    // Smooth scroll to calculator
    const calcEl = document.getElementById("area-calculator");
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="pt-20 sm:pt-22 md:pt-24 pb-20 sm:pb-24 bg-[#FFFDF8]">
      <div className="max-w-[1240px] w-[calc(100%-32px)] sm:w-[calc(100%-48px)] mx-auto">
        {/* 1. Property Hero */}
        <PropertyDetailHero
          property={property}
          onOpenSiteVisit={() => setIsVisitOpen(true)}
        />

        {/* 2. Cinematic Gallery */}
        <PropertyCinematicGallery
          images={property.images}
          imageAlts={property.imageAlts}
          videos={property.videos}
          propertySlug={property.slug}
          propertyName={property.name}
        />

        {/* 3. Main Content Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Left Reading & Interactive Column (8 cols) */}
          <div className="lg:col-span-8 min-w-0">
            {/* Quick Property Facts */}
            <PropertyQuickFacts property={property} />

            {/* Property Overview */}
            <Reveal>
              <PropertyOverview property={property} />
            </Reveal>

            {/* Plot Options & Pricing Table */}
            <PlotOptionsTable
              propertyName={property.name}
              units={units}
              plotOptions={property.plotOptions}
              selectedOptionId={selectedOption?.id}
              onSelectOption={handleSelectOption}
            />

            {/* Square-Yards / Area & Price Calculator */}
            <PropertyAreaCalculator
              units={units}
              plotOptions={property.plotOptions}
              selectedOption={selectedOption}
            />

            {/* Masterplan & Layout Plan */}
            <Reveal>
              <PropertyMasterplan
                masterplan={property.masterplan}
                propertyName={property.name}
              />
            </Reveal>

            {/* Brochure & Document Downloads */}
            <Reveal>
              <PropertyBrochureDownloads
                brochure={property.brochure}
                propertyName={property.name}
              />
            </Reveal>

            {/* Documentation & Verification Status */}
            <Reveal>
              <PropertyDocumentStatus
                units={units}
                documents={property.documentsList}
                propertyName={property.name}
              />
            </Reveal>

            {/* Amenities & Project Highlights */}
            <Reveal>
              <PropertyAmenities
                amenities={property.amenitiesList}
                propertyName={property.name}
              />
            </Reveal>

            {/* Infrastructure & Connectivity Timeline */}
            <Reveal>
              <PropertyConnectivityTimeline property={property} />
            </Reveal>

            {/* Location Map */}
            <Reveal>
              <PropertyLocationMap property={property} />
            </Reveal>

            {/* Embedded Site-Visit Booking Experience */}
            <Reveal>
              <EmbeddedSiteVisit property={property} />
            </Reveal>

            {/* Property FAQ Accordion */}
            <Reveal>
              <PropertyFAQ property={property} />
            </Reveal>

            {/* Internal links: buying guides relevant to this property's market */}
            <Reveal>
              <RelatedGuides
                id="property-guides-heading"
                heading={`Buying guides for ${property.name} ${units ? "buyers" : "plot buyers"}.`}
                guides={guides}
              />
            </Reveal>
          </div>

          {/* Sticky Inquiry Side Panel (4 cols on desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 self-start">
            <StickyPropertyInquiry
              property={property}
              selectedOption={selectedOption}
              onOpenEnquiryModal={() => setIsEnquiryOpen(true)}
              onOpenSiteVisitModal={() => setIsVisitOpen(true)}
            />
          </aside>
        </div>

        {/* Related Properties */}
        <Reveal>
          <RelatedPropertiesGrid
            relatedProperties={relatedProperties}
            currentPropertyName={property.name}
          />
        </Reveal>

        {otherProjects.length > 0 && (
          <section aria-labelledby="other-projects-heading" className="mt-10 sm:mt-14">
            <h2 id="other-projects-heading" className="font-heading text-2xl text-[#031C2B] font-normal mb-5">
              Other projects by city
            </h2>
            <LinkGroups groups={otherProjects} />
          </section>
        )}
      </div>

      {/* Final Conversion Section */}
      <PropertyFinalCTA
        propertyName={property.name}
        locationName={`${property.location}, ${property.city}`}
      />

      {/* Mobile Bottom Action Bar */}
      <MobilePropertyActionBar
        property={property}
        selectedOption={selectedOption}
        onOpenSiteVisitModal={() => setIsVisitOpen(true)}
      />

      {/* Enquiry Modal */}
      <Modal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        title={`Enquire: ${property.name}`}
      >
        <EnquiryForm
          propertyId={property.id}
          propertySlug={property.slug}
          preferredLocation={property.city}
          propertyType={property.propertyType}
          onSuccess={() => setIsEnquiryOpen(false)}
        />
      </Modal>

      {/* Site Visit Modal */}
      <Modal
        isOpen={isVisitOpen}
        onClose={() => setIsVisitOpen(false)}
        title={`Schedule Site Visit — ${property.name}`}
      >
        <SiteVisitForm
          propertyId={property.id}
          propertyName={property.name}
          onSuccess={() => setIsVisitOpen(false)}
        />
      </Modal>
    </div>
  );
}
