"use client";

import Link from "next/link";
import { statusLabel } from "@/lib/utils/status-label";
import { useState } from "react";
import { MoneyUtils } from "@/lib/utils/money";
import { BulkSelect, SelectAll, SelectRow } from "@/components/dashboard/BulkSelect";

interface StaffCommissionsViewProps {
  accruals: any[];
  plans: any[];
}

export function StaffCommissionsView({ accruals, plans }: StaffCommissionsViewProps) {
  const [filter, setFilter] = useState("ALL");

  const filtered = accruals.filter((a) => filter === "ALL" || a.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#071a28] tracking-tight">
            Broker Commission Ledger
          </h1>
          <p className="text-xs md:text-sm text-[#647581] mt-1">
            Deterministic commission accruals, statutory tax deductions, and maker-checker payout workflows.
          </p>
        </div>

        <Link
          href="/dashboard/commissions/payouts"
          className="px-4 py-2.5 bg-[#087fc3] hover:bg-[#0a6ba3] text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-all self-start sm:self-auto"
        >
          Manage Payout Batches →
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2 bg-white border border-[rgba(7,26,40,0.08)] p-4 rounded-2xl shadow-xs">
        {["ALL", "APPROVED", "PAYABLE", "PAID", "ESTIMATED", "ON_HOLD", "REVERSED"].map((st) => (
          <button
            key={statusLabel(st)}
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              filter === st
                ? "bg-[#071a28] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {statusLabel(st)}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[rgba(7,26,40,0.08)] rounded-2xl overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-[#647581] text-sm">
            <p>No commission accruals found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <BulkSelect kind="commission" ids={filtered.map((x) => x._id)}>
              <table className="w-full min-w-[820px] text-left text-xs text-slate-700">
                <thead className="bg-[#f8f7f4] text-[#647581] font-semibold border-b border-[rgba(7,26,40,0.06)]">
                  <tr>
                    <SelectAll />
                    <th className="px-5 py-3.5">Accrual #</th>
                    <th className="px-5 py-3.5">Partner Agency</th>
                    <th className="px-5 py-3.5">Booking / Deal</th>
                    <th className="px-5 py-3.5">Gross (₹)</th>
                    <th className="px-5 py-3.5">TDS (₹)</th>
                    <th className="px-5 py-3.5">Net Payable (₹)</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(7,26,40,0.06)]">
                  {filtered.map((a) => (
                    <tr key={a._id} className="hover:bg-slate-50 transition-colors">
                      <SelectRow id={a._id} label={a.accrualNumber} />
                      <td className="px-5 py-4 font-mono text-[#087fc3] font-medium">
                        {a.accrualNumber}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#071a28]">{a.partnerId?.displayName || "Partner"}</div>
                        <div className="text-[11px] text-[#647581] font-mono">{a.partnerId?.partnerCode}</div>
                      </td>
                      <td className="px-5 py-4 font-mono text-slate-700">
                        {a.bookingId?.bookingNumber || "RDE-BKG-XXXX"}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#071a28]">
                        {MoneyUtils.formatINR(a.grossCommissionPaise)}
                      </td>
                      <td className="px-5 py-4 text-rose-700">
                        - {MoneyUtils.formatINR(a.tdsWithholdingPaise)}
                      </td>
                      <td className="px-5 py-4 font-bold text-emerald-700">
                        {MoneyUtils.formatINR(a.netPayablePaise)}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          a.status === "PAID"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : a.status === "APPROVED" || a.status === "PAYABLE"
                            ? "bg-sky-50 text-[#0a6ba3] border border-sky-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}>
                          {statusLabel(a.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#647581]">
                        {new Date(a.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </BulkSelect>
          </div>
        )}
      </div>
    </div>
  );
}
