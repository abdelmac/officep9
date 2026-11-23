import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/config/site";

export const metadata: Metadata = { title: "Link invalid" };

export default function AuthErrorPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
      <h1 className="text-2xl font-semibold">This link is invalid or has expired</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Email links can only be used once and expire after a short time. Request a new one and try again.
      </p>
      <div className="flex gap-4 text-sm">
        <Link href={routes.login} className="font-medium text-primary hover:underline">
          Sign in
        </Link>
        <Link href={routes.forgotPassword} className="font-medium text-primary hover:underline">
          Reset password
        </Link>
      </div>
    </main>
  );
}
