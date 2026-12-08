import "server-only";
import { RateLimitBucket } from "@/models/RateLimitBucket";

/**
 * Fixed-window limit stored in the database, so it holds across serverless instances. One atomic
 * update either counts into the live window or starts a new one, so parallel requests are counted
 * exactly. Returns allowed=false once more than `limit` hits fall inside the window.
 * Call connectToDatabase() first.
 */
export async function checkSharedRateLimit(key: string, limit: number, windowMs: number): Promise<{ allowed: boolean; count: number }> {
  const now = new Date();
  const newExpiry = new Date(now.getTime() + windowMs);
  const run = () =>
    RateLimitBucket.collection.findOneAndUpdate(
      { key },
      [
        {
          $set: {
            // A missing or expired row compares false here, which starts a fresh window.
            count: { $cond: [{ $gt: ["$expireAt", now] }, { $add: ["$count", 1] }, 1] },
            expireAt: { $cond: [{ $gt: ["$expireAt", now] }, "$expireAt", newExpiry] },
          },
        },
      ],
      { upsert: true, returnDocument: "after" }
    );
  let doc;
  try {
    doc = await run();
  } catch (err) {
    if ((err as { code?: number }).code !== 11000) throw err;
    doc = await run(); // two first-ever requests raced on the upsert; the row now exists
  }
  const count = (doc as { count?: number } | null)?.count ?? 1;
  return { allowed: count <= limit, count };
}
