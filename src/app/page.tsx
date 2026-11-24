import Link from "next/link";
import { routes, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/logo";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <Logo showName={false} className="scale-150" />
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
      <p className="max-w-xl text-lg text-muted-foreground">{siteConfig.description}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href={routes.signup}
          className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Get started
        </Link>
        <Link
          href={routes.login}
          className="inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-medium hover:bg-muted"
        >
          Sign in
        </Link>
      </div>
    </main>
  );
}
