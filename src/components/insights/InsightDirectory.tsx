"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookOpen, RotateCcw } from "lucide-react";
import { InsightArticle } from "@/types/insight";
import { InsightFilters } from "./InsightFilters";
import { InsightCard } from "./InsightCard";

interface InsightDirectoryProps {
  articles: InsightArticle[];
}

function InsightQuerySync({
  onSync,
}: {
  onSync: (category: string, search: string) => void;
}) {
  const searchParams = useSearchParams();
  const cat = searchParams.get("category") || "all";
  const q = searchParams.get("q") || "";

  useEffect(() => {
    onSync(cat, q);
  }, [cat, q, onSync]);

  return null;
}

export function InsightDirectory({ articles }: InsightDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSearch, setActiveSearch] = useState("");

  const categories = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => set.add(a.category));
    return Array.from(set);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchCategory =
        activeCategory === "all" ||
        article.category.toLowerCase() === activeCategory.toLowerCase();

      const query = activeSearch.toLowerCase().trim();
      const matchSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tags?.some((t) => t.toLowerCase().includes(query));

      return matchCategory && matchSearch;
    });
  }, [articles, activeCategory, activeSearch]);

  const handleSync = useMemo(
    () => (category: string, search: string) => {
      setActiveCategory(category);
      setActiveSearch(search);
    },
    []
  );

  return (
    <section
      id="insights-directory"
      className="py-16 md:py-24 bg-[var(--alabaster)] border-b border-[var(--line-soft)]"
      aria-labelledby="directory-heading"
    >
      <Suspense fallback={null}>
        <InsightQuerySync onSync={handleSync} />
      </Suspense>

      <div className="max-w-[1320px] w-[calc(100%-48px)] mx-auto">
        <div className="max-w-[720px] mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[color-mix(in_srgb,var(--ratiwal-blue)_8%,transparent)] border border-[color-mix(in_srgb,var(--ratiwal-blue)_22%,transparent)] text-[var(--ratiwal-blue)] text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Explore The Journal</span>
          </div>
          <h2
            id="directory-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--foreground)] font-normal leading-tight tracking-tight mb-3"
          >
            Guides for every stage of the property journey.
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            Browse our research database of legal frameworks, masterplan analyses, and site inspection standards.
          </p>
        </div>

        <InsightFilters
          activeCategory={activeCategory}
          activeSearch={activeSearch}
          categories={categories}
          totalCount={filteredArticles.length}
          onFilterChange={handleSync}
        />

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, idx) => (
              <InsightCard
                key={article.slug}
                article={article}
                isLead={idx === 0 && activeCategory === "all" && !activeSearch}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 rounded-[var(--radius-md)] bg-[var(--background)] border border-[var(--line-soft)] max-w-[620px] mx-auto">
            <BookOpen className="w-10 h-10 text-[var(--ratiwal-blue)] mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-heading text-2xl text-[var(--foreground)] font-normal mb-2">
              No matching research guides found
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-6">
              We couldn&apos;t find any approved publications matching your current search criteria. Try modifying your keywords or category.
            </p>
            <Link
              href="/insights#insights-directory"
              onClick={() => handleSync("all", "")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--midnight)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--navy)] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show All Guides</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
