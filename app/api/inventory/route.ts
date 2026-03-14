import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { authorizeRoles } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { inventoryItemSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = inventoryItemSchema.parse(await request.json());
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return NextResponse.json({ id: "demo-inventory-item", ...payload }, { status: 201 });
  }

  const { data, error } = await supabase
    .from("inventory_items")
    .insert({
      name: payload.name,
      category: payload.category,
      quantity_on_hand: payload.quantityOnHand,
      reorder_threshold: payload.reorderThreshold,
      location: payload.location,
      unit: payload.unit
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await logAuditEvent({
    action: "inventory_item.created",
    resourceType: "inventory_item",
    resourceId: data.id,
    actorId: profile.id
  });

  return NextResponse.json(data, { status: 201 });
}
