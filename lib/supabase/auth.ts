import { cache } from "react";
import { cookies } from "next/headers";

import { hasSupabaseEnv } from "@/lib/config";
import { decodeLocalSession, LOCAL_SESSION_COOKIE } from "@/lib/local-session";
import { demoUser } from "@/lib/mock-data";
import type { UserProfile, UserRole } from "@/lib/types";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export const getSessionProfile = cache(async function getSessionProfile(): Promise<UserProfile | null> {
  const cookieStore = await cookies();
  const localProfile = decodeLocalSession(cookieStore.get(LOCAL_SESSION_COOKIE)?.value);

  // Local development sessions should resolve immediately without waiting on Supabase.
  if (localProfile) {
    return localProfile;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return localProfile ?? (hasSupabaseEnv ? null : demoUser);
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return localProfile;
  }

  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single();

  if (!profile) {
    return localProfile;
  }

  return {
    id: profile.id,
    fullName: profile.full_name,
    email: profile.email,
    role: profile.role,
    providerId: profile.provider_id,
    patientId: profile.patient_id
  };
});

export async function authorizeRoles(roles: UserRole[]) {
  const profile = await getSessionProfile();

  if (!profile || !roles.includes(profile.role)) {
    return null;
  }

  return profile;
}
