"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { isModalSkippedPath, leadModalConfig } from "@/config/lead-modal";
import { CONSENT_EVENT, getConsent, hasLeadCookie, isBot } from "@/lib/consent";
import type { LeadModalProject } from "./LeadModal";

// The modal and its form code load only after the guards below pass, never as part of the first paint.
const LeadModal = dynamic(() => import("./LeadModal").then((m) => m.LeadModal), { ssr: false });

const SHOWN_KEY = "rde_lead_modal_shown";
/** Wait before trying again when the visitor is busy, or has just answered the cookie card. */
const RETRY_MS = 3000;

function shownThisSession(): boolean {
  try {
    return sessionStorage.getItem(SHOWN_KEY) !== null;
  } catch {
    return false; // Storage blocked: the open state below still limits it to once per page load.
  }
}

/** Never interrupt someone who is typing or already has a dialog open. */
function isBusy(): boolean {
  return Boolean(
    document.activeElement?.matches("input, textarea, select") || document.querySelector('[role="dialog"], dialog[open]')
  );
}

/**
 * Opens the sign-up modal once per session, after leadModalConfig.delayMs or scrollShare, whichever comes first.
 * It waits until the cookie card has been answered, and never opens for bots, on legal/contact pages, or for someone
 * who already signed up (rde_lead). It renders nothing on the server, so crawlers never see it.
 */
export function LeadModalLazy({ project }: { project: LeadModalProject | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const skipped = isModalSkippedPath(pathname);

  useEffect(() => {
    if (skipped || isBot() || hasLeadCookie() || shownThisSession()) return;
    let due = false;
    let retry: ReturnType<typeof setTimeout> | undefined;

    const stop = () => {
      clearTimeout(timer);
      clearTimeout(retry);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(CONSENT_EVENT, onConsent);
    };
    const tryOpen = () => {
      due = true;
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      // Still waiting for a cookie choice: onConsent picks this up.
      if (getConsent() === null || document.querySelector("[data-consent-banner]")) return;
      clearTimeout(retry);
      if (isBusy()) {
        retry = setTimeout(tryOpen, RETRY_MS);
        return;
      }
      stop();
      if (hasLeadCookie()) return; // signed up through another form meanwhile
      try {
        sessionStorage.setItem(SHOWN_KEY, "1");
      } catch {
        // Not remembered for this session; harmless.
      }
      setOpen(true);
    };
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= leadModalConfig.scrollShare) tryOpen();
    };
    const onConsent = () => {
      if (!due) return;
      clearTimeout(retry);
      retry = setTimeout(tryOpen, RETRY_MS);
    };

    const timer = setTimeout(tryOpen, leadModalConfig.delayMs);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(CONSENT_EVENT, onConsent);
    return stop;
  }, [skipped]);

  const onClose = useCallback(() => setOpen(false), []);

  return open && !skipped ? <LeadModal project={project} onClose={onClose} /> : null;
}
