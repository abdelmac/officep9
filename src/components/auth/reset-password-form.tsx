"use client";

import { useActionState } from "react";
import { updatePassword } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/action-state";
import { PASSWORD_MIN_LENGTH } from "@/lib/validation/auth";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(updatePassword, initialActionState);

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.status === "error" && state.message && <Alert variant="error">{state.message}</Alert>}
      <FormField
        name="password"
        type="password"
        label="New password"
        autoComplete="new-password"
        required
        minLength={PASSWORD_MIN_LENGTH}
        hint={`At least ${PASSWORD_MIN_LENGTH} characters, with a letter and a number.`}
        errors={state.fieldErrors?.password}
      />
      <FormField
        name="confirmPassword"
        type="password"
        label="Confirm new password"
        autoComplete="new-password"
        required
        errors={state.fieldErrors?.confirmPassword}
      />
      <Button type="submit" className="w-full" loading={pending}>
        {pending ? "Updating…" : "Update password"}
      </Button>
    </form>
  );
}
