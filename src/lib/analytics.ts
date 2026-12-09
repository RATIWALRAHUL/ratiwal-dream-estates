import { track } from "@vercel/analytics";

/** The only events this site reports. Names are fixed so reports stay comparable. */
export type ConversionEvent =
  | "property_inquiry_submit"
  | "contact_form_submit"
  | "site_visit_request"
  | "whatsapp_click"
  | "phone_click";

type EventProps = Record<string, string | number | boolean>;

/**
 * Sends one conversion event. Properties must be non-personal (page type, property slug, placement):
 * never pass a name, phone number, email address or message text.
 * Sent to Vercel Analytics (cookieless) and, if the page has loaded GA4, to gtag as well.
 */
export function trackEvent(name: ConversionEvent, props?: EventProps): void {
  if (typeof window === "undefined") return;
  try {
    track(name, props);
  } catch {
    // Analytics must never break a form or a link.
  }
  try {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") gtag("event", name, props);
  } catch {
    // Same: ignore.
  }
}

/** "/properties/neelkanth-nagar" -> "property"; "/locations/jaipur" -> "location"; "/" -> "home". */
export function pageTypeFromPath(pathname: string): string {
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  switch (first) {
    case "":
      return "home";
    case "properties":
      return pathname.split("/").filter(Boolean).length > 1 ? "property" : "properties";
    case "locations":
      return pathname.split("/").filter(Boolean).length > 1 ? "location" : "locations";
    case "insights":
      return "insight";
    case "testimonials":
      return "testimonial";
    default:
      return first;
  }
}
