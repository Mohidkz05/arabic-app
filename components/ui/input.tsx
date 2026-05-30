import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * The standard text input — used for typed active-recall answers (the learner
 * *produces* the answer before revealing). Supports `dir="rtl"` for Arabic.
 */
export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "rounded-token border-border bg-surface text-ink placeholder:text-muted h-11 w-full border px-4",
        "focus-visible:border-primary focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-0",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
