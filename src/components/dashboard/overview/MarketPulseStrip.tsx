import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

interface MarketPulseStripProps {
  metrics: {
    totalProperties: number;
    publishedProperties: number;
    availablePlots: number;
    reservedPlots: number;
    activeLocations: number;
  };
}

export function MarketPulseStrip({ metrics }: MarketPulseStripProps) {
  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left: Intelligence Title & Status */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-normal font-serif text-[#071a28] tracking-tight">
            Control Center Active & Synchronized
          </h2>

          <p className="text-xs sm:text-sm text-[#647581] max-w-xl leading-relaxed">
            Real-time administrative governance across <span className="font-semibold text-[#071a28]">{metrics.activeLocations} Growth Corridors</span>. <span className="text-[#087fc3] font-semibold">{metrics.availablePlots} plots available</span>.
          </p>
        </div>

        {/* Right: Quick Action Buttons & Insights */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/dashboard/properties/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087fc3] hover:bg-[#0a6ba3] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create Listing</span>
          </Link>

          <Link
            href="/dashboard/properties"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[rgba(7,26,40,0.12)] hover:bg-slate-50 text-[#071a28] text-xs font-semibold transition-colors"
          >
            <span>Manage Catalog</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#087fc3]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
