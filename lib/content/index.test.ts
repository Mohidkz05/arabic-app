import { describe, expect, it } from "vitest";
import { getAllCards, getCardsByDomain } from "./index";

describe("content loader", () => {
  it("loads the seeded Ṣarf unit", () => {
    expect(getAllCards().length).toBeGreaterThan(0);
  });

  it("gives every card a unique id and the required fields", () => {
    const cards = getAllCards();
    const ids = new Set(cards.map((c) => c.id));
    expect(ids.size).toBe(cards.length);
    for (const c of cards) {
      expect(c.id).toBeTruthy();
      expect(c.prompt).toBeTruthy();
      expect(c.answer).toBeTruthy();
    }
  });

  it("filters by domain", () => {
    expect(getCardsByDomain("sarf").length).toBe(getAllCards().length);
    expect(getCardsByDomain("nahw")).toEqual([]);
  });
});
