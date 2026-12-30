import { Building, ShieldCheck, Ruler, User, Clock } from "lucide-react";
import { Property } from "@/types/property";
import { isBuiltUnits, propertyTypeLabel, summarizePlotSizes } from "@/lib/utils/plot-sizes";
import { formatReraDate, reraStatusText } from "@/lib/utils/rera";

interface PropertyQuickFactsProps {
  property: Property;
}

export function PropertyQuickFacts({ property }: PropertyQuickFactsProps) {
  const rera = property.reraInfo;
  const facts = [
    {
      icon: Building,
      label: "Property Classification",
      value: propertyTypeLabel(property),
      subtext: undefined,
    },
    {
      icon: Ruler,
      label: isBuiltUnits(property.plotSizes) ? "Available Unit Sizes" : "Available Plot Dimensions",
      value: summarizePlotSizes(property.plotSizes),
      subtext: undefined,
    },
    // Always shown. With no number on record it reads "RERA No.: —" and makes no approval claim.
    {
      icon: ShieldCheck,
      label: property.reraInfo?.reraNumber ? "RERA registered" : "RERA No.",
      value: property.reraInfo?.reraNumber || "—",
      subtext: property.reraInfo?.reraNumber ? "Check it on the RERA portal" : undefined,
    },
    // The RERA record wins over the stored possession text, which can be out of date.
    ...(rera?.projectStatus
      ? [{ icon: Clock, label: "Status on RERA", value: reraStatusText(rera), subtext: undefined }]
      : property.possessionTimeline
      ? [{ icon: Clock, label: "Possession", value: property.possessionTimeline, subtext: undefined }]
      : []),
    ...(rera?.promoterName
      ? [{
          icon: User,
          label: "RERA promoter",
          value: rera.promoterName,
          subtext: rera.checkedAt ? `Record checked ${formatReraDate(rera.checkedAt)}` : undefined,
        }]
      : []),
  ];

  return (
    <section aria-label="Key Property Facts" className="mb-8 sm:mb-12">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {facts.map((fact, idx) => {
          const Icon = fact.icon;
          // A leftover last card spans the phone row, so its value moves to the right side.
          const wide = facts.length % 2 === 1 && idx === facts.length - 1;
          return (
            <div
              key={idx}
              className={`p-3.5 sm:p-5 rounded-2xl bg-white border border-[rgba(7,26,40,0.08)] shadow-[0_2px_12px_rgba(7,26,40,0.03)] flex flex-col transition-all duration-200 hover:border-[rgba(8,127,195,0.25)] hover:shadow-sm ${wide ? "max-md:col-span-2 max-md:flex-row max-md:items-center max-md:justify-between max-md:gap-3" : ""}`}
            >
              <div className={`flex items-center gap-2 mb-2 min-w-0 ${wide ? "max-md:mb-0" : ""}`}>
                <div className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-lg bg-[var(--cyan-soft)] text-[#0773b0] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-semibold text-[#0773b0] uppercase tracking-wide sm:tracking-wider leading-tight">
                  {fact.label}
                </span>
              </div>

              <div className={`min-w-0 ${wide ? "max-md:text-right" : ""}`}>
                <span className="text-xs sm:text-sm font-semibold text-[#071A28] leading-snug block mb-1">
                  {fact.value}
                </span>
                {fact.subtext && (
                  <span className="text-[10.5px] sm:text-[11px] text-[#536574] font-normal block leading-tight">
                    {fact.subtext}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
