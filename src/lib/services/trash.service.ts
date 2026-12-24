import "server-only";
import mongoose, { Types, type Model } from "mongoose";
import { connectToDatabase } from "@/lib/db/mongoose";
import { logger } from "@/lib/logger";
import { logAuditEvent } from "@/lib/services/audit.service";
import type { AdminUser } from "@/lib/auth/session";
import { invalidateFaqCache } from "@/lib/data/faqs";
import { invalidateLocationCache } from "@/lib/data/locations";
import { invalidatePropertyCache } from "@/lib/data/properties";
import { TRASH_KINDS, countLabel, isArchiveKind, type TrashKind } from "@/lib/utils/trash-kinds";
import { TrashItem } from "@/models/TrashItem";
import { AdvisorSlotLock } from "@/models/AdvisorSlotLock";
import { Booking } from "@/models/Booking";
import { ChannelPartner } from "@/models/ChannelPartner";
import { CmsEntry } from "@/models/CmsEntry";
import { CmsEntryVersion } from "@/models/CmsEntryVersion";
import { CmsFaqItem } from "@/models/CmsFaqItem";
import { CmsTestimonial } from "@/models/CmsTestimonial";
import { CommissionAccrual } from "@/models/CommissionAccrual";
import { CommissionPayout } from "@/models/CommissionPayout";
import { CustomerKycCase } from "@/models/CustomerKycCase";
import { CustomerSupportRequest } from "@/models/CustomerSupportRequest";
import { Deal } from "@/models/Deal";
import { InventoryHold } from "@/models/InventoryHold";
import { InventoryUnit } from "@/models/InventoryUnit";
import { Lead } from "@/models/Lead";
import { LeadStageHistory } from "@/models/LeadStageHistory";
import { LegalDocument } from "@/models/LegalDocument";
import { Location } from "@/models/Location";
import { ManualPaymentSubmission } from "@/models/ManualPaymentSubmission";
import { MediaAsset } from "@/models/MediaAsset";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { NotificationDelivery } from "@/models/NotificationDelivery";
import { NotificationOutbox } from "@/models/NotificationOutbox";
import { OperationalTask } from "@/models/OperationalTask";
import { PartnerLeadSubmission } from "@/models/PartnerLeadSubmission";
import { PaymentPlan } from "@/models/PaymentPlan";
import { PaymentReceipt } from "@/models/PaymentReceipt";
import { PaymentTransaction } from "@/models/PaymentTransaction";
import { PlotOption } from "@/models/PlotOption";
import { Property } from "@/models/Property";
import { PropertyLegalChecklist } from "@/models/PropertyLegalChecklist";
import { RedirectRule } from "@/models/RedirectRule";
import { RefundRequest } from "@/models/RefundRequest";
import { Reservation } from "@/models/Reservation";
import { SiteVisit } from "@/models/SiteVisit";
import { TaskActivity } from "@/models/TaskActivity";
import { TaskComment } from "@/models/TaskComment";
import { TeamInvitation } from "@/models/TeamInvitation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyModel = Model<any>;
type Doc = Record<string, unknown> & { _id: Types.ObjectId };
type Link = [model: AnyModel, field: string];

export const TRASH_DAYS = 30;

interface KindRules {
  model: AnyModel;
  /** Fields that name the record, first filled one wins. */
  title: string[];
  /** Records that belong to this one and move to the Trash with it. */
  children?: Link[];
  /** Records that still need this one, so it cannot be removed while they exist. */
  usedBy?: Link[];
  /** Record that must exist before this one can come back. */
  parent?: Link;
  keepForever?: boolean;
  refresh?: (doc: Doc) => void;
}

const DEAL_RECORDS = (field: string): Link[] => [
  [Deal, field],
  [InventoryHold, field],
  [Reservation, field],
  [Booking, field],
];

const RULES: Record<TrashKind, KindRules> = {
  lead: { model: Lead, title: ["fullName", "referenceNumber"], children: [[LeadStageHistory, "leadId"]], keepForever: true },
  siteVisit: { model: SiteVisit, title: ["referenceNumber"], children: [[AdvisorSlotLock, "siteVisitId"]] },
  property: {
    model: Property,
    title: ["title"],
    children: [[PlotOption, "propertyId"], [InventoryUnit, "propertyId"], [MediaAsset, "ownerId"], [PropertyLegalChecklist, "propertyId"]],
    usedBy: DEAL_RECORDS("propertyId"),
    parent: [Location, "locationId"],
    refresh: (d) => invalidatePropertyCache(String(d.slug)),
  },
  location: {
    model: Location,
    title: ["name"],
    children: [[MediaAsset, "ownerId"]],
    usedBy: [[Property, "locationId"]],
    refresh: (d) => invalidateLocationCache(String(d.slug)),
  },
  plot: { model: PlotOption, title: ["plotNumber"], parent: [Property, "propertyId"], refresh: () => invalidatePropertyCache() },
  unit: {
    model: InventoryUnit,
    title: ["unitNumber", "referenceCode"],
    usedBy: DEAL_RECORDS("unitId"),
    parent: [Property, "propertyId"],
    refresh: () => invalidatePropertyCache(),
  },
  faq: { model: CmsFaqItem, title: ["question"], refresh: () => invalidateFaqCache() },
  content: { model: CmsEntry, title: ["title"], children: [[CmsEntryVersion, "entryId"]] },
  redirect: { model: RedirectRule, title: ["sourcePath"] },
  testimonial: { model: CmsTestimonial, title: ["clientName"] },
  subscriber: { model: NewsletterSubscriber, title: ["email"] },
  support: { model: CustomerSupportRequest, title: ["subject", "requestNumber"] },
  task: { model: OperationalTask, title: ["title", "taskNumber"], children: [[TaskComment, "taskId"], [TaskActivity, "taskId"]] },
  invitation: { model: TeamInvitation, title: ["fullName", "email"] },
  delivery: { model: NotificationDelivery, title: ["eventType"] },
  failedMessage: { model: NotificationOutbox, title: ["eventType"] },
  booking: { model: Booking, title: ["bookingNumber"] },
  reservation: { model: Reservation, title: ["reservationNumber"] },
  hold: { model: InventoryHold, title: ["holdNumber"] },
  deal: { model: Deal, title: ["dealNumber"] },
  paymentPlan: { model: PaymentPlan, title: ["paymentPlanNumber"] },
  payment: { model: PaymentTransaction, title: ["paymentNumber"] },
  manualPayment: { model: ManualPaymentSubmission, title: ["submissionNumber"] },
  receipt: { model: PaymentReceipt, title: ["receiptNumber"] },
  refund: { model: RefundRequest, title: ["requestNumber"] },
  commission: { model: CommissionAccrual, title: ["accrualNumber"] },
  payout: { model: CommissionPayout, title: ["payoutNumber"] },
  partner: { model: ChannelPartner, title: ["displayName", "legalName", "partnerCode"] },
  partnerLead: { model: PartnerLeadSubmission, title: ["submissionNumber"] },
  kycCase: { model: CustomerKycCase, title: ["kycCaseNumber"] },
  legalDocument: { model: LegalDocument, title: ["title", "documentReference"] },
};

function toObjectIds(ids: string[]): Types.ObjectId[] {
  return ids.filter((id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id)).map((id) => new Types.ObjectId(id));
}

function titleOf(kind: TrashKind, doc: Doc): string {
  const field = RULES[kind].title.find((f) => doc[f]);
  return field ? String(doc[field]) : String(doc._id);
}

export interface TrashResult {
  /** Ids that were handled. */
  done: string[];
  /** One plain sentence for each record that was left alone. */
  problems: string[];
}

/** Moves records to the Trash, or archives them when they are money, KYC or legal records. */
export async function removeRecords(kind: TrashKind, ids: string[], actor: AdminUser): Promise<TrashResult> {
  await connectToDatabase();
  // The indexes must exist first: they stop double entries and delete expired items.
  await TrashItem.init();

  const { model, children = [], usedBy = [], keepForever, refresh } = RULES[kind];
  const archive = isArchiveKind(kind);
  const docs = (await model.collection.find({ _id: { $in: toObjectIds(ids) } }).toArray()) as Doc[];
  const done: string[] = [];
  const problems: string[] = [];

  for (const doc of docs) {
    const title = titleOf(kind, doc);
    const users = await Promise.all(usedBy.map(([m, field]) => m.exists({ [field]: doc._id })));
    if (users.some(Boolean)) {
      problems.push(
        kind === "location"
          ? `"${title}" still has properties. Move or delete them first.`
          : `"${title}" has deals, holds, reservations or bookings, so it cannot be deleted.`
      );
      continue;
    }

    const now = new Date();
    const item = {
      mode: archive ? "ARCHIVE" : "TRASH",
      kind,
      docId: doc._id,
      title,
      docs: [] as { collection: string; doc: Doc }[],
      removedBy: actor.name || actor.email,
      removedAt: now,
      ...(archive || keepForever ? {} : { expiresAt: new Date(now.getTime() + TRASH_DAYS * 86_400_000) }),
    };

    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        if (archive) {
          await TrashItem.collection.updateOne({ kind, docId: doc._id }, { $setOnInsert: item }, { upsert: true, session });
          return;
        }
        // Read again inside the transaction so an edit made a moment ago is not lost.
        const latest = await model.collection.findOne({ _id: doc._id }, { session });
        if (!latest) return;
        item.docs = [{ collection: model.collection.name, doc: latest as Doc }];
        for (const [m, field] of children) {
          const kids = await m.collection.find({ [field]: doc._id }, { session }).toArray();
          item.docs.push(...kids.map((kid) => ({ collection: m.collection.name, doc: kid as Doc })));
        }
        await TrashItem.collection.insertOne({ ...item }, { session });
        for (const [m, field] of children) await m.collection.deleteMany({ [field]: doc._id }, { session });
        await model.collection.deleteOne({ _id: doc._id }, { session });
      });
      done.push(String(doc._id));
      refresh?.(doc);
    } catch (error) {
      logger.error("[Trash] remove failed", { kind, error: error instanceof Error ? error.message : "Unknown" });
      problems.push(`"${title}" could not be ${archive ? "archived" : "deleted"}. Please try again.`);
    } finally {
      await session.endSession();
    }
  }

  if (done.length > 0) {
    await logAuditEvent({
      actor,
      action: archive ? "RECORDS_ARCHIVED" : "RECORDS_TRASHED",
      reason: `${archive ? "Archived" : "Moved to Trash"}: ${countLabel(kind, done.length)} (${done.join(", ")})`,
    });
  }
  return { done, problems };
}

/** Puts records back where they were. */
export async function restoreRecords(itemIds: string[], actor: AdminUser): Promise<TrashResult> {
  await connectToDatabase();
  const items = await TrashItem.collection.find({ _id: { $in: toObjectIds(itemIds) } }).toArray();
  const done: string[] = [];
  const problems: string[] = [];

  for (const item of items) {
    const rules = RULES[item.kind as TrashKind];
    const docs = item.docs as ITrashedDoc[];
    const main = docs[0]?.doc;
    if (main && rules.parent) {
      const [parentModel, field] = rules.parent;
      if (main[field] && !(await parentModel.exists({ _id: main[field] }))) {
        problems.push(`"${item.title}": restore its ${parentModel === Location ? "location" : "property"} first.`);
        continue;
      }
    }

    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        for (const { collection, doc } of docs) {
          await mongoose.connection.collection(collection).insertOne({ ...doc }, { session });
        }
        await TrashItem.collection.deleteOne({ _id: item._id }, { session });
      });
      done.push(String(item._id));
      if (main) rules.refresh?.(main);
    } catch (error) {
      const taken = (error as { code?: number }).code === 11000;
      if (!taken) logger.error("[Trash] restore failed", { error: error instanceof Error ? error.message : "Unknown" });
      problems.push(
        taken
          ? `"${item.title}" was not restored: a newer record already uses the same name, link or time slot.`
          : `"${item.title}" could not be restored. Please try again.`
      );
    } finally {
      await session.endSession();
    }
  }

  if (done.length > 0) {
    const names = items.filter((i) => done.includes(String(i._id))).map((i) => `${i.kind} ${i.docId}`);
    await logAuditEvent({ actor, action: "RECORDS_RESTORED", reason: `Restored: ${names.join(", ")}` });
  }
  return { done, problems };
}

interface ITrashedDoc {
  collection: string;
  doc: Doc;
}

/**
 * Deletes Trash items for good. Archived money, KYC and legal records are never deleted here.
 * shortcut: photo files of a deleted property stay on ImageKit; remove them there if storage becomes a cost.
 */
export async function purgeRecords(itemIds: string[], actor: AdminUser): Promise<TrashResult> {
  await connectToDatabase();
  const items = await TrashItem.find({ _id: { $in: toObjectIds(itemIds) } }, { kind: 1, docId: 1, title: 1, mode: 1 }).lean();
  const trash = items.filter((i) => i.mode === "TRASH");
  await TrashItem.deleteMany({ _id: { $in: trash.map((i) => i._id) }, mode: "TRASH" });
  if (trash.length > 0) {
    await logAuditEvent({
      actor,
      action: "RECORDS_PURGED",
      reason: `Deleted forever: ${trash.map((i) => `${i.kind} ${i.docId}`).join(", ")}`,
    });
  }
  return {
    done: trash.map((i) => String(i._id)),
    problems: items.filter((i) => i.mode === "ARCHIVE").map((i) => `"${i.title}" is an archived record and cannot be deleted.`),
  };
}

export interface TrashRow {
  id: string;
  kind: TrashKind;
  title: string;
  removedBy: string;
  removedAt: string;
  expiresAt?: string;
}

export async function listTrash(mode: "TRASH" | "ARCHIVE", kind?: string): Promise<{ rows: TrashRow[]; total: number; counts: Record<string, number> }> {
  await connectToDatabase();
  const filter = { mode, ...(kind && Object.hasOwn(TRASH_KINDS, kind) ? { kind } : {}) };
  const [items, total, groups] = await Promise.all([
    TrashItem.find(filter, { docs: 0 }).sort({ removedAt: -1 }).limit(200).lean(),
    TrashItem.countDocuments(filter),
    TrashItem.aggregate<{ _id: string; n: number }>([{ $match: { mode } }, { $group: { _id: "$kind", n: { $sum: 1 } } }]),
  ]);
  return {
    rows: items.map((i) => ({
      id: String(i._id),
      kind: i.kind as TrashKind,
      title: i.title,
      removedBy: i.removedBy,
      removedAt: i.removedAt.toISOString(),
      expiresAt: i.expiresAt?.toISOString(),
    })),
    total,
    counts: Object.fromEntries(groups.map((g) => [g._id, g.n])),
  };
}
