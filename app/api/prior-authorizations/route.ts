import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { priorAuthorizationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = priorAuthorizationSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-prior-authorization", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("prior_authorizations")
    .insert({
      patient_id: payload.patientId,
      medication_or_service: payload.medicationOrService,
      payer_name: payload.payerName,
      status: payload.status,
      notes: payload.notes
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "prior_authorization.created",
    resourceType: "prior_authorization",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
