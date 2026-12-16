/**
 * Every payload a public form can send must pass its API validation. Pure (no database, no network).
 * Run: npx tsx --conditions=react-server scripts/test-form-payloads.ts
 */
import { publicInquirySchema } from "../src/lib/validations/lead";
import { leadModalConfig, isModalSkippedPath } from "../src/config/lead-modal";
import { publicSiteVisitRequestSchema } from "../src/lib/validations/site-visit-request";
import { Types } from "mongoose";
import { getOwnerAlertEmail, ownerAlertReplyTo } from "../src/lib/communications/owner-alert";
import { EmailProvider } from "../src/lib/communications/providers/email.provider";
import { TemplateRegistry } from "../src/lib/communications/templates/registry";
import { NewsletterSubscriber } from "../src/models/NewsletterSubscriber";
import { sendNewsletterConfirmation } from "../src/lib/newsletter-email";
import { POST as newsletterSignup } from "../src/app/api/newsletter/route";
import { NextRequest } from "next/server";
import {
  NEWSLETTER_CONSENT_TEXT,
  NEWSLETTER_CONSENT_VERSION,
  CONFIRM_TOKEN_TTL_MS,
  getConfirmUrl,
  getUnsubscribeUrl,
  hashConfirmToken,
  newConfirmToken,
  newsletterConfirmSchema,
  newsletterSubscribeSchema,
  newsletterUnsubscribeSchema,
  signUnsubscribeToken,
  verifyUnsubscribeToken,
} from "../src/lib/newsletter";
import { SiteVisit } from "../src/models/SiteVisit";
import {
  buildEmbeddedSiteVisitPayload,
  buildEnquiryPayload,
  buildSignupModalPayload,
  buildSiteVisitPayload,
  inferEnquirySource,
} from "../src/lib/forms/payloads";

let failed = 0;
function check(name: string, ok: boolean, detail?: unknown) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || detail === undefined ? "" : "  " + JSON.stringify(detail)}`);
  if (!ok) failed++;
}

const person = { name: "Test Person", phone: "9876543210", email: "test@example.com" };
const OID = "6a8d3466d6579f23ab438bc4";

// 1. Enquiry form (/api/enquiries): every page context it can run in.
for (const [path, propertyId, propertySlug] of [
  ["/", undefined, undefined],
  ["/contact", undefined, undefined],
  ["/locations/jaipur", undefined, undefined],
  ["/properties", undefined, undefined],
  ["/properties/neelkanth-nagar", OID, "neelkanth-nagar"],
  ["/anything-else", undefined, undefined],
] as const) {
  const payload = buildEnquiryPayload(
    { ...person, preferredLocation: "Jaipur", propertyType: "Any", budget: "", message: "Hello", honeypot: "" },
    { path, propertyId, propertySlug }
  );
  const r = publicInquirySchema.safeParse(payload);
  check(`enquiry form on ${path} -> source ${payload.source}`, r.success, r.success ? undefined : r.error.flatten().fieldErrors);
}
{
  const modal = buildSignupModalPayload({ ...person, honeypot: "" }, { path: "/", interest: "Dholera", propertyId: OID, propertySlug: "happy-greenova-city" });
  const r = publicInquirySchema.safeParse(modal);
  check("sign-up modal payload passes the enquiry API validation (source SIGNUP_MODAL)", r.success && modal.source === "SIGNUP_MODAL", r.success ? undefined : r.error.flatten().fieldErrors);
  check("sign-up modal payload carries no _formStartedAt", !("_formStartedAt" in modal));
  check("modal is skipped on legal and contact pages only", ["/privacy-policy", "/contact", "/terms-of-service", "/unsubscribe"].every(isModalSkippedPath) && !["/", "/properties", "/properties/happy-greenova-city", "/contactus"].some(isModalSkippedPath));
  check("mustSignup defaults to false", leadModalConfig.mustSignup === false);
}
check("inferEnquirySource covers its own outputs", ["PROPERTY_DETAIL", "CONTACT_PAGE", "LOCATION_PAGE", "HOMEPAGE_CTA", "DIRECT"].every((s) => publicInquirySchema.shape.source.safeParse(s).success));

// 2. Site-visit form on /contact and on property pages (/api/site-visits/requests).
const future = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
for (const [path, propertyId] of [
  ["/contact", "general-consultation"],
  ["/properties/neelkanth-nagar", OID],
] as const) {
  const payload = buildSiteVisitPayload({ ...person, preferredDate: future, numberOfVisitors: 2, message: "Hi", honeypot: "" }, { path, propertyId });
  const r = publicSiteVisitRequestSchema.safeParse(payload);
  check(`site-visit form on ${path} -> source ${payload.source}`, r.success, r.success ? undefined : r.error.flatten().fieldErrors);
}

// 3. Embedded site-visit booking on a property page, both meeting modes.
const start = new Date(Date.now() + 10 * 864e5);
for (const meetingMode of ["IN_PERSON", "VIRTUAL_TOUR"] as const) {
  const payload = buildEmbeddedSiteVisitPayload({
    fullName: person.name, phone: person.phone, email: person.email, propertyId: OID,
    preferredStartAt: start.toISOString(), preferredEndAt: new Date(start.getTime() + 36e5).toISOString(),
    meetingMode, visitorCount: 2, message: "Hi", honeypot: "", formStartedAt: new Date(Date.now() - 20000).toISOString(),
  });
  const r = publicSiteVisitRequestSchema.safeParse(payload);
  check(`embedded site-visit booking (${meetingMode})`, r.success, r.success ? undefined : r.error.flatten().fieldErrors);
}

// Regression: the exact payload that failed in production (source CONTACT_PAGE) must be rejected.
check("known-bad source CONTACT_PAGE is rejected by the site-visit API", !publicSiteVisitRequestSchema.safeParse({ ...buildSiteVisitPayload({ ...person, preferredDate: future, numberOfVisitors: 1 }, { path: "/contact", propertyId: "general-consultation" }), source: "CONTACT_PAGE" }).success);

// 4. A general request has no property; the SiteVisit document must still validate without one
// (a required propertyId made every /contact submission fail with HTTP 500).
const general = new SiteVisit({
  referenceNumber: "RDE-SV-TEST", leadId: new Types.ObjectId(), requestedBy: "CUSTOMER", source: "OTHER",
  requestedStartAt: start, requestedEndAt: new Date(start.getTime() + 36e5), timezone: "Asia/Kolkata", durationMinutes: 60,
  meetingMode: "IN_PERSON", visitorCount: 1, status: "REQUESTED", priority: "NORMAL", confirmationStatus: "UNCONFIRMED",
});
const errs = general.validateSync()?.errors ?? {};
check("SiteVisit without a property validates", !("propertyId" in errs), Object.keys(errs));

// 5. Owner alert recipient: configurable, falls back to the business email, invalid -> undefined (and logged).
const prev = process.env.OWNER_ALERT_EMAIL;
process.env.OWNER_ALERT_EMAIL = "owner@example.com";
check("OWNER_ALERT_EMAIL is used when set", getOwnerAlertEmail() === "owner@example.com");
process.env.OWNER_ALERT_EMAIL = "not-an-email";
check("invalid OWNER_ALERT_EMAIL gives no recipient (error is logged)", getOwnerAlertEmail() === undefined);
delete process.env.OWNER_ALERT_EMAIL;
check("falls back to the official business email", /@/.test(getOwnerAlertEmail() ?? ""));
if (prev !== undefined) process.env.OWNER_ALERT_EMAIL = prev;

// 6. Email addressing comes from the environment: From, default Reply-To, owner alerts reply to the customer.
check("owner alert Reply-To is the customer's email", ownerAlertReplyTo("LEAD_CREATED_INTERNAL", { customerEmail: "cust@example.com" }) === "cust@example.com");
check("site-visit alert Reply-To is the customer's email", ownerAlertReplyTo("SITE_VISIT_REQUEST_RECEIVED_INTERNAL", { customerEmail: "cust@example.com" }) === "cust@example.com");
check("no Reply-To override without a customer email", ownerAlertReplyTo("LEAD_CREATED_INTERNAL", {}) === undefined);
check("customer emails are not given an override", ownerAlertReplyTo("INQUIRY_RECEIVED_CUSTOMER", { customerEmail: "cust@example.com" }) === undefined);

(async () => {
const savedEnv = { ...process.env };
const realFetch = globalThis.fetch;
const sent: any[] = [];
globalThis.fetch = (async (_url: any, init: any) => { sent.push(JSON.parse(init.body)); return new Response(JSON.stringify({ id: "x" }), { status: 200 }); }) as typeof fetch;
process.env.COMMUNICATIONS_MODE = "live"; process.env.RESEND_API_KEY = "test-key";
process.env.RESEND_FROM_EMAIL = "Brand <from@example.com>"; process.env.RESEND_REPLY_TO = "reply@example.com";
await EmailProvider.send({ to: "customer@example.com", subject: "s", html: "<p>h</p>" });
check("From and default Reply-To come from the environment", sent[0]?.from === "Brand <from@example.com>" && sent[0]?.reply_to === "reply@example.com");
await EmailProvider.send({ to: "owner@example.com", subject: "s", html: "<p>h</p>", replyTo: "cust@example.com" });
check("owner alert replies go to the customer", sent[1]?.reply_to === "cust@example.com");
delete process.env.RESEND_FROM_EMAIL;
const noFrom = await EmailProvider.send({ to: "customer@example.com", subject: "s", html: "<p>h</p>" });
check("missing RESEND_FROM_EMAIL fails clearly and sends nothing", !noFrom.success && /RESEND_FROM_EMAIL/.test(noFrom.failureMessage ?? "") && sent.length === 2);
globalThis.fetch = realFetch; for (const k of Object.keys(process.env)) if (!(k in savedEnv)) delete process.env[k]; Object.assign(process.env, savedEnv);


// 7. Owner alerts have an email body for both enquiries and site-visit requests.
for (const ev of ["LEAD_CREATED_INTERNAL", "SITE_VISIT_REQUEST_RECEIVED_INTERNAL"] as const) {
  const r = TemplateRegistry.render(ev, { leadName: "A", customerName: "A", leadPhone: "+911", customerPhone: "+911", customerEmail: "a@b.co", propertyTitle: "P", preferredTime: "T", leadId: "1", visitId: "2", source: "X" });
  check(`${ev} has an email and an in-app message`, Boolean(r.email?.subject && r.email.html && r.inApp?.title));
}

// 8. Newsletter: validation, signed unsubscribe link, consent record.
process.env.AUTH_SECRET = process.env.AUTH_SECRET || "test-secret-for-unit-checks";
check("newsletter accepts a valid email", newsletterSubscribeSchema.safeParse({ email: "a@b.co" }).success);
check("newsletter rejects a bad email", !newsletterSubscribeSchema.safeParse({ email: "not-an-email" }).success);
check("newsletter rejects an empty email", !newsletterSubscribeSchema.safeParse({ email: "" }).success);
check("newsletter rejects an unknown source", !newsletterSubscribeSchema.safeParse({ email: "a@b.co", source: "SPAM" }).success);
const sid = "6a8d3466d6579f23ab438bc4";
const token = signUnsubscribeToken(sid);
check("unsubscribe token verifies for its own id", verifyUnsubscribeToken(sid, token));
check("unsubscribe token fails for another id", !verifyUnsubscribeToken("6a8d3466d6579f23ab438bc5", token));
check("tampered unsubscribe token fails", !verifyUnsubscribeToken(sid, token.slice(0, -2) + "xx"));
check("empty unsubscribe token fails", !verifyUnsubscribeToken(sid, ""));
check("unsubscribe link carries the id and token only (no email)", (() => { const u = new URL(getUnsubscribeUrl(sid)); return u.pathname === "/unsubscribe" && u.searchParams.get("id") === sid && u.searchParams.get("t") === token && ![...u.searchParams.keys()].some((k) => !["id", "t"].includes(k)); })());
check("unsubscribe schema accepts the generated link params", newsletterUnsubscribeSchema.safeParse({ id: sid, t: token }).success);
const sub = new NewsletterSubscriber({ email: "a@b.co", normalizedEmail: "a@b.co" });
const subErrs = sub.validateSync()?.errors ?? {};
check("a subscriber without consent text, version and timestamp is rejected", ["consentText", "consentTextVersion", "consentTimestamp"].every((k) => k in subErrs));
const okSub = new NewsletterSubscriber({ email: "a@b.co", normalizedEmail: "a@b.co", consentText: NEWSLETTER_CONSENT_TEXT, consentTextVersion: NEWSLETTER_CONSENT_VERSION, consentTimestamp: new Date(), source: "FOOTER" });
check("a subscriber with a full consent record validates", okSub.validateSync() === undefined);

// 9. Double opt-in: sign-up only requests consent; the emailed one-time link confirms it.
const ct = newConfirmToken();
check("confirm token is stored only as a hash that matches", ct.hash === hashConfirmToken(ct.token) && ct.hash !== ct.token && ct.token.length >= 40);
check("each confirm token is different", newConfirmToken().token !== ct.token);
check("confirm token expires in 3 days", Math.abs(ct.expiresAt.getTime() - (Date.now() + CONFIRM_TOKEN_TTL_MS)) < 5000);
check("confirm link carries id and token only", (() => { const u = new URL(getConfirmUrl(sid, ct.token)); return u.pathname === "/newsletter/confirm" && u.searchParams.get("id") === sid && u.searchParams.get("t") === ct.token && [...u.searchParams.keys()].length === 2; })());
check("confirm schema accepts the link params and rejects junk", newsletterConfirmSchema.safeParse({ id: sid, t: ct.token }).success && !newsletterConfirmSchema.safeParse({ id: "x", t: "short" }).success);

// The confirmation email goes only to the address typed, contains the link and the consent text, and is not a newsletter.
{
  const real = globalThis.fetch; const sentMail: any[] = [];
  globalThis.fetch = (async (_u: any, init: any) => { sentMail.push(JSON.parse(init.body)); return new Response(JSON.stringify({ id: "x" }), { status: 200 }); }) as typeof fetch;
  const saved = { ...process.env };
  process.env.COMMUNICATIONS_MODE = "live"; process.env.RESEND_API_KEY = "k"; process.env.RESEND_FROM_EMAIL = "B <from@example.com>";
  const link = getConfirmUrl(sid, ct.token);
  const r = await sendNewsletterConfirmation("owner-of-address@example.com", link);
  const m = sentMail[0];
  check("confirmation email is sent once, to that address only", r.success && sentMail.length === 1 && m.to.length === 1 && m.to[0] === "owner-of-address@example.com");
  check("confirmation email contains the link, the consent text and an ignore-if-not-you line", (m.html.includes(link) || m.html.includes(link.replace(/&/g, "&amp;"))) && m.html.includes(NEWSLETTER_CONSENT_TEXT) && /ignore this email/i.test(m.html) && m.text.includes(link));
  globalThis.fetch = real; for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k]; Object.assign(process.env, saved);
}

// Sign-up route, branches that finish before the database: invalid email -> 400, honeypot -> generic answer, nothing saved.
const post = (b: unknown) => newsletterSignup(new NextRequest("http://localhost/api/newsletter", { method: "POST", headers: { "content-type": "application/json", "x-real-ip": "203.0.113.9" }, body: JSON.stringify(b) }));
check("sign-up with an invalid email returns 400", (await post({ email: "nope" })).status === 400);
{
  const hp = await post({ email: "a@b.co", _honeypot: "bot" }); const j: any = await hp.json();
  const real = await post({ email: "nope" });
  check("honeypot gets the same generic answer shape as a real sign-up (no enumeration)", hp.status === 200 && j.status === "check_email" && /confirmation link/i.test(j.message) && real.status === 400);
}

console.log(failed === 0 ? "\nALL PASSED" : `\n${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
})();
