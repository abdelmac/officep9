import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = { className?: string; showName?: boolean };

/** Brand mark. Keep in sync with `src/app/icon.svg` (the favicon). */
export function Logo({ className, showName = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-7 shrink-0">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path d="M11 8h11v3.2h-7.4v3.2h6.6v3.2h-6.6v3.2H22V24H11z" className="fill-primary-foreground" />
      </svg>
      {showName ? (
        <span className="font-semibold tracking-tight">{siteConfig.name}</span>
      ) : (
        <span className="sr-only">{siteConfig.name}</span>
      )}
    </span>
  );
}
