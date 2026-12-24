import {
  Building2,
  CheckCircle2,
  FileClock,
  Layers,
  Clock,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import type { DashboardOverviewData } from "@/lib/services/dashboard.service";

interface SummaryCardsProps {
  metrics: DashboardOverviewData["metrics"];
}

export function SummaryCards({ metrics }: SummaryCardsProps) {
  const cards = [
    {
      label: "Total Properties",
      value: metrics.totalProperties,
      icon: Building2,
      context: `${metrics.publishedProperties} published in public catalog`,
      color: "text-[#087fc3]",
      bg: "bg-[#eaf5fa]",
      border: "border-[#087fc3]/20",
    },
    {
      label: "Live Catalog",
      value: metrics.publishedProperties,
      icon: CheckCircle2,
      context: "Visible on the website",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      label: "Draft & Review",
      value: metrics.draftOrReviewProperties,
      icon: FileClock,
      context: "Not published yet",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
    {
      label: "Available Plots",
      value: metrics.availablePlots,
      icon: Layers,
      context: `Out of ${metrics.totalPlotOptions} total inventory units`,
      color: "text-[#087fc3]",
      bg: "bg-[#eaf5fa]",
      border: "border-[#087fc3]/20",
    },
    {
      label: "Reserved Units",
      value: metrics.reservedPlots,
      icon: Clock,
      context: "Plots marked as reserved",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-200",
    },
    {
      label: "Active Corridors",
      value: metrics.activeLocations,
      icon: MapPin,
      context: "Published location pages",
      color: "text-[#0a6ba3]",
      bg: "bg-[#eaf5fa]",
      border: "border-[#42b7e8]/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="group relative p-6 rounded-3xl bg-gradient-to-br from-white via-[#fffdf8] to-[#fbf9f4] border border-[rgba(7,26,40,0.08)] shadow-[0_4px_24px_rgba(7,26,40,0.03)] hover:shadow-[0_8px_32px_rgba(7,26,40,0.07)] hover:border-[rgba(7,26,40,0.16)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            {/* Subtle background glow on hover */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#eaf5fa]/50 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div>
              {/* Header: Label + Icon */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#647581]">
                    {c.label}
                  </span>
                </div>

                <div
                  className={`w-10 h-10 rounded-2xl ${c.bg} ${c.color} border ${c.border} flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Metric Value */}
              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="text-3xl sm:text-4xl font-normal font-serif text-[#071a28] tracking-tight">
                  {c.value.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            {/* Context Footer */}
            <div className="mt-4 pt-3 border-t border-[rgba(7,26,40,0.05)] flex items-center justify-between text-[11px] text-[#647581] font-mono">
              <span className="truncate">{c.context}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#647581] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
