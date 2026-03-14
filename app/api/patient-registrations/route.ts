import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { patientRegistrationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = patientRegistrationSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-registration", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("patient_registrations")
    .insert({
      patient_id: payload.patientId,
      intake_status: payload.intakeStatus,
      insurance_status: payload.insuranceStatus,
      consent_signed_at: payload.consentSignedAt,
      forms_completed: payload.formsCompleted,
      preferred_pharmacy: payload.preferredPharmacy
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "patient_registration.created",
    resourceType: "patient_registration",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
