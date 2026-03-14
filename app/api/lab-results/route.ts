import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { labResultSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "provider", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = labResultSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-lab", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("lab_results")
    .insert({
      patient_id: payload.patientId,
      panel: payload.panel,
      collected_at: payload.collectedAt,
      status: payload.status,
      file_name: payload.fileName,
      storage_path: payload.storagePath,
      uploaded_by: profile.id
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "lab_result.created",
    resourceType: "lab_result",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
