import Link from "next/link";
import { legalApproval } from "@/config/legal";

interface FormPolicyNoticeProps {
  kind: "enquiry" | "site-visit" | "chat";
  /** "dark" for forms on dark panels. */
  tone?: "light" | "dark";
}

/**
 * Notice shown directly above a form's submit button: what submitting does and does not do, and where the policies are.
 * It is the text the lead's consent record points to (CONSENT_TEXT_VERSION in src/lib/validations/lead.ts).
 * The marketing sentence and the booking-policy link appear only after the matching approval gate is switched on.
 */
export function FormPolicyNotice({ kind, tone = "light" }: FormPolicyNoticeProps) {
  const what = kind === "site-visit" ? "site-visit request" : "enquiry";
  const lead =
    kind === "chat"
      ? "If you share your contact details in this chat, we use them to follow up on your enquiry. A chat does not book or reserve a property"
      : `Sending this ${what} asks us to contact you about it. It does not book or reserve a property`;
  const text = tone === "dark" ? "text-[#9fb3c2]" : "text-slate-500";
  const link = tone === "dark" ? "text-[#52BDE9] hover:text-white" : "text-[#087fc3] hover:text-[#056a9f]";
  return (
    <p className={`text-[11.5px] leading-snug ${text}`} data-policy-notice={kind}>
      {lead}
      {legalApproval.revision ? " and does not sign you up for marketing messages" : ""}. We use your details as described
      in our{" "}
      <Link href="/privacy-policy" className={`underline underline-offset-2 ${link}`}>
        Privacy Policy
      </Link>
      , and our services are subject to our{" "}
      <Link href="/terms-of-service" className={`underline underline-offset-2 ${link}`}>
        Terms of Service
      </Link>
      {legalApproval.bookingPolicy ? (
        <>
          {" "}
          and{" "}
          <Link href="/booking-refund-policy" className={`underline underline-offset-2 ${link}`}>
            Booking, Brokerage &amp; Refund Policy
          </Link>
        </>
      ) : null}
      .
    </p>
  );
}
