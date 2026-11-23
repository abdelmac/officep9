import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getPublicEnv } from "@/lib/env";
import { guestOnlyRoutes, protectedRoutePrefixes, routes } from "@/config/site";

function isProtected(pathname: string) {
  return protectedRoutePrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function isGuestOnly(pathname: string) {
  return guestOnlyRoutes.some((p) => pathname === p);
}

/**
 * Refreshes the Supabase session cookie on every request and applies
 * coarse-grained route protection. Pages still verify the user themselves
 * (see `lib/auth/dal.ts`) — the proxy is an optimisation, not the only gate.
 */
export async function updateSession(request: NextRequest) {
  const env = getPublicEnv();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        // Prevent CDNs from caching responses that carry auth cookies.
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // IMPORTANT: do not run code between createServerClient and getClaims().
  // getClaims() verifies the JWT and triggers a refresh when it has expired.
  const { data } = await supabase.auth.getClaims();
  const isAuthenticated = Boolean(data?.claims?.sub);
  const { pathname, search } = request.nextUrl;

  const redirectTo = (path: string, params?: Record<string, string>) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = "";
    Object.entries(params ?? {}).forEach(([k, v]) => url.searchParams.set(k, v));
    const redirect = NextResponse.redirect(url);
    // Carry over any refreshed session cookies.
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  if (!isAuthenticated && isProtected(pathname)) {
    return redirectTo(routes.login, { next: `${pathname}${search}` });
  }

  if (isAuthenticated && isGuestOnly(pathname)) {
    return redirectTo(routes.dashboard);
  }

  return response;
}
