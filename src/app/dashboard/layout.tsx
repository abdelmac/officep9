import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { routes } from "@/config/site";
import { requireOnboardedProfile } from "@/lib/profile/dal";
import { Logo } from "@/components/ui/logo";
import { UserMenu } from "@/components/dashboard/user-menu";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-6">
            <Link href={routes.dashboard}>
              <Logo />
            </Link>
            <nav className="flex items-center gap-4 text-sm text-muted-foreground">
              <Link href={routes.dashboard} className="hover:text-foreground">
                Overview
              </Link>
              <Link href={routes.settings} className="hover:text-foreground">
                Settings
              </Link>
            </nav>
          </div>
          <Suspense fallback={<div className="h-10 w-28 animate-pulse rounded-md bg-muted" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-muted" />}>
          <OnboardingGate>{children}</OnboardingGate>
        </Suspense>
      </main>
    </div>
  );
}

/** Sends users who haven't finished onboarding to /onboarding before any dashboard page renders. */
async function OnboardingGate({ children }: { children: ReactNode }) {
  await requireOnboardedProfile();
  return children;
}
