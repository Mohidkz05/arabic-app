"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const TABS = [
  { href: "/", label: "Today", icon: "◎" },
  { href: "/progress", label: "Progress", icon: "▤" },
  { href: "/settings", label: "Settings", icon: "⚙" },
];

/**
 * Persistent bottom nav (thumb-reachable). Guarantees ≤2 taps to anywhere
 * (MOH-55, D11). Hidden during a review session so the micro-session stays
 * focused (UI spec R5) — /review provides its own subtle exit.
 */
export function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/review")) return null;

  return (
    <nav className="border-border bg-surface fixed inset-x-0 bottom-0 z-10 border-t">
      <ul className="mx-auto flex max-w-md">
        {TABS.map(({ href, label, icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium",
                  active ? "text-primary" : "text-muted",
                )}
              >
                <span className="text-lg leading-none" aria-hidden>
                  {icon}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
