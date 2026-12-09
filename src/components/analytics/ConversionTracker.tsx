"use client";

import { useEffect } from "react";
import { pageTypeFromPath, trackEvent } from "@/lib/analytics";

/**
 * One document-level click listener that reports WhatsApp and phone clicks from every link on the site
 * (header, footer, cards, property pages, floating button) without editing each component.
 * Mounted once in the root layout, so a click is never counted twice.
 */
export function ConversionTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target instanceof Element ? e.target : null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const pageType = pageTypeFromPath(window.location.pathname);
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\b/i.test(href)) {
        trackEvent("whatsapp_click", { page_type: pageType });
      } else if (/^tel:/i.test(href)) {
        trackEvent("phone_click", { page_type: pageType });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
