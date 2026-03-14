import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { telehealthSessionSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = telehealthSessionSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-telehealth-session", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("telehealth_sessions")
    .insert({
      patient_id: payload.patientId,
      provider_id: payload.providerId,
      starts_at: payload.startsAt,
      status: payload.status,
      room_url: payload.roomUrl
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "telehealth_session.created",
    resourceType: "telehealth_session",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
