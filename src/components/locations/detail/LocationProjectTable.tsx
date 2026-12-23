import type { ReactNode } from "react";
import Link from "next/link";
import { Property } from "@/types/property";
import { plotSizeRange } from "@/lib/utils/plot-sizes";
import { formatReraDate, reraStatusText } from "@/lib/utils/rera";

interface LocationProjectTableProps {
  properties: Property[];
  locationName: string;
}

const COLUMNS = ["Project", "Location", "Sizes", "RERA number", "RERA promoter", "Status on RERA"];

/** Side-by-side RERA facts for the listed projects. A table from `md` up, stacked rows on phones. */
export function LocationProjectTable({ properties, locationName }: LocationProjectTableProps) {
  const rows = properties.filter((p) => p.reraInfo?.reraNumber && p.reraInfo.projectStatus);
  if (rows.length === 0) return null;

  const checkedOn = rows.map((p) => p.reraInfo?.checkedAt || "").sort()[0];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[rgba(7,26,40,0.08)]" aria-labelledby="project-table-heading">
      <div className="max-w-[1320px] w-[calc(100%-48px)] mx-auto">
        <h2 id="project-table-heading" className="font-heading text-3xl sm:text-4xl text-[#031C2B] font-normal leading-tight tracking-tight mb-3">
          Compare RERA details of projects in {locationName}
        </h2>
        <p className="text-sm sm:text-base text-[#4a6171] leading-relaxed max-w-[760px] mb-8">
          Taken from the public project record on the{" "}
          <a href="https://rera.rajasthan.gov.in/ProjectList" target="_blank" rel="noopener noreferrer" className="font-medium text-[#076fa7] underline underline-offset-4">
            Rajasthan RERA website
          </a>
          {checkedOn ? ` on ${formatReraDate(checkedOn)}` : ""}. Search the RERA number there to see the current status before you pay.
        </p>

        <table className="w-full text-left text-sm text-[#2c3e50] max-md:block">
          <caption className="sr-only">RERA details of listed projects in {locationName}</caption>
          <thead className="max-md:sr-only">
            <tr className="border-b border-[rgba(7,26,40,0.2)]">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="py-3 pr-4 font-semibold text-[#031C2B]">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:grid max-md:gap-4">
            {rows.map((p) => {
              const cells: ReactNode[] = [
                `${p.location}, ${p.city}`,
                plotSizeRange(p.plotSizes),
                p.reraInfo!.reraNumber,
                p.reraInfo!.promoterName || "Ask us",
                reraStatusText(p.reraInfo!),
              ];
              return (
                <tr key={p.id} className="border-b border-[rgba(7,26,40,0.1)] align-top max-md:block max-md:rounded-xl max-md:border max-md:p-4">
                  <th scope="row" className="py-4 pr-4 font-semibold max-md:block max-md:pt-0 max-md:pb-2 max-md:text-base">
                    <Link href={`/properties/${p.slug}`} className="text-[#076fa7] underline underline-offset-4">{p.name}</Link>
                  </th>
                  {cells.map((cell, i) => (
                    <td key={COLUMNS[i + 1]} className="py-4 pr-4 max-md:flex max-md:justify-between max-md:gap-4 max-md:border-t max-md:border-[rgba(7,26,40,0.08)] max-md:py-2.5 max-md:pr-0 max-md:text-right">
                      <span aria-hidden="true" className="shrink-0 text-[#536574] md:hidden">{COLUMNS[i + 1]}</span>
                      <span>{cell}</span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
