"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { CONSENT_REOPEN_EVENT, getConsent, setConsent, subscribeConsent, type Consent } from "@/lib/consent";

/**
 * Compact cookie card at the bottom left. Shown until a choice is stored (rde_consent, 180 days) and again from the footer's
 * "Cookie settings". Sits above the sign-up modal, so both stay clickable. It renders nothing on the server,
 * and it is fixed-position, so it cannot shift the page layout.
 */
export function CookieConsentBar() {
  // "server" keeps the bar out of the server HTML; on the client it is open until a choice is stored.
  const stored = useSyncExternalStore(subscribeConsent, () => getConsent() ?? "none", () => "server");
  const [reopened, setReopened] = useState(false);
  const open = reopened || stored === "none";
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_REOPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_REOPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!open || !node) return;
    const ro = new ResizeObserver(() => setHeight(node.offsetHeight));
    ro.observe(node);
    return () => ro.disconnect();
  }, [open]);

  if (!open) return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setReopened(false);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Cookie consent"
      data-consent-banner
      className="site-ui fixed bottom-3 left-3 right-3 z-[var(--z-consent)] rounded-(--corner-lg) border border-[var(--line)] bg-white p-4 shadow-[var(--shadow-md)] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[380px] sm:p-5"
    >
      {/* The page's bottom padding, the WhatsApp button and the modal stay clear of the bar. Only they get the
          value: set on <html> it made the browser restyle the whole page on every first visit. */}
      {height > 0 && <style>{`body,[data-clear-consent]{--consent-h:${height + 16}px}`}</style>}
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-snug text-[var(--text-secondary)]">
          We use essential cookies and, if you allow it, analytics cookies to see which pages are useful.{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 text-[var(--ratiwal-blue)] hover:text-[var(--ratiwal-blue-deep)]">
            Privacy Policy
          </Link>
        </p>
        <div className="flex gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => choose("essential")}
            className="flex-1 border-[var(--ratiwal-blue)] text-[var(--ratiwal-blue)]"
          >
            Essential only
          </Button>
          <Button
            type="button"
            onClick={() => choose("all")}
            className="flex-1 bg-[var(--ratiwal-blue)] hover:bg-[var(--ratiwal-blue-deep)]"
          >
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
