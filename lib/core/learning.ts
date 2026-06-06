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
import type { Card, Lesson, TeachContent } from "./types";
import type { ReviewItem } from "./session";
import { buildSession } from "./session";

export type SessionStep =
  | {
      kind: "teach";
      /** The lesson this concept belongs to (shown for context). */
      title: string;
      /** The concept chunk to teach before its practice cards. */
      teach: TeachContent;
      /** True for a lesson's first segment ("New lesson" vs a continuing concept). */
      lessonStart: boolean;
    }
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
    let shownInLesson = false;

    for (const segment of lesson.segments) {
      if (budget <= 0) break;

      const items = segment.cardIds
        .map((id) => itemsById.get(id))
        .filter((it): it is ReviewItem => it !== undefined)
        .slice(0, budget);
      if (items.length === 0) continue;

      // Teach the concept first only when it's introducing something new.
      if (items.some(isNew)) {
        steps.push({
          kind: "teach",
          title: lesson.title,
          teach: segment.teach,
          lessonStart: !shownInLesson,
        });
      }
      for (const item of items) steps.push({ kind: "card", item });
      budget -= items.length;
      shownInLesson = true;
    }
  }

  return steps;
}

/** Number of card (practice) steps in a composed session. */
export function cardStepCount(steps: readonly SessionStep[]): number {
  return steps.reduce((n, s) => (s.kind === "card" ? n + 1 : n), 0);
}

export interface DailyOptions extends LearningOptions {
  /** "Now" — defaults to current time. Injectable for tests. */
  now?: Date;
  /** Interleave key for due reviews; defaults to the card's domain. */
  keyOf?: (card: Card) => string;
}

/**
 * Compose a real daily session once progress persists (M6): **due spaced
 * reviews first, then new material**, sharing one budget.
 *
 * - *Due reviews* are already-started cards (reps > 0) whose memory is due now —
 *   picked most-at-risk-first and interleaved by {@link buildSession}.
 * - *New material* fills the remaining budget via {@link buildLearningSession}
 *   over never-seen cards (reps === 0), so it stays teach-first and
 *   lesson-blocked. (A brand-new card is also technically "due", which is why
 *   the two paths are split on `reps` to avoid double-counting.)
 *
 * Reviews lead because clearing at-risk memories is the priority; new material
 * is introduced only with whatever budget remains. Pure and framework-agnostic.
 */
export function composeDailySession(
  lessons: readonly Lesson[],
  itemsById: ReadonlyMap<string, ReviewItem>,
  options: DailyOptions = {},
): SessionStep[] {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const now = options.now ?? new Date();

  const all = [...itemsById.values()];
  const started = all.filter((it) => it.state.reps > 0);
  const dueItems = buildSession(started, {
    now,
    limit,
    keyOf: options.keyOf,
  });
  const dueSteps: SessionStep[] = dueItems.map((item) => ({
    kind: "card",
    item,
  }));

  const remaining = limit - dueSteps.length;
  if (remaining <= 0) return dueSteps;

  const newItems = new Map(
    [...itemsById].filter(([, it]) => it.state.reps === 0),
  );
  const newSteps = buildLearningSession(lessons, newItems, {
    limit: remaining,
  });

  return [...dueSteps, ...newSteps];
}
