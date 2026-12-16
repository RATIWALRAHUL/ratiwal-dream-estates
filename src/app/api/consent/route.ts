/**
 * POST /api/consent — re-sets the `rde_consent` cookie from the server so it lasts its full 180 days
 * (Safari caps cookies written by JavaScript at 7 days). Not HttpOnly: the consent bar and GA loader read it.
 */
import { NextRequest, NextResponse } from "next/server";
import { leadModalConfig } from "@/config/lead-modal";

export async function POST(req: NextRequest): Promise<NextResponse> {
  let value: unknown;
  try {
    value = (await req.json())?.value;
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
  if (value !== "all" && value !== "essential") {
    return NextResponse.json({ success: false }, { status: 400 });
  }
  const res = NextResponse.json({ success: true });
  res.cookies.set(leadModalConfig.consentCookie, value, {
    maxAge: leadModalConfig.consentCookieDays * 86400,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: false,
  });
  return res;
}
