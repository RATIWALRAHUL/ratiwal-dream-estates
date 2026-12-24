import Link from "next/link";
import { requireAdminSession } from "@/lib/auth/guard";
import { listTrash, TRASH_DAYS } from "@/lib/services/trash.service";
import { TRASH_KINDS, type TrashKind } from "@/lib/utils/trash-kinds";
import { BulkSelect, SelectAll, SelectRow } from "@/components/dashboard/BulkSelect";

export const dynamic = "force-dynamic";
export const metadata = { title: "Trash | Ratiwal Dream Estates Dashboard" };

const BASE = "/dashboard/trash";
const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export default async function TrashPage({ searchParams }: { searchParams: Promise<{ view?: string; kind?: string }> }) {
  await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
  const { view, kind } = await searchParams;
  const mode = view === "archived" ? "ARCHIVE" : "TRASH";
  const { rows, total, counts } = await listTrash(mode, kind);
  const base = mode === "ARCHIVE" ? `${BASE}?view=archived` : BASE;

  const tab = (active: boolean) =>
    `px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
      active ? "bg-[#087fc3] border-[#087fc3] text-white" : "bg-white border-[rgba(7,26,40,0.12)] text-[#071a28] hover:bg-slate-50"
    }`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-serif text-[#071a28]">Trash</h1>
        <p className="text-sm text-[#647581] mt-1 max-w-2xl">
          Deleted records stay here for {TRASH_DAYS} days, then they are removed for good. Leads stay until you delete them. Archived
          money, KYC and legal records are never deleted.
        </p>
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Trash or archived">
        <Link href={BASE} className={tab(mode === "TRASH")} aria-current={mode === "TRASH" ? "page" : undefined}>
          Deleted
        </Link>
        <Link href={`${BASE}?view=archived`} className={tab(mode === "ARCHIVE")} aria-current={mode === "ARCHIVE" ? "page" : undefined}>
          Archived
        </Link>
      </nav>

      {Object.keys(counts).length > 1 && (
        <div className="flex flex-wrap gap-2">
          <Link href={base} className={tab(!kind)}>
            All types
          </Link>
          {(Object.keys(counts) as TrashKind[]).map((k) => (
            <Link key={k} href={`${base}${mode === "ARCHIVE" ? "&" : "?"}kind=${k}`} className={tab(kind === k)}>
              {sentence(TRASH_KINDS[k]?.many ?? k)} ({counts[k]})
            </Link>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[rgba(7,26,40,0.08)] overflow-hidden">
        <div className="overflow-x-auto">
          <BulkSelect trash={mode} ids={rows.map((r) => r.id)}>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#f8f7f4] border-b border-[rgba(7,26,40,0.06)] text-[#647581]">
                  <SelectAll />
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Type</th>
                  <th className="py-3 px-4 font-semibold">{mode === "TRASH" ? "Deleted by" : "Archived by"}</th>
                  <th className="py-3 px-4 font-semibold">{mode === "TRASH" ? "Deleted on" : "Archived on"}</th>
                  <th className="py-3 px-4 font-semibold">Removed for good on</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(7,26,40,0.06)] text-[#071a28]">
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-14 px-4 text-center text-[#647581]">
                      {mode === "TRASH" ? "Trash is empty." : "Nothing is archived."}
                    </td>
                  </tr>
                )}
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-[#f8f7f4]/60 transition-colors">
                    <SelectRow id={r.id} label={r.title} />
                    <td className="py-3 px-4 font-semibold">{r.title}</td>
                    <td className="py-3 px-4">{sentence(TRASH_KINDS[r.kind]?.one ?? r.kind)}</td>
                    <td className="py-3 px-4">{r.removedBy}</td>
                    <td className="py-3 px-4">{date(r.removedAt)}</td>
                    <td className="py-3 px-4">
                      {r.expiresAt ? date(r.expiresAt) : mode === "TRASH" ? "Kept until you delete it" : "Never"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </BulkSelect>
        </div>
        {total > rows.length && (
          <p className="px-4 py-3 text-xs text-[#647581] border-t border-[rgba(7,26,40,0.06)]">
            Showing the latest {rows.length} of {total}. Pick a type above to see others.
          </p>
        )}
      </div>
    </div>
  );
}
