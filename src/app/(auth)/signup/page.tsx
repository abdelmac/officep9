import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/config/site";
import { AuthCard } from "@/components/auth/auth-card";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Get started in less than a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link href={routes.login} className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  );
}
