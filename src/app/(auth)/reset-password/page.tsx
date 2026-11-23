import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth/dal";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Set a new password" };

// Reached from the recovery email link (/auth/confirm establishes the session).
export default function ResetPasswordPage() {
  return (
    <AuthCard title="Set a new password" description="Choose a strong password you don't use elsewhere">
      <Suspense fallback={<div className="h-48 animate-pulse rounded-md bg-muted" />}>
        <GuardedResetForm />
      </Suspense>
    </AuthCard>
  );
}

async function GuardedResetForm() {
  await requireUser();
  return <ResetPasswordForm />;
}
