"use client";

import { MessageCircle, Calendar, Send, ShieldCheck, CheckCircle2, PhoneCall } from "lucide-react";
import { Property, PlotOption } from "@/types/property";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

interface StickyPropertyInquiryProps {
  property: Property;
  selectedOption?: PlotOption | null;
  onOpenEnquiryModal: () => void;
  onOpenSiteVisitModal: () => void;
}

export function StickyPropertyInquiry({
  property,
  selectedOption,
  onOpenEnquiryModal,
  onOpenSiteVisitModal,
}: StickyPropertyInquiryProps) {
  const whatsappUrl = generateWhatsAppUrl({
    type: "property",
    propertyName: property.name,
    locationName: `${property.location}, ${property.city}`,
  });

  return (
    <div className="space-y-3.5">
      {/* 1. Main Pricing & Booking Card */}
      <div className="p-6 rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-[0_12px_36px_rgba(7,26,40,0.06)]">
        {/* Header Badge */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[rgba(7,26,40,0.06)]">
          <span className="text-[11px] font-bold text-[#0784C8] uppercase tracking-wider">
            Advisory Desk
          </span>
          {property.verified && (
            <span className="text-[11px] text-[#10854d] font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#24D17F]" />
              Verified Listing
            </span>
          )}
        </div>

        {/* Price & Selected Plot */}
        <div className="mb-5">
          <span className="text-[11px] font-medium text-[#536574] uppercase tracking-wider block mb-1">
            {selectedOption ? `Selected: ${selectedOption.label}` : "Indicative Investment"}
          </span>
          <div className="text-2xl sm:text-3xl font-heading font-bold text-[#071A28] leading-tight">
            {selectedOption ? selectedOption.basePriceLabel : property.priceLabel}
          </div>
          {selectedOption ? (
            <span className="text-xs text-[#0784C8] font-mono block mt-1 font-medium">
              {selectedOption.areaSqYd} Sq. Yds{selectedOption.widthFt > 0 && selectedOption.lengthFt > 0 ? ` (${selectedOption.widthFt} x ${selectedOption.lengthFt} ft)` : " - Dimensions on request"}
            </span>
          ) : property.verified ? (
            <span className="text-[11px] text-[#536574] font-mono block mt-1">
              Ask us for the title and approval papers
            </span>
          ) : null}
        </div>

        {/* Primary Actions */}
        <div className="space-y-2.5">
          {/* WhatsApp Direct */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#1fb355] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all focus-visible:outline min-h-[44px]"
            aria-label={`Chat with advisor on WhatsApp about ${property.name}`}
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Schedule Site Visit */}
          <button
            type="button"
            onClick={onOpenSiteVisitModal}
            className="w-full py-3 px-4 rounded-full bg-[#031C2B] hover:bg-[#0784C8] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs focus-visible:outline min-h-[44px]"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Site Visit</span>
          </button>

          {/* Send Direct Enquiry */}
          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="w-full py-3 px-4 rounded-full bg-[#F5F1E9] hover:bg-[#eae4d7] text-[#071A28] font-semibold text-xs border border-[rgba(7,26,40,0.08)] flex items-center justify-center gap-2 transition-all focus-visible:outline min-h-[44px]"
          >
            <Send className="w-4 h-4 text-[#0784C8]" />
            <span>Send Enquiry Email</span>
          </button>
        </div>

        {/* Trust Points */}
        <div className="mt-5 pt-4 border-t border-[rgba(7,26,40,0.06)] space-y-2 text-[11px] text-[#536574]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#24D17F] flex-shrink-0" />
            <span>Help with the 30-year title search</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0784C8] flex-shrink-0" />
            <span>Direct Landowner &amp; Developer Rates</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#52BDE9] flex-shrink-0" />
            <span>On-Site Escort &amp; Boundary Demarcation</span>
          </div>
        </div>
      </div>

      {/* 2. Secondary Advisory Assistance Badge */}
      <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[rgba(7,26,40,0.06)] flex items-start gap-3 text-[#071A28]">
        <div className="w-8 h-8 rounded-lg bg-white text-[#0784C8] flex items-center justify-center flex-shrink-0 shadow-2xs mt-0.5">
          <PhoneCall className="w-4 h-4" />
        </div>
        <div>
          <span className="text-xs font-bold text-[#071A28] block mb-0.5">
            Dedicated Advisory Desk
          </span>
          <p className="text-[11px] text-[#536574] leading-relaxed">
            Need customized dimensions, khatedari verification, or bank loan eligibility assistance? Speak directly with our advisory desk.
          </p>
        </div>
      </div>
    </div>
  );
}
