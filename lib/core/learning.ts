/**
 * Learning-session composition — the "teacher" that decides what you see (D19).
 *
 * Walks the lessons in fixed order and produces a sequence of steps: each lesson
 * is introduced by a teach step (when it has new material), then its cards. The
 * learner never picks a mode or chapter — the system advances the path.
 *
 * New material is **blocked by lesson** (coherent first exposure). Spaced reviews
 * of already-learned cards are interleaved separately (see `interleave`/`session`)
 * and folded in once we persist progress (M6). Framework-agnostic, pure.
 */
import type { Lesson } from "./types";
import type { ReviewItem } from "./session";

export type SessionStep =
  | { kind: "teach"; lesson: Lesson }
  | { kind: "card"; item: ReviewItem };

export interface LearningOptions {
  /** Max cards in the session (teach steps don't count). */
  limit?: number;
}

const DEFAULT_LIMIT = 20;

/** True when the learner has never reviewed this item (a new card). */
function isNew(item: ReviewItem): boolean {
  return item.state.reps === 0;
}

/**
 * Build the ordered teach→practice steps for a session.
 *
 * @param lessons    ordered lesson path
 * @param itemsById  card id → review item (card + memory state)
 * @param options    session budget
 */
export function buildLearningSession(
  lessons: readonly Lesson[],
  itemsById: ReadonlyMap<string, ReviewItem>,
  options: LearningOptions = {},
): SessionStep[] {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const steps: SessionStep[] = [];
  let budget = limit;

  for (const lesson of lessons) {
    if (budget <= 0) break;

    const items = lesson.cardIds
      .map((id) => itemsById.get(id))
      .filter((it): it is ReviewItem => it !== undefined)
      .slice(0, budget);
    if (items.length === 0) continue;

    // Teach first only when this lesson is introducing something new.
    if (items.some(isNew)) steps.push({ kind: "teach", lesson });
    for (const item of items) steps.push({ kind: "card", item });
    budget -= items.length;
  }

  return steps;
}

/** Number of card (practice) steps in a composed session. */
export function cardStepCount(steps: readonly SessionStep[]): number {
  return steps.reduce((n, s) => (s.kind === "card" ? n + 1 : n), 0);
}
