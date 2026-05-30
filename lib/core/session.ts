/**
 * Session builder — assembles the daily review queue.
 *
 * It answers "what should I study right now?": take the cards whose memory is
 * due (or overdue), prioritise the most at-risk, cap the queue so it stays a
 * manageable session, then interleave so types don't clump.
 *
 * Framework-agnostic, pure — no React/Next/DOM imports.
 */
import type { Card } from "./types";
import type { ReviewState } from "./fsrs";
import { isDue } from "./fsrs";
import { interleave } from "./interleave";

/** A card paired with the learner's memory state for it. */
export interface ReviewItem {
  card: Card;
  state: ReviewState;
}

export interface SessionOptions {
  /** "Now" — defaults to the current time. Injectable for tests. */
  now?: Date;
  /** Maximum cards in a session (keeps it a Minimum-Viable-friendly size). */
  limit?: number;
  /** Max consecutive cards sharing the interleave key. Default 1 (alternate). */
  maxConsecutiveSameType?: number;
  /**
   * Key used for interleaving. Defaults to the card's domain. In Phase 1
   * (Ṣarf-only) the caller passes a finer key (e.g. the Ṣarf skill) so the
   * queue still mixes meaningfully within the single domain.
   */
  keyOf?: (card: Card) => string;
}

const DEFAULT_LIMIT = 20;

/**
 * Build today's review queue from all known items.
 *
 * @returns the due items, capped and interleaved, ready to present in order.
 */
export function buildSession(
  items: readonly ReviewItem[],
  options: SessionOptions = {},
): ReviewItem[] {
  const now = options.now ?? new Date();
  const limit = options.limit ?? DEFAULT_LIMIT;
  const maxRun = options.maxConsecutiveSameType ?? 1;
  const keyOf = options.keyOf ?? ((card: Card) => card.domain);

  const due = items
    .filter((item) => isDue(item.state, now))
    // Most overdue first, so the memories most at risk are reviewed within the cap.
    .sort((a, b) => a.state.due.getTime() - b.state.due.getTime())
    .slice(0, limit);

  return interleave(due, (item) => keyOf(item.card), maxRun);
}

/** How many items are due right now (for dashboard counts). */
export function dueCount(
  items: readonly ReviewItem[],
  now: Date = new Date(),
): number {
  return items.reduce((n, item) => (isDue(item.state, now) ? n + 1 : n), 0);
}
