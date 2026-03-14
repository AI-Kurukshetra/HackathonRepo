import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { prescriptionSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = prescriptionSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-rx", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("prescriptions")
    .insert({
      patient_id: payload.patientId,
      medication: payload.medication,
      sig: payload.sig,
      prescribed_by: payload.prescribedBy,
      started_at: payload.startedAt,
      interaction_warning: payload.interactionWarning
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "prescription.created",
    resourceType: "prescription",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
