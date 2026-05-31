import { describe, expect, it } from "vitest";
import { buildLearningSession, cardStepCount } from "./learning";
import { newReviewState } from "./fsrs";
import type { ReviewItem } from "./session";
import type { Card, Lesson } from "./types";

function item(id: string, reps = 0): ReviewItem {
  const card: Card = { id, domain: "sarf", prompt: "p", answer: "a" };
  return { card, state: { ...newReviewState(new Date("2026-01-01")), reps } };
}

const lessons: Lesson[] = [
  { id: "L1", title: "L1", teach: { body: "b1" }, cardIds: ["a", "b"] },
  { id: "L2", title: "L2", teach: { body: "b2" }, cardIds: ["c"] },
];

const mapOf = (...items: ReviewItem[]) =>
  new Map(items.map((i) => [i.card.id, i]));

/** Compact step labels for assertions. */
const labels = (steps: ReturnType<typeof buildLearningSession>) =>
  steps.map((s) =>
    s.kind === "teach" ? `teach:${s.lesson.id}` : `card:${s.item.card.id}`,
  );

describe("buildLearningSession", () => {
  it("introduces each lesson with a teach step, then its cards, in order", () => {
    const steps = buildLearningSession(
      lessons,
      mapOf(item("a"), item("b"), item("c")),
    );
    expect(labels(steps)).toEqual([
      "teach:L1",
      "card:a",
      "card:b",
      "teach:L2",
      "card:c",
    ]);
  });

  it("caps cards at the budget (teach steps are free)", () => {
    const steps = buildLearningSession(
      lessons,
      mapOf(item("a"), item("b"), item("c")),
      { limit: 2 },
    );
    expect(cardStepCount(steps)).toBe(2);
    expect(labels(steps)).toEqual(["teach:L1", "card:a", "card:b"]);
  });

  it("skips lessons whose cards aren't present", () => {
    const steps = buildLearningSession(lessons, mapOf(item("c")));
    expect(labels(steps)).toEqual(["teach:L2", "card:c"]);
  });

  it("omits the teach step when a lesson has no new cards", () => {
    const steps = buildLearningSession(
      lessons,
      mapOf(item("a", 3), item("b", 5), item("c")),
    );
    expect(labels(steps)).toEqual(["card:a", "card:b", "teach:L2", "card:c"]);
  });
});
