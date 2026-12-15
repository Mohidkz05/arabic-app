"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** Drawn icons in one stroke weight (24px grid, 1.75 stroke). */
function Icon({ name }: { name: "today" | "progress" | "settings" }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "square" as const,
    "aria-hidden": true,
  };
  if (name === "today")
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </svg>
    );
  if (name === "progress")
    return (
      <svg {...common}>
        <path d="M5 20V13M12 20V8M19 20V4" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <rect x="14" y="5" width="4" height="4" />
      <rect x="8" y="15" width="4" height="4" />
    </svg>
  );
}

const TABS = [
  { href: "/today", label: "Today", icon: "today" },
  { href: "/progress", label: "Progress", icon: "progress" },
  { href: "/settings", label: "Settings", icon: "settings" },
] as const;

/**
 * Persistent bottom nav (thumb-reachable). Guarantees ≤2 taps to anywhere
 * (MOH-55, D11). Hidden during a review session so the micro-session stays
 * focused (UI spec R5), and on the public landing page ("/"), which is a
 * single-goal page with its own call to action.
 */
export function BottomNav() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/review")) return null;

  return (
    <nav
      aria-label="Main"
      className="border-ink bg-surface fixed inset-x-0 bottom-0 z-10 border-t-2"
    >
      <ul className="mx-auto flex max-w-md">
        {TABS.map(({ href, label, icon }) => {
          const active = pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold tracking-wide uppercase",
                  active ? "text-primary" : "text-muted hover:text-ink",
                )}
              >
                <Icon name={icon} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
