import Link from "next/link";
import { routes } from "@/config/site";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-sm font-medium text-primary">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href={routes.home} className="text-sm font-medium text-primary hover:underline">
        Go home
      </Link>
    </main>
  );
}
