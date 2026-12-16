"use client";

import { useActionState } from "react";
import { completeOnboarding } from "@/lib/profile/actions";
import { initialActionState } from "@/lib/action-state";
import { FULL_NAME_MAX_LENGTH } from "@/lib/validation/profile";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

export function OnboardingForm({ defaultFullName }: { defaultFullName?: string }) {
  const [state, action, pending] = useActionState(completeOnboarding, initialActionState);

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.status === "error" && state.message && <Alert variant="error">{state.message}</Alert>}
      <FormField
        name="fullName"
        label="Full name"
        autoComplete="name"
        required
        maxLength={FULL_NAME_MAX_LENGTH}
        defaultValue={state.values?.fullName ?? defaultFullName}
        errors={state.fieldErrors?.fullName}
      />
      <Button type="submit" className="w-full" loading={pending}>
        {pending ? "Saving…" : "Continue"}
      </Button>
    </form>
  );
}
