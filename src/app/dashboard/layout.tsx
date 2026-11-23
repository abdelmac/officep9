import Link from "next/link";
import { Suspense } from "react";
import { routes, siteConfig } from "@/config/site";
import { UserMenu } from "@/components/dashboard/user-menu";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href={routes.dashboard} className="font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <Suspense fallback={<div className="h-10 w-28 animate-pulse rounded-md bg-muted" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    </div>
  );
}
