"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

interface LocationFiltersProps {
  activeState: string;
  activeType: string;
  stateOptions: Array<{ label: string; value: string; count: number }>;
  typeOptions: Array<{ label: string; value: string }>;
  totalCount: number;
  onFilterChange: (state: string, type: string) => void;
}

export function LocationFilters({
  activeState,
  activeType,
  stateOptions,
  typeOptions,
  totalCount,
  onFilterChange,
}: LocationFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const updateUrlAndState = (nextState: string, nextType: string) => {
    onFilterChange(nextState, nextType);
    const params = new URLSearchParams();
    if (nextState !== "all") params.set("state", nextState);
    if (nextType !== "all") params.set("type", nextType);
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/locations?${qs}#location-directory` : "/locations#location-directory", {
        scroll: false,
      });
    });
  };

  const hasActiveFilters = activeState !== "all" || activeType !== "all";

  return (
    <div
      className="p-5 md:p-6 rounded-2xl bg-white border border-[rgba(7,26,40,0.1)] shadow-sm mb-8"
      aria-label="Location Directory Filters"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 flex-wrap">
          <div>
            <span className="text-[11px] font-bold text-[#667d8f] uppercase tracking-wider block mb-2">
              Region / State:
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by state">
              <button
                type="button"
                onClick={() => updateUrlAndState("all", activeType)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeState === "all"
                    ? "bg-[#031C2B] text-white shadow-sm"
                    : "bg-[#F5F1E9] text-[#4a6171] hover:bg-[#eae3d5] hover:text-[#031C2B]"
                }`}
                aria-pressed={activeState === "all"}
              >
                All Markets ({totalCount})
              </button>

              {stateOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateUrlAndState(opt.value, activeType)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    activeState.toLowerCase() === opt.value.toLowerCase()
                      ? "bg-[#031C2B] text-white shadow-sm"
                      : "bg-[#F5F1E9] text-[#4a6171] hover:bg-[#eae3d5] hover:text-[#031C2B]"
                  }`}
                  aria-pressed={activeState.toLowerCase() === opt.value.toLowerCase()}
                >
                  {opt.label} ({opt.count})
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold text-[#667d8f] uppercase tracking-wider block mb-2">
              Property Focus:
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by property category">
              <button
                type="button"
                onClick={() => updateUrlAndState(activeState, "all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeType === "all"
                    ? "bg-[#0784C8] text-white shadow-sm"
                    : "bg-[#F5F1E9] text-[#4a6171] hover:bg-[#eae3d5] hover:text-[#031C2B]"
                }`}
                aria-pressed={activeType === "all"}
              >
                All Categories
              </button>

              {typeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateUrlAndState(activeState, opt.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    activeType.toLowerCase() === opt.value.toLowerCase()
                      ? "bg-[#0784C8] text-white shadow-sm"
                      : "bg-[#F5F1E9] text-[#4a6171] hover:bg-[#eae3d5] hover:text-[#031C2B]"
                  }`}
                  aria-pressed={activeType.toLowerCase() === opt.value.toLowerCase()}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-[rgba(7,26,40,0.06)]">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => updateUrlAndState("all", "all")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e04865] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e04865] rounded-sm"
              aria-label="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}

          {isPending && (
            <span className="text-xs text-[#0784C8] animate-pulse">Updating markets...</span>
          )}
        </div>
      </div>
    </div>
  );
}
