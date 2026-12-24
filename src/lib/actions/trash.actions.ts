"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/guard";
import { getErrorMessage } from "@/lib/api/errors";
import type { TrashResult } from "@/lib/services/trash.service";
import { TRASH_KINDS, countLabel, isArchiveKind, type TrashKind } from "@/lib/utils/trash-kinds";

export interface TrashActionResult {
  success: boolean;
  message: string;
}

const MAX_AT_ONCE = 100;
// Loaded on use: it pulls in every model.
const trashService = () => import("@/lib/services/trash.service");

async function run(ids: string[], doneText: (n: number) => string, job: (user: Awaited<ReturnType<typeof requireAdminSession>>["user"]) => Promise<TrashResult>): Promise<TrashActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    if (!Array.isArray(ids) || ids.length === 0) return { success: false, message: "Nothing is selected." };
    if (ids.length > MAX_AT_ONCE) return { success: false, message: `Please select ${MAX_AT_ONCE} or fewer at a time.` };

    const { done, problems } = await job(session.user);
    // Removed records can appear on public pages, so refresh the whole site.
    revalidatePath("/", "layout");
    const parts = [...(done.length > 0 ? [doneText(done.length)] : []), ...problems.slice(0, 3)];
    if (problems.length > 3) parts.push(`${problems.length - 3} more could not be changed.`);
    return { success: done.length > 0, message: parts.join(" ") || "These records no longer exist." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Something went wrong. Please try again.") };
  }
}

export async function removeRecordsAction(kind: TrashKind, ids: string[]): Promise<TrashActionResult> {
  if (typeof kind !== "string" || !Object.hasOwn(TRASH_KINDS, kind)) return { success: false, message: "Unknown record type." };
  const where = isArchiveKind(kind) ? "archived" : "moved to Trash";
  return run(ids, (n) => `${countLabel(kind, n)} ${where}.`, async (user) => (await trashService()).removeRecords(kind, ids, user));
}

export async function restoreRecordsAction(ids: string[]): Promise<TrashActionResult> {
  return run(ids, (n) => `${n} restored.`, async (user) => (await trashService()).restoreRecords(ids, user));
}

export async function purgeRecordsAction(ids: string[]): Promise<TrashActionResult> {
  return run(ids, (n) => `${n} deleted forever.`, async (user) => (await trashService()).purgeRecords(ids, user));
}
