/**
 * Progression-tree logic (D22 / MOH-69) — pure and framework-agnostic.
 *
 * Turns the ordered macro-stages + each stage's per-item mastery into a
 * read-only path view with three zones — **reveal-near, fog-far**:
 *
 *  - **behind** — stages you've been through. Shown, *coloured by mastery*
 *    (new/learning/solid) as competence feedback — never a score (D8/D14).
 *  - **current** — the stage you're on now (title + the outcome you're after).
 *  - **next** — the next 2 stages, *named* with their one-line outcome: the
 *    deliberate, moderate curiosity gap (Loewenstein) and Zeigarnik open loop.
 *  - **horizon** — everything beyond: a fogged silhouette with **no title, no
 *    outcome, no count** (the gap stays moderate, not overwhelming).
 *
 * The hard-nos (D22) are enforced structurally here, not just in the UI: horizon
 * nodes carry no title/outcome, and there is no global %, no "N to go", no locks.
 *
 * "Done/behind" is driven by **completion** (you've worked every item at least
 * once); the node's **colour** is driven by **mastery** — so a freshly-completed
 * stage reads "learning" and ripens to "solid" over real spaced review. This
 * reads in-memory mastery, so it works before persistence (M6).
 */
import type { MasteryState } from "./fsrs";

/** How many stages past the current one are revealed (D22: "reveal 2 ahead"). */
export const REVEAL_AHEAD = 2;

/** A stage as the progression logic sees it: ordered, with its items' mastery. */
export interface StageProgress {
  id: string;
  title: string;
  /** Learner-facing "what you'll be able to do". */
  outcome: string;
  /** Mastery of each authored item in the stage; empty if not yet authored. */
  itemMastery: MasteryState[];
}

/** Where a stage sits relative to the learner's current position. */
export type StageZone = "behind" | "current" | "next" | "horizon";

/** A stage's mastery roll-up, for node colour (D22). */
export type NodeMastery = "empty" | "new" | "learning" | "solid";

/** A node in the rendered path. Fields are omitted when the zone hides them. */
export interface ProgressionNode {
  id: string;
  zone: StageZone;
  /** Roll-up colour. "empty" for unauthored stages. */
  mastery: NodeMastery;
  /** Hidden (undefined) for horizon nodes — they are fogged silhouettes. */
  title?: string;
  /** Shown only for current/next nodes — the curiosity hook. */
  outcome?: string;
}

/** A mastery tier counts as "solid" once the item is durably retained. */
function isSolid(m: MasteryState): boolean {
  return m === "familiar" || m === "known" || m === "mastered";
}

/** An item is "started" once it's been reviewed at least once (no longer new). */
function isStarted(m: MasteryState): boolean {
  return m !== "new";
}

/** Roll a stage's per-item mastery up into a single node colour. */
function rollUp(itemMastery: readonly MasteryState[]): NodeMastery {
  if (itemMastery.length === 0) return "empty";
  if (itemMastery.every(isSolid)) return "solid";
  if (itemMastery.every((m) => !isStarted(m))) return "new";
  return "learning";
}

/**
 * A stage is "complete" (you've been through it) once it has items and every one
 * has been started. Unauthored stages (no items) can't be complete — they are
 * what's still ahead.
 */
function isComplete(s: StageProgress): boolean {
  return s.itemMastery.length > 0 && s.itemMastery.every(isStarted);
}

/**
 * Build the read-only path view. `stages` must be in learning order. The current
 * stage is the first not-yet-complete one; everything before it is behind, the
 * next {@link REVEAL_AHEAD} are revealed, and the rest are fogged.
 */
export function buildProgression(
  stages: readonly StageProgress[],
): ProgressionNode[] {
  const firstIncomplete = stages.findIndex((s) => !isComplete(s));
  // All complete → the learner is at the very end of the authored path.
  const current = firstIncomplete === -1 ? stages.length : firstIncomplete;

  return stages.map((s, i) => {
    const zone: StageZone =
      i < current
        ? "behind"
        : i === current
          ? "current"
          : i <= current + REVEAL_AHEAD
            ? "next"
            : "horizon";

    const node: ProgressionNode = {
      id: s.id,
      zone,
      mastery: rollUp(s.itemMastery),
    };
    if (zone !== "horizon") node.title = s.title;
    if (zone === "current" || zone === "next") node.outcome = s.outcome;
    return node;
  });
}
