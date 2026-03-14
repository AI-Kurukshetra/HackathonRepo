import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { appointmentSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = appointmentSchema.partial().parse(await request.json());
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id, ...payload });
  }

  const { data, error } = await supabase
    .from("appointments")
    .update({
      patient_id: payload.patientId,
      provider_id: payload.providerId,
      starts_at: payload.startsAt,
      ends_at: payload.endsAt,
      location: payload.location,
      visit_type: payload.visitType,
      status: payload.status
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "appointment.updated",
    resourceType: "appointment",
    resourceId: id,
    actorId: profile.id
  });

  return NextResponse.json(data);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await authorizeRoles(["admin", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ success: true });
  }

  const { error } = await supabase.from("appointments").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "appointment.deleted",
    resourceType: "appointment",
    resourceId: id,
    actorId: profile.id
  });

  return NextResponse.json({ success: true });
}
