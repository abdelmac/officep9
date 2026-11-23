import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { routes } from "@/config/site";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your account"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href={routes.signup} className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      {/* LoginForm reads ?next= via useSearchParams, which needs a Suspense boundary. */}
      <Suspense fallback={<div className="h-64 animate-pulse rounded-md bg-muted" />}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
