import { NextResponse } from "next/server";

import { authorizeRoles } from "@/lib/supabase/auth";
import { generateRiskPrediction } from "@/lib/services/operations";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await request.json()) as { patientId?: string };

  if (!payload.patientId) {
    return NextResponse.json({ error: "patientId is required" }, { status: 400 });
  }

  const prediction = await generateRiskPrediction(payload.patientId);

  if (!prediction) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  return NextResponse.json(prediction);
}
