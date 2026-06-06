/**
 * Core domain types for the review engine.
 *
 * This module is framework-agnostic: it must never import from React, Next.js,
 * or any UI/DOM library. Everything here is reusable by a future mobile (Expo)
 * UI layer untouched.
 */

/** The three learning domains the app interleaves in a session. */
export type Domain = "sarf" | "nahw" | "vocab";

/** A micro worked-example shown before a lesson's first practice (teach step). */
export interface TeachContent {
  /** Plain-language explanation, kept short (not a textbook page). */
  body: string;
  /** A single worked example (Arabic + gloss). */
  example?: string;
}

/**
 * One concept inside a lesson: a small teach chunk immediately followed by the
 * cards that practise *that* chunk. Lessons interleave teaching and retrieval
 * this way — teach a little, test a little (D27, segmenting + testing effect) —
 * rather than one big lesson then all the questions.
 */
export interface LessonSegment {
  teach: TeachContent;
  /** Cards practising this concept, in order. */
  cardIds: string[];
}

/** An ordered lesson: a sequence of teach→practice concept segments. */
export interface Lesson {
  id: string;
  title: string;
  /** Concept segments, in order (each: a teach chunk + its practice cards). */
  segments: LessonSegment[];
}

/** Every card id a lesson practises, across its segments, in order. */
export function lessonCardIds(lesson: Lesson): string[] {
  return lesson.segments.flatMap((s) => s.cardIds);
}

/**
 * A macro-stage on the learning path — coarser than a {@link Lesson}, at the
 * grain of the verified Ṣarf chronology (D21). These are the ~8 nodes the
 * progression tree walks (D22). A stage groups the lessons that realise it;
 * not-yet-authored stages carry an empty `lessonIds` and surface as the
 * "ahead"/"horizon" nodes.
 */
export interface CurriculumStage {
  id: string;
  /** Short node title, e.g. "The māḍī". */
  title: string;
  /** One-line "what you'll be able to do" — the curiosity hook for revealed nodes. */
  outcome: string;
  /** Lessons that make up this stage, in order. Empty = not yet authored. */
  lessonIds: string[];
}

/** The learner's self-graded recall outcome, mapped to FSRS ratings. */
export type Grade = "again" | "hard" | "good" | "easy";

/**
 * How a card is presented for active recall. The learner produces/picks a real
 * answer so grading is objective (D12):
 *  - "select" — tap one of {@link Card.choices} (fast; recognition)
 *  - "build"  — tap {@link Card.tiles} (+ distractors) to assemble the answer
 *               (production-level recall, no Arabic keyboard needed)
 *  - "typed"  — type the answer
 *  - "match"  — connect each left item to its right item ({@link Card.pairs});
 *               the lowest-barrier recognition format (D16, onboarding)
 *  - "order"  — arrange {@link Card.sequence} units (words/forms) into the right
 *               order; good for syntax and paradigm sequences (D16)
 *  - "flip"   — recall mentally, then reveal (fallback)
 * More formats (cloze, listen) arrive in Phase 2 (MOH-44). The review UI
 * switches on this field, so adding a format doesn't touch existing cards.
 */
export type CardFormat =
  | "flip"
  | "typed"
  | "select"
  | "build"
  | "match"
  | "order";

/** One pair the learner connects in a "match" card. */
export interface MatchPair {
  /** Cue side (e.g. a root); stays in authored order as the column of prompts. */
  left: string;
  /** The item that correctly pairs with {@link left} (e.g. its derived form). */
  right: string;
}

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
  /** Romanized transliteration of the answer (reading/pronunciation aid). */
  transliteration?: string;
  /** Vocab/grammar context — example sentence, never an isolated word. */
  example?: string;
  /** Short post-answer hint ("why" this is the answer). */
  note?: string;
  /** Badge label for the card (e.g. "Ṣarf · conjugate"); falls back to domain. */
  label?: string;
  /** Grouping key for interleaving within a session; falls back to domain. */
  interleaveKey?: string;
  /** Glossary term ids relevant to this card (tap-to-define chips). */
  terms?: string[];
  /** Tags for clustering (root, wazn/pattern, topic). */
  tags?: string[];
  /** How to present it for recall. Defaults to "flip" when unset. */
  format?: CardFormat;
  /** "select" format: the answer options (must include the correct `answer`). */
  choices?: string[];
  /** "build" format: the correct answer split into ordered tiles. */
  tiles?: string[];
  /** "build" format: extra wrong tiles mixed into the tile bank. */
  distractorTiles?: string[];
  /** "match" format: the pairs to connect (left↔right). */
  pairs?: MatchPair[];
  /** "order" format: the units (words/forms) in their correct order. */
  sequence?: string[];
}
