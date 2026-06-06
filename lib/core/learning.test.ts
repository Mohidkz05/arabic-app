import { describe, expect, it } from "vitest";
import {
  buildLearningSession,
  cardStepCount,
  composeDailySession,
} from "./learning";
import { newReviewState } from "./fsrs";
import type { ReviewItem } from "./session";
import type { Card, Lesson } from "./types";

function item(id: string, reps = 0): ReviewItem {
  const card: Card = { id, domain: "sarf", prompt: "p", answer: "a" };
  return { card, state: { ...newReviewState(new Date("2026-01-01")), reps } };
}

/** A started (reps>0) card with an explicit due date — a spaced review. */
function startedItem(id: string, due: string, reps = 2): ReviewItem {
  const card: Card = { id, domain: "sarf", prompt: "p", answer: "a" };
  return {
    card,
    state: {
      ...newReviewState(new Date("2026-01-01")),
      reps,
      due: new Date(due),
    },
  };
}

const lessons: Lesson[] = [
  {
    id: "L1",
    title: "L1",
    segments: [{ teach: { body: "b1" }, cardIds: ["a", "b"] }],
  },
  {
    id: "L2",
    title: "L2",
    segments: [{ teach: { body: "b2" }, cardIds: ["c"] }],
  },
];

const mapOf = (...items: ReviewItem[]) =>
  new Map(items.map((i) => [i.card.id, i]));

/** Compact step labels for assertions (teach labelled by its lesson title). */
const labels = (steps: ReturnType<typeof buildLearningSession>) =>
  steps.map((s) =>
    s.kind === "teach" ? `teach:${s.title}` : `card:${s.item.card.id}`,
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

  it("interleaves a teach chunk before each concept segment (teach→test→teach)", () => {
    const twoSegment: Lesson[] = [
      {
        id: "L1",
        title: "L1",
        segments: [
          { teach: { body: "concept 1" }, cardIds: ["a"] },
          { teach: { body: "concept 2" }, cardIds: ["b", "c"] },
        ],
      },
    ];
    const steps = buildLearningSession(
      twoSegment,
      mapOf(item("a"), item("b"), item("c")),
    );
    expect(labels(steps)).toEqual([
      "teach:L1",
      "card:a",
      "teach:L1",
      "card:b",
      "card:c",
    ]);
    // First segment marks the lesson start; the second is a continuing concept.
    const teaches = steps.filter((s) => s.kind === "teach");
    expect(teaches.map((s) => s.kind === "teach" && s.lessonStart)).toEqual([
      true,
      false,
    ]);
  });
});

describe("composeDailySession", () => {
  const now = new Date("2026-01-02");

  it("with no prior progress, behaves like new-material learning", () => {
    const steps = composeDailySession(
      lessons,
      mapOf(item("a"), item("b"), item("c")),
      { now },
    );
    expect(labels(steps)).toEqual([
      "teach:L1",
      "card:a",
      "card:b",
      "teach:L2",
      "card:c",
    ]);
  });

  it("leads with due spaced reviews, then introduces new material", () => {
    const steps = composeDailySession(
      lessons,
      mapOf(startedItem("a", "2026-01-01"), item("b"), item("c")),
      { now },
    );
    // 'a' is a due review (no teach); b & c are new (teach-first per lesson).
    expect(labels(steps)).toEqual([
      "card:a",
      "teach:L1",
      "card:b",
      "teach:L2",
      "card:c",
    ]);
  });

  it("shares one budget — reviews can crowd out new material", () => {
    const steps = composeDailySession(
      lessons,
      mapOf(startedItem("a", "2026-01-01"), item("b"), item("c")),
      { now, limit: 1 },
    );
    expect(labels(steps)).toEqual(["card:a"]);
  });

  it("excludes started cards that aren't due yet", () => {
    const steps = composeDailySession(
      lessons,
      mapOf(startedItem("a", "2026-02-01"), item("b"), item("c")),
      { now },
    );
    // 'a' is not due and not new → absent; only new b & c show.
    expect(labels(steps)).toEqual(["teach:L1", "card:b", "teach:L2", "card:c"]);
  });
});
