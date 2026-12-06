"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Compass, RotateCcw } from "lucide-react";
import { Location } from "@/types/location";
import type { Property } from "@/types/property";
import { LocationCard } from "./LocationCard";
import { LocationFilters } from "./LocationFilters";

interface LocationDirectoryProps {
  locations: Location[];
  properties: Property[];
}

function LocationQuerySync({
  onSync,
}: {
  onSync: (state: string, type: string) => void;
}) {
  const searchParams = useSearchParams();
  const state = searchParams.get("state") || "all";
  const type = searchParams.get("type") || "all";

  useEffect(() => {
    onSync(state, type);
  }, [state, type, onSync]);

  return null;
}

export function LocationDirectory({ locations, properties }: LocationDirectoryProps) {
  const [activeState, setActiveState] = useState("all");
  const [activeType, setActiveType] = useState("all");

  const stateOptions = useMemo(() => {
    const stateCounts: Record<string, number> = {};
    locations.forEach((loc) => {
      const stateKey = loc.state.includes("Rajasthan")
        ? "Rajasthan"
        : loc.state.includes("Gujarat")
        ? "Gujarat"
        : "Maharashtra";
      stateCounts[stateKey] = (stateCounts[stateKey] || 0) + 1;
    });

    return [
      { label: "Rajasthan Corridors", value: "Rajasthan", count: stateCounts["Rajasthan"] || 0 },
      ...(stateCounts["Gujarat"]
        ? [{ label: "Gujarat (Dholera)", value: "Gujarat", count: stateCounts["Gujarat"] }]
        : []),
      { label: "Maharashtra (MMR)", value: "Maharashtra", count: stateCounts["Maharashtra"] || 0 },
    ];
  }, [locations]);

  const typeOptions = useMemo(() => {
    return [
      { label: "Residential Plots", value: "Residential" },
      { label: "Commercial & Logistics", value: "Commercial" },
    ];
  }, []);

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const matchState =
        activeState === "all" ||
        loc.state.toLowerCase().includes(activeState.toLowerCase());

      const matchType =
        activeType === "all" ||
        loc.propertyTypes.some((pt) => pt.toLowerCase().includes(activeType.toLowerCase()));

      return matchState && matchType;
    });
  }, [locations, activeState, activeType]);

  const handleSync = useMemo(
    () => (state: string, type: string) => {
      setActiveState(state);
      setActiveType(type);
    },
    []
  );

  return (
    <section id="location-directory" className="py-16 md:py-24 bg-white" aria-labelledby="directory-heading">
      <Suspense fallback={null}>
        <LocationQuerySync onSync={handleSync} />
      </Suspense>

      <div className="max-w-[1320px] w-[calc(100%-48px)] mx-auto">
        <div className="max-w-[720px] mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(7,132,200,0.08)] border border-[rgba(7,132,200,0.2)] text-[#0784C8] text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Explore By Market</span>
          </div>
          <h2
            id="directory-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] text-[#031C2B] font-normal leading-tight tracking-tight mb-3"
          >
            Find the market that fits your goals.
          </h2>
          <p className="text-sm sm:text-base text-[#4a6171] leading-relaxed">
            Every covered market includes statutory zoning context, masterplan overview, documentation considerations,
            and direct advisory access.
          </p>
        </div>

        <LocationFilters
          activeState={activeState}
          activeType={activeType}
          stateOptions={stateOptions}
          typeOptions={typeOptions}
          totalCount={locations.length}
          onFilterChange={handleSync}
        />

        {filteredLocations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredLocations.map((location) => (
              <LocationCard key={location.id} location={location} properties={properties} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 rounded-2xl bg-[#F5F1E9] border border-[rgba(7,26,40,0.08)] max-w-[620px] mx-auto">
            <Compass className="w-10 h-10 text-[#0784C8] mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-heading text-2xl text-[#031C2B] font-normal mb-2">
              No matching operating markets found
            </h3>
            <p className="text-sm text-[#4a6171] mb-6">
              Try adjusting your region or property category filters.
            </p>
            <Link
              href="/locations#location-directory"
              onClick={() => handleSync("all", "all")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#031C2B] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#082B3B] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show All Covered Markets</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
