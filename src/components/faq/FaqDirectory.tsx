"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Clock,
  FileCheck2,
  HelpCircle,
  IndianRupee,
  Landmark,
  Link2,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { FAQ_CATEGORIES, type PublicFaqCategoryKey, type PublicFaqItem } from "@/data/faqs";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { advisorData } from "@/data/advisorData";

interface FaqDirectoryProps {
  faqs: PublicFaqItem[];
}

const CATEGORY_ICONS: Record<PublicFaqCategoryKey, typeof HelpCircle> = {
  COMPANY: Building2,
  APPROVALS_DOCUMENTS: FileCheck2,
  PRICE_CHARGES: IndianRupee,
  BUYING_VERIFICATION: ShieldCheck,
  JDA_SCHEME_2026: Landmark,
  TRENDING_TOPICS: TrendingUp,
};

export function FaqDirectory({ faqs }: FaqDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(() => {
    const first = faqs[0]?.slug;
    return first ? new Set([first]) : new Set();
  });
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Auto-open & scroll cleanly when arriving with or navigating to an anchor link (/faq#what-is-90a)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "").trim();
      if (!hash) return;
      const target = faqs.find((f) => f.slug === hash);
      if (!target) return;

      setActiveCategory("ALL");
      setSearchQuery("");
      setOpenSlugs((prev) => {
        const next = new Set(prev);
        next.add(target.slug);
        return next;
      });

      const el = document.getElementById(target.slug);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const frame = window.requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [faqs]);

  const query = searchQuery.trim().toLowerCase();

  const matchingSlugSet = useMemo(() => {
    const set = new Set<string>();
    for (const item of faqs) {
      const matchCat = activeCategory === "ALL" || item.category === activeCategory;
      const matchQuery =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      if (matchCat && matchQuery) {
        set.add(item.slug);
      }
    }
    return set;
  }, [faqs, activeCategory, query]);

  const toggleFaq = (slug: string) => {
    setOpenSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const handleCopyAnchor = (slug: string) => {
    const fullUrl = `${window.location.origin}/faq#${slug}`;
    navigator.clipboard?.writeText(fullUrl).catch(() => {});
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((curr) => (curr === slug ? null : curr));
    }, 1800);
  };

  const groupedCategories = useMemo(() => {
    return FAQ_CATEGORIES.map((meta) => ({
      ...meta,
      items: faqs.filter((item) => item.category === meta.key),
    })).filter((group) => group.items.length > 0);
  }, [faqs]);

  const whatsappUrl = generateWhatsAppUrl({ type: "general" });
  const visibleCount = matchingSlugSet.size;

  return (
    <>
      {/* 1. Clean Editorial Hero */}
      <section className="relative bg-[linear-gradient(155deg,var(--midnight)_0%,var(--midnight-2)_55%,var(--navy)_100%)] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 overflow-hidden">
        {/* Subtle grid texture & ambient cyan glow matching Advisor / Locations aesthetic */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgba(66,183,232,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(66,183,232,0.08) 1px,transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] bg-[radial-gradient(circle,rgba(66,183,232,0.18),transparent_70%)] blur-2xl"
        />

        <div className="relative max-w-[1300px] w-[calc(100%-32px)] sm:w-[calc(100%-48px)] mx-auto">
          <nav
            className="flex items-center gap-2 text-xs text-[var(--cyan-soft)]/80 mb-5"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--cyan)]" aria-current="page">
              FAQs
            </span>
          </nav>

          <p className="eyebrow">Buyer Advisory Knowledge Base</p>
          <h1 className="mt-3 font-heading text-[2.15rem] sm:text-[2.85rem] lg:text-[3.4rem] text-white font-normal leading-[1.08] tracking-tight max-w-[820px]">
            Frequently Asked Questions about Buying Plots
          </h1>
          <p className="mt-4 max-w-[700px] text-sm sm:text-base text-[var(--cyan-soft)] leading-relaxed">
            Detailed guidance on Ratiwal Dream Estates, Section 90-A land conversion, JDA layout
            approvals, RERA registration checks, DLC rates, stamp duty, site visits, and the 2026
            JDA schemes.
          </p>

          {/* Compact Reference Stats Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <HelpCircle size={14} className="text-[var(--cyan)]" aria-hidden="true" />
              <strong className="font-semibold text-white">{faqs.length}</strong> Verified Answers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileCheck2 size={14} className="text-[var(--cyan)]" aria-hidden="true" />
              <strong className="font-semibold text-white">{groupedCategories.length}</strong> Topic Categories
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[var(--cyan)]" aria-hidden="true" />
              Updated Dec 2026
            </span>
          </div>
        </div>
      </section>

      {/* 2. Floating Search Bridge Card */}
      <div className="relative z-10 -mt-8 max-w-[1300px] w-[calc(100%-32px)] sm:w-[calc(100%-48px)] mx-auto">
        <div className="rounded-2xl bg-white border border-[rgba(7,26,40,0.1)] shadow-[0_18px_44px_rgba(7,26,40,0.1)] p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087fc3] pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="faq-search-input" className="sr-only">
                Search FAQs by keyword or topic
              </label>
              <input
                id="faq-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any question (e.g. 90-A, patta, RERA, DLC rate, stamp duty, JDA scheme)..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-[var(--alabaster)] border border-[rgba(7,26,40,0.08)] text-[#071a28] placeholder:text-slate-500 text-sm focus:bg-white focus:border-[#087fc3] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-500 hover:text-[#071a28] hover:bg-slate-200/70"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 px-1">
              <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
                Showing <strong className="text-[#071a28]">{visibleCount}</strong> of {faqs.length}
              </span>
              {(activeCategory !== "ALL" || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("ALL");
                    setSearchQuery("");
                  }}
                  className="text-xs font-bold text-[#087fc3] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Mobile Horizontal Category Strip */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex lg:hidden items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory("ALL")}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                activeCategory === "ALL"
                  ? "bg-[#071a28] text-white border-[#071a28]"
                  : "bg-[var(--alabaster)] text-[#425466] border-[rgba(7,26,40,0.08)]"
              }`}
            >
              All ({faqs.length})
            </button>
            {groupedCategories.map((cat) => (
              <button
                key={`mob-${cat.key}`}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  activeCategory === cat.key
                    ? "bg-[#071a28] text-white border-[#071a28]"
                    : "bg-[var(--alabaster)] text-[#425466] border-[rgba(7,26,40,0.08)]"
                }`}
              >
                {cat.label} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Main Two-Column Directory (All Q&As remain in server HTML) */}
      <section className="py-12 md:py-16 bg-[var(--alabaster)]">
        <div className="max-w-[1300px] w-[calc(100%-32px)] sm:w-[calc(100%-48px)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Sidebar (Desktop) */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-5">
              <div className="rounded-2xl bg-white border border-[rgba(7,26,40,0.08)] p-5 shadow-[0_8px_24px_rgba(7,26,40,0.04)]">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Browse by Topic
                </h2>
                <nav aria-label="FAQ topic categories" className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveCategory("ALL")}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                      activeCategory === "ALL"
                        ? "bg-[#071a28] text-white"
                        : "text-[#071a28] hover:bg-[var(--alabaster)]"
                    }`}
                  >
                    <span>All Questions</span>
                    <span
                      className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                        activeCategory === "ALL"
                          ? "bg-white/15 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {faqs.length}
                    </span>
                  </button>

                  {groupedCategories.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.key] || HelpCircle;
                    const isSelected = activeCategory === cat.key;
                    return (
                      <div key={cat.key} className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setActiveCategory(cat.key)}
                          className={`flex-1 flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                            isSelected
                              ? "bg-[#087fc3] text-white font-semibold"
                              : "text-[#425466] hover:bg-[var(--alabaster)] hover:text-[#071a28]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            <Icon
                              size={15}
                              className={isSelected ? "text-white shrink-0" : "text-[#087fc3] shrink-0"}
                              aria-hidden="true"
                            />
                            <span className="truncate">{cat.label}</span>
                          </span>
                          <span
                            className={`text-xs font-mono px-2 py-0.5 rounded-full shrink-0 ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {cat.items.length}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </nav>

                {/* Direct Anchor Jump Links */}
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Jump to Section
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {groupedCategories.map((cat) => (
                      <a
                        key={`side-jump-${cat.key}`}
                        href={`#category-${cat.slug}`}
                        onClick={() => {
                          if (activeCategory !== "ALL" && activeCategory !== cat.key) {
                            setActiveCategory("ALL");
                          }
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[var(--alabaster)] text-[#425466] hover:text-[#087fc3] hover:bg-sky-50 transition-colors"
                      >
                        {cat.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact Advisor Side Card */}
              <div className="rounded-2xl bg-[#071a28] text-white p-6 shadow-[0_18px_40px_rgba(7,26,40,0.14)]">
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--cyan)]">
                  Direct Advisory Desk
                </p>
                <p className="mt-2 font-heading text-xl text-white leading-snug">
                  Want our team to verify a plot&apos;s documents?
                </p>
                <p className="mt-2 text-xs text-[var(--cyan-soft)] leading-relaxed">
                  Share any JDA scheme, patta, or RERA query with our Jaipur advisors.
                </p>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-[#031C2B] text-xs font-bold transition-colors"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>WhatsApp {advisorData.phone}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Accordion Column */}
            <div className="lg:col-span-8 space-y-10">
              {visibleCount === 0 && (
                <div className="p-8 rounded-2xl bg-white border border-[rgba(7,26,40,0.08)] text-center shadow-xs">
                  <HelpCircle className="w-9 h-9 text-[#087fc3] mx-auto mb-3" aria-hidden="true" />
                  <h2 className="font-heading text-2xl text-[#071a28] mb-2">
                    No matching FAQs found
                  </h2>
                  <p className="text-sm text-[#4a5568] mb-5">
                    Try clearing your search keyword or switching back to all topic categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("ALL");
                      setSearchQuery("");
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#071a28] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#087fc3] transition-colors cursor-pointer"
                  >
                    Show all {faqs.length} questions
                  </button>
                </div>
              )}

              {groupedCategories.map((group) => {
                const groupHasVisible = group.items.some((item) => matchingSlugSet.has(item.slug));
                const GroupIcon = CATEGORY_ICONS[group.key] || HelpCircle;

                return (
                  <section
                    key={group.key}
                    id={`category-${group.slug}`}
                    aria-labelledby={`heading-${group.slug}`}
                    hidden={!groupHasVisible}
                    className="scroll-mt-28 rounded-[24px] bg-white border border-[rgba(7,26,40,0.08)] p-5 sm:p-7 shadow-[0_10px_30px_rgba(7,26,40,0.04)]"
                  >
                    <div className="pb-5 mb-5 border-b border-slate-100 space-y-3.5">
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-[#087fc3] flex items-center justify-center shrink-0 mt-0.5">
                          <GroupIcon size={19} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h2
                            id={`heading-${group.slug}`}
                            className="font-heading text-2xl sm:text-[1.75rem] text-[#071a28] font-normal leading-tight"
                          >
                            {group.label}
                          </h2>
                          <p className="mt-1 text-xs sm:text-sm text-[#4a5568] leading-relaxed max-w-2xl">
                            {group.description}
                          </p>
                        </div>
                      </div>

                      {(group.statusNote || group.articleLink) && (
                        <div className="sm:pl-[3.375rem] flex flex-wrap items-center gap-2">
                          {group.statusNote && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                              <Clock size={12} aria-hidden="true" />
                              <span>{group.statusNote}</span>
                            </span>
                          )}
                          {group.articleLink && (
                            <Link
                              href={group.articleLink.href}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#087fc3] text-xs font-bold hover:bg-[#087fc3] hover:text-white transition-colors"
                            >
                              <span>{group.articleLink.label}</span>
                              <ArrowRight size={12} aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {group.items.map((faq, idx) => {
                        const isVisible = matchingSlugSet.has(faq.slug);
                        const isOpen = openSlugs.has(faq.slug) || Boolean(query);
                        const btnId = `faq-btn-${faq.slug}`;
                        const panelId = `faq-panel-${faq.slug}`;

                        return (
                          <article
                            key={faq.slug}
                            id={faq.slug}
                            hidden={!isVisible}
                            className={`scroll-mt-32 rounded-2xl border transition-colors duration-200 overflow-hidden ${
                              isOpen
                                ? "border-[#087fc3]/35 bg-[#f7fafd]"
                                : "border-[rgba(7,26,40,0.08)] bg-[var(--alabaster)]/55 hover:border-[#087fc3]/30 hover:bg-white"
                            }`}
                          >
                            <div className="flex items-stretch">
                              <button
                                type="button"
                                id={btnId}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggleFaq(faq.slug)}
                                className="flex-1 px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#087fc3]"
                              >
                                <span className="flex items-baseline gap-3 min-w-0">
                                  <span className="text-[11px] font-mono font-bold text-[#087fc3]/75 shrink-0">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <h3 className="text-[15px] sm:text-base font-semibold leading-snug text-[#071a28]">
                                    {faq.question}
                                  </h3>
                                </span>
                                <span
                                  className={`grid place-items-center w-8 h-8 rounded-full flex-shrink-0 transition-colors duration-300 ${
                                    isOpen
                                      ? "bg-[#087fc3] text-white"
                                      : "bg-white text-[#087fc3] border border-[rgba(7,26,40,0.08)]"
                                  }`}
                                >
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${
                                      isOpen ? "rotate-180" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                </span>
                              </button>

                              <a
                                href={`/faq#${faq.slug}`}
                                onClick={() => handleCopyAnchor(faq.slug)}
                                aria-label={`Copy anchor link to: ${faq.question}`}
                                title={copiedSlug === faq.slug ? "Anchor copied" : `/faq#${faq.slug}`}
                                className="px-3 sm:px-3.5 flex items-center justify-center border-l border-[rgba(7,26,40,0.06)] text-slate-400 hover:text-[#087fc3] transition-colors"
                              >
                                <Link2 size={14} aria-hidden="true" />
                              </a>
                            </div>

                            {/* Detailed answer stays in SSR HTML even when collapsed or filtered */}
                            <div
                              id={panelId}
                              role="region"
                              aria-labelledby={btnId}
                              className="motion-faq-panel"
                              data-open={isOpen}
                              inert={!isOpen}
                              aria-hidden={!isOpen}
                            >
                              <div>
                                <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[rgba(7,26,40,0.06)] space-y-3.5 sm:pl-11">
                                  <p className="text-sm sm:text-[15px] leading-[1.78] text-[#354656]">
                                    {faq.answer}
                                  </p>

                                  {faq.relatedLinks && faq.relatedLinks.length > 0 && (
                                    <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                                      <span className="text-slate-500 font-medium">Read more:</span>
                                      {faq.relatedLinks.map((link) => (
                                        <Link
                                          key={`${faq.slug}-${link.href}`}
                                          href={link.href}
                                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(8,127,195,0.22)] text-[#087fc3] font-semibold hover:bg-[#087fc3] hover:text-white transition-colors"
                                        >
                                          <span>{link.label}</span>
                                          <ArrowRight size={11} aria-hidden="true" />
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {/* 4. Bottom WhatsApp & Contact Banner */}
              <div className="p-6 sm:p-9 rounded-[26px] bg-[linear-gradient(135deg,var(--midnight)_0%,var(--midnight-2)_60%,var(--navy)_100%)] text-white shadow-[0_24px_60px_rgba(7,26,40,0.16)] flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <p className="eyebrow">Need Project-Specific Clarity?</p>
                  <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-normal text-white leading-tight">
                    Speak directly with a land advisor before booking a plot.
                  </h2>
                  <p className="mt-2.5 text-sm text-[var(--cyan-soft)] leading-relaxed">
                    Request layout plans, Section 90-A orders, or RERA verification support for any
                    plot across Jaipur, Ajmer, Kishangarh, Bhiwadi, Navi Mumbai, Panvel, or Dholera.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`tel:${advisorData.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>{advisorData.phone}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1fb355] text-[#031C2B] text-xs sm:text-sm font-bold transition-colors"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#087fc3] hover:bg-[#0669a3] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Contact Us</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
