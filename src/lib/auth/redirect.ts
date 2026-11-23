import { routes } from "@/config/site";

/**
 * Returns a safe, same-origin relative path for post-auth redirects.
 * Prevents open-redirect attacks via `?next=https://evil.com` or `//evil.com`.
 */
export function safeRedirectPath(value: unknown, fallback: string = routes.dashboard): string {
  if (typeof value !== "string" || value.length === 0 || value.length > 2048) return fallback;
  // Must be a relative path, not protocol-relative ("//") or backslash tricks ("/\").
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  try {
    const url = new URL(value, "http://localhost");
    if (url.origin !== "http://localhost") return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
