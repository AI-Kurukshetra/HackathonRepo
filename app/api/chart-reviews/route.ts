import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { chartReviewSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = chartReviewSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-chart-review", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("chart_reviews")
    .insert({
      patient_id: payload.patientId,
      record_id: payload.recordId,
      reviewer: payload.reviewer,
      status: payload.status,
      findings: payload.findings,
      reviewed_at: payload.reviewedAt
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "chart_review.created",
    resourceType: "chart_review",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
