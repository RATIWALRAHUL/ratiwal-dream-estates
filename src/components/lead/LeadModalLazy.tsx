"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { isModalSkippedPath, leadModalConfig } from "@/config/lead-modal";
import { getConsent, hasLeadCookie, isBot } from "@/lib/consent";
import type { LeadModalProject } from "./LeadModal";

// The modal and its form code load only after the guards below pass, never as part of the first paint.
const LeadModal = dynamic(() => import("./LeadModal").then((m) => m.LeadModal), { ssr: false });

const DISMISSED_KEY = "rde_lead_modal_dismissed";

/**
 * Opens the sign-up modal once, after the delay, unless: the visitor is a bot, is on a legal/contact page, already
 * signed up (rde_lead) or already answered the cookie bar (rde_consent), or closed it earlier in this session.
 * It renders nothing on the server, so crawlers and the server-rendered page never see it.
 */
export function LeadModalLazy({ project }: { project: LeadModalProject | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const skipped = isModalSkippedPath(pathname);

  useEffect(() => {
    if (skipped) return;
    if (isBot() || hasLeadCookie() || getConsent() !== null) return;
    try {
      if (sessionStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // Storage blocked: fall through and show the modal.
    }
    const timer = setTimeout(() => setOpen(true), leadModalConfig.delayMs);
    return () => clearTimeout(timer);
  }, [skipped]);

  const onClose = useCallback(() => {
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Not remembered for this session; harmless.
    }
    setOpen(false);
  }, []);

  return open && !skipped ? <LeadModal project={project} onClose={onClose} /> : null;
}
