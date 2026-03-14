import { redirect } from "next/navigation";

import { demoUser } from "@/lib/mock-data";
import type { UserProfile, UserRole } from "@/lib/types";
import { hasSupabaseEnv } from "@/lib/config";
import { getSessionProfile } from "@/lib/supabase/auth";

export async function getCurrentUser(): Promise<UserProfile> {
  const profile = await getSessionProfile();

  if (profile) {
    return profile;
  }

  if (hasSupabaseEnv) {
    redirect("/login");
  }

  return demoUser;
}

export async function requireRole(roles: UserRole[]) {
  const user = await getCurrentUser();

  if (!roles.includes(user.role)) {
    redirect("/login");
  }

  return user;
}
