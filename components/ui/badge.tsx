import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Tone =
  | "neutral"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

/**
 * A small status/category pill. Used for domain tags (Ṣarf/Naḥw/vocab),
 * review-grade chips, and statuses. Tones map to the feedback tokens so colour
 * meaning stays consistent app-wide.
 */
const TONES: Record<Tone, string> = {
  neutral: "bg-border/60 text-ink",
  primary: "bg-primary-subtle text-primary",
  secondary: "bg-secondary-subtle text-secondary",
  success: "bg-success-subtle text-success",
  error: "bg-error-subtle text-error",
  warning: "bg-warning-subtle text-warning",
  info: "bg-info-subtle text-info",
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "rounded-token inline-flex w-fit items-center px-2.5 py-0.5 text-xs font-medium",
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}
