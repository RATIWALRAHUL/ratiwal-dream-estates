import { Grid, Compass } from "lucide-react";
import { PlotOption } from "@/types/property";

interface PlotOptionsTableProps {
  plotOptions?: PlotOption[];
  propertyName?: string;
  /** Shops and offices in a building, not plots. */
  units?: boolean;
  selectedOptionId?: string;
  onSelectOption: (option: PlotOption) => void;
}

/** Plots stored without width/length (0 or missing) must not render as "0 ft × 0 ft". */
function formatDimensions(opt: PlotOption): string {
  return opt.widthFt > 0 && opt.lengthFt > 0 ? `${opt.widthFt} ft × ${opt.lengthFt} ft` : "Dimensions on request";
}

/** Layouts with more plots than this are shown grouped by size instead of one row per plot. */
const GROUP_ABOVE = 24;

interface PlotRow {
  opt: PlotOption;
  ids: string[];
  plotNumbers: string[];
  count: number;
}

const plotNo = (s: string) => parseInt(s.replace(/\D/g, ""), 10) || 0;

export function toRows(plotOptions: PlotOption[]): PlotRow[] {
  if (plotOptions.length <= GROUP_ABOVE) {
    return plotOptions.map((opt) => ({ opt, ids: [opt.id], plotNumbers: opt.plotNumber ? [opt.plotNumber] : [], count: 1 }));
  }
  const groups = new Map<string, PlotRow>();
  for (const opt of plotOptions) {
    const key = [opt.areaSqYd, opt.areaSqFt, opt.widthFt, opt.lengthFt, opt.status, opt.facing ?? "", opt.isCorner, opt.basePriceLabel].join("|");
    const row = groups.get(key);
    if (row) {
      row.ids.push(opt.id);
      if (opt.plotNumber) row.plotNumbers.push(opt.plotNumber);
      row.count += 1;
    } else {
      groups.set(key, { opt, ids: [opt.id], plotNumbers: opt.plotNumber ? [opt.plotNumber] : [], count: 1 });
    }
  }
  const rows = [...groups.values()];
  rows.forEach((r) => r.plotNumbers.sort((a, b) => plotNo(a) - plotNo(b)));
  return rows.sort((a, b) => a.opt.areaSqYd - b.opt.areaSqYd);
}

/** "77 plots" with the plot numbers behind a native <details> (still in the page HTML). */
function PlotGroupNote({ row }: { row: PlotRow }) {
  if (row.count < 2) return null;
  return (
    <details className="mt-1 text-[11px] text-[#536574]">
      <summary className="cursor-pointer">{row.count} plots · plot numbers</summary>
      <p className="mt-1 leading-relaxed break-words max-w-[260px]">{row.plotNumbers.join(", ")}</p>
    </details>
  );
}

export function PlotOptionsTable({
  propertyName,
  units = false,
  plotOptions,
  selectedOptionId,
  onSelectOption,
}: PlotOptionsTableProps) {
  if (!plotOptions || plotOptions.length === 0) {
    return null;
  }
  const rows = toRows(plotOptions);

  return (
    <section aria-labelledby="plot-pricing-heading" className="mb-8 sm:mb-12">
      <div className="p-4 sm:p-7 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-[0_4px_24px_rgba(7,26,40,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 mb-5 sm:mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[rgba(7,132,200,0.08)] border border-[rgba(7,132,200,0.2)] text-[#0773b0] text-[10.5px] sm:text-xs font-semibold uppercase tracking-wider mb-2">
              <Grid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Inventory &amp; Layout Options</span>
            </div>
            <h2
              id="plot-pricing-heading"
              className="font-instrument text-xl sm:text-2xl sm:text-3xl text-[#031C2B] font-normal leading-tight tracking-tight"
            >
              {units ? `${propertyName} shop and office sizes & pricing.` : propertyName ? `${propertyName} plot sizes & pricing.` : "Plot dimensions and pricing."}
            </h2>
          </div>
          <span className="text-[11px] sm:text-xs text-[#536574] font-mono">
            Conversion: 1 Sq. Yd = 9 Sq. Ft
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[rgba(7,26,40,0.1)] shadow-2xs">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#071A28] text-white border-b border-[rgba(255,255,255,0.08)]">
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  {units ? "Unit" : "Plot Option"}
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  Dimensions (W × L)
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  Area (Sq. Yd / Sq. Ft)
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  Facing / Type
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  Indicative Base Price
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4]">
                  Status
                </th>
                <th className="py-3.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#c5d8e4] text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(7,26,40,0.06)] bg-white">
              {rows.map((row) => {
                const opt = row.opt;
                const isSelected = !!selectedOptionId && row.ids.includes(selectedOptionId);
                return (
                  <tr
                    key={opt.id}
                    className={`transition-colors ${
                      isSelected ? "bg-[#edf5f9]" : "hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <td className="py-3.5 px-2.5 align-middle">
                      <span className="font-semibold text-xs sm:text-[13px] text-[#071A28] block leading-snug">
                        {opt.label}
                      </span>
                      {opt.plotNumber && row.count === 1 && (
                        <span className="text-[11px] font-normal text-[#536574] block mt-0.5">
                          {opt.plotNumber}
                        </span>
                      )}
                      <PlotGroupNote row={row} />
                    </td>
                    <td className="py-3.5 px-2.5 align-middle text-xs text-[#4a6171] font-mono">
                      {formatDimensions(opt)}
                    </td>
                    <td className="py-3.5 px-2.5 align-middle whitespace-nowrap text-xs">
                      <span className="font-semibold text-[#071A28]">{opt.areaSqYd} Sq. Yds</span>
                      <span className="text-[11px] text-[#536574] block font-mono">
                        ({opt.areaSqFt.toLocaleString("en-IN")} Sq. Ft)
                      </span>
                    </td>
                    <td className="py-3.5 px-2.5 align-middle text-xs text-[#4a6171]">
                      {opt.facing ? (
                        <div className="flex items-center gap-1.5 font-medium">
                          <Compass className="w-3.5 h-3.5 text-[#0773b0] flex-shrink-0" />
                          <span>{opt.facing}</span>
                        </div>
                      ) : (
                        <span className="text-[#536574]">Not specified</span>
                      )}
                      {opt.isCorner && (
                        <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-[#edf5f9] text-[9.5px] font-semibold text-[#0773b0] uppercase tracking-wider">
                          ★ {units ? "Corner Unit" : "Corner Plot"}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-2.5 align-middle text-xs sm:text-[13px] font-bold text-[#071A28]">
                      {opt.basePriceLabel}
                    </td>
                    <td className="py-3.5 px-2.5 align-middle whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold inline-block ${
                          opt.status === "Available"
                            ? "bg-[rgba(36,209,127,0.12)] text-[#10854d]"
                            : opt.status === "Limited"
                            ? "bg-[rgba(243,156,18,0.12)] text-[#b85e13]"
                            : "bg-[#edf5f9] text-[#0773b0]"
                        }`}
                      >
                        {opt.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-2.5 align-middle text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectOption(opt)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-[#0773b0] text-white shadow-xs"
                            : "bg-[#031C2B] hover:bg-[#0773b0] text-white"
                        }`}
                        aria-label={`Select ${opt.label} for calculation`}
                      >
                        {isSelected ? "Selected" : "Estimate"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-3">
          {rows.map((row) => {
            const opt = row.opt;
            const isSelected = !!selectedOptionId && row.ids.includes(selectedOptionId);
            return (
              <div
                key={opt.id}
                className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-[#edf5f9] border-[#0773b0] shadow-sm"
                    : "bg-[#F5F1E9] border-[rgba(7,26,40,0.08)]"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#071A28]">
                      {opt.label}
                    </h3>
                    {opt.plotNumber && row.count === 1 && (
                      <span className="text-[11px] text-[#536574]">{opt.plotNumber}</span>
                    )}
                    <PlotGroupNote row={row} />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold ${
                      opt.status === "Available"
                        ? "bg-[rgba(36,209,127,0.12)] text-[#10854d]"
                        : opt.status === "Limited"
                        ? "bg-[rgba(243,156,18,0.12)] text-[#b85e13]"
                        : "bg-[#edf5f9] text-[#0773b0]"
                    }`}
                  >
                    {opt.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] sm:text-xs mb-3.5">
                  <div>
                    <span className="text-[#536574] block">Dimensions:</span>
                    <strong className="text-[#071A28] font-mono font-medium">
                      {formatDimensions(opt)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#536574] block">Area:</span>
                    <strong className="text-[#071A28] font-semibold">
                      {opt.areaSqYd} Sq. Yds ({opt.areaSqFt} Sq. Ft)
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#536574] block">Facing:</span>
                    <strong className="text-[#071A28] font-medium">{opt.facing ?? "Not specified"}</strong>
                  </div>
                  <div>
                    <span className="text-[#536574] block">Base Price:</span>
                    <strong className="text-[#071A28] font-bold">{opt.basePriceLabel}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectOption(opt)}
                  className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all text-center min-h-[40px] ${
                    isSelected
                      ? "bg-[#0773b0] text-white shadow-xs"
                      : "bg-[#031C2B] text-white hover:bg-[#0773b0]"
                  }`}
                >
                  {isSelected ? "Selected for Calculator" : "Estimate in Calculator"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
