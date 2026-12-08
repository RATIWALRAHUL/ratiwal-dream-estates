import "server-only";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db/mongoose";
import { NewsletterSubscriber, type NewsletterStatus } from "@/models/NewsletterSubscriber";

export const metadata: Metadata = {
  title: "Newsletter Subscribers | Ratiwal Dream Estates Dashboard",
  description: "People who signed up for the property newsletter, with their consent record.",
};

export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;

const fmt = (d?: Date) =>
  d ? new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) : "-";

export default async function NewsletterSubscribersPage({ searchParams }: { searchParams: Promise<{ page?: string; status?: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect("/dashboard/login");

  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const status: NewsletterStatus | undefined = params.status === "SUBSCRIBED" || params.status === "UNSUBSCRIBED" ? params.status : undefined;
  const filter: { status?: NewsletterStatus } = status ? { status } : {};

  await connectToDatabase();
  const [subscribed, unsubscribed, total, rows] = await Promise.all([
    NewsletterSubscriber.countDocuments({ status: "SUBSCRIBED" }),
    NewsletterSubscriber.countDocuments({ status: "UNSUBSCRIBED" }),
    NewsletterSubscriber.countDocuments(filter),
    NewsletterSubscriber.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean(),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const link = (p: number, s = status) => `/dashboard/newsletter?page=${p}${s ? `&status=${s}` : ""}`;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-[#647581] mb-1">Newsletter</p>
        <h1 className="text-2xl font-bold font-serif text-[#071a28] tracking-tight">Newsletter subscribers</h1>
        <p className="text-sm text-[#647581] mt-1">
          Sign-ups from the website footer, with the consent text, time and source saved at the moment of sign-up. No newsletter has been sent.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link href={link(1, undefined)} className={`rounded-xl border px-4 py-2 ${!status ? "bg-[#071a28] text-white" : "bg-white text-[#071a28]"}`}>
          All ({subscribed + unsubscribed})
        </Link>
        <Link href={link(1, "SUBSCRIBED")} className={`rounded-xl border px-4 py-2 ${status === "SUBSCRIBED" ? "bg-[#071a28] text-white" : "bg-white text-[#071a28]"}`}>
          Subscribed ({subscribed})
        </Link>
        <Link href={link(1, "UNSUBSCRIBED")} className={`rounded-xl border px-4 py-2 ${status === "UNSUBSCRIBED" ? "bg-[#071a28] text-white" : "bg-white text-[#071a28]"}`}>
          Unsubscribed ({unsubscribed})
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[rgba(7,26,40,0.1)] bg-white">
        <table className="min-w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#f5f7f9] text-[#647581]">
            <tr>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Consent given</th>
              <th className="px-4 py-3 font-semibold">Source</th>
              <th className="px-4 py-3 font-semibold">Consent version</th>
              <th className="px-4 py-3 font-semibold">Unsubscribed</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#647581]">No subscribers yet.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={String(r._id)} className="border-t border-[rgba(7,26,40,0.06)]">
                <td className="px-4 py-3 break-all">{r.email}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.status === "SUBSCRIBED" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                    {r.status === "SUBSCRIBED" ? "Subscribed" : "Unsubscribed"}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{fmt(r.consentTimestamp)}</td>
                <td className="px-4 py-3">{r.source}{r.landingPath ? ` (${r.landingPath})` : ""}</td>
                <td className="px-4 py-3">{r.consentTextVersion}</td>
                <td className="px-4 py-3 whitespace-nowrap">{fmt(r.unsubscribedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between text-sm">
          {page > 1 ? <Link href={link(page - 1)} className="underline">Previous</Link> : <span />}
          <span className="text-[#647581]">Page {page} of {pages}</span>
          {page < pages ? <Link href={link(page + 1)} className="underline">Next</Link> : <span />}
        </div>
      )}
    </div>
  );
}
