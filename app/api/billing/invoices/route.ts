import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { invoiceSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = invoiceSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-invoice", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("payments")
    .insert({
      patient_id: payload.patientId,
      amount: payload.amount,
      status: payload.status,
      issued_at: payload.issuedAt
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await supabase.from("claims").insert({
    patient_id: payload.patientId,
    payment_id: data.id,
    status: payload.claimStatus
  });

  await logAuditEvent({
    action: "invoice.created",
    resourceType: "payment",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
