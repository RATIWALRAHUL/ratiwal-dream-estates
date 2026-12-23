"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { CONSENT_REOPEN_EVENT, getConsent, setConsent, subscribeConsent, type Consent } from "@/lib/consent";

/**
 * Bottom cookie bar. Shown until a choice is stored (rde_consent, 180 days) and again from the footer's
 * "Cookie settings". Sits above the sign-up modal, so both stay clickable. It renders nothing on the server,
 * and it is fixed-position, so it cannot shift the page layout.
 */
export function CookieConsentBar() {
  // "server" keeps the bar out of the server HTML; on the client it is open until a choice is stored.
  const stored = useSyncExternalStore(subscribeConsent, () => getConsent() ?? "none", () => "server");
  const [reopened, setReopened] = useState(false);
  const open = reopened || stored === "none";
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_REOPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_REOPEN_EVENT, reopen);
  }, []);

  // The modal, the WhatsApp button and the page's bottom padding read this to stay clear of the bar.
  useEffect(() => {
    const root = document.documentElement;
    const node = ref.current;
    if (!open || !node) {
      root.style.removeProperty("--consent-h");
      return;
    }
    const set = () => root.style.setProperty("--consent-h", `${node.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(node);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--consent-h");
    };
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
      className="fixed inset-x-0 bottom-0 z-[var(--z-consent)] border-t border-[var(--line)] bg-white shadow-[var(--shadow-md)]"
    >
      <div className="mx-auto flex w-[calc(100%-32px)] max-w-[1300px] flex-col gap-2 py-2.5 md:gap-3 md:py-4 sm:w-[calc(100%-48px)] md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="text-[13px] leading-snug text-[var(--text-secondary)] md:text-sm">
          We use essential cookies and, if you allow it, analytics cookies to see which pages are useful.{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 text-[var(--ratiwal-blue)] hover:text-[var(--ratiwal-blue-deep)]">
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => choose("essential")}
            className="flex-1 md:flex-none border-[var(--ratiwal-blue)] text-[var(--ratiwal-blue)]"
          >
            Essential only
          </Button>
          <Button
            type="button"
            onClick={() => choose("all")}
            className="flex-1 md:flex-none bg-[var(--ratiwal-blue)] hover:bg-[var(--ratiwal-blue-deep)]"
          >
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
