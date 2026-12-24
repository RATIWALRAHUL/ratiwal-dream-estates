"use client";

import Link from "next/link";
import { statusLabel } from "@/lib/utils/status-label";
import { useState } from "react";
import { BulkSelect, SelectAll, SelectRow } from "@/components/dashboard/BulkSelect";

interface StaffPartnerLeadsViewProps {
  submissions: any[];
}

export function StaffPartnerLeadsView({ submissions }: StaffPartnerLeadsViewProps) {
  const [filter, setFilter] = useState("ALL");

  const filtered = submissions.filter((s) => filter === "ALL" || s.attributionStatus === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#071a28] tracking-tight">
            Channel Partner Lead Attribution
          </h1>
          <p className="text-xs md:text-sm text-[#647581] mt-1">
            Review broker-registered inquiries, deduplication results, and resolve attribution claims.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 bg-white border border-[rgba(7,26,40,0.08)] p-4 rounded-2xl shadow-xs">
        {["ALL", "ACCEPTED", "CONFLICT", "SUBMITTED", "REJECTED"].map((st) => (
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
            <p>No partner lead submissions found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <BulkSelect kind="partnerLead" ids={filtered.map((x) => x._id)}>
              <table className="w-full min-w-[820px] text-left text-xs text-slate-700">
                <thead className="bg-[#f8f7f4] text-[#647581] font-semibold border-b border-[rgba(7,26,40,0.06)]">
                  <tr>
                    <SelectAll />
                    <th className="px-5 py-3.5">Submission #</th>
                    <th className="px-5 py-3.5">Partner Agency</th>
                    <th className="px-5 py-3.5">Masked Client</th>
                    <th className="px-5 py-3.5">Estate / Property</th>
                    <th className="px-5 py-3.5">Deduplication Status</th>
                    <th className="px-5 py-3.5">Attribution Window</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(7,26,40,0.06)]">
                  {filtered.map((s) => (
                    <tr key={s._id} className="hover:bg-slate-50 transition-colors">
                      <SelectRow id={s._id} label={s.submissionNumber} />
                      <td className="px-5 py-4 font-mono text-[#087fc3] font-medium">
                        {s.submissionNumber}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#071a28]">{s.partnerId?.displayName || "Partner"}</div>
                        <div className="text-[11px] text-[#647581] font-mono">{s.partnerId?.partnerCode}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-slate-700">{s.clientNameMasked}</div>
                        <div className="text-[11px] text-[#647581] font-mono">{s.clientPhoneMasked}</div>
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {s.propertyId?.title || "Property"}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          s.attributionStatus === "ACCEPTED"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : s.attributionStatus === "CONFLICT"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}>
                          {statusLabel(s.attributionStatus)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#647581] font-mono">
                        {s.attributionExpiryDate
                          ? new Date(s.attributionExpiryDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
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
