import { NextRequest, NextResponse } from "next/server";
import { TrendingFaqService } from "@/lib/services/trending-faq.service";
import { getErrorMessage } from "@/lib/api/errors";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

/**
 * Daily automated worker endpoint that generates and publishes
 * 2 informative FAQs from trending buyer topics / Google Search Console queries.
 * Protected by CRON_SECRET Bearer token (Vercel Cron standard).
 */
export async function GET(request: NextRequest) {
  return handleGenerateTrendingFaqs(request);
}

export async function POST(request: NextRequest) {
  return handleGenerateTrendingFaqs(request);
}

async function handleGenerateTrendingFaqs(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { success: false, error: "Unauthorized cron request" },
      { status: 401 }
    );
  }

  try {
    const force = request.nextUrl.searchParams.get("force") === "true";
    const countParam = Number(request.nextUrl.searchParams.get("count") || "2");
    const count = Number.isFinite(countParam) ? Math.min(Math.max(countParam, 1), 2) : 2;

    const result = await TrendingFaqService.generateDailyTrendingFaqs({
      count,
      force,
      trigger: "cron",
      triggeredBy: "vercel-daily-cron",
    });

    return NextResponse.json({
      ...result,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    logger.error("[TrendingFaqCron] Execution failed", { error: getErrorMessage(err) });
    return NextResponse.json(
      { success: false, error: getErrorMessage(err, "Trending FAQ generation failed") },
      { status: 500 }
    );
  }
}
