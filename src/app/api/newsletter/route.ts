/**
 * POST /api/newsletter: public newsletter sign-up (double opt-in).
 *
 * A sign-up only creates or refreshes a PENDING record and emails a one-time confirmation link to the
 * address. Nothing is subscribed, and no consent is recorded as given, until the owner of the address
 * confirms (POST /api/newsletter/confirm). Typing someone else's address therefore subscribes nobody.
 *
 * The response is the same for new, pending, unsubscribed and already-subscribed addresses, so the form
 * cannot be used to find out who is on the list. Real failures (could not save, could not email) are errors.
 */
import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import {
  NEWSLETTER_CONSENT_TEXT,
  NEWSLETTER_CONSENT_VERSION,
  getConfirmUrl,
  newConfirmToken,
  newsletterSubscribeSchema,
} from "@/lib/newsletter";
import { sendNewsletterConfirmation } from "@/lib/newsletter-email";
import { normalizeEmail } from "@/lib/utils/phone";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

const MAX_BODY_BYTES = 4 * 1024;
const SAVE_FAILED = "We could not save your request. Please try again in a moment.";
const EMAIL_FAILED = "We could not send the confirmation email. Please try again later.";
const CHECK_INBOX =
  "Thank you. If this address can be subscribed, we have sent a confirmation link to it. Please open the email and confirm to complete your subscription.";

/** x-real-ip is set by the hosting platform (Vercel); a client-supplied x-forwarded-for is only a fallback. */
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
      return NextResponse.json({ success: false, error: fields.email?.[0] || "Please check your email address.", fields }, { status: 400 });
    }
    const data = parsed.data;

    // Honeypot: bots get the same generic answer and nothing is saved or sent.
    if (data._honeypot) {
      logger.warn("[Newsletter] honeypot hit", { category: "newsletter" });
      return NextResponse.json({ success: true, status: "check_email", message: CHECK_INBOX });
    }

    const ipLimit = checkRateLimit(`nl:ip:${clientIp(req)}`, RATE_LIMITS.NEWSLETTER_PER_IP.limit, RATE_LIMITS.NEWSLETTER_PER_IP.windowMs);
    if (!ipLimit.allowed) {
      return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
    }
    const normalized = normalizeEmail(data.email)?.toLowerCase();
    if (!normalized) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address.", fields: { email: ["Please enter a valid email address."] } }, { status: 400 });
    }
    // Per address: stops one address being flooded with confirmation emails.
    const emailLimit = checkRateLimit(`nl:email:${normalized}`, RATE_LIMITS.NEWSLETTER_PER_EMAIL.limit, RATE_LIMITS.NEWSLETTER_PER_EMAIL.windowMs);
    if (!emailLimit.allowed) {
      return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
    }

    await connectToDatabase();
    const existing = await NewsletterSubscriber.findOne({ normalizedEmail: normalized });
    if (existing?.status === "SUBSCRIBED") {
      // Already confirmed: nothing to change or send, and the answer matches every other case.
      return NextResponse.json({ success: true, status: "check_email", message: CHECK_INBOX });
    }

    const now = new Date();
    const { token, hash, expiresAt } = newConfirmToken();
    const consent = {
      consentText: NEWSLETTER_CONSENT_TEXT,
      consentTextVersion: NEWSLETTER_CONSENT_VERSION,
      consentTimestamp: now,
      source: data.source,
      landingPath: data.landingPath,
      confirmTokenHash: hash,
      confirmExpiresAt: expiresAt,
    };
    const event = { type: "SIGNUP_REQUESTED" as const, at: now, source: data.source, consentTextVersion: NEWSLETTER_CONSENT_VERSION };

    let id: string;
    if (existing) {
      // PENDING (token refreshed) or UNSUBSCRIBED (moves to PENDING; history and unsubscribedAt are kept).
      Object.assign(existing, consent, { status: "PENDING" });
      existing.events.push(event);
      await existing.save();
      id = String(existing._id);
    } else {
      try {
        const created = await NewsletterSubscriber.create({ email: data.email.trim(), normalizedEmail: normalized, status: "PENDING", ...consent, events: [event] });
        id = String(created._id);
      } catch (err) {
        // Two requests for the same new address at once: the unique index rejects the second.
        if ((err as { code?: number }).code === 11000) {
          return NextResponse.json({ success: true, status: "check_email", message: CHECK_INBOX });
        }
        throw err;
      }
    }

    const sent = await sendNewsletterConfirmation(data.email.trim(), getConfirmUrl(id, token));
    if (!sent.success) {
      logger.error("[Newsletter] confirmation email failed", { category: "newsletter", statusCode: sent.statusCode, reason: sent.failureMessage });
      return NextResponse.json({ success: false, error: EMAIL_FAILED }, { status: 502 });
    }
    return NextResponse.json({ success: true, status: "check_email", message: CHECK_INBOX });
  } catch (error) {
    logger.error("[Newsletter] sign-up failed", { category: "newsletter", error: error instanceof Error ? error.message : "Unknown" });
    return NextResponse.json({ success: false, error: SAVE_FAILED }, { status: 500 });
  }
}
