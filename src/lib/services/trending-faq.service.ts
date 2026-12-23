import "server-only";

import OpenAI from "openai";
import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongoose";
import { CmsFaqItem } from "@/models/CmsFaqItem";
import { SeoQueryPagePerf } from "@/models/SeoQueryPagePerf";
import { invalidateFaqCache } from "@/lib/data/faqs";
import { DEFAULT_FAQS, slugifyFaqQuestion } from "@/data/faqs";
import { getAllApprovedArticles } from "@/data/insights";
import {
  TRENDING_FAQ_TOPICS,
  VERIFIED_STATIC_FAQ_ROUTES,
  type TrendingFaqTopicSeed,
} from "@/data/trending-faq-topics";
import { logger } from "@/lib/logger";

export interface GeneratedFaqSummary {
  id: string;
  slug: string;
  question: string;
  trendTopic: string;
  generationSource: "gsc" | "curated-trend";
  generationEngine: "openai" | "curated-reserve";
  generationBatchDate: string;
}

export interface TrendingFaqGenerationResult {
  success: boolean;
  skipped: boolean;
  reason?: string;
  batchDateIst: string;
  requestedCount: number;
  existingTodayCount: number;
  created: GeneratedFaqSummary[];
  openAiConfigured: boolean;
}

const BANNED_CLAIM_PATTERNS = [
  /guaranteed\s+(?:return|appreciation|profit|roi|allotment)/i,
  /assured\s+(?:return|appreciation|profit|roi)/i,
  /100%\s*(?:return|profit|guaranteed)/i,
  /risk[-\s]*free\s+investment/i,
];

const REAL_ESTATE_QUERY_RE =
  /\b(plot|plots|land|jda|ada|rera|90a|90-a|patta|dlc|stamp duty|registry|mutation|jaipur|ajmer|kishangarh|dholera|bhiwadi|panvel|navi mumbai|chaksu|vatika|bhojpur|manpura|khasra|jamabandi|farmland|township|commercial|residential|site visit)\b/i;

export function getIstDateKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getAllowedInternalRoutes(): Set<string> {
  const routes = new Set<string>(VERIFIED_STATIC_FAQ_ROUTES);
  for (const art of getAllApprovedArticles()) {
    routes.add(`/insights/${art.slug}`);
  }
  return routes;
}

function tokenizeNormalized(text: string): Set<string> {
  const stopWords = new Set([
    "what",
    "when",
    "where",
    "which",
    "how",
    "does",
    "before",
    "buying",
    "plot",
    "plots",
    "with",
    "from",
    "that",
    "this",
    "your",
    "into",
    "about",
    "for",
    "and",
    "the",
    "are",
    "can",
    "you",
    "check",
    "verify",
  ]);
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));
  return new Set(tokens);
}

function isNearDuplicateQuestion(
  candidateQuestion: string,
  candidateSlug: string,
  existingSlugs: Set<string>,
  existingTokenSets: Set<string>[]
): boolean {
  if (existingSlugs.has(candidateSlug)) return true;
  const candTokens = tokenizeNormalized(candidateQuestion);
  if (candTokens.size === 0) return true;

  for (const prev of existingTokenSets) {
    let intersection = 0;
    for (const token of candTokens) {
      if (prev.has(token)) intersection++;
    }
    const union = new Set([...candTokens, ...prev]).size;
    if (union > 0 && intersection / union >= 0.52) {
      return true;
    }
  }
  return false;
}

function isValidInformativeAnswer(answer: string): boolean {
  const clean = answer.trim();
  if (clean.length < 210) return false;
  if (/^(yes|no)[.,!\s]/i.test(clean)) return false;
  const sentences = clean.split(/[.!?]+/).filter((s) => s.trim().length > 15);
  if (sentences.length < 3) return false;
  for (const rx of BANNED_CLAIM_PATTERNS) {
    if (rx.test(clean)) return false;
  }
  return true;
}

function sanitizeRelatedLinks(
  links: Array<{ label?: string; href?: string }> | undefined,
  allowedRoutes: Set<string>
): Array<{ label: string; href: string }> {
  if (!Array.isArray(links)) return [];
  const valid: Array<{ label: string; href: string }> = [];
  const seen = new Set<string>();
  for (const item of links) {
    const label = String(item?.label || "").trim().slice(0, 64);
    const href = String(item?.href || "").trim();
    if (!label || !href || !allowedRoutes.has(href) || seen.has(href)) continue;
    seen.add(href);
    valid.push({ label, href });
    if (valid.length >= 2) break;
  }
  return valid;
}

async function generateWithOpenAi(params: {
  topicPrompt: string;
  existingQuestions: string[];
  batchDateIst: string;
  allowedRoutes: Set<string>;
}): Promise<{
  question: string;
  answer: string;
  relatedLinks: Array<{ label: string; href: string }>;
} | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const client = new OpenAI({ apiKey });
  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";

  const articleContext = getAllApprovedArticles()
    .map((a) => `- /insights/${a.slug} (${a.title})`)
    .join("\n");

  const systemPrompt = [
    "You are a senior real estate legal & SEO content strategist for Ratiwal Dream Estates (https://www.ratiwaldreamestates.com).",
    "Office: Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas, Jaipur 302020. Phone/WhatsApp: +91 99295 33436.",
    "Active locations served: Jaipur, Ajmer, Kishangarh, Bhiwadi, Navi Mumbai, Panvel, and Dholera.",
    `Today's date (IST): ${params.batchDateIst}.`,
    "",
    "Strict Output Rules:",
    "1. Return strictly valid JSON with keys: question (string), answer (string), relatedLinks (array of {label, href}).",
    "2. The question must sound like a clear, trending real estate search question buyers ask in 2026 (max 140 chars).",
    "3. The answer MUST be detailed and informative (3 to 4 complete sentences, 260 to 520 characters), explaining official steps, statutory portals (such as jda.urban.rajasthan.gov.in, rera.rajasthan.gov.in, apnakhata.rajasthan.gov.in, gujrera.gujarat.gov.in, dholera.gujarat.gov.in, maharerait.maharashtra.gov.in, e-Panjiyan), and buyer verification checks.",
    "4. NEVER give a short yes/no answer (never start with 'Yes' or 'No').",
    "5. NEVER invent RERA registration numbers, plot prices, plot dimensions, unverified legal approvals, or guaranteed returns/appreciation.",
    "6. Do NOT repeat or closely paraphrase any question already in the existing list.",
    "7. For relatedLinks, choose 1 or 2 relevant internal paths strictly from these verified paths ONLY:",
    ...Array.from(params.allowedRoutes).slice(0, 15).map((r) => `   ${r}`),
    "Articles available:",
    articleContext,
  ].join("\n");

  const userPrompt = [
    `Generate one trending buyer FAQ focused on: "${params.topicPrompt}".`,
    "",
    "Existing FAQ questions to avoid repeating:",
    ...params.existingQuestions.slice(-30).map((q) => `- ${q}`),
  ].join("\n");

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      question?: string;
      answer?: string;
      relatedLinks?: Array<{ label?: string; href?: string }>;
    };

    const question = String(parsed.question || "").trim();
    const answer = String(parsed.answer || "").trim();
    if (!question || question.length > 180 || !isValidInformativeAnswer(answer)) {
      return null;
    }

    const relatedLinks = sanitizeRelatedLinks(parsed.relatedLinks, params.allowedRoutes);
    return {
      question,
      answer,
      relatedLinks:
        relatedLinks.length > 0
          ? relatedLinks
          : [
              { label: "Explore Verified Plots", href: "/properties" },
              { label: "Talk to Our Advisory Team", href: "/contact" },
            ],
    };
  } catch (err) {
    logger.warn("[TrendingFaqService] OpenAI generation fallback triggered", {
      error: err instanceof Error ? err.message : String(err),
    });
    return null;
  }
}

async function discoverGscCandidateQueries(limit: number): Promise<string[]> {
  try {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 35);
    const cutoffIso = getIstDateKey(cutoff);

    const rows = await SeoQueryPagePerf.aggregate<{ _id: string; impressions: number; clicks: number }>([
      { $match: { date: { $gte: cutoffIso } } },
      {
        $group: {
          _id: "$query",
          impressions: { $sum: "$impressions" },
          clicks: { $sum: "$clicks" },
        },
      },
      { $match: { impressions: { $gte: 5 } } },
      { $sort: { impressions: -1, clicks: -1 } },
      { $limit: 50 },
    ]);

    return rows
      .map((r) => String(r._id || "").trim())
      .filter((q) => q.length >= 6 && q.split(/\s+/).length >= 2 && REAL_ESTATE_QUERY_RE.test(q))
      .slice(0, limit);
  } catch {
    return [];
  }
}

function safeRevalidatePaths() {
  const paths = ["/faq", "/sitemap.xml", "/dashboard/content/faqs"];
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Safe no-op when invoked outside Next.js request lifecycle (e.g. CLI script)
    }
  }
}

export class TrendingFaqService {
  /**
   * Generates and auto-publishes up to `count` (default 2) daily trending informative FAQs.
   * Idempotent per IST date unless `force` is explicitly true (e.g. manual dashboard trigger).
   */
  static async generateDailyTrendingFaqs(options?: {
    count?: number;
    force?: boolean;
    trigger?: "cron" | "dashboard" | "cli";
    triggeredBy?: string;
  }): Promise<TrendingFaqGenerationResult> {
    const requestedCount = Math.min(Math.max(options?.count ?? 2, 1), 5);
    const force = Boolean(options?.force);
    const triggeredBy = options?.triggeredBy || "daily-trending-bot";
    const batchDateIst = getIstDateKey();
    const openAiConfigured = Boolean(process.env.OPENAI_API_KEY?.trim());

    await connectToDatabase();

    const existingTodayCount = await CmsFaqItem.countDocuments({
      isAutoGenerated: true,
      generationBatchDate: batchDateIst,
    });

    if (!force && existingTodayCount >= requestedCount) {
      return {
        success: true,
        skipped: true,
        reason: `Daily quota (${requestedCount}/day) already published for ${batchDateIst}.`,
        batchDateIst,
        requestedCount,
        existingTodayCount,
        created: [],
        openAiConfigured,
      };
    }

    const neededCount = force ? requestedCount : Math.max(0, requestedCount - existingTodayCount);
    if (neededCount === 0) {
      return {
        success: true,
        skipped: true,
        reason: `Nothing pending for ${batchDateIst}.`,
        batchDateIst,
        requestedCount,
        existingTodayCount,
        created: [],
        openAiConfigured,
      };
    }

    // Load all existing FAQs + static defaults to ensure zero duplicate topics or slugs
    const existingDocs = await CmsFaqItem.find()
      .select({ slug: 1, question: 1, displayOrder: 1, trendTopic: 1 })
      .lean<Array<{ slug?: string; question: string; displayOrder?: number; trendTopic?: string }>>();

    const existingSlugs = new Set<string>();
    const existingQuestions: string[] = [];
    const existingTokenSets: Set<string>[] = [];
    let maxOrder = 0;

    for (const d of DEFAULT_FAQS) {
      existingSlugs.add(d.slug);
      existingQuestions.push(d.question);
      existingTokenSets.push(tokenizeNormalized(d.question));
      if (d.order > maxOrder) maxOrder = d.order;
    }

    for (const doc of existingDocs) {
      const s = doc.slug?.trim() || slugifyFaqQuestion(doc.question);
      existingSlugs.add(s);
      existingQuestions.push(doc.question);
      existingTokenSets.push(tokenizeNormalized(doc.question));
      if ((doc.displayOrder ?? 0) > maxOrder) maxOrder = doc.displayOrder ?? 0;
    }

    const allowedRoutes = getAllowedInternalRoutes();
    const created: GeneratedFaqSummary[] = [];

    const persistGeneratedFaq = async (input: {
      question: string;
      answer: string;
      relatedLinks: Array<{ label: string; href: string }>;
      trendTopic: string;
      generationSource: "gsc" | "curated-trend";
      generationEngine: "openai" | "curated-reserve";
    }): Promise<boolean> => {
      const finalSlug = slugifyFaqQuestion(input.question);
      if (isNearDuplicateQuestion(input.question, finalSlug, existingSlugs, existingTokenSets)) {
        return false;
      }

      maxOrder += 1;
      const doc = await CmsFaqItem.create({
        slug: finalSlug,
        category: "TRENDING_TOPICS",
        question: input.question,
        answerHtml: input.answer,
        plainTextAnswer: input.answer,
        relatedLinks: input.relatedLinks,
        displayOrder: maxOrder,
        showOnHome: false,
        schemaOwner: "faq",
        status: "PUBLISHED",
        reviewedBy: triggeredBy,
        reviewedAt: new Date(),
        isAutoGenerated: true,
        generationBatchDate: batchDateIst,
        generationSource: input.generationSource,
        generationEngine: input.generationEngine,
        trendTopic: input.trendTopic,
      });

      existingSlugs.add(finalSlug);
      existingQuestions.push(input.question);
      existingTokenSets.push(tokenizeNormalized(input.question));

      created.push({
        id: String(doc._id),
        slug: finalSlug,
        question: input.question,
        trendTopic: input.trendTopic,
        generationSource: input.generationSource,
        generationEngine: input.generationEngine,
        generationBatchDate: batchDateIst,
      });
      return true;
    };

    // Candidate 1: Live GSC rising queries (requires OpenAI to craft high-quality Q&A)
    const gscQueries = openAiConfigured ? await discoverGscCandidateQueries(10) : [];
    for (const query of gscQueries) {
      if (created.length >= neededCount) break;
      const candidateSlug = slugifyFaqQuestion(query);
      if (isNearDuplicateQuestion(query, candidateSlug, existingSlugs, existingTokenSets)) {
        continue;
      }

      const aiDraft = await generateWithOpenAi({
        topicPrompt: `Buyer search trend from Google Search Console: "${query}"`,
        existingQuestions,
        batchDateIst,
        allowedRoutes,
      });
      if (!aiDraft) continue;

      await persistGeneratedFaq({
        question: aiDraft.question,
        answer: aiDraft.answer,
        relatedLinks: aiDraft.relatedLinks,
        trendTopic: query,
        generationSource: "gsc",
        generationEngine: "openai",
      });
    }

    // Candidate 2: Rotating verified curated trending topic queue (enhanced with OpenAI if configured, or curated reserve)
    const availableSeeds: TrendingFaqTopicSeed[] = TRENDING_FAQ_TOPICS.filter(
      (seed) => !isNearDuplicateQuestion(seed.question, seed.slug, existingSlugs, existingTokenSets)
    );

    for (const seed of availableSeeds) {
      if (created.length >= neededCount) break;

      let question = seed.question;
      let answer = seed.answer;
      let relatedLinks = sanitizeRelatedLinks(seed.relatedLinks, allowedRoutes);
      let engine: "openai" | "curated-reserve" = "curated-reserve";

      if (openAiConfigured) {
        const aiDraft = await generateWithOpenAi({
          topicPrompt: seed.trendTopic,
          existingQuestions,
          batchDateIst,
          allowedRoutes,
        });
        if (
          aiDraft &&
          !isNearDuplicateQuestion(
            aiDraft.question,
            slugifyFaqQuestion(aiDraft.question),
            existingSlugs,
            existingTokenSets
          )
        ) {
          question = aiDraft.question;
          answer = aiDraft.answer;
          relatedLinks = aiDraft.relatedLinks;
          engine = "openai";
        }
      }

      await persistGeneratedFaq({
        question,
        answer,
        relatedLinks,
        trendTopic: seed.trendTopic,
        generationSource: "curated-trend",
        generationEngine: engine,
      });
    }

    // Candidate 3: If all curated seeds are exhausted over time and OpenAI is available, synthesize fresh trending topics
    let openAiAttempts = 0;
    while (created.length < neededCount && openAiConfigured && openAiAttempts < 4) {
      openAiAttempts += 1;
      const aiDraft = await generateWithOpenAi({
        topicPrompt:
          "Fresh trending residential or commercial plot buying regulation, infrastructure corridor, stamp duty, RERA, or due-diligence topic for Rajasthan (Jaipur, Ajmer, Kishangarh, Bhiwadi), Gujarat (Dholera SIR), or Maharashtra (Navi Mumbai, Panvel) in late 2026",
        existingQuestions,
        batchDateIst,
        allowedRoutes,
      });
      if (!aiDraft) continue;

      await persistGeneratedFaq({
        question: aiDraft.question,
        answer: aiDraft.answer,
        relatedLinks: aiDraft.relatedLinks,
        trendTopic: `AI Trending Topic (${batchDateIst})`,
        generationSource: "curated-trend",
        generationEngine: "openai",
      });
    }

    if (created.length > 0) {
      invalidateFaqCache();
      safeRevalidatePaths();
    }

    return {
      success: true,
      skipped: created.length === 0,
      reason:
        created.length === 0
          ? "No additional unique trending topics available without OPENAI_API_KEY."
          : undefined,
      batchDateIst,
      requestedCount,
      existingTodayCount,
      created,
      openAiConfigured,
    };
  }
}
