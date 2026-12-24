import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * One removed dashboard record.
 * TRASH: `docs` holds the full original documents, which are no longer in their own collections.
 * ARCHIVE: the record stays where it is and is only left out of lists, so totals and links still work.
 */
export interface ITrashItem extends Document {
  mode: "TRASH" | "ARCHIVE";
  kind: string;
  docId: Types.ObjectId;
  title: string;
  docs: { collection: string; doc: Record<string, unknown> }[];
  removedBy: string;
  removedAt: Date;
  /** MongoDB deletes the item after this date. Not set for leads and archived records. */
  expiresAt?: Date;
}

const TrashItemSchema = new Schema<ITrashItem>(
  {
    mode: { type: String, enum: ["TRASH", "ARCHIVE"], required: true },
    kind: { type: String, required: true },
    docId: { type: Schema.Types.ObjectId, required: true },
    title: { type: String, required: true },
    docs: { type: Schema.Types.Mixed, default: [] },
    removedBy: { type: String, required: true },
    removedAt: { type: Date, required: true },
    expiresAt: { type: Date },
  },
  { collection: "trash_items", minimize: false }
);

TrashItemSchema.index({ kind: 1, docId: 1 }, { unique: true });
TrashItemSchema.index({ removedAt: -1 });
TrashItemSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const TrashItem: Model<ITrashItem> =
  mongoose.models.TrashItem || mongoose.model<ITrashItem>("TrashItem", TrashItemSchema);
