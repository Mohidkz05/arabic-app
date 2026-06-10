import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Width = "sm" | "md" | "lg" | "xl";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: Width;
}

/**
 * Standard centred page wrapper, so every screen shares the same max-width and
 * horizontal padding. Change these values once to reflow the whole app.
 *
 * Widths cap reading measure (research: the "doesn't feel empty" sweet spot is
 * ~1200–1400px) but breathe up a step on very large monitors. Horizontal
 * padding scales with the viewport so content never hugs the edge and grows
 * smoothly rather than jumping — the dashboard (`xl`) reaches 1280px at 2xl.
 */
const WIDTHS: Record<Width, string> = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-4xl 2xl:max-w-5xl",
  xl: "max-w-6xl 2xl:max-w-7xl",
};

export function Container({
  width = "md",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8 xl:px-12",
        WIDTHS[width],
        className,
      )}
      {...props}
    />
  );
}
