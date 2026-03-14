import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { insuranceVerificationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = insuranceVerificationSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-insurance-verification", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("insurance_verifications")
    .insert({
      patient_id: payload.patientId,
      payer_name: payload.payerName,
      member_id: payload.memberId,
      status: payload.status,
      verified_at: payload.verifiedAt,
      benefits_summary: payload.benefitsSummary
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "insurance_verification.created",
    resourceType: "insurance_verification",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
