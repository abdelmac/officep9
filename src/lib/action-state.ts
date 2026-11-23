import type { z } from "zod";

/**
 * Shared shape returned by form Server Actions and consumed with
 * React's `useActionState`.
 */
export type ActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  /** Non-sensitive values echoed back so the form keeps them after submit. */
  values?: Record<string, string>;
};

export const initialActionState: ActionState = { status: "idle" };

export function validationError(error: z.ZodError, values?: Record<string, string>): ActionState {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return { status: "error", message: "Please fix the errors below.", fieldErrors, values };
}

export function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
