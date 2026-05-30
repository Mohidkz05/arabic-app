import { describe, expect, it } from "vitest";
import { isDue, newReviewState, reviewCard } from "./fsrs";

describe("fsrs engine", () => {
  it("a new card is due immediately", () => {
    const now = new Date("2026-01-01T00:00:00Z");
    expect(isDue(newReviewState(now), now)).toBe(true);
  });

  it("a successful 'good' review pushes the due date into the future", () => {
    const now = new Date("2026-01-01T00:00:00Z");
    const state = newReviewState(now);
    const reviewed = reviewCard(state, "good", now);
    expect(reviewed.due.getTime()).toBeGreaterThan(now.getTime());
    expect(isDue(reviewed, now)).toBe(false);
  });

  it("'easy' schedules further out than 'again'", () => {
    const now = new Date("2026-01-01T00:00:00Z");
    const fresh = newReviewState(now);
    const easy = reviewCard(fresh, "easy", now);
    const again = reviewCard(fresh, "again", now);
    expect(easy.due.getTime()).toBeGreaterThan(again.due.getTime());
  });

  it("repeated successful reviews lengthen the interval (memory durability)", () => {
    // Drive the card through several 'good' reviews, each at its due time,
    // simulating a learner who keeps recalling it. The forgetting curve should
    // flatten: later intervals are longer than the first, and stability grows.
    let now = new Date("2026-01-01T00:00:00Z");
    let state = newReviewState(now);

    state = reviewCard(state, "good", now);
    const firstStability = state.stability;
    const firstInterval = state.scheduled_days;

    for (let i = 0; i < 5; i++) {
      now = new Date(state.due.getTime());
      state = reviewCard(state, "good", now);
    }

    expect(state.stability).toBeGreaterThan(firstStability);
    expect(state.scheduled_days).toBeGreaterThan(firstInterval);
    expect(state.reps).toBe(6);
  });
});
