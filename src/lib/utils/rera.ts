import type { ReraInfo } from "@/types/property";

/** RERA dates are calendar dates stored at midnight UTC, so they are formatted in UTC. */
export function formatReraDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** "Completed (certificate dated 7 Aug 2026)" or "In progress, completion date 7 Nov 2028". */
export function reraStatusText(rera: ReraInfo): string {
  const date = rera.completionDate ? formatReraDate(rera.completionDate) : "";
  if (rera.projectStatus === "COMPLETED") return date ? `Completed (certificate dated ${date})` : "Completed";
  return date ? `In progress, completion date ${date}` : "In progress";
}
