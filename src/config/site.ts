/**
 * Central app configuration. Change these values when cloning the starter
 * for a new project — nothing else in the codebase should hardcode branding.
 */
export const siteConfig = {
  name: "Ennearock Starter",
  shortName: "Ennearock",
  description: "A production-ready foundation for SaaS applications.",
  supportEmail: "support@example.com",
} as const;

/** Route constants used by the proxy, redirects, and navigation. */
export const routes = {
  home: "/",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  authConfirm: "/auth/confirm",
  authError: "/auth/error",
  dashboard: "/dashboard",
  settings: "/dashboard/settings",
  onboarding: "/onboarding",
} as const;

/** Routes that require an authenticated user (prefix match). */
export const protectedRoutePrefixes = [routes.dashboard, routes.onboarding, routes.resetPassword] as const;

/** Routes an authenticated user should be redirected away from. */
export const guestOnlyRoutes = [routes.login, routes.signup, routes.forgotPassword] as const;
