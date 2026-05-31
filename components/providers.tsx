"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * App settings. In-memory for Phase 1 (resets on reload); Milestone 5 (MOH-31)
 * swaps the state for a local-storage-backed store without changing consumers.
 */
interface Settings {
  /** Session budget as a card count (the Minimum Viable Session, MOH-47). */
  sessionSize: number;
  /** Identity statement (identity-based habits). */
  identity: string;
  /** Show romanized transliteration of Arabic as a reading aid (D18). */
  showTransliteration: boolean;
  setSessionSize: (n: number) => void;
  setIdentity: (s: string) => void;
  setShowTransliteration: (b: boolean) => void;
}

/** Rough minutes for a given card count (~35s/card), for friendly labels. */
export function estimateMinutes(cards: number): number {
  return Math.max(1, Math.round((cards * 35) / 60));
}

export const MIN_SESSION = 4;
export const MAX_SESSION = 30;
const DEFAULT_SESSION = 8; // ~5 minutes

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [sessionSize, setSessionSize] = useState(DEFAULT_SESSION);
  const [identity, setIdentity] = useState("I study Arabic every day.");
  // Default on — helps absolute beginners read/pronounce; they can switch it off
  // as they gain confidence (scaffolding that fades).
  const [showTransliteration, setShowTransliteration] = useState(true);

  return (
    <SettingsContext.Provider
      value={{
        sessionSize,
        identity,
        showTransliteration,
        setSessionSize,
        setIdentity,
        setShowTransliteration,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): Settings {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
