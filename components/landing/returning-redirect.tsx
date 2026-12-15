"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHasHydrated } from "@/components/providers";
import { useAppStore } from "@/lib/store/app-store";

/**
 * "/" is the public landing page. A learner who has already started goes
 * straight to their Today screen instead.
 */
export function ReturningRedirect() {
  const hydrated = useHasHydrated();
  const onboarded = useAppStore((s) => s.onboarded);
  const router = useRouter();

  useEffect(() => {
    if (hydrated && onboarded) router.replace("/today");
  }, [hydrated, onboarded, router]);

  return null;
}
