import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type NewsletterSource = "FOOTER" | "OTHER";
/** PENDING until the address owner clicks the confirmation link (double opt-in); only SUBSCRIBED may be mailed. */
export type NewsletterStatus = "PENDING" | "SUBSCRIBED" | "UNSUBSCRIBED";
export type NewsletterEventType = "SIGNUP_REQUESTED" | "CONFIRMED" | "UNSUBSCRIBED";

export interface INewsletterEvent {
  type: NewsletterEventType;
  at: Date;
  source?: string;
  consentTextVersion?: string;
}

/**
 * One row per email address. Consent is valid only once confirmedAt is set. The history of sign-up
 * requests, confirmations and opt-outs is kept in `events` and never overwritten.
 */
export interface INewsletterSubscriber extends Document {
  _id: Types.ObjectId;
  email: string; // as typed, trimmed
  normalizedEmail: string; // lowercase; unique
  status: NewsletterStatus;
  consentText: string; // exact text shown at the latest sign-up request
  consentTextVersion: string;
  consentTimestamp: Date; // time of the latest sign-up request
  source: NewsletterSource;
  landingPath?: string;
  confirmTokenHash?: string; // sha256 of the emailed one-time token
  confirmExpiresAt?: Date;
  confirmSentAt?: Date; // when a confirmation email was last requested (shared throttle across server instances)
  confirmEmailFailedAt?: Date; // set when the last confirmation email could not be sent
  confirmedAt?: Date;
  unsubscribedAt?: Date;
  events: INewsletterEvent[];
  createdAt: Date;
  updatedAt: Date;
}

const NewsletterEventSchema = new Schema<INewsletterEvent>(
  {
    type: { type: String, enum: ["SIGNUP_REQUESTED", "CONFIRMED", "UNSUBSCRIBED"], required: true },
    at: { type: Date, required: true },
    source: { type: String, maxlength: 40 },
    consentTextVersion: { type: String, maxlength: 20 },
  },
  { _id: false }
);

const NewsletterSubscriberSchema = new Schema<INewsletterSubscriber>(
  {
    email: { type: String, required: true, trim: true, maxlength: 254 },
    normalizedEmail: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    status: { type: String, enum: ["PENDING", "SUBSCRIBED", "UNSUBSCRIBED"], default: "PENDING", index: true },
    consentText: { type: String, required: true, maxlength: 500 },
    consentTextVersion: { type: String, required: true, maxlength: 20 },
    consentTimestamp: { type: Date, required: true },
    source: { type: String, enum: ["FOOTER", "OTHER"], default: "FOOTER" },
    landingPath: { type: String, maxlength: 300 },
    confirmTokenHash: { type: String, maxlength: 80 },
    confirmExpiresAt: { type: Date },
    confirmSentAt: { type: Date },
    confirmEmailFailedAt: { type: Date },
    confirmedAt: { type: Date },
    unsubscribedAt: { type: Date },
    events: { type: [NewsletterEventSchema], default: [] },
  },
  { timestamps: true }
);

NewsletterSubscriberSchema.index({ createdAt: -1 });

export const NewsletterSubscriber: Model<INewsletterSubscriber> =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model<INewsletterSubscriber>("NewsletterSubscriber", NewsletterSubscriberSchema);
