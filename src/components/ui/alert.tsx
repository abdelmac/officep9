import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlertProps = { variant?: "error" | "success" | "info"; children: ReactNode; className?: string };

const styles = {
  error: "border-destructive/40 bg-destructive-muted text-destructive",
  success: "border-success/40 bg-success-muted text-success",
  info: "border-border bg-muted text-foreground",
} as const;

export function Alert({ variant = "info", children, className }: AlertProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn("rounded-md border px-3 py-2 text-sm", styles[variant], className)}
    >
      {children}
    </div>
  );
}
