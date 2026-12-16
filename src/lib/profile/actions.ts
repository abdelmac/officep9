"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/dal";
import { logger } from "@/lib/logger";
import { routes } from "@/config/site";
import { type ActionState, formString, validationError } from "@/lib/action-state";
import { onboardingSchema, profileSchema } from "@/lib/validation/profile";

const SIGNED_OUT: ActionState = { status: "error", message: "Your session has expired. Please sign in again." };
const SAVE_FAILED = "We couldn't save your changes. Please try again.";

export async function completeOnboarding(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = { fullName: formString(formData, "fullName") };
  const parsed = onboardingSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error, raw);

  // Server Actions are public endpoints: always re-verify the user.
  const user = await getCurrentUser();
  if (!user) return SIGNED_OUT;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.fullName, onboarded_at: new Date().toISOString() })
    .eq("id", user.id)
    .select("id");

  if (error || !data?.length) {
    logger.error("profile.onboarding.failed", { code: error?.code, message: error?.message, rows: data?.length });
    return { status: "error", message: SAVE_FAILED, values: raw };
  }

  logger.info("profile.onboarding.completed", { userId: user.id });
  redirect(routes.dashboard);
}

export async function updateProfile(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = { fullName: formString(formData, "fullName") };
  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error, raw);

  const user = await getCurrentUser();
  if (!user) return SIGNED_OUT;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.fullName })
    .eq("id", user.id)
    .select("id");

  if (error || !data?.length) {
    logger.error("profile.update.failed", { code: error?.code, message: error?.message, rows: data?.length });
    return { status: "error", message: SAVE_FAILED, values: raw };
  }

  refresh();
  return { status: "success", message: "Profile saved.", values: { fullName: parsed.data.fullName } };
}
