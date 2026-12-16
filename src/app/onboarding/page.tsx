import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { routes } from "@/config/site";
import { getCurrentProfile } from "@/lib/profile/dal";
import { signOut } from "@/lib/auth/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { Logo } from "@/components/ui/logo";
import { OnboardingForm } from "@/components/profile/onboarding-form";

export const metadata: Metadata = { title: "Welcome" };

export default function OnboardingPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <Link href={routes.home} className="text-lg">
        <Logo />
      </Link>
      <AuthCard
        title="Welcome aboard"
        description="Tell us a little about yourself to finish setting up your account."
        footer={
          <form action={signOut}>
            <button type="submit" className="font-medium text-primary hover:underline">
              Sign out
            </button>
          </form>
        }
      >
        <Suspense fallback={<div className="h-28 animate-pulse rounded-md bg-muted" />}>
          <Onboarding />
        </Suspense>
      </AuthCard>
    </div>
  );
}

async function Onboarding() {
  const { profile } = await getCurrentProfile();
  if (profile.onboardedAt) redirect(routes.dashboard);
  return <OnboardingForm defaultFullName={profile.fullName ?? undefined} />;
}
