import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, AlertTriangle, Info, ShieldCheck } from "lucide-react";
import { ArticleImage, ArticleSection, ArticleStatusColumn } from "@/types/insight";

interface ArticleBodyProps {
  sections: ArticleSection[];
  articleFaqs?: Array<{ question: string; answer: string }>;
}

function renderBoldText(text: string, keyPrefix: string): React.ReactNode {
  const boldRegex = /\*\*([^*]+)\*\*/g;
  if (!boldRegex.test(text)) return text;
  boldRegex.lastIndex = 0;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <strong key={`${keyPrefix}-b-${match.index}`} className="font-semibold text-[var(--foreground)]">
        {match[1]}
      </strong>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function renderInlineText(text: string): React.ReactNode {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  if (!linkRegex.test(text)) {
    return renderBoldText(text, "txt");
  }
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  linkRegex.lastIndex = 0;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(renderBoldText(text.slice(lastIndex, match.index), `seg-${match.index}`));
    }
    const [, label, href] = match;
    if (href.startsWith("http://") || href.startsWith("https://")) {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--ratiwal-blue)] underline decoration-[var(--ratiwal-blue)]/40 underline-offset-4 hover:decoration-[var(--ratiwal-blue)] transition-colors"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`${href}-${match.index}`}
          href={href}
          className="font-medium text-[var(--ratiwal-blue)] underline decoration-[var(--ratiwal-blue)]/40 underline-offset-4 hover:decoration-[var(--ratiwal-blue)] transition-colors"
        >
          {label}
        </Link>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(renderBoldText(text.slice(lastIndex), "tail"));
  }
  return parts;
}

export function ArticleFigure({ image, sizes = "(max-width: 768px) 100vw, 760px" }: { image: ArticleImage; sizes?: string }) {
  return (
    <figure className="my-7 overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--background)] shadow-[var(--shadow-xs)]">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        sizes={sizes}
        className="w-full h-auto block object-cover"
      />
      {image.caption && (
        <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] bg-[var(--alabaster)] border-t border-[var(--line-soft)] leading-relaxed">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

const STATUS_STYLES: Record<
  ArticleStatusColumn["tone"],
  { header: string; dot: string; card: string; itemBorder: string }
> = {
  built: {
    header: "bg-[var(--advisor-midnight)] text-white border-b-2 border-[var(--advisor-green)]",
    dot: "bg-[var(--advisor-green)]",
    card: "bg-[color-mix(in_srgb,var(--advisor-green)_7%,var(--background))] border-[color-mix(in_srgb,var(--advisor-green)_28%,transparent)]",
    itemBorder: "border-[color-mix(in_srgb,var(--advisor-green)_22%,transparent)]",
  },
  "in-progress": {
    header: "bg-[var(--advisor-midnight)] text-white border-b-2 border-[var(--advisor-gold)]",
    dot: "bg-[var(--advisor-gold)]",
    card: "bg-[color-mix(in_srgb,var(--advisor-gold)_8%,var(--background))] border-[color-mix(in_srgb,var(--advisor-gold)_30%,transparent)]",
    itemBorder: "border-[color-mix(in_srgb,var(--advisor-gold)_24%,transparent)]",
  },
  planned: {
    header: "bg-[var(--advisor-midnight)] text-white border-b-2 border-[var(--ratiwal-blue)]",
    dot: "bg-[var(--cyan)]",
    card: "bg-[var(--mist-blue)] border-[color-mix(in_srgb,var(--ratiwal-blue)_26%,transparent)]",
    itemBorder: "border-[color-mix(in_srgb,var(--ratiwal-blue)_20%,transparent)]",
  },
};

export function ArticleBody({ sections, articleFaqs }: ArticleBodyProps) {
  return (
    <div className="space-y-12">
      {sections.map((section) => {
        const trailingImages = (section.images || []).filter(
          (img) => img.afterParagraphIndex === undefined || img.afterParagraphIndex >= section.paragraphs.length
        );
        const sectionFaqs =
          section.faqs && section.faqs.length > 0
            ? section.faqs
            : section.useArticleFaqs
            ? articleFaqs ?? []
            : [];

        return (
          <section key={section.id} id={section.id} className="scroll-mt-28">
            <h2 className="font-heading text-2xl sm:text-3xl text-[var(--foreground)] font-normal leading-tight tracking-tight mb-4 pb-2 border-b border-[var(--line-soft)]">
              {section.heading}
            </h2>

            {/* Paragraphs with optional inline figures anchored after specific paragraphs */}
            {section.paragraphs.length > 0 && (
              <div className="space-y-4 text-sm sm:text-base text-[var(--color-text-main)] leading-relaxed">
                {section.paragraphs.map((p, idx) => {
                  const inlineImgs = (section.images || []).filter((img) => img.afterParagraphIndex === idx);
                  return (
                    <React.Fragment key={idx}>
                      <p>{renderInlineText(p)}</p>
                      {inlineImgs.map((img, iIdx) => (
                        <ArticleFigure key={`${idx}-${iIdx}`} image={img} />
                      ))}
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            {trailingImages.map((img, idx) => (
              <ArticleFigure key={`trailing-${idx}`} image={img} />
            ))}

            {/* Three-Column Status Matrix Card */}
            {section.statusColumns && section.statusColumns.length > 0 && (
              <div className="my-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {section.statusColumns.map((col, cIdx) => {
                  const style = STATUS_STYLES[col.tone];
                  return (
                    <div
                      key={cIdx}
                      className={`rounded-[var(--radius-md)] border overflow-hidden flex flex-col shadow-[var(--shadow-xs)] ${style.card}`}
                    >
                      <div className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${style.header}`}>
                        <span className={`w-2 h-2 rounded-full ${style.dot}`} aria-hidden="true" />
                        <span>{col.label}</span>
                      </div>
                      <div className="p-4 space-y-3 flex-1">
                        {col.items.map((item, iIdx) => (
                          <div key={iIdx} className={iIdx > 0 ? `pt-3 border-t ${style.itemBorder}` : ""}>
                            <p className="text-xs sm:text-sm font-semibold text-[var(--foreground)] leading-snug">{item.title}</p>
                            {item.detail && (
                              <p className="text-xs text-[var(--color-text-muted)] mt-0.5 leading-relaxed">{item.detail}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Informational Bullet List */}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="my-5 space-y-2.5 text-sm sm:text-base text-[var(--color-text-main)] leading-relaxed">
                {section.bullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--ratiwal-blue)] flex-shrink-0 mt-2.5" aria-hidden="true" />
                    <span>{renderInlineText(item)}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Highlighted Caution / Quote Note (verbatim text without injected heading) */}
            {section.quoteNote && (
              <p className="my-5 px-4 py-3.5 rounded-[var(--radius-sm)] bg-[color-mix(in_srgb,var(--advisor-gold)_10%,var(--background))] border border-[color-mix(in_srgb,var(--advisor-gold)_35%,transparent)] border-l-4 border-l-[var(--advisor-gold)] text-sm sm:text-base text-[var(--foreground)] font-medium leading-relaxed">
                {renderInlineText(section.quoteNote)}
              </p>
            )}

            {/* Callout */}
            {section.callout && (
              <div
                className={`my-6 p-5 rounded-[var(--radius-md)] border ${
                  section.callout.type === "warning"
                    ? "bg-[color-mix(in_srgb,var(--advisor-gold)_10%,var(--background))] border-[color-mix(in_srgb,var(--advisor-gold)_35%,transparent)] text-[var(--foreground)]"
                    : section.callout.type === "important"
                    ? "bg-[var(--mist-blue)] border-[color-mix(in_srgb,var(--ratiwal-blue)_26%,transparent)] text-[var(--navy)]"
                    : "bg-[color-mix(in_srgb,var(--advisor-green)_8%,var(--background))] border-[color-mix(in_srgb,var(--advisor-green)_30%,transparent)] text-[var(--foreground)]"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider mb-1.5">
                  {section.callout.type === "warning" && <AlertTriangle className="w-4 h-4 text-[var(--advisor-gold)]" />}
                  {section.callout.type === "important" && <Info className="w-4 h-4 text-[var(--ratiwal-blue)]" />}
                  {section.callout.type === "tip" && <ShieldCheck className="w-4 h-4 text-[var(--advisor-green)]" />}
                  <span>{section.callout.title}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{renderInlineText(section.callout.text)}</p>
              </div>
            )}

            {/* Checklist (numbered steps or verification checkmarks) */}
            {section.checklist && section.checklist.length > 0 && (
              <div className="my-6 p-6 rounded-[var(--radius-md)] bg-[var(--background)] border border-[var(--line)] shadow-[var(--shadow-xs)]">
                {!section.hideChecklistLabel && (
                  <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider block mb-3">
                    Mandatory Verification Checklist:
                  </span>
                )}
                <div className="space-y-3">
                  {section.checklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--color-text-main)] leading-relaxed">
                      {section.numberedChecklist ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--advisor-midnight)] text-white font-bold text-xs flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-[var(--advisor-green)] flex-shrink-0 mt-0.5" />
                      )}
                      <span>{renderInlineText(item)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Q&A Cards */}
            {sectionFaqs.length > 0 && (
              <div className="my-6 space-y-3.5">
                {sectionFaqs.map((faq, fIdx) => (
                  <div key={fIdx} className="p-5 rounded-[var(--radius-md)] bg-[var(--background)] border border-[var(--line)] shadow-[var(--shadow-xs)]">
                    <h3 className="font-heading text-base sm:text-lg text-[var(--foreground)] font-semibold mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">{renderInlineText(faq.answer)}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Closing Paragraphs */}
            {section.closingParagraphs && section.closingParagraphs.length > 0 && (
              <div className="mt-4 space-y-4 text-sm sm:text-base text-[var(--color-text-main)] leading-relaxed">
                {section.closingParagraphs.map((cp, idx) => (
                  <p key={idx}>{renderInlineText(cp)}</p>
                ))}
              </div>
            )}

            {/* Responsive Comparison Table */}
            {section.table && (
              <div className="my-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] shadow-[var(--shadow-xs)]">
                <div className="overflow-x-auto">
                  <table className={`w-full text-left text-xs border-collapse ${section.table.headers.length > 4 ? "min-w-[620px]" : ""}`}>
                    <thead>
                      <tr className="bg-[var(--midnight)] text-white">
                        {section.table.headers.map((header, hIdx) => (
                          <th key={hIdx} className="p-3.5 sm:p-4 font-heading font-medium tracking-wide">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line-soft)] bg-[var(--background)]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[var(--alabaster)] transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-3.5 sm:p-4 text-[var(--color-text-main)] leading-relaxed">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {section.table.caption && (
                  <div className="p-2.5 bg-[var(--alabaster)] text-[11px] text-[var(--text-secondary)] italic border-t border-[var(--line-soft)]">
                    Table Note: {section.table.caption}
                  </div>
                )}
              </div>
            )}

            {/* Paragraphs placed immediately after a table (e.g. source citation or explanation) */}
            {section.postTableParagraphs && section.postTableParagraphs.length > 0 && (
              <div className="mt-4 space-y-4 text-sm sm:text-base text-[var(--color-text-main)] leading-relaxed">
                {section.postTableParagraphs.map((pp, idx) => (
                  <p key={idx}>{renderInlineText(pp)}</p>
                ))}
              </div>
            )}

            {/* Subsections */}
            {section.subsections && section.subsections.length > 0 && (
              <div className="mt-6 space-y-6">
                {section.subsections.map((sub, sIdx) => (
                  <div key={sIdx}>
                    <h3 className="font-heading text-xl text-[var(--foreground)] font-bold mb-2">
                      {sub.heading}
                    </h3>
                    <div className="space-y-3 text-sm text-[var(--color-text-main)] leading-relaxed">
                      {sub.paragraphs.map((sp, pIdx) => (
                        <p key={pIdx}>{renderInlineText(sp)}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
