"use client";

import { useActionState } from "react";
import { updateProfile } from "@/lib/profile/actions";
import { initialActionState } from "@/lib/action-state";
import { FULL_NAME_MAX_LENGTH } from "@/lib/validation/profile";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

type ProfileFormProps = { email: string | null; fullName: string | null };

export function ProfileForm({ email, fullName }: ProfileFormProps) {
  const [state, action, pending] = useActionState(updateProfile, initialActionState);

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.message && (
        <Alert variant={state.status === "success" ? "success" : "error"}>{state.message}</Alert>
      )}
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <Input id="email" type="email" value={email ?? ""} disabled readOnly />
      </div>
      <FormField
        name="fullName"
        label="Full name"
        autoComplete="name"
        required
        maxLength={FULL_NAME_MAX_LENGTH}
        defaultValue={state.values?.fullName ?? fullName ?? ""}
        errors={state.fieldErrors?.fullName}
      />
      <Button type="submit" loading={pending}>
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
