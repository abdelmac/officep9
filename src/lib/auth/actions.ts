"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/env";
import { logger } from "@/lib/logger";
import { routes } from "@/config/site";
import { authErrorMessage } from "@/lib/auth/errors";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { type ActionState, formString, validationError } from "@/lib/action-state";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/lib/validation/auth";

export async function signUp(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = {
    email: formString(formData, "email"),
    password: formString(formData, "password"),
    confirmPassword: formString(formData, "confirmPassword"),
  };
  const values = { email: raw.email };

  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error, values);

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${getSiteUrl()}${routes.authConfirm}?next=${encodeURIComponent(routes.dashboard)}`,
    },
  });

  if (error) {
    logger.warn("auth.signup.failed", { code: error.code, status: error.status });
    return { status: "error", message: authErrorMessage(error), values };
  }

  // Same response whether or not the email already exists (prevents enumeration).
  return {
    status: "success",
    message: "Check your email for a confirmation link to finish creating your account.",
  };
}

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = { email: formString(formData, "email"), password: formString(formData, "password") };
  const values = { email: raw.email };
  const next = safeRedirectPath(formString(formData, "next"));

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error, values);

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    logger.warn("auth.login.failed", { code: error.code, status: error.status });
    return { status: "error", message: authErrorMessage(error), values };
  }

  redirect(next);
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) logger.error("auth.logout.failed", { code: error.code, status: error.status });
  redirect(routes.login);
}

export async function requestPasswordReset(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = { email: formString(formData, "email") };
  const parsed = forgotPasswordSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error, raw);

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${getSiteUrl()}${routes.authConfirm}?next=${encodeURIComponent(routes.resetPassword)}`,
  });

  if (error) {
    logger.warn("auth.reset_request.failed", { code: error.code, status: error.status });
    // Only surface rate limiting; anything else returns the generic success to avoid enumeration.
    if (error.code === "over_email_send_rate_limit" || error.code === "over_request_rate_limit") {
      return { status: "error", message: authErrorMessage(error), values: raw };
    }
  }

  return {
    status: "success",
    message: "If an account exists for that email, you'll receive a link to reset your password shortly.",
  };
}

export async function updatePassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = {
    password: formString(formData, "password"),
    confirmPassword: formString(formData, "confirmPassword"),
  };
  const parsed = resetPasswordSchema.safeParse(raw);
  if (!parsed.success) return validationError(parsed.error);

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims?.sub) {
    return { status: "error", message: "Your reset link has expired. Please request a new one." };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    logger.warn("auth.password_update.failed", { code: error.code, status: error.status });
    return { status: "error", message: authErrorMessage(error) };
  }

  redirect(`${routes.dashboard}?message=password-updated`);
}
