import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import type { CaseStudy } from "@/types/testimonial";

interface RelatedCaseStudiesProps {
  /** Descriptive H2, e.g. "Client stories from Jaipur." */
  heading: string;
  caseStudies: CaseStudy[];
  id: string;
}

/** Internal links to published, consented client case studies. Anchor text is the case study's own title. */
export function RelatedCaseStudies({ heading, caseStudies, id }: RelatedCaseStudiesProps) {
  if (caseStudies.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mb-8 sm:mb-12">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[rgba(7,26,40,0.08)] shadow-[0_4px_24px_rgba(7,26,40,0.04)]">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[rgba(7,132,200,0.08)] border border-[rgba(7,132,200,0.2)] text-[#0784C8] text-[10.5px] sm:text-xs font-semibold uppercase tracking-wider mb-3">
          <Users className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Client stories</span>
        </div>
        <h2
          id={id}
          className="font-instrument text-xl sm:text-2xl sm:text-3xl text-[#031C2B] font-normal leading-tight tracking-tight mb-4"
        >
          {heading}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {caseStudies.map((cs) => (
            <li key={cs.slug}>
              <Link
                href={`/testimonials/${cs.slug}`}
                className="group block h-full p-4 rounded-2xl border border-[rgba(7,26,40,0.08)] hover:border-[rgba(7,132,200,0.35)] transition-colors"
              >
                <span className="block font-semibold text-sm text-[#031C2B] group-hover:text-[#0784C8] transition-colors">
                  {cs.title}
                </span>
                <span className="mt-1 block text-xs text-[#536574] line-clamp-3">{cs.summary}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#0784C8]">
                  Read the case study <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
