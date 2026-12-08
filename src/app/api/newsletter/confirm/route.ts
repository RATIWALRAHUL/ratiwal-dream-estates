/**
 * POST /api/newsletter/confirm: the address owner confirms from the emailed one-time link.
 * This is the only place a subscriber becomes SUBSCRIBED. The token is single-use and expires.
 */
import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { hashConfirmToken, newsletterConfirmSchema } from "@/lib/newsletter";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

const INVALID = "This confirmation link is not valid or has expired. Please sign up again.";

export async function POST(req: NextRequest) {
  try {
    const parsed = newsletterConfirmSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ success: false, error: INVALID }, { status: 400 });

    const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const limit = checkRateLimit(`nl:confirm:${ip}`, RATE_LIMITS.NEWSLETTER_UNSUBSCRIBE_PER_IP.limit, RATE_LIMITS.NEWSLETTER_UNSUBSCRIBE_PER_IP.windowMs);
    if (!limit.allowed) return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });

    await connectToDatabase();
    const now = new Date();
    const updated = await NewsletterSubscriber.findOneAndUpdate(
      { _id: parsed.data.id, status: "PENDING", confirmTokenHash: hashConfirmToken(parsed.data.t), confirmExpiresAt: { $gt: now } },
      {
        $set: { status: "SUBSCRIBED", confirmedAt: now },
        $unset: { confirmTokenHash: "", confirmExpiresAt: "" },
        $push: { events: { type: "CONFIRMED", at: now } },
      },
      { new: true }
    );
    if (updated) {
      return NextResponse.json({ success: true, message: "Thank you. Your subscription is confirmed. You can unsubscribe at any time." });
    }
    // Clicked twice: the first click already confirmed it (token is gone), so report that, not an error.
    const already = await NewsletterSubscriber.exists({ _id: parsed.data.id, status: "SUBSCRIBED" });
    if (already) {
      return NextResponse.json({ success: true, message: "Your subscription is already confirmed." });
    }
    return NextResponse.json({ success: false, error: INVALID }, { status: 400 });
  } catch (error) {
    logger.error("[Newsletter] confirm failed", { category: "newsletter", error: error instanceof Error ? error.message : "Unknown" });
    return NextResponse.json({ success: false, error: "We could not process your request. Please try again." }, { status: 500 });
  }
}
