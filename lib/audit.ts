import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function logAuditEvent(event: {
  action: string;
  resourceType: string;
  resourceId: string;
  actorId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return;
  }

  await supabase.from("audit_logs").insert({
    action: event.action,
    resource_type: event.resourceType,
    resource_id: event.resourceId,
    actor_id: event.actorId,
    metadata: event.metadata ?? {}
  });
}
