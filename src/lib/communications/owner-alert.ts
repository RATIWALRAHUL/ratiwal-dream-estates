import { siteConfig } from "@/config/site";
import { logger } from "@/lib/logger";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Owner-alert events: the customer's own address (when given) becomes the Reply-To. */
const OWNER_ALERT_EVENTS = new Set(["LEAD_CREATED_INTERNAL", "SITE_VISIT_REQUEST_RECEIVED_INTERNAL"]);

export function ownerAlertReplyTo(eventType: string, variables: Record<string, unknown> | undefined): string | undefined {
  if (!OWNER_ALERT_EVENTS.has(eventType)) return undefined;
  const email = typeof variables?.customerEmail === "string" ? variables.customerEmail.trim() : "";
  return EMAIL_RE.test(email) ? email : undefined;
}

/**
 * Recipient of the owner's lead alerts (new enquiry, new site-visit request).
 * Set OWNER_ALERT_EMAIL; it falls back to the official business email. A missing or invalid
 * address is logged as an error, and the alert then shows as a failed delivery in the dashboard.
 */
export function getOwnerAlertEmail(): string | undefined {
  const candidate = (process.env.OWNER_ALERT_EMAIL || siteConfig.contact.email || "").trim();
  if (EMAIL_RE.test(candidate)) return candidate;
  logger.error(
    "[OwnerAlert] No valid owner alert email. Set OWNER_ALERT_EMAIL; new-lead alert emails will fail until it is set.",
    { category: "owner-alert" }
  );
  return undefined;
}
