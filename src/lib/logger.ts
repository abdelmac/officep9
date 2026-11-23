import "server-only";

type Level = "debug" | "info" | "warn" | "error";

/**
 * Minimal structured server logger (JSON lines). Swap the sink for a
 * provider (Sentry, Axiom, Logtail…) later without touching call sites.
 * Never log passwords, tokens, or full request bodies.
 */
function log(level: Level, message: string, context?: Record<string, unknown>) {
  const entry = { level, message, time: new Date().toISOString(), ...context };
  const line = JSON.stringify(entry, (_k, v) => (v instanceof Error ? { name: v.name, message: v.message } : v));
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = {
  debug: (m: string, c?: Record<string, unknown>) => {
    if (process.env.NODE_ENV !== "production") log("debug", m, c);
  },
  info: (m: string, c?: Record<string, unknown>) => log("info", m, c),
  warn: (m: string, c?: Record<string, unknown>) => log("warn", m, c),
  error: (m: string, c?: Record<string, unknown>) => log("error", m, c),
};
