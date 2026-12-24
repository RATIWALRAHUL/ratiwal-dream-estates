/** What the dashboard can remove, with the words shown to staff. Safe to import in client components. */
export const TRASH_KINDS = {
  lead: { one: "lead", many: "leads" },
  siteVisit: { one: "site visit", many: "site visits" },
  property: { one: "property", many: "properties" },
  location: { one: "location", many: "locations" },
  plot: { one: "plot", many: "plots" },
  unit: { one: "unit", many: "units" },
  faq: { one: "FAQ", many: "FAQs" },
  content: { one: "page or article", many: "pages and articles" },
  redirect: { one: "redirect", many: "redirects" },
  testimonial: { one: "testimonial", many: "testimonials" },
  subscriber: { one: "subscriber", many: "subscribers" },
  support: { one: "support request", many: "support requests" },
  task: { one: "task", many: "tasks" },
  invitation: { one: "invitation", many: "invitations" },
  delivery: { one: "message record", many: "message records" },
  failedMessage: { one: "failed message", many: "failed messages" },
  booking: { one: "booking", many: "bookings", archive: true },
  reservation: { one: "reservation", many: "reservations", archive: true },
  hold: { one: "hold", many: "holds", archive: true },
  deal: { one: "deal", many: "deals", archive: true },
  paymentPlan: { one: "payment plan", many: "payment plans", archive: true },
  payment: { one: "payment", many: "payments", archive: true },
  manualPayment: { one: "manual payment", many: "manual payments", archive: true },
  receipt: { one: "receipt", many: "receipts", archive: true },
  refund: { one: "refund request", many: "refund requests", archive: true },
  commission: { one: "commission", many: "commissions", archive: true },
  payout: { one: "payout", many: "payouts", archive: true },
  partner: { one: "partner", many: "partners", archive: true },
  partnerLead: { one: "partner lead", many: "partner leads", archive: true },
  kycCase: { one: "KYC case", many: "KYC cases", archive: true },
  legalDocument: { one: "legal document", many: "legal documents", archive: true },
} satisfies Record<string, { one: string; many: string; archive?: boolean }>;

export type TrashKind = keyof typeof TRASH_KINDS;

export function isArchiveKind(kind: TrashKind): boolean {
  return "archive" in TRASH_KINDS[kind];
}

export function countLabel(kind: TrashKind, n: number): string {
  return `${n} ${n === 1 ? TRASH_KINDS[kind].one : TRASH_KINDS[kind].many}`;
}
