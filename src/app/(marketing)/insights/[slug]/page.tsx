import { notFound } from "next/navigation";
import Link from "next/link";
import { getMetadata, fitMetaText } from "@/lib/seo";
import {
  getAllApprovedArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/insights";
import { downloadableResources } from "@/data/resources";
import { ArticleHero } from "@/components/insights/detail/ArticleHero";
import { ArticleTableOfContents } from "@/components/insights/detail/ArticleTableOfContents";
import { KeyTakeaways } from "@/components/insights/detail/KeyTakeaways";
import { ArticleBody, ArticleFigure, renderInlineText } from "@/components/insights/detail/ArticleBody";
import { SourceList } from "@/components/insights/detail/SourceList";
import { DownloadCallout } from "@/components/insights/detail/DownloadCallout";
import { RelatedInsights } from "@/components/insights/detail/RelatedInsights";
import { ArticleDisclaimer } from "@/components/insights/detail/ArticleDisclaimer";
import { InsightFinalCTA } from "@/components/insights/InsightFinalCTA";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getLocationBySlug } from "@/lib/data/locations";
import { getPropertyBySlug } from "@/lib/data/properties";
import { LinkGroups } from "@/components/shared/LinkGroups";
import { guideLinkGroups } from "@/lib/link-groups";

interface InsightDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return getMetadata({
    // A guide listed in src/data/page-meta.ts uses that title and description instead.
    title: article.title,
    description: fitMetaText(article.metaDescription || article.excerpt, 155),
    slug: `/insights/${article.slug}`,
    image: `${siteConfig.url}${article.ogImage || article.heroImage}`,
    ...(article.ogImage ? { imageSize: { width: 1200, height: 630 } } : {}),
    imageAlt: article.heroImageAlt || article.title,
    ogType: "article",
    author: article.author.name,
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
  });
}

export async function generateStaticParams() {
  const articles = getAllApprovedArticles();
  return articles.map((art) => ({
    slug: art.slug,
  }));
}

export const dynamicParams = false;
// The related areas and projects come from the database.
export const revalidate = 3600;

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, 3);
  const moreGuides = guideLinkGroups(getAllApprovedArticles(), [article.slug, ...relatedArticles.map((a) => a.slug)]);
  // Unpublished records come back undefined and are dropped, so a guide never links to a 404.
  const [places, projects] = await Promise.all([
    Promise.all((article.relatedLocationSlugs ?? []).map((s) => getLocationBySlug(s))),
    Promise.all((article.relatedPropertySlugs ?? []).map((s) => getPropertyBySlug(s))),
  ]);
  const relatedLinks = [
    ...places.flatMap((l) => (l ? [{ href: `/locations/${l.slug}`, label: `${l.name} area guide` }] : [])),
    ...projects.flatMap((p) => (p ? [{ href: `/properties/${p.slug}`, label: `${p.name}, ${p.city}` }] : [])),
  ];
  const articleFaqs =
    article.faqs && article.faqs.length > 0
      ? article.faqs
      : article.sections.flatMap((sec) => sec.faqs ?? []);

  // Match downloadable resources for this article
  const matchingResources = downloadableResources.filter(
    (res) =>
      res.reviewStatus === "approved" &&
      (article.downloadableResourceSlugs?.includes(res.slug) ||
        res.relatedArticleSlugs?.includes(article.slug))
  );

  const articleKeywords = article.focusKeyword
    ? [article.focusKeyword, ...(article.tags ?? [])].filter((v, i, arr) => arr.indexOf(v) === i)
    : article.tags;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/insights/${article.slug}#article`,
        headline: article.title,
        description: fitMetaText(article.metaDescription || article.excerpt, 155),
        image: `${siteConfig.url}${article.ogImage || article.heroImage}`,
        author: {
          "@type": "Organization",
          name: article.author.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/images/brand/ratiwal-logo-square.png`,
          },
        },
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        mainEntityOfPage: `${siteConfig.url}/insights/${article.slug}`,
        articleSection: article.category,
        inLanguage: "en-IN",
        ...(articleKeywords && articleKeywords.length > 0 ? { keywords: articleKeywords } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${siteConfig.url}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${siteConfig.url}/insights/${article.slug}`,
          },
        ],
      },
      ...(articleFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${siteConfig.url}/insights/${article.slug}#faq`,
              mainEntity: articleFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Article Hero */}
      <ArticleHero article={article} />

      {/* 2. Reading Layout */}
      <section className="py-16 md:py-24 bg-[var(--ivory)]">
        <div className="max-w-[1180px] w-[calc(100%-48px)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Sticky Table of Contents (4 cols on lg) */}
            <aside className="lg:col-span-4 order-2 lg:order-1">
              <ArticleTableOfContents sections={article.sections} />
            </aside>

            {/* Main Reading Column (8 cols on lg) */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              {/* Lead Opening Hook */}
              {article.leadParagraphs && article.leadParagraphs.length > 0 && (
                <div className="mb-8 space-y-4 text-base sm:text-lg text-[var(--color-text-main)] leading-relaxed">
                  {article.leadParagraphs.map((para, idx) => (
                    <p key={idx}>{renderInlineText(para)}</p>
                  ))}
                </div>
              )}

              {/* Key Takeaways Box */}
              <KeyTakeaways takeaways={article.keyTakeaways} />

              {/* Core Structured Article Body */}
              <ArticleBody sections={article.sections} articleFaqs={articleFaqs} />

              {/* Bottom Visual Strip + Project CTA Card */}
              {article.bottomBanner && (
                <div className="mt-10">
                  {article.bottomBanner.image && (
                    <ArticleFigure image={article.bottomBanner.image} sizes="(max-width: 768px) 100vw, 820px" />
                  )}
                  <div className="p-6 sm:p-8 rounded-[var(--radius-md)] bg-[linear-gradient(135deg,var(--midnight)_0%,var(--midnight-2)_60%,var(--navy)_100%)] text-white border border-white/12 shadow-[var(--shadow-md)]">
                    <h3 className="font-heading text-2xl sm:text-[1.75rem] text-white font-normal mb-2.5">
                      {article.bottomBanner.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--cyan-soft)] leading-relaxed mb-4 [&_a]:text-white [&_a]:decoration-white/60">
                      {renderInlineText(article.bottomBanner.body)}
                    </p>
                    {article.bottomBanner.note && (
                      <p className="text-xs text-[var(--cyan-soft)]/80 mb-5 leading-relaxed">
                        {renderInlineText(article.bottomBanner.note)}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      {article.bottomBanner.primaryCta.external ? (
                        <a
                          href={article.bottomBanner.primaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--whatsapp)] hover:opacity-95 text-[var(--midnight)] text-xs font-bold uppercase tracking-wider transition-all duration-[var(--dur-base)]"
                        >
                          {article.bottomBanner.primaryCta.label}
                        </a>
                      ) : (
                        <Link
                          href={article.bottomBanner.primaryCta.href}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--whatsapp)] hover:opacity-95 text-[var(--midnight)] text-xs font-bold uppercase tracking-wider transition-all duration-[var(--dur-base)]"
                        >
                          {article.bottomBanner.primaryCta.label}
                        </Link>
                      )}
                      {article.bottomBanner.secondaryCta && (
                        article.bottomBanner.secondaryCta.external ? (
                          <a
                            href={article.bottomBanner.secondaryCta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors"
                          >
                            {article.bottomBanner.secondaryCta.label}
                          </a>
                        ) : (
                          <Link
                            href={article.bottomBanner.secondaryCta.href}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors"
                          >
                            {article.bottomBanner.secondaryCta.label}
                          </Link>
                        )
                      )}
                      {article.bottomBanner.exploreLink && (
                        <Link
                          href={article.bottomBanner.exploreLink.href}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--cyan-soft)] hover:text-white underline underline-offset-4 transition-colors"
                        >
                          {article.bottomBanner.exploreLink.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Internal links to the areas and projects this guide covers */}
              {relatedLinks.length > 0 && (
                <nav aria-labelledby="guide-places-heading" className="mt-10 pt-6 border-t border-[var(--line)]">
                  <h2 id="guide-places-heading" className="font-heading text-xl text-[var(--midnight)] mb-3">
                    Areas and projects related to this guide
                  </h2>
                  <ul className="flex flex-wrap gap-x-6 gap-y-1">
                    {relatedLinks.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex min-h-9 items-center text-sm font-medium text-[var(--ratiwal-blue)] underline underline-offset-4 hover:text-[var(--ratiwal-blue-deep)]"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {/* Contextual Downloadable Tool Box */}
              {matchingResources.length > 0 && (
                <DownloadCallout resources={matchingResources} />
              )}

              {/* Statutory References & Citations */}
              <SourceList sources={article.sources} />

              {/* Legal & Regulatory Notice */}
              <ArticleDisclaimer category={article.category} customText={article.disclaimer} />

              {/* Back to Insights Directory Link */}
              <div className="pt-6">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[var(--ratiwal-blue)] hover:text-[var(--foreground)] uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to all property insights</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles Section */}
          <RelatedInsights relatedArticles={relatedArticles} />
          {moreGuides.length > 0 && (
            <section aria-labelledby="more-guides-heading" className="mt-12">
              <h2 id="more-guides-heading" className="font-heading text-2xl text-[#031C2B] font-normal mb-5">
                More guides by topic
              </h2>
              <LinkGroups groups={moreGuides} />
            </section>
          )}
        </div>
      </section>

      {/* 3. Final Conversion CTA */}
      <InsightFinalCTA />
    </>
  );
}
