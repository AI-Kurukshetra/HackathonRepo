import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { patientSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = patientSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-patient", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("patients")
    .insert({
      full_name: payload.fullName,
      dob: payload.dob,
      gender: payload.gender,
      phone: payload.phone,
      email: payload.email,
      insurance: payload.insurance,
      allergies: payload.allergies,
      address: payload.address,
      emergency_contact: payload.emergencyContact,
      primary_provider_name: payload.primaryProvider,
      risk_flag: payload.riskFlag
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "patient.created",
    resourceType: "patient",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
