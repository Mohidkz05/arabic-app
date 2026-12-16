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
 * `xl` (dashboards) fills the viewport with the same fluid gutters as the
 * landing page; `sm`/`md` keep one-task screens (lessons, first run) narrow
 * on purpose, since a card stretched across a monitor reads worse.
 */
const WIDTHS: Record<Width, string> = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-5xl 2xl:max-w-6xl",
  // Dashboards fill the viewport like the landing page (see the frame
  // utility in globals.css); focused one-task screens stay narrow.
  xl: "max-w-[160rem]",
};

export function Container({
  width = "md",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[clamp(1.25rem,4.5vw,7rem)]",
        WIDTHS[width],
        className,
      )}
      {...props}
    />
  );
}
