import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import type { GuideLink } from "@/lib/related-guides";

interface RelatedGuidesProps {
  /** Descriptive H2, e.g. "Buying guides for Neelkanth Nagar plot buyers." */
  heading: string;
  guides: GuideLink[];
  id: string;
}

/** Internal links to buying guides. Anchor text is the guide's own title. */
export function RelatedGuides({ heading, guides, id }: RelatedGuidesProps) {
  if (guides.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mb-8 sm:mb-12">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-[0_4px_24px_rgba(7,26,40,0.04)]">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[rgba(7,132,200,0.08)] border border-[rgba(7,132,200,0.2)] text-[#0784C8] text-[10.5px] sm:text-xs font-semibold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Buyer guides</span>
        </div>
        <h2
          id={id}
          className="font-instrument text-xl sm:text-2xl sm:text-3xl text-[#031C2B] font-normal leading-tight tracking-tight mb-4"
        >
          {heading}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/insights/${g.slug}`}
                className="group block h-full p-4 rounded-2xl border border-[rgba(7,26,40,0.08)] hover:border-[rgba(7,132,200,0.35)] transition-colors"
              >
                <span className="block font-semibold text-sm text-[#031C2B] group-hover:text-[#0784C8] transition-colors">
                  {g.title}
                </span>
                <span className="mt-1 block text-xs text-[#536574] line-clamp-3">{g.excerpt}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#0784C8]">
                  Read the guide <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
