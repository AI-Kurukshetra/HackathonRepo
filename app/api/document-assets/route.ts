import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { documentAssetSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = documentAssetSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-document-asset", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("document_assets")
    .insert({
      patient_id: payload.patientId,
      category: payload.category,
      file_name: payload.fileName,
      ocr_status: payload.ocrStatus,
      uploaded_at: payload.uploadedAt
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "document_asset.created",
    resourceType: "document_asset",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
