import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Width = "sm" | "md" | "lg";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: Width;
}

/**
 * Standard centred page wrapper, so every screen shares the same max-width and
 * horizontal padding. Change these values once to reflow the whole app.
 */
const WIDTHS: Record<Width, string> = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-4xl",
};

export function Container({
  width = "md",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-6", WIDTHS[width], className)}
      {...props}
    />
  );
}
