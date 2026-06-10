"use client";

/**
 * The persisted app store (M6, MOH-31). One Zustand store, one localStorage key,
 * holding everything that must survive a reload:
 *
 *  - **settings** — session budget, identity, transliteration toggle
 *  - **reviewStates** — the FSRS memory state per card (the forgetting curve)
 *  - **studiedDays** — ISO dates a session was completed (behaviour, not a score)
 *
 * Zustand + `persist` is the industry-standard pattern for client persistence in
 * the Next.js App Router; it handles serialization, versioned migration, and —
 * critically — the SSR hydration mismatch. We persist with `skipHydration` and
 * rehydrate after mount (see `StoreHydrator`), so the server render and the first
 * client render agree, then real data flows in once `_hasHydrated` flips.
 *
 * FSRS state carries `Date` fields (`due`, `last_review`); the custom JSON
 * reviver rebuilds them on load (Date → ISO on save is automatic via toJSON).
 *
 * Supabase sync is Phase 2 (D23/D3); this layer is local-only by design.
 */
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  masteryState,
  newReviewState,
  reviewCard,
  type MasteryState,
  type ReviewState,
} from "@/lib/core/fsrs";
import type { Grade } from "@/lib/core/types";

export const MIN_SESSION = 4;
export const MAX_SESSION = 30;
const DEFAULT_SESSION = 8; // ~5 minutes

/** ISO date (yyyy-mm-dd) in local time — the key for a studied day. */
export function isoDay(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

interface AppState {
  // — settings —
  sessionSize: number;
  identity: string;
  showTransliteration: boolean;
  setSessionSize: (n: number) => void;
  setIdentity: (s: string) => void;
  setShowTransliteration: (b: boolean) => void;

  /** Whether the first-run beat has been completed (MOH-35). */
  onboarded: boolean;
  setOnboarded: (v: boolean) => void;

  // — progress —
  /** card id → FSRS memory state. Absent = never reviewed (new). */
  reviewStates: Record<string, ReviewState>;
  /** ISO days a session was completed. */
  studiedDays: string[];

  /** Apply a graded recall outcome to a card and persist the new memory state. */
  gradeCard: (cardId: string, grade: Grade, now?: Date) => void;
  /** Record that the learner studied today (idempotent per day). */
  markStudiedToday: (now?: Date) => void;
  /** Wipe all progress (settings kept). The Settings escape hatch. */
  resetProgress: () => void;

  // — hydration —
  _hasHydrated: boolean;
  _setHasHydrated: (v: boolean) => void;
}

/** Rebuild Date fields stripped to ISO strings by JSON serialization. */
const dateReviver = (key: string, value: unknown): unknown =>
  (key === "due" || key === "last_review") && typeof value === "string"
    ? new Date(value)
    : value;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      sessionSize: DEFAULT_SESSION,
      identity: "I study Arabic every day.",
      // Default on — helps beginners read/pronounce; fades as they gain confidence.
      showTransliteration: true,
      setSessionSize: (n) =>
        set({ sessionSize: Math.min(MAX_SESSION, Math.max(MIN_SESSION, n)) }),
      setIdentity: (identity) => set({ identity }),
      setShowTransliteration: (showTransliteration) =>
        set({ showTransliteration }),

      onboarded: false,
      setOnboarded: (onboarded) => set({ onboarded }),

      reviewStates: {},
      studiedDays: [],

      gradeCard: (cardId, grade, now = new Date()) => {
        const prev = get().reviewStates[cardId] ?? newReviewState(now);
        const next = reviewCard(prev, grade, now);
        set((s) => ({ reviewStates: { ...s.reviewStates, [cardId]: next } }));
      },

      markStudiedToday: (now = new Date()) => {
        const day = isoDay(now);
        set((s) =>
          s.studiedDays.includes(day)
            ? s
            : { studiedDays: [...s.studiedDays, day] },
        );
      },

      resetProgress: () => set({ reviewStates: {}, studiedDays: [] }),

      _hasHydrated: false,
      _setHasHydrated: (v) => set({ _hasHydrated: v }),
    }),
    {
      name: "arabic-app",
      version: 1,
      skipHydration: true,
      storage: createJSONStorage(() => localStorage, { reviver: dateReviver }),
      // Only persist real data — never the hydration flag or action functions.
      partialize: (s) => ({
        sessionSize: s.sessionSize,
        identity: s.identity,
        showTransliteration: s.showTransliteration,
        onboarded: s.onboarded,
        reviewStates: s.reviewStates,
        studiedDays: s.studiedDays,
      }),
      onRehydrateStorage: () => (state) => state?._setHasHydrated(true),
    },
  ),
);

/** Mastery tier for one card from persisted state ("new" if never reviewed). */
export function cardMastery(
  reviewStates: Record<string, ReviewState>,
  cardId: string,
): MasteryState {
  const s = reviewStates[cardId];
  return s ? masteryState(s) : "new";
}

/** Mastery for many cards, as the map the progression tree consumes. */
export function masteryMap(
  reviewStates: Record<string, ReviewState>,
  cardIds: Iterable<string>,
): Map<string, MasteryState> {
  const out = new Map<string, MasteryState>();
  for (const id of cardIds) out.set(id, cardMastery(reviewStates, id));
  return out;
}
