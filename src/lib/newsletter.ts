import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { siteConfig } from "@/config/site";

export { NEWSLETTER_CONSENT_TEXT, NEWSLETTER_CONSENT_VERSION } from "@/lib/newsletter-consent";

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().min(1, "Email address is required").max(254, "Email is too long").email("Please enter a valid email address"),
  source: z.enum(["FOOTER", "OTHER"]).optional().default("FOOTER"),
  landingPath: z.string().max(300).optional(),
  /** Honeypot: real visitors leave it empty. */
  _honeypot: z.string().max(200).optional(),
});

export const newsletterUnsubscribeSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid link"),
  t: z.string().min(20).max(100),
});

export const newsletterConfirmSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid link"),
  t: z.string().min(20).max(100),
});

/** One-time confirmation token: only its hash is stored; the plain value exists only in the email link. */
export const CONFIRM_TOKEN_TTL_MS = 3 * 24 * 60 * 60 * 1000;
export function newConfirmToken(): { token: string; hash: string; expiresAt: Date } {
  const token = randomBytes(32).toString("base64url");
  return { token, hash: hashConfirmToken(token), expiresAt: new Date(Date.now() + CONFIRM_TOKEN_TTL_MS) };
}
export function hashConfirmToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
export function getConfirmUrl(subscriberId: string, token: string): string {
  return `${siteConfig.url}/newsletter/confirm?id=${subscriberId}&t=${token}`;
}

function unsubscribeSecret(): string {
  const secret = process.env.NEWSLETTER_UNSUBSCRIBE_SECRET || process.env.AUTH_SECRET;
  if (!secret) throw new Error("NEWSLETTER_UNSUBSCRIBE_SECRET (or AUTH_SECRET) is not set");
  return secret;
}

/** Keyed hash of a value (e.g. an IP) for use in rate-limit keys, so no raw IP is stored. */
export function keyedHash(value: string): string {
  return createHmac("sha256", unsubscribeSecret()).update(`keyed:${value}`).digest("hex");
}

/** Stateless unsubscribe token for a subscriber id. No personal data goes in the link. */
export function signUnsubscribeToken(subscriberId: string): string {
  return createHmac("sha256", unsubscribeSecret()).update(`newsletter-unsubscribe:${subscriberId}`).digest("base64url");
}

export function verifyUnsubscribeToken(subscriberId: string, token: string): boolean {
  try {
    const expected = Buffer.from(signUnsubscribeToken(subscriberId));
    const given = Buffer.from(token);
    return expected.length === given.length && timingSafeEqual(expected, given);
  } catch {
    return false;
  }
}

/**
 * Every newsletter email MUST carry this link (and the List-Unsubscribe header). Nothing sends
 * newsletters yet; this exists so the unsubscribe path is in place before anything does.
 */
export function getUnsubscribeUrl(subscriberId: string): string {
  return `${siteConfig.url}/unsubscribe?id=${subscriberId}&t=${signUnsubscribeToken(subscriberId)}`;
}
