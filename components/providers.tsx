"use client";

import { useEffect, type ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";
import { MAX_SESSION, MIN_SESSION, useAppStore } from "@/lib/store/app-store";

export { MIN_SESSION, MAX_SESSION };

/**
 * Settings + store wiring. State now lives in the persisted Zustand store
 * (`lib/store/app-store.ts`, M6); these are thin, stable seams so existing
 * consumers don't change.
 */

/** Rough minutes for a given card count (~35s/card), for friendly labels. */
export function estimateMinutes(cards: number): number {
  return Math.max(1, Math.round((cards * 35) / 60));
}

interface Settings {
  sessionSize: number;
  identity: string;
  showTransliteration: boolean;
  setSessionSize: (n: number) => void;
  setIdentity: (s: string) => void;
  setShowTransliteration: (b: boolean) => void;
}

/** Settings slice of the persisted store (back-compat with the old context). */
export function useSettings(): Settings {
  return useAppStore(
    useShallow((s) => ({
      sessionSize: s.sessionSize,
      identity: s.identity,
      showTransliteration: s.showTransliteration,
      setSessionSize: s.setSessionSize,
      setIdentity: s.setIdentity,
      setShowTransliteration: s.setShowTransliteration,
    })),
  );
}

/** True once the persisted store has rehydrated from localStorage on the client. */
export function useHasHydrated(): boolean {
  return useAppStore((s) => s._hasHydrated);
}

/**
 * Rehydrate the persisted store after mount. `skipHydration` keeps the server
 * render and first client render in sync (no hydration mismatch); this triggers
 * the real load once we're on the client. Renders its children unchanged.
 */
export function StoreHydrator({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useAppStore.persist.rehydrate();
  }, []);
  return <>{children}</>;
}

/** @deprecated kept so existing imports/layout don't break; state is in the store. */
export function SettingsProvider({ children }: { children: ReactNode }) {
  return <StoreHydrator>{children}</StoreHydrator>;
}
