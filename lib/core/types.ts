/**
 * Core domain types for the review engine.
 *
 * This module is framework-agnostic: it must never import from React, Next.js,
 * or any UI/DOM library. Everything here is reusable by a future mobile (Expo)
 * UI layer untouched.
 */

/** The three learning domains the app interleaves in a session. */
export type Domain = "sarf" | "nahw" | "vocab";

/** The learner's self-graded recall outcome, mapped to FSRS ratings. */
export type Grade = "again" | "hard" | "good" | "easy";

/**
 * How a card is presented for active recall. Phase 1 ships "flip" (recall
 * mentally, then reveal) and "typed" (produce the answer in an input). More
 * formats — cloze, tap-to-parse, listen — arrive in Phase 2 (MOH-44). The
 * review UI switches on this field, so adding a format doesn't touch existing
 * cards.
 */
export type CardFormat = "flip" | "typed";

/**
 * A reviewable item's content, independent of any learner's memory state.
 * (The per-learner forgetting-curve state lives in {@link ReviewState}.)
 */
export interface Card {
  id: string;
  domain: Domain;
  /** Shown to the learner first; they produce the answer before revealing. */
  prompt: string;
  /** The expected answer, revealed for self-grading. */
  answer: string;
  /** Vocab/grammar context — example sentence, never an isolated word. */
  example?: string;
  /** Tags for clustering (root, wazn/pattern, topic). */
  tags?: string[];
  /** How to present it for recall. Defaults to "flip" when unset. */
  format?: CardFormat;
}
