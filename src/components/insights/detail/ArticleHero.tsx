import Link from "next/link";
import Image from "next/image";
import { Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { InsightArticle } from "@/types/insight";
import { formatVerifiedDate } from "@/lib/utils/verified-date";

interface ArticleHeroProps {
  article: InsightArticle;
}

export function ArticleHero({ article }: ArticleHeroProps) {
  return (
    <section className="bg-[linear-gradient(to_bottom,var(--midnight),var(--midnight-2),var(--navy))] text-white pt-28 pb-12 md:pt-36 md:pb-16 border-b border-white/10">
      <div className="max-w-[1100px] w-[calc(100%-48px)] mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[var(--cyan-soft)]/80 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/insights" className="hover:text-white transition-colors">Insights</Link>
          <span>/</span>
          <span className="text-[var(--cyan)] truncate max-w-[220px] sm:max-w-none">{article.title}</span>
        </nav>

        {/* Category & Status */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-[var(--cyan)]/15 border border-[var(--cyan)]/35 text-[var(--cyan)] text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>
          {article.reviewer ? (
            <span className="px-3 py-1 rounded-full bg-[var(--advisor-green)]/15 border border-[var(--advisor-green)]/35 text-[var(--advisor-green)] text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Statutorily Reviewed
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[var(--cyan-soft)] text-xs font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--cyan)]" />
              Due Diligence Guide
            </span>
          )}
        </div>

        {/* H1 Title */}
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] text-white font-normal leading-[1.12] tracking-tight mb-4">
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="text-base sm:text-lg text-[var(--cyan-soft)] leading-relaxed max-w-[820px] mb-8 font-light">
          {article.excerpt}
        </p>

        {/* Author & Reviewer Meta Rail */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-[var(--radius-md)] bg-white/6 border border-white/10 text-xs">
          {/* Author */}
          <div>
            <span className="text-[var(--advisor-muted)] block mb-1">Author</span>
            <strong className="text-white block font-medium">{article.author.name}</strong>
            <span className="text-[11px] text-[var(--cyan-soft)]/80">{article.author.role}</span>
          </div>

          {/* Reviewer */}
          {article.reviewer ? (
            <div>
              <span className="text-[var(--advisor-muted)] block mb-1">Reviewed By</span>
              <strong className="text-white block font-medium">{article.reviewer.name}</strong>
              <span className="text-[11px] text-[var(--advisor-green)] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {article.reviewer.role}
              </span>
            </div>
          ) : (
            <div>
              <span className="text-[var(--advisor-muted)] block mb-1">Editorial Desk</span>
              <strong className="text-white block font-medium">Ratiwal Research</strong>
              <span className="text-[11px] text-[var(--cyan-soft)]/80">Source-Cited Guide</span>
            </div>
          )}

          {/* Reading Time */}
          <div>
            <span className="text-[var(--advisor-muted)] block mb-1">Reading Time</span>
            <strong className="text-white block font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[var(--cyan)]" /> {article.readingTimeMinutes} Minutes
            </strong>
          </div>

          {/* Last Updated */}
          <div>
            <span className="text-[var(--advisor-muted)] block mb-1">Published &amp; Updated</span>
            <strong className="text-white block font-medium">
              <time dateTime={article.publishedAt}>{formatVerifiedDate(article.publishedAt)}</time>
            </strong>
            {article.updatedAt && article.updatedAt !== article.publishedAt && (
              <span className="text-[11px] text-[var(--cyan-soft)]/80">
                Updated <time dateTime={article.updatedAt}>{formatVerifiedDate(article.updatedAt)}</time>
              </span>
            )}
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full rounded-[var(--radius-md)] overflow-hidden mt-8 border border-white/12 shadow-[var(--shadow-lg)]">
          <Image
            src={article.heroImage}
            alt={article.heroImageAlt || article.title}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--midnight),transparent,transparent)] opacity-60" />
        </div>
      </div>
    </section>
  );
}
