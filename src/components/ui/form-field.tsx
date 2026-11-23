import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  errors?: string[];
  hint?: string;
};

/** Labelled input with accessible error + hint wiring. */
export function FormField({ name, label, errors, hint, id, ...props }: FormFieldProps) {
  const inputId = id ?? name;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const hasError = Boolean(errors?.length);
  const describedBy = [hasError && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium">
        {label}
      </label>
      <Input id={inputId} name={name} aria-invalid={hasError || undefined} aria-describedby={describedBy} {...props} />
      {hint && !hasError && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {hasError && (
        <p id={errorId} className="text-xs text-destructive">
          {errors?.[0]}
        </p>
      )}
    </div>
  );
}
