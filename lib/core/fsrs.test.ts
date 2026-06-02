import { describe, expect, it } from "vitest";
import { isDue, masteryState, newReviewState, reviewCard } from "./fsrs";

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

describe("masteryState", () => {
  const now = new Date("2026-01-01T00:00:00Z");

  it("a brand-new, never-reviewed card is 'new'", () => {
    expect(masteryState(newReviewState(now))).toBe("new");
  });

  it("a just-reviewed card is no longer 'new'", () => {
    const reviewed = reviewCard(newReviewState(now), "good", now);
    expect(masteryState(reviewed)).not.toBe("new");
  });

  it("a card that keeps being recalled climbs the mastery tiers", () => {
    // Drive many successful reviews so stability grows well past the thresholds.
    let clock = now;
    let state = reviewCard(newReviewState(clock), "good", clock);
    const early = masteryState(state);

    for (let i = 0; i < 12; i++) {
      clock = new Date(state.due.getTime());
      state = reviewCard(state, "good", clock);
    }

    const order: Record<string, number> = {
      new: 0,
      learning: 1,
      familiar: 2,
      known: 3,
      mastered: 4,
    };
    // A long history of recall should land at a higher tier than the first rep.
    expect(order[masteryState(state)]).toBeGreaterThan(order[early]);
    expect(state.stability).toBeGreaterThanOrEqual(60);
    expect(masteryState(state)).toBe("mastered");
  });

  it("a lapse drops a card back to 'learning' (relearning)", () => {
    // Build some stability, then fail it well after it was due.
    let clock = now;
    let state = reviewCard(newReviewState(clock), "good", clock);
    for (let i = 0; i < 4; i++) {
      clock = new Date(state.due.getTime());
      state = reviewCard(state, "good", clock);
    }
    clock = new Date(state.due.getTime());
    const lapsed = reviewCard(state, "again", clock);
    expect(lapsed.lapses).toBeGreaterThan(0);
    expect(masteryState(lapsed)).toBe("learning");
  });
});
