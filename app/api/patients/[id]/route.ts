import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { patientSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = patientSchema.partial().parse(await request.json());
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id, ...payload });
  }

  const { data, error } = await supabase
    .from("patients")
    .update({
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
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "patient.updated",
    resourceType: "patient",
    resourceId: id,
    actorId: profile.id
  });

  return NextResponse.json(data);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await authorizeRoles(["admin"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ success: true });
  }

  const { error } = await supabase.from("patients").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "patient.deleted",
    resourceType: "patient",
    resourceId: id,
    actorId: profile.id
  });

  return NextResponse.json({ success: true });
}
