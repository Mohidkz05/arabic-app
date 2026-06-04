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
 * `xl` (~1152px) is the dashboard width: research puts the "doesn't feel empty"
 * sweet spot at 1200–1400px, so wide layouts cap here and use the room for
 * multi-column content rather than a narrow column floating in whitespace.
 * Horizontal padding grows with the viewport so nothing hugs the edge.
 */
const WIDTHS: Record<Width, string> = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-6xl",
};

export function Container({
  width = "md",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        WIDTHS[width],
        className,
      )}
      {...props}
    />
  );
}
