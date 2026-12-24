"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { statusLabel } from "@/lib/utils/status-label";
import { useState } from "react";
import { createChannelPartnerAction } from "@/lib/actions/partner-management.actions";
import { withToast } from "@/lib/sweetalert";
import { BulkSelect, SelectAll, SelectRow } from "@/components/dashboard/BulkSelect";

interface StaffPartnersViewProps {
  partners: any[];
}

export function StaffPartnersView({ partners }: StaffPartnersViewProps) {
  const [filter, setFilter] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");
  const [showModal, setShowModal] = useState<boolean>(false);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = partners.filter((p) => {
    const matchesFilter = filter === "ALL" || p.status === filter;
    const matchesSearch =
      p.displayName.toLowerCase().includes(search.toLowerCase()) ||
      p.partnerCode.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCreatePartner = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await withToast(createChannelPartnerAction(formData), "Partner added");
    setLoading(false);

    if (res.success) {
      setShowModal(false);
      router.refresh();
    } else {
      setError(res.error || "Failed to create partner.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#071a28] tracking-tight">
            Channel Partners & Broker Directory
          </h1>
          <p className="text-xs md:text-sm text-[#647581] mt-1">
            Manage authorized broker partners, compliance onboarding, RERA licenses, and lead attribution.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#087fc3] hover:bg-[#0a6ba3] text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-all self-start sm:self-auto inline-flex items-center space-x-1.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Onboard New Partner</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-[rgba(7,26,40,0.08)] p-4 rounded-2xl shadow-xs">
        <div className="w-full sm:w-72">
          <input
            type="text"
            placeholder="Search by code, agency, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3.5 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] placeholder-slate-400 focus:outline-none focus:border-[#087fc3]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "ACTIVE", "APPROVED", "ONBOARDING", "UNDER_REVIEW", "INVITED", "SUSPENDED"].map((st) => (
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
      </div>

      {/* Table */}
      <div className="bg-white border border-[rgba(7,26,40,0.08)] rounded-2xl overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-[#647581] text-sm">
            <p>No channel partners found matching criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <BulkSelect kind="partner" ids={filtered.map((x) => x._id)}>
              <table className="w-full min-w-[820px] text-left text-xs text-slate-700">
                <thead className="bg-[#f8f7f4] text-[#647581] font-semibold border-b border-[rgba(7,26,40,0.06)]">
                  <tr>
                    <SelectAll />
                    <th className="px-5 py-3.5">Partner Code</th>
                    <th className="px-5 py-3.5">Business Name / Type</th>
                    <th className="px-5 py-3.5">Primary Contact</th>
                    <th className="px-5 py-3.5">Operating Markets</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(7,26,40,0.06)]">
                  {filtered.map((p) => (
                    <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                      <SelectRow id={p._id} label={p.partnerCode} />
                      <td className="px-5 py-4 font-mono font-medium text-[#087fc3]">
                        {p.partnerCode}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#071a28]">{p.displayName}</div>
                        <div className="text-[11px] text-[#647581] font-mono">
                          {p.partnerType.replace(/_/g, " ")}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-slate-700">{p.primaryContact?.name || p.email}</div>
                        <div className="text-[11px] text-[#647581] font-mono">{p.phone}</div>
                      </td>
                      <td className="px-5 py-4 uppercase text-slate-700">
                        {p.operatingLocations?.join(", ") || "JAIPUR"}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          p.status === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : p.status === "SUSPENDED"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}>
                          {statusLabel(p.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/dashboard/partners/${p._id}`}
                          className="px-3 py-1.5 bg-[#eaf5fa] hover:bg-[#087fc3] text-[#087fc3] hover:text-white font-medium rounded-xl text-xs transition-colors"
                        >
                          Manage →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </BulkSelect>
          </div>
        )}
      </div>

      {/* Onboard Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071a28]/50">
          <div className="bg-white border border-[rgba(7,26,40,0.08)] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(7,26,40,0.08)] pb-3">
              <h2 className="text-lg font-serif font-bold text-[#071a28]">Onboard New Channel Partner</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#647581] hover:text-[#071a28]"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleCreatePartner} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Legal Entity / Broker Name</label>
                <input
                  type="text"
                  name="legalName"
                  required
                  placeholder="e.g. Apex Realty LLP"
                  className="w-full px-3 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] placeholder-slate-400 focus:outline-none focus:border-[#087fc3]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Partner Type</label>
                  <select
                    name="partnerType"
                    defaultValue="CHANNEL_PARTNER"
                    className="w-full px-3 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] focus:outline-none focus:border-[#087fc3]"
                  >
                    <option value="INDIVIDUAL_BROKER">Individual Broker</option>
                    <option value="REAL_ESTATE_AGENT">Real Estate Agent</option>
                    <option value="AGENCY">Agency / Firm</option>
                    <option value="CHANNEL_PARTNER">Channel Partner</option>
                    <option value="CORPORATE_PARTNER">Corporate Partner</option>
                    <option value="REFERRAL_PARTNER">Referral Partner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Operating City</label>
                  <input
                    type="text"
                    name="city"
                    defaultValue="Jaipur"
                    className="w-full px-3 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] focus:outline-none focus:border-[#087fc3]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Official Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="partner@agency.com"
                    className="w-full px-3 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] placeholder-slate-400 focus:outline-none focus:border-[#087fc3]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Official Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 bg-white border border-[rgba(7,26,40,0.12)] rounded-xl text-xs text-[#071a28] placeholder-slate-400 focus:outline-none focus:border-[#087fc3]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[rgba(7,26,40,0.08)]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-white border border-[rgba(7,26,40,0.12)] hover:bg-slate-50 text-[#071a28] text-xs font-medium rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-[#087fc3] hover:bg-[#0a6ba3] text-white font-semibold text-xs rounded-xl shadow-md disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Create Partner Draft"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
