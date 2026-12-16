/**
 * Request bodies of the public forms, in one place so scripts/test-form-payloads.ts can check that
 * every payload a form can send passes the API's validation (a mismatch made the /contact
 * site-visit form fail with HTTP 400 for months).
 */

export type EnquirySource = "PROPERTY_DETAIL" | "CONTACT_PAGE" | "LOCATION_PAGE" | "HOMEPAGE_CTA" | "DIRECT";

export function inferEnquirySource(path: string, hasProperty: boolean): EnquirySource {
  if (hasProperty) return "PROPERTY_DETAIL";
  if (path.includes("contact")) return "CONTACT_PAGE";
  if (path.includes("location")) return "LOCATION_PAGE";
  if (path === "/") return "HOMEPAGE_CTA";
  return "DIRECT";
}

export interface EnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  preferredLocation: string;
  propertyType: string;
  budget: string;
  message: string;
  honeypot?: string;
}

export function buildEnquiryPayload(
  values: EnquiryFormValues,
  ctx: { path: string; propertyId?: string; propertySlug?: string }
) {
  return {
    fullName: values.name,
    name: values.name,
    phone: values.phone,
    email: values.email || undefined,
    preferredLocation: values.preferredLocation,
    propertyType: values.propertyType,
    budget: values.budget,
    message: values.message,
    propertyId: ctx.propertyId,
    propertySlug: ctx.propertySlug,
    source: inferEnquirySource(ctx.path, Boolean(ctx.propertyId || ctx.propertySlug)),
    landingPath: ctx.path || undefined,
    _honeypot: values.honeypot,
  };
}

export interface SignupModalValues {
  name: string;
  phone: string;
  email: string;
  honeypot?: string;
}

/** Sign-up modal: the same /api/enquiries body, with its own source. No _formStartedAt: the API's 5-second floor would silently drop an autofilled, fast submit. */
export function buildSignupModalPayload(
  values: SignupModalValues,
  ctx: { path: string; interest?: string; propertyId?: string; propertySlug?: string }
) {
  return {
    fullName: values.name,
    name: values.name,
    phone: values.phone,
    email: values.email,
    preferredLocation: ctx.interest || undefined,
    propertyId: ctx.propertyId,
    propertySlug: ctx.propertySlug,
    source: "SIGNUP_MODAL" as const,
    landingPath: ctx.path || undefined,
    _honeypot: values.honeypot,
  };
}

/** The site-visit API accepts only its own SITE_VISIT_SOURCES; general requests are "OTHER". */
export function inferSiteVisitSource(propertyId?: string): "PUBLIC_PROPERTY_PAGE" | "OTHER" {
  return propertyId && propertyId !== "general-consultation" ? "PUBLIC_PROPERTY_PAGE" : "OTHER";
}

export interface SiteVisitFormValues {
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  numberOfVisitors: number;
  message?: string;
  honeypot?: string;
}

export function buildSiteVisitPayload(values: SiteVisitFormValues, ctx: { path: string; propertyId: string }) {
  const preferredStartAt = values.preferredDate
    ? new Date(`${values.preferredDate}T11:00:00+05:30`).toISOString()
    : "";
  return {
    fullName: values.name,
    name: values.name,
    phone: values.phone,
    email: values.email || undefined,
    propertyId: ctx.propertyId,
    preferredStartAt,
    visitorCount: Number(values.numberOfVisitors) || 1,
    message: values.message,
    consentGranted: true,
    source: inferSiteVisitSource(ctx.propertyId),
    landingPath: ctx.path || undefined,
    _honeypot: values.honeypot,
  };
}

export interface EmbeddedSiteVisitValues {
  fullName: string;
  phone: string;
  email: string;
  propertyId: string;
  preferredStartAt: string;
  preferredEndAt?: string;
  meetingMode: "IN_PERSON" | "VIRTUAL_TOUR";
  visitorCount: number | string;
  message: string;
  honeypot?: string;
  formStartedAt?: string;
}

export function buildEmbeddedSiteVisitPayload(v: EmbeddedSiteVisitValues) {
  return {
    fullName: v.fullName.trim(),
    name: v.fullName.trim(),
    phone: v.phone.trim(),
    email: v.email.trim(),
    propertyId: v.propertyId,
    preferredStartAt: v.preferredStartAt,
    preferredEndAt: v.preferredEndAt,
    meetingMode: v.meetingMode,
    visitorCount: Number(v.visitorCount) || 1,
    message: v.message.trim()
      ? `[${v.meetingMode === "IN_PERSON" ? "On-Ground Inspection" : "Virtual Consultation"}] ${v.message.trim()}`
      : undefined,
    consentGranted: true,
    source: "PUBLIC_PROPERTY_PAGE" as const,
    _honeypot: v.honeypot,
    _formStartedAt: v.formStartedAt,
  };
}
