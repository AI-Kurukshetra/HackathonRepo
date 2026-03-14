import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const allowedResourceTypes = ["patient", "observation", "appointment", "document"] as const;
const allowedStatuses = ["queued", "sent", "acknowledged", "failed"] as const;

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff", "provider"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await request.json()) as {
    resourceType?: string;
    source?: string;
    status?: string;
    timestamp?: string;
  };

  if (!payload.resourceType || !allowedResourceTypes.includes(payload.resourceType as (typeof allowedResourceTypes)[number])) {
    return NextResponse.json({ error: "Valid resourceType is required" }, { status: 400 });
  }

  if (!payload.source) {
    return NextResponse.json({ error: "source is required" }, { status: 400 });
  }

  const status = payload.status && allowedStatuses.includes(payload.status as (typeof allowedStatuses)[number])
    ? payload.status
    : "queued";

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json(
      {
        id: "demo-interoperability-event",
        resourceType: payload.resourceType,
        source: payload.source,
        status,
        timestamp: payload.timestamp ?? new Date().toISOString()
      },
      { status: 201 }
    );
  }

  const { data, error } = await supabase
    .from("interoperability_events")
    .insert({
      resource_type: payload.resourceType,
      source: payload.source,
      status,
      timestamp: payload.timestamp ?? new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "interoperability_event.created",
    resourceType: "interoperability_event",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
