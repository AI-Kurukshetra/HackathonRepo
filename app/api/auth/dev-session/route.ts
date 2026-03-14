import { NextResponse } from "next/server";

import { createLocalSessionProfile, encodeLocalSession, LOCAL_SESSION_COOKIE } from "@/lib/local-session";

export async function POST(request: Request) {
  const payload = (await request.json()) as { email?: string; fullName?: string };

  if (!payload.email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const profile = createLocalSessionProfile({
    email: payload.email,
    fullName: payload.fullName
  });

  const response = NextResponse.json({ ok: true, profile });
  response.cookies.set(LOCAL_SESSION_COOKIE, encodeLocalSession(profile), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return response;
}
