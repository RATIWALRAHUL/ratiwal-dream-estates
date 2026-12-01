import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { RedirectRule } from "@/models/RedirectRule";

export const dynamic = "force-dynamic";

/**
 * GET /api/internal/redirects: the active redirect rules (source, destination, type).
 * Read by middleware.ts (cached for 60s per instance). Read-only; contains nothing that
 * is not already public (old URL -> new URL pairs). Disallowed in robots.txt (/api).
 */
export async function GET() {
  await connectToDatabase();
  const rules = await RedirectRule.find(
    { status: "ACTIVE" },
    { sourcePath: 1, destinationPath: 1, redirectType: 1, _id: 0 }
  ).lean();
  return NextResponse.json(rules, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
