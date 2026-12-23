export type InsightCategory =
  | "Property Buying Guides"
  | "Legal & Documentation"
  | "RERA Education"
  | "Market Intelligence"
  | "Location Guides"
  | "Dholera"
  | "Site Visit & Evaluation";

export interface ArticleAuthor {
  name: string;
  role: string;
  image?: string;
  bio?: string;
}

export interface ArticleReviewer {
  name: string;
  role: string;
  reviewType: "editorial" | "legal" | "financial" | "technical";
  reviewedAt?: string;
}

export interface SourceReference {
  title: string;
  publisher: string;
  url: string;
  publishedAt?: string;
  accessedAt: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ArticleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Renders the figure directly after paragraph at this 0-based index (defaults to after all paragraphs). */
  afterParagraphIndex?: number;
}

export interface ArticleStatusColumn {
  tone: "built" | "in-progress" | "planned";
  label: string;
  items: Array<{
    title: string;
    detail?: string;
  }>;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  bullets?: string[];
  checklist?: string[];
  numberedChecklist?: boolean;
  hideChecklistLabel?: boolean;
  closingParagraphs?: string[];
  postTableParagraphs?: string[];
  quoteNote?: string;
  images?: ArticleImage[];
  statusColumns?: ArticleStatusColumn[];
  useArticleFaqs?: boolean;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
  table?: TableData;
  callout?: {
    type: "important" | "tip" | "warning";
    title: string;
    text: string;
  };
}

export interface InsightArticle {
  slug: string;
  title: string;
  focusKeyword?: string;
  /** SEO-only <title> (without brand). Falls back to `title`. Not shown on the page. */
  metaTitle?: string;
  /** SEO-only meta description. Falls back to `excerpt`. Not shown on the page. */
  metaDescription?: string;
  excerpt: string;
  category: InsightCategory;
  tags?: string[];
  author: ArticleAuthor;
  reviewer?: ArticleReviewer;
  heroImage: string;
  heroImageAlt?: string;
  ogImage?: string;
  leadParagraphs?: string[];
  publishedAt: string;
  updatedAt?: string;
  lastReviewedAt?: string;
  reviewStatus: "draft" | "review-required" | "approved" | "archived";
  featured?: boolean;
  /** Emit HowTo JSON-LD from the article's sections (step name = heading, text = first paragraph). */
  howTo?: boolean;
  readingTimeMinutes: number;
  relatedLocationSlugs?: string[];
  relatedPropertySlugs?: string[];
  relatedArticleSlugs?: string[];
  sections: ArticleSection[];
  keyTakeaways?: string[];
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
  bottomBanner?: {
    image?: ArticleImage;
    title: string;
    body: string;
    note?: string;
    primaryCta: { label: string; href: string; external?: boolean };
    secondaryCta?: { label: string; href: string; external?: boolean };
    exploreLink?: { label: string; href: string };
  };
  disclaimer?: string;
  sources?: SourceReference[];
  downloadableResourceSlugs?: string[];
  seo?: {
    title?: string;
    description?: string;
    canonicalUrl?: string;
    noindex?: boolean;
  };
}

export interface DownloadableResource {
  slug: string;
  title: string;
  description: string;
  category: string;
  fileUrl: string;
  fileType: "PDF" | "DOCX" | "XLSX";
  fileSize: string;
  version: string;
  updatedAt: string;
  reviewStatus: "draft" | "review-required" | "approved";
  relatedArticleSlugs?: string[];
}
