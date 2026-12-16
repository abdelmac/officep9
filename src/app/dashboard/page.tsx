import type { Metadata } from "next";
import { Suspense } from "react";
import { requireOnboardedProfile } from "@/lib/profile/dal";
import { Alert } from "@/components/ui/alert";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage(props: PageProps<"/dashboard">) {
  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <FlashMessage searchParams={props.searchParams} />
      </Suspense>
      <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-muted" />}>
        <Welcome />
      </Suspense>
    </div>
  );
}

async function Welcome() {
  // Defense in depth: verified here even though the proxy also guards /dashboard.
  const { user, profile } = await requireOnboardedProfile();
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h1 className="text-2xl font-semibold tracking-tight">
        {profile.fullName ? `Welcome, ${profile.fullName}` : "Dashboard"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        You are signed in as <span className="font-medium text-foreground">{user.email}</span>.
      </p>
    </section>
  );
}

const flashMessages: Record<string, string> = {
  "password-updated": "Your password has been updated.",
};

async function FlashMessage({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  const { message } = await searchParams;
  const text = typeof message === "string" ? flashMessages[message] : undefined;
  return text ? <Alert variant="success">{text}</Alert> : null;
}
