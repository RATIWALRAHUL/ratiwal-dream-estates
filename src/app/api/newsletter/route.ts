/**
 * POST /api/newsletter: public newsletter sign-up.
 *
 * Success is returned only when the address is actually saved (or is already subscribed).
 * Steps: size limit, parse and validate, honeypot, rate limits (IP and email), normalise,
 * look up the address, then create it or re-activate an unsubscribed one with fresh consent.
 */
import "server-only";
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { NEWSLETTER_CONSENT_TEXT, NEWSLETTER_CONSENT_VERSION, newsletterSubscribeSchema } from "@/lib/newsletter";
import { normalizeEmail } from "@/lib/utils/phone";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

const MAX_BODY_BYTES = 4 * 1024;
const SAVE_FAILED = "We could not save your subscription. Please try again in a moment.";

function clientIp(req: NextRequest): string {
  return req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ success: false, error: "Request too large." }, { status: 413 });
    }
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
    }

    const parsed = newsletterSubscribeSchema.safeParse(body);
    if (!parsed.success) {
      const fields = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { success: false, error: fields.email?.[0] || "Please check your email address.", fields },
        { status: 400 }
      );
    }
    const data = parsed.data;

    // Honeypot: bots get a generic success and nothing is saved.
    if (data._honeypot) {
      logger.warn("[Newsletter] honeypot hit", { category: "newsletter" });
      return NextResponse.json({ success: true, status: "subscribed", message: "Thank you for subscribing." });
    }

    const ip = clientIp(req);
    const ipLimit = checkRateLimit(`nl:ip:${ip}`, RATE_LIMITS.NEWSLETTER_PER_IP.limit, RATE_LIMITS.NEWSLETTER_PER_IP.windowMs);
    if (!ipLimit.allowed) {
      return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
    }

    const normalized = normalizeEmail(data.email)?.toLowerCase();
    if (!normalized) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address.", fields: { email: ["Please enter a valid email address."] } },
        { status: 400 }
      );
    }
    const emailLimit = checkRateLimit(`nl:email:${normalized}`, RATE_LIMITS.NEWSLETTER_PER_EMAIL.limit, RATE_LIMITS.NEWSLETTER_PER_EMAIL.windowMs);
    if (!emailLimit.allowed) {
      return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
    }

    await connectToDatabase();
    const now = new Date();
    const consent = {
      consentText: NEWSLETTER_CONSENT_TEXT,
      consentTextVersion: NEWSLETTER_CONSENT_VERSION,
      consentTimestamp: now,
      source: data.source,
      landingPath: data.landingPath,
      ipHash: ip === "unknown" ? undefined : createHash("sha256").update(ip).digest("hex"),
    };

    const existing = await NewsletterSubscriber.findOne({ normalizedEmail: normalized });
    if (existing?.status === "SUBSCRIBED") {
      return NextResponse.json({ success: true, status: "already_subscribed", message: "You are already subscribed." });
    }
    if (existing) {
      // Previously unsubscribed: only an explicit new sign-up re-activates it, with fresh consent.
      Object.assign(existing, consent, { status: "SUBSCRIBED", resubscribedAt: now, unsubscribedAt: undefined });
      await existing.save();
      return NextResponse.json({ success: true, status: "subscribed", message: "Thank you. You are subscribed to our property newsletter. You can unsubscribe at any time." });
    }

    try {
      await NewsletterSubscriber.create({ email: data.email.trim(), normalizedEmail: normalized, status: "SUBSCRIBED", ...consent });
    } catch (err) {
      // Two requests for the same new address at once: the unique index rejects the second.
      if ((err as { code?: number }).code === 11000) {
        return NextResponse.json({ success: true, status: "already_subscribed", message: "You are already subscribed." });
      }
      throw err;
    }
    return NextResponse.json({ success: true, status: "subscribed", message: "Thank you. You are subscribed to our property newsletter. You can unsubscribe at any time." });
  } catch (error) {
    logger.error("[Newsletter] subscribe failed", { category: "newsletter", error: error instanceof Error ? error.message : "Unknown" });
    return NextResponse.json({ success: false, error: SAVE_FAILED }, { status: 500 });
  }
}
