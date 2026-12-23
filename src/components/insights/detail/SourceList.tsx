import { ExternalLink, BookCheck } from "lucide-react";
import { SourceReference } from "@/types/insight";
import { formatVerifiedDate } from "@/lib/utils/verified-date";

interface SourceListProps {
  sources?: SourceReference[];
}

export function SourceList({ sources }: SourceListProps) {
  if (!sources || sources.length === 0) {
    return null;
  }

  return (
    <section className="pt-8 border-t border-[rgba(7,26,40,0.1)] mt-12" aria-labelledby="sources-heading">
      <div className="flex items-center gap-2 text-xs font-bold text-[#0784C8] uppercase tracking-wider mb-4">
        <BookCheck className="w-4 h-4" aria-hidden="true" />
        <h3 id="sources-heading">Statutory References &amp; Authoritative Sources</h3>
      </div>

      <ul className="space-y-3">
        {sources.map((src, idx) => (
          // The link covers the whole card, so the full card is the tap target.
          <li
            key={idx}
            className="relative p-4 sm:p-5 rounded-xl bg-white border border-[rgba(7,26,40,0.08)] hover:border-[rgba(8,127,195,0.35)] transition-colors"
          >
            <div className="flex items-center justify-between gap-4 mb-2 text-xs">
              <span className="text-[#536574]">Accessed {formatVerifiedDate(src.accessedAt)}</span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-shrink-0 items-center gap-1 font-semibold text-[#087fc3] hover:underline after:absolute after:inset-0 after:rounded-xl"
                aria-label={`View source: ${src.title} (opens in a new tab)`}
              >
                <span>View source</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <strong className="block text-sm font-semibold leading-snug text-[#031C2B]">{src.title}</strong>
            <p className="mt-1 text-xs leading-relaxed text-[#536574]">{src.publisher}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
