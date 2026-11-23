import { type NextRequest, NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { logger } from "@/lib/logger";
import { routes } from "@/config/site";

const OTP_TYPES: readonly EmailOtpType[] = ["signup", "invite", "magiclink", "recovery", "email_change", "email"];

/**
 * Handles links from Supabase auth emails (signup confirmation, password
 * recovery, email change). Supports both:
 *  - token_hash links (recommended; works across browsers/devices), and
 *  - PKCE `code` links (default Supabase templates; same browser only).
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const next = safeRedirectPath(searchParams.get("next"));

  const supabase = await createClient();

  if (tokenHash && type && OTP_TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      const destination = type === "recovery" ? routes.resetPassword : next;
      return NextResponse.redirect(new URL(destination, origin));
    }
    logger.warn("auth.confirm.otp_failed", { code: error.code, type });
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
    logger.warn("auth.confirm.code_failed", { code: error.code });
  }

  return NextResponse.redirect(new URL(`${routes.authError}?reason=invalid_link`, origin));
}
