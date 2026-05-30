/**
 * FSRS scheduling engine wrapper.
 *
 * We do NOT hand-roll spaced-repetition math — we delegate to `ts-fsrs`
 * (the modern successor to Anki's SM-2). This module is the single seam
 * between our domain and the library, so the rest of the app speaks our
 * vocabulary ({@link Grade}) and never imports `ts-fsrs` directly.
 *
 * Framework-agnostic: no React/Next/DOM imports.
 */
import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  type Card as FsrsCard,
  type FSRS,
  type Grade as FsrsGrade,
} from "ts-fsrs";
import type { Grade } from "./types";

/**
 * Per-learner, per-card memory state: the forgetting curve (stability,
 * difficulty, due date, review history) for one item. This is what gets
 * persisted — locally in Phase 0, in the `reviews` table once Supabase lands.
 */
export type ReviewState = FsrsCard;

const GRADE_TO_RATING: Record<Grade, FsrsGrade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

// FSRS default parameters are well-validated; we tune later once we have real
// review data. Fuzz spreads due dates slightly so reviews don't clump.
const scheduler: FSRS = fsrs(generatorParameters({ enable_fuzz: true }));

/** Fresh memory state for a brand-new, never-reviewed card. */
export function newReviewState(now: Date = new Date()): ReviewState {
  return createEmptyCard(now);
}

/**
 * Apply a self-graded recall outcome and return the updated memory state,
 * including the next due date computed by FSRS.
 */
export function reviewCard(
  state: ReviewState,
  grade: Grade,
  now: Date = new Date(),
): ReviewState {
  const { card } = scheduler.next(state, now, GRADE_TO_RATING[grade]);
  return card;
}

/** True when the card is due for review at `now`. */
export function isDue(state: ReviewState, now: Date = new Date()): boolean {
  return state.due.getTime() <= now.getTime();
}
