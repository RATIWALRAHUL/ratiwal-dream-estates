import "server-only";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NotificationOutbox } from "@/models/NotificationOutbox";
import { NotificationDelivery } from "@/models/NotificationDelivery";

const WINDOW_DAYS = 14;

/**
 * Shown on the dashboard when notifications (emails, WhatsApp) failed to send, so a failure is not
 * only visible to someone who opens the Communications page. Leads are saved either way.
 */
async function getFailureCounts() {
  await connectToDatabase();
  const since = new Date(Date.now() - WINDOW_DAYS * 24 * 60 * 60 * 1000);
  const [deadLetters, failedDeliveries] = await Promise.all([
    NotificationOutbox.countDocuments({ status: "DEAD_LETTER", createdAt: { $gte: since } }),
    NotificationDelivery.countDocuments({ status: "FAILED", createdAt: { $gte: since } }),
  ]);
  return { deadLetters, failedDeliveries };
}

export async function NotificationHealthBanner() {
  const { deadLetters, failedDeliveries } = await getFailureCounts();
  if (deadLetters === 0 && failedDeliveries === 0) return null;

  return (
    <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-sm text-amber-900">
      <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-semibold">
          {failedDeliveries} notification{failedDeliveries === 1 ? "" : "s"} failed to send in the last {WINDOW_DAYS} days
          {deadLetters > 0 ? ` (${deadLetters} waiting for a retry)` : ""}.
        </p>
        <p>
          The leads and requests themselves are saved. Open{" "}
          <Link href="/dashboard/communications/deliveries?status=FAILED" className="underline font-medium">failed deliveries</Link>{" "}
          to see the reason
          {deadLetters > 0 ? (
            <>
              , or the{" "}
              <Link href="/dashboard/communications/dead-letter" className="underline font-medium">dead-letter list</Link>{" "}
              to retry (Super Admin).
            </>
          ) : (
            "."
          )}
        </p>
      </div>
    </div>
  );
}
