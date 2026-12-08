/**
 * POST /api/newsletter/unsubscribe: confirmed unsubscribe from a signed link.
 * Idempotent. The link is signed (see src/lib/newsletter.ts), so no login is needed.
 */
import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { newsletterUnsubscribeSchema, verifyUnsubscribeToken } from "@/lib/newsletter";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    const parsed = newsletterUnsubscribeSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success || !verifyUnsubscribeToken(parsed.data.id, parsed.data.t)) {
      return NextResponse.json({ success: false, error: "This unsubscribe link is not valid." }, { status: 400 });
    }
    const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const limit = checkRateLimit(`nl:unsub:${ip}`, RATE_LIMITS.NEWSLETTER_UNSUBSCRIBE_PER_IP.limit, RATE_LIMITS.NEWSLETTER_UNSUBSCRIBE_PER_IP.windowMs);
    if (!limit.allowed) {
      return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
    }

    await connectToDatabase();
    const now = new Date();
    const result = await NewsletterSubscriber.updateOne(
      { _id: parsed.data.id, status: { $in: ["SUBSCRIBED", "PENDING"] } },
      {
        $set: { status: "UNSUBSCRIBED", unsubscribedAt: now },
        $unset: { confirmTokenHash: "", confirmExpiresAt: "" },
        $push: { events: { type: "UNSUBSCRIBED", at: now } },
      }
    );
    const exists = result.matchedCount > 0 || (await NewsletterSubscriber.exists({ _id: parsed.data.id }));
    if (!exists) {
      return NextResponse.json({ success: false, error: "This unsubscribe link is not valid." }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "You have been unsubscribed. You will not receive our newsletter." });
  } catch (error) {
    logger.error("[Newsletter] unsubscribe failed", { category: "newsletter", error: error instanceof Error ? error.message : "Unknown" });
    return NextResponse.json({ success: false, error: "We could not process your request. Please try again." }, { status: 500 });
  }
}
