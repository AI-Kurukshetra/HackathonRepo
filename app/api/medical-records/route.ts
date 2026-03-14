import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { medicalRecordSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = medicalRecordSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-record", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("medical_records")
    .insert({
      patient_id: payload.patientId,
      encounter_date: payload.encounterDate,
      chief_complaint: payload.chiefComplaint,
      subjective: payload.subjective,
      objective: payload.objective,
      assessment: payload.assessment,
      plan: payload.plan,
      vitals: payload.vitals,
      history: payload.history,
      authored_by: profile.id
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "medical_record.created",
    resourceType: "medical_record",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
