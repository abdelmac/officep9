import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { routes } from "@/config/site";

export type SessionUser = {
  id: string;
  email: string | null;
};

/**
 * Data Access Layer: the single place that resolves the current user.
 * Uses `getClaims()`, which verifies the JWT signature — never trust
 * `getSession()` on the server. Deduplicated per request with `cache()`.
 *
 * Must be called inside a <Suspense> boundary (it reads cookies).
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;
  const { sub, email } = data.claims;
  return { id: sub, email: typeof email === "string" ? email : null };
});

/** Returns the current user or redirects to the login page. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(routes.login);
  return user;
}
