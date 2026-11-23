import type { AuthError } from "@supabase/supabase-js";

/**
 * Maps Supabase auth errors to safe, user-facing messages.
 * Unknown errors get a generic message so internals never leak to the UI.
 */
export function authErrorMessage(error: AuthError): string {
  switch (error.code) {
    case "invalid_credentials":
      return "Invalid email or password.";
    case "email_not_confirmed":
      return "Please confirm your email address before signing in. Check your inbox for the confirmation link.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "weak_password":
      return "That password is too weak. Choose a longer, less common password.";
    case "same_password":
      return "Your new password must be different from your current password.";
    case "signup_disabled":
      return "New sign-ups are currently disabled.";
    case "session_expired":
    case "session_not_found":
      return "Your session has expired. Please request a new link.";
    default:
      return "Something went wrong. Please try again.";
  }
}
