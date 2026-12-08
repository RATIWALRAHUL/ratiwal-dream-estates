import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type NewsletterSource = "FOOTER" | "OTHER";
export type NewsletterStatus = "SUBSCRIBED" | "UNSUBSCRIBED";

/**
 * One row per email address. Consent evidence (exact text shown, its version, timestamp, source)
 * is stored with the row; a later re-subscribe overwrites it with the new consent.
 */
export interface INewsletterSubscriber extends Document {
  _id: Types.ObjectId;
  email: string; // as typed, trimmed
  normalizedEmail: string; // lowercase; unique
  status: NewsletterStatus;
  consentText: string;
  consentTextVersion: string;
  consentTimestamp: Date;
  source: NewsletterSource;
  landingPath?: string;
  ipHash?: string; // sha256 of the client IP; never the raw IP
  resubscribedAt?: Date;
  unsubscribedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NewsletterSubscriberSchema = new Schema<INewsletterSubscriber>(
  {
    email: { type: String, required: true, trim: true, maxlength: 254 },
    normalizedEmail: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    status: { type: String, enum: ["SUBSCRIBED", "UNSUBSCRIBED"], default: "SUBSCRIBED", index: true },
    consentText: { type: String, required: true, maxlength: 500 },
    consentTextVersion: { type: String, required: true, maxlength: 20 },
    consentTimestamp: { type: Date, required: true },
    source: { type: String, enum: ["FOOTER", "OTHER"], default: "FOOTER" },
    landingPath: { type: String, maxlength: 300 },
    ipHash: { type: String, maxlength: 80 },
    resubscribedAt: { type: Date },
    unsubscribedAt: { type: Date },
  },
  { timestamps: true }
);

NewsletterSubscriberSchema.index({ createdAt: -1 });

export const NewsletterSubscriber: Model<INewsletterSubscriber> =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model<INewsletterSubscriber>("NewsletterSubscriber", NewsletterSubscriberSchema);
