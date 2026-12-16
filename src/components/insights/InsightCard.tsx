import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User, Calendar } from "lucide-react";
import { InsightArticle } from "@/types/insight";

interface InsightCardProps {
  article: InsightArticle;
  isLead?: boolean;
}

export function InsightCard({ article, isLead = false }: InsightCardProps) {
  return (
    <article
      className={`group bg-[var(--background)] rounded-[var(--radius-md)] border border-[var(--line)] overflow-hidden shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-sm)] hover:border-[color-mix(in_srgb,var(--ratiwal-blue)_40%,transparent)] transition-all duration-[var(--dur-base)] ease-[var(--ease-out)] flex flex-col justify-between ${
        isLead ? "md:col-span-2 lg:col-span-2 md:grid md:grid-cols-12 md:gap-6" : ""
      }`}
      aria-labelledby={`article-card-${article.slug}`}
    >
      {/* Thumbnail */}
      <div
        className={`relative w-full bg-[var(--midnight-2)] overflow-hidden ${
          isLead ? "md:col-span-6 aspect-[16/10] md:aspect-auto md:h-full min-h-[260px]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={article.heroImage}
          alt={article.heroImageAlt || article.title}
          fill
          sizes={isLead ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
          className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--midnight),transparent,transparent)] opacity-75" />

        {/* Category Pill on Image */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="px-3 py-1 rounded-full bg-[var(--midnight)]/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>

        {/* Read Time on Image */}
        <div className="absolute bottom-3 left-3.5 text-white z-10 text-[11px] flex items-center gap-1 font-mono">
          <Clock className="w-3 h-3 text-[var(--cyan)]" />
          <span>{article.readingTimeMinutes} min read</span>
        </div>
      </div>

      {/* Body */}
      <div className={`p-6 flex-1 flex flex-col justify-between ${isLead ? "md:col-span-6 md:p-8" : ""}`}>
        <div>
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)] mb-2 font-mono">
            <Calendar className="w-3 h-3 text-[var(--ratiwal-blue)]" />
            <span>Updated: {article.updatedAt || article.publishedAt}</span>
          </div>

          <h3
            id={`article-card-${article.slug}`}
            className={`font-heading text-[var(--foreground)] font-normal leading-snug mb-2.5 group-hover:text-[var(--ratiwal-blue)] transition-colors ${
              isLead ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
            }`}
          >
            {article.title}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[var(--line-soft)] flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
            <User className="w-3 h-3 text-[var(--ratiwal-blue)]" />
            <span className="truncate max-w-[140px]">{article.author.name}</span>
          </div>

          <Link
            href={`/insights/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ratiwal-blue)] group-hover:text-[var(--foreground)] transition-colors focus-visible:outline"
            aria-label={`Read guide: ${article.title}`}
          >
            <span>Read Guide</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
