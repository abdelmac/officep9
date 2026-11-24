import Link from "next/link";
import { routes } from "@/config/site";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <Link href={routes.home} className="text-lg">
        <Logo />
      </Link>
      {children}
    </div>
  );
}
