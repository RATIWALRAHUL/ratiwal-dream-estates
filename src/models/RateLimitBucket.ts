import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Shared (database-backed) fixed-window counter, so a limit holds across serverless instances.
 * `key` carries only a keyed hash of the subject (never a raw IP); the row is deleted by TTL at expireAt.
 */
export interface IRateLimitBucket extends Document {
  key: string;
  count: number;
  expireAt: Date;
}

const RateLimitBucketSchema = new Schema<IRateLimitBucket>({
  key: { type: String, required: true, unique: true },
  count: { type: Number, required: true, default: 0 },
  expireAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
});

export const RateLimitBucket: Model<IRateLimitBucket> =
  mongoose.models.RateLimitBucket || mongoose.model<IRateLimitBucket>("RateLimitBucket", RateLimitBucketSchema);
