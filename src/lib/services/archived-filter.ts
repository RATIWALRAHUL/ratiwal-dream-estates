import "server-only";
import type { Types } from "mongoose";
import { connectToDatabase } from "@/lib/db/mongoose";
import type { TrashKind } from "@/lib/utils/trash-kinds";
import { TrashItem } from "@/models/TrashItem";

/**
 * Query part that leaves archived records out of a list.
 * shortcut: sends every archived id with the query; add an indexed flag on the models past about 10,000 archived records.
 */
export async function notArchived(kind: TrashKind): Promise<{ _id?: { $nin: Types.ObjectId[] } }> {
  await connectToDatabase();
  const ids = await TrashItem.distinct("docId", { kind, mode: "ARCHIVE" });
  return ids.length > 0 ? { _id: { $nin: ids as unknown as Types.ObjectId[] } } : {};
}
