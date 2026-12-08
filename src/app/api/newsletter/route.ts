/**
 * POST /api/newsletter: public newsletter sign-up (double opt-in).
 *
 * A sign-up only creates or refreshes a PENDING record and emails a one-time confirmation link to the
 * address. Nothing is subscribed, and no consent is recorded as given, until the owner of the address
 * confirms (POST /api/newsletter/confirm). Typing someone else's address therefore subscribes nobody.
 *
 * Every address, whatever its state, gets the same 200 response at the same speed: the email is sent
 * after the response (so timing and status codes do not reveal who is on the list). If the email cannot
 * be sent, that is logged and recorded on the subscriber (confirmEmailFailedAt, shown in the dashboard).
 *
 * Abuse limits live in the database so they hold across serverless instances: a per-IP limit (the IP is
 * stored only as a keyed hash, and the row expires by TTL), at most one confirmation email per address
 * every 10 minutes, and a global hourly cap as a last-resort guard for the sending domain. One IP cannot
 * use up the global cap alone. If sign-ups are abused from many addresses, add a CAPTCHA.
 */
import "server-only";
import { after, NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import {
  NEWSLETTER_CONSENT_TEXT,
  NEWSLETTER_CONSENT_VERSION,
  getConfirmUrl,
  keyedHash,
  newConfirmToken,
  newsletterSubscribeSchema,
} from "@/lib/newsletter";
import { sendNewsletterConfirmation } from "@/lib/newsletter-email";
import { normalizeEmail } from "@/lib/utils/phone";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { checkSharedRateLimit } from "@/lib/shared-rate-limit";
import { logger } from "@/lib/logger";

const MAX_BODY_BYTES = 4 * 1024;
const SAVE_FAILED = "We could not save your request. Please try again in a moment.";
const BUSY = "Sign-ups are temporarily busy. Please try again in a little while.";
/** At most one confirmation email per address in this window. */
const RESEND_COOLDOWN_MS = 10 * 60 * 1000;
/** Global ceiling on confirmation emails per hour (database-backed, so it holds across instances). */
const MAX_CONFIRMATIONS_PER_HOUR = 100;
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

    const ip = clientIp(req);
    // Cheap in-memory check first; the shared per-IP limit follows once the database is connected.
    const ipLimit = checkRateLimit(`nl:ip:${ip}`, RATE_LIMITS.NEWSLETTER_PER_IP.limit, RATE_LIMITS.NEWSLETTER_PER_IP.windowMs);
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
    if (ip !== "unknown") {
      const shared = await checkSharedRateLimit(`nl:ip:${keyedHash(ip)}`, RATE_LIMITS.NEWSLETTER_PER_IP.limit, RATE_LIMITS.NEWSLETTER_PER_IP.windowMs);
      if (!shared.allowed) {
        return NextResponse.json({ success: false, error: "Too many attempts. Please try again later." }, { status: 429 });
      }
    }
    const now = new Date();
    // Checked before looking at the address, so it never depends on whether the address is known.
    const sentLastHour = await NewsletterSubscriber.countDocuments({ confirmSentAt: { $gte: new Date(now.getTime() - 60 * 60 * 1000) } });
    if (sentLastHour >= MAX_CONFIRMATIONS_PER_HOUR) {
      logger.warn("[Newsletter] hourly confirmation-email cap reached", { category: "newsletter", sentLastHour });
      return NextResponse.json({ success: false, error: BUSY }, { status: 503 });
    }

    const existing = await NewsletterSubscriber.findOne({ normalizedEmail: normalized });
    const generic = () => NextResponse.json({ success: true, status: "check_email", message: CHECK_INBOX });
    if (existing?.status === "SUBSCRIBED") return generic(); // nothing to change or send
    if (existing?.status === "PENDING" && existing.confirmSentAt && now.getTime() - existing.confirmSentAt.getTime() < RESEND_COOLDOWN_MS) {
      return generic(); // a link was sent a moment ago; do not send another or replace its token
    }

    const { token, hash, expiresAt } = newConfirmToken();
    const consent = {
      consentText: NEWSLETTER_CONSENT_TEXT,
      consentTextVersion: NEWSLETTER_CONSENT_VERSION,
      consentTimestamp: now,
      source: data.source,
      landingPath: data.landingPath,
      confirmTokenHash: hash,
      confirmExpiresAt: expiresAt,
      confirmSentAt: now,
      confirmEmailFailedAt: undefined,
    };
    const event = { type: "SIGNUP_REQUESTED" as const, at: now, source: data.source, consentTextVersion: NEWSLETTER_CONSENT_VERSION };

    let id: string;
    if (existing) {
      // PENDING (token refreshed) or UNSUBSCRIBED (moves to PENDING; history and unsubscribedAt are kept).
      Object.assign(existing, consent, { status: "PENDING" });
      existing.confirmEmailFailedAt = undefined;
      existing.events.push(event);
      await existing.save();
      id = String(existing._id);
    } else {
      try {
        const created = await NewsletterSubscriber.create({ email: data.email.trim(), normalizedEmail: normalized, status: "PENDING", ...consent, events: [event] });
        id = String(created._id);
      } catch (err) {
        // Two requests for the same new address at once: the unique index rejects the second.
        if ((err as { code?: number }).code === 11000) return generic();
        throw err;
      }
    }

    // Sent after the response so every case answers alike. A failure is logged and recorded on the record.
    const to = data.email.trim();
    after(async () => {
      try {
        const sent = await sendNewsletterConfirmation(to, getConfirmUrl(id, token));
        if (!sent.success) throw new Error(`${sent.statusCode ?? ""} ${sent.failureMessage ?? "send failed"}`.trim());
      } catch (err) {
        logger.error("[Newsletter] confirmation email failed", { category: "newsletter", subscriberId: id, reason: err instanceof Error ? err.message : "Unknown" });
        await NewsletterSubscriber.updateOne({ _id: id }, { $set: { confirmEmailFailedAt: new Date() } }).catch(() => undefined);
      }
    });
    return generic();
  } catch (error) {
    logger.error("[Newsletter] sign-up failed", { category: "newsletter", error: error instanceof Error ? error.message : "Unknown" });
    return NextResponse.json({ success: false, error: SAVE_FAILED }, { status: 500 });
  }
}
