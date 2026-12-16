import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireUser, type SessionUser } from "@/lib/auth/dal";
import { logger } from "@/lib/logger";
import { routes } from "@/config/site";

export type Profile = {
  id: string;
  fullName: string | null;
  avatarUrl: string | null;
  onboardedAt: string | null;
};

type ProfileRow = {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  onboarded_at: string | null;
};

/**
 * Returns the signed-in user's profile (RLS limits the query to their own row).
 * Redirects to login when signed out. Deduplicated per request with `cache()`.
 *
 * Must be called inside a <Suspense> boundary (it reads cookies).
 */
export const getCurrentProfile = cache(async (): Promise<{ user: SessionUser; profile: Profile }> => {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, onboarded_at")
    .eq("id", user.id)
    .maybeSingle<ProfileRow>();

  if (error) {
    logger.error("profile.fetch.failed", { code: error.code, message: error.message });
    throw new Error("Could not load your profile.");
  }

  // The signup trigger should always have created a row; treat a missing one
  // as "not onboarded" so the user can still proceed.
  const profile: Profile = data
    ? { id: data.id, fullName: data.full_name, avatarUrl: data.avatar_url, onboardedAt: data.onboarded_at }
    : { id: user.id, fullName: null, avatarUrl: null, onboardedAt: null };

  return { user, profile };
});

/** Returns the profile, or redirects to onboarding if it isn't complete. */
export async function requireOnboardedProfile() {
  const result = await getCurrentProfile();
  if (!result.profile.onboardedAt) redirect(routes.onboarding);
  return result;
}
