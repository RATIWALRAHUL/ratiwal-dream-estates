"use client";

import { statusLabel } from "@/lib/utils/status-label";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoneyUtils } from "@/lib/utils/money";
import {
  approveCommissionPayoutAction,
  processCommissionPayoutAction,
} from "@/lib/actions/partner-management.actions";
import { withToast } from "@/lib/sweetalert";
import { BulkSelect, SelectAll, SelectRow } from "@/components/dashboard/BulkSelect";

interface StaffPayoutsViewProps {
  payouts: any[];
}

export function StaffPayoutsView({ payouts }: StaffPayoutsViewProps) {
  const [selectedPayout, setSelectedPayout] = useState<any | null>(null);
  const [utr, setUtr] = useState("");
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();
  const [submitting, setLoading] = useState(false);
  const loading = submitting || isRefreshing;
  const [error, setError] = useState<string | null>(null);

  const handleApprove = async (payoutId: string) => {
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("payoutId", payoutId);

    const res = await withToast(approveCommissionPayoutAction(formData), "Payout approved");
    setLoading(false);

    if (res.success) {
      startRefresh(() => router.refresh());
    } else {
      setError(res.error || "Approval failed.");
    }
  };

  const handleProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPayout) return;

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("payoutId", selectedPayout._id);
    formData.append("bankReferenceNumber", utr);

    const res = await withToast(processCommissionPayoutAction(formData), "Payout recorded");
    setLoading(false);

    if (res.success) {
      setSelectedPayout(null);
      setUtr("");
      startRefresh(() => router.refresh());
    } else {
      setError(res.error || "Failed to process payout.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard/commissions" className="text-xs text-[#087fc3] hover:underline flex items-center space-x-1 mb-2">
            <span>← Back to Commissions Ledger</span>
          </Link>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#071a28] tracking-tight">
            Commission Payout Batches
          </h1>
          <p className="text-xs md:text-sm text-[#647581] mt-1">
            Maker-checker disbursements, TDS settlement, and bank transfer UTR reconciliations.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-[rgba(7,26,40,0.08)] rounded-2xl overflow-hidden shadow-xs">
        {payouts.length === 0 ? (
          <div className="p-12 text-center text-[#647581] text-sm">
            <p>No payout batches found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <BulkSelect kind="payout" ids={payouts.map((x) => x._id)}>
              <table className="w-full min-w-[820px] text-left text-xs text-slate-700">
                <thead className="bg-[#f8f7f4] text-[#647581] font-semibold border-b border-[rgba(7,26,40,0.06)]">
                  <tr>
                    <SelectAll />
                    <th className="px-5 py-3.5">Payout #</th>
                    <th className="px-5 py-3.5">Partner Agency</th>
                    <th className="px-5 py-3.5">Gross (₹)</th>
                    <th className="px-5 py-3.5">TDS (₹)</th>
                    <th className="px-5 py-3.5">Net Payout (₹)</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Bank UTR</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(7,26,40,0.06)]">
                  {payouts.map((p) => (
                    <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                      <SelectRow id={p._id} label={p.payoutNumber} />
                      <td className="px-5 py-4 font-mono text-[#087fc3] font-medium">
                        {p.payoutNumber}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#071a28]">{p.partnerId?.displayName || "Partner"}</div>
                        <div className="text-[11px] text-[#647581] font-mono">{p.partnerId?.partnerCode}</div>
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#071a28]">
                        {MoneyUtils.formatINR(p.grossAmountPaise)}
                      </td>
                      <td className="px-5 py-4 text-rose-700">
                        - {MoneyUtils.formatINR(p.tdsWithheldPaise)}
                      </td>
                      <td className="px-5 py-4 font-bold text-emerald-700">
                        {MoneyUtils.formatINR(p.netPayoutPaise)}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          p.status === "PROCESSED"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : p.status === "APPROVED"
                            ? "bg-sky-50 text-[#0a6ba3] border border-sky-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}>
                          {statusLabel(p.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-slate-700">
                        {p.bankReferenceNumber || "Pending Transfer"}
                      </td>
                      <td className="px-5 py-4 text-right space-x-2">
                        {p.status === "PENDING_APPROVAL" && (
                          <button
                            onClick={() => handleApprove(p._id)}
                            disabled={loading}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors"
                          >
                            Approve (Checker)
                          </button>
                        )}
                        {p.status === "APPROVED" && (
                          <button
                            onClick={() => setSelectedPayout(p)}
                            className="px-3 py-1.5 bg-[#087fc3] hover:bg-[#0a6ba3] text-white font-semibold rounded-xl text-xs transition-colors"
                          >
                            Record UTR
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </BulkSelect>
          </div>
        )}
      </div>

      {/* Record UTR Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071a28]/50">
          <div className="bg-white border border-[rgba(7,26,40,0.08)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(7,26,40,0.08)] pb-3">
              <h2 className="text-lg font-serif font-bold text-[#071a28]">Record Bank Transfer UTR</h2>
              <button onClick={() => setSelectedPayout(null)} className="text-[#647581] hover:text-[#071a28]">✕</button>
            </div>

            <form onSubmit={handleProcess} className="space-y-4">
              <div>
                <p className="text-xs text-[#647581]">Payout Batch</p>
                <p className="text-sm font-mono text-[#087fc3] font-semibold">{selectedPayout.payoutNumber}</p>
              </div>

              <div>
                <p className="text-xs text-[#647581]">Net Disbursed Amount</p>
                <p className="text-lg font-bold text-emerald-700">{MoneyUtils.formatINR(selectedPayout.netPayoutPaise)}</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Bank UTR / Transaction Reference <span className="text-[#087fc3]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HDFC202604291823"
                  value={utr}
                  onChange={(e) => setUtr(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-sm text-[#071a28] font-mono placeholder-slate-400 focus:outline-none focus:border-[#087fc3]"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[rgba(7,26,40,0.08)]">
                <button
                  type="button"
                  onClick={() => setSelectedPayout(null)}
                  className="px-4 py-2 bg-white border border-[rgba(7,26,40,0.12)] hover:bg-slate-50 text-[#071a28] text-xs font-medium rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-[#087fc3] hover:bg-[#0a6ba3] text-white font-semibold text-xs rounded-xl shadow-md disabled:opacity-50"
                >
                  {loading ? "Recording..." : "Confirm Disbursement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
