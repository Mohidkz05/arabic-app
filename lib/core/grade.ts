/**
 * Answer grading — the single, framework-free rule for "is this answer correct?".
 * Kept in core (not the UI) so it's testable and reusable by a future mobile UI.
 * Arabic-aware normalization (tashkīl tolerance, alef variants, tatweel) can grow
 * here later without touching any component.
 */
import type { Card } from "./types";

/** Normalize an answer string before comparison. */
export function normalizeAnswer(s: string): string {
  return s.trim();
}

/** Objective correctness check for a produced/selected answer. */
export function isAnswerCorrect(card: Card, given: string): boolean {
  return normalizeAnswer(given) === normalizeAnswer(card.answer);
}
