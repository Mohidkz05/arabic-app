import { describe, expect, it } from "vitest";
import { buildSession, dueCount, type ReviewItem } from "./session";
import { newReviewState } from "./fsrs";
import type { Card } from "./types";

const NOW = new Date("2026-01-10T00:00:00Z");

function card(id: string, partial: Partial<Card> = {}): Card {
  return { id, domain: "sarf", prompt: "p", answer: "a", ...partial };
}

/** A review item whose card is due (or overdue) at `dueAt`. */
function item(
  id: string,
  dueAt: Date,
  partial: Partial<Card> = {},
): ReviewItem {
  return {
    card: card(id, partial),
    state: { ...newReviewState(NOW), due: dueAt },
  };
}

describe("buildSession", () => {
  it("includes only cards that are due", () => {
    const items = [
      item("due", new Date("2026-01-09T00:00:00Z")),
      item("future", new Date("2026-01-20T00:00:00Z")),
    ];
    const out = buildSession(items, { now: NOW });
    expect(out.map((i) => i.card.id)).toEqual(["due"]);
  });

  it("caps at the limit, taking the most overdue first", () => {
    const items = [
      item("d1", new Date("2026-01-01T00:00:00Z")),
      item("d2", new Date("2026-01-05T00:00:00Z")),
      item("d3", new Date("2026-01-08T00:00:00Z")),
    ];
    // Single domain → interleave preserves the overdue ordering.
    const out = buildSession(items, { now: NOW, limit: 2 });
    expect(out.map((i) => i.card.id)).toEqual(["d1", "d2"]);
  });

  it("interleaves by the provided key so types don't clump", () => {
    const items = [
      item("s1", new Date("2026-01-01T00:00:00Z")),
      item("s2", new Date("2026-01-02T00:00:00Z")),
      item("v1", new Date("2026-01-03T00:00:00Z")),
      item("v2", new Date("2026-01-04T00:00:00Z")),
    ];
    const out = buildSession(items, { now: NOW, keyOf: (c) => c.id[0] });
    const keys = out.map((i) => i.card.id[0]);
    expect(out).toHaveLength(4);
    expect(keys.every((k, i) => i === 0 || k !== keys[i - 1])).toBe(true);
  });

  it("returns the card paired with its state", () => {
    const items = [item("a", new Date("2026-01-01T00:00:00Z"))];
    const [first] = buildSession(items, { now: NOW });
    expect(first.card.id).toBe("a");
    expect(first.state.due).toBeInstanceOf(Date);
  });

  it("does not mutate the input array", () => {
    const items = [
      item("d2", new Date("2026-01-05T00:00:00Z")),
      item("d1", new Date("2026-01-01T00:00:00Z")),
    ];
    const snapshot = items.map((i) => i.card.id);
    buildSession(items, { now: NOW });
    expect(items.map((i) => i.card.id)).toEqual(snapshot);
  });
});

describe("dueCount", () => {
  it("counts only due items", () => {
    const items = [
      item("a", new Date("2026-01-01T00:00:00Z")),
      item("b", new Date("2026-02-01T00:00:00Z")),
    ];
    expect(dueCount(items, NOW)).toBe(1);
  });
});
