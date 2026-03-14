import type { UserProfile } from "@/lib/types";

export const LOCAL_SESSION_COOKIE = "nextgen_local_session";

function toTitleCase(value: string) {
  return value
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function createLocalSessionProfile(input: { email: string; fullName?: string }): UserProfile {
  const fallbackName = toTitleCase(input.email.split("@")[0] || "Local User");

  return {
    id: `local-${Buffer.from(input.email).toString("base64url").slice(0, 24)}`,
    fullName: input.fullName?.trim() || fallbackName,
    email: input.email,
    role: "admin"
  };
}

export function encodeLocalSession(profile: UserProfile) {
  return Buffer.from(JSON.stringify(profile), "utf8").toString("base64url");
}

export function decodeLocalSession(value?: string | null): UserProfile | null {
  if (!value) {
    return null;
  }

  try {
    const raw = Buffer.from(value, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as UserProfile;

    if (!parsed?.email || !parsed?.fullName || !parsed?.role || !parsed?.id) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
