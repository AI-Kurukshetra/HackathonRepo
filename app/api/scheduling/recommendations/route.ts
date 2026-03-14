import { NextResponse } from "next/server";

import { authorizeRoles } from "@/lib/supabase/auth";
import { recommendScheduling } from "@/lib/services/operations";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await request.json()) as { providerId?: string };
  const recommendations = await recommendScheduling(payload.providerId);

  return NextResponse.json(recommendations);
}
