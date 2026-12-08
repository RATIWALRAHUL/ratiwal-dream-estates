import "server-only";
import { EmailProvider } from "@/lib/communications/providers/email.provider";
import { escapeHtml, generatePlainTextEmail, renderBrandedEmailHtml } from "@/lib/communications/templates/email-base";
import { NEWSLETTER_CONSENT_TEXT } from "@/lib/newsletter-consent";

/** The one email sent at sign-up: asks the address owner to confirm. It is not a newsletter. */
export async function sendNewsletterConfirmation(to: string, confirmUrl: string) {
  const subject = "Confirm your subscription - Ratiwal Dream Estates";
  const bodyContentHtml = `
    <p>Someone entered this email address to receive the Ratiwal Dream Estates property newsletter.</p>
    <p>If that was you, please confirm below. You will not receive the newsletter until you do.</p>
    <p style="font-size:12px;color:#647581;">${escapeHtml(NEWSLETTER_CONSENT_TEXT)}</p>
    <p style="font-size:12px;color:#647581;">If this was not you, ignore this email and nothing will be sent. The link expires in 3 days.</p>
  `;
  const actionButton = { label: "Confirm my subscription", url: confirmUrl };
  return EmailProvider.send({
    to,
    subject,
    html: renderBrandedEmailHtml({ subject, bodyContentHtml, actionButton }),
    text: generatePlainTextEmail({ subject, bodyContentHtml, actionButton }),
  });
}
