import { describe, expect, it } from "vitest";
import { cardLabel, relativeDay } from "./format";

describe("cardLabel", () => {
  it("singular vs plural", () => {
    expect(cardLabel(1)).toBe("1 card");
    expect(cardLabel(3)).toBe("3 cards");
  });
});

describe("relativeDay", () => {
  const now = new Date("2026-01-10T09:00:00");

  it("a later time the same day reads 'later today'", () => {
    expect(relativeDay(new Date("2026-01-10T20:00:00"), now)).toBe(
      "later today",
    );
  });

  it("the next calendar day reads 'tomorrow'", () => {
    expect(relativeDay(new Date("2026-01-11T06:00:00"), now)).toBe("tomorrow");
  });

  it("further out counts days", () => {
    expect(relativeDay(new Date("2026-01-13T06:00:00"), now)).toBe("in 3 days");
  });

  it("a past date falls back to 'later today' (never negative)", () => {
    expect(relativeDay(new Date("2026-01-09T06:00:00"), now)).toBe(
      "later today",
    );
  });
});
