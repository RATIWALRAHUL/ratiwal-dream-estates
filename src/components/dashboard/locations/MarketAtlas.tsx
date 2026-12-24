"use client";

import Link from "next/link";
import { MapPin, Building2, Layers, ArrowUpRight } from "lucide-react";
import type { PaginatedLocationsResult } from "@/lib/services/dashboard.service";

interface MarketAtlasProps {
  summary: PaginatedLocationsResult["summary"];
  activeState?: string;
  onSelectState?: (state: string) => void;
}

export function MarketAtlas({ summary, activeState = "ALL" }: MarketAtlasProps) {
  const statCards = [
    {
      label: "Active Corridors",
      value: summary?.activeMarkets ?? 0,
      sublabel: `${summary?.totalLocations ?? 0} Total Mapped Hubs`,
      icon: MapPin,
      highlight: true,
    },
    {
      label: "Master-Planned Parcels",
      value: summary?.totalProperties ?? 0,
      sublabel: "Townships & Land Units",
      icon: Building2,
      highlight: false,
    },
    {
      label: "Available Plot Inventory",
      value: summary?.totalAvailablePlots ?? 0,
      sublabel: "Ready for Registry / Token",
      icon: Layers,
      highlight: false,
    },
  ];

  return (
    <div className="rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-xs">
      <div className="p-5 sm:p-6 flex flex-col justify-between gap-8">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-[#071a28] font-normal leading-tight tracking-tight">
              Growth corridors &amp; land hubs
            </h2>

            <p className="text-xs sm:text-sm text-[#647581] mt-2 max-w-2xl leading-relaxed font-body">
              Monitor real-time masterplan density, statutory zoning clearances, and active plot inventories across North-Western &amp; Western employment expressways.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="shrink-0 flex items-center gap-3">
            <Link
              href="/dashboard/locations/new"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087fc3] hover:bg-[#0a6ba3] text-white text-xs font-semibold transition-colors"
            >
              <span>Add Location</span>
            </Link>

            <Link
              href="/locations"
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[rgba(7,26,40,0.12)] hover:bg-slate-50 text-[#071a28] text-xs font-semibold transition-colors"
            >
              <span>Explore Public Hub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#087fc3]" />
            </Link>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-[rgba(7,26,40,0.06)]">
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#f8f7f4] border border-[rgba(7,26,40,0.06)] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#647581] font-medium font-body">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#087fc3] shrink-0" aria-hidden="true" />
                </div>

                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#071a28] font-normal tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10.5px] text-[#647581] font-mono mt-0.5">
                    {stat.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
