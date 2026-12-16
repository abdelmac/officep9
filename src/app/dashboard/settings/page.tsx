import type { Metadata } from "next";
import { Suspense } from "react";
import { requireOnboardedProfile } from "@/lib/profile/dal";
import { ProfileForm } from "@/components/profile/profile-form";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your profile information.</p>
      </div>
      <section className="max-w-lg rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-medium">Profile</h2>
        <Suspense fallback={<div className="h-48 animate-pulse rounded-md bg-muted" />}>
          <Profile />
        </Suspense>
      </section>
    </div>
  );
}

async function Profile() {
  const { user, profile } = await requireOnboardedProfile();
  return <ProfileForm email={user.email} fullName={profile.fullName} />;
}
