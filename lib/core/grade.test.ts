import { describe, expect, it } from "vitest";
import { isAnswerCorrect, isMatchCorrect, normalizeAnswer } from "./grade";
import type { Card } from "./types";

const card: Card = {
  id: "t",
  domain: "sarf",
  prompt: "p",
  answer: "كَتَبَتْ",
};

const matchCard: Card = {
  id: "m",
  domain: "sarf",
  prompt: "p",
  answer: "(match)",
  format: "match",
  pairs: [
    { left: "ك-ت-ب", right: "كَتَبَ" },
    { left: "ج-ل-س", right: "جَلَسَ" },
    { left: "د-ر-س", right: "دَرَسَ" },
  ],
};

const fullCorrect = () =>
  new Map([
    ["ك-ت-ب", "كَتَبَ"],
    ["ج-ل-س", "جَلَسَ"],
    ["د-ر-س", "دَرَسَ"],
  ]);

describe("isAnswerCorrect", () => {
  it("accepts an exact match", () => {
    expect(isAnswerCorrect(card, "كَتَبَتْ")).toBe(true);
  });

  it("ignores surrounding whitespace", () => {
    expect(isAnswerCorrect(card, "  كَتَبَتْ  ")).toBe(true);
  });

  it("rejects a wrong answer", () => {
    expect(isAnswerCorrect(card, "كَتَبَا")).toBe(false);
  });
});

describe("isMatchCorrect", () => {
  it("accepts every pair connected correctly", () => {
    expect(isMatchCorrect(matchCard, fullCorrect())).toBe(true);
  });

  it("rejects a swapped pairing", () => {
    const chosen = fullCorrect();
    chosen.set("ك-ت-ب", "جَلَسَ");
    chosen.set("ج-ل-س", "كَتَبَ");
    expect(isMatchCorrect(matchCard, chosen)).toBe(false);
  });

  it("rejects an incomplete board", () => {
    const chosen = fullCorrect();
    chosen.delete("د-ر-س");
    expect(isMatchCorrect(matchCard, chosen)).toBe(false);
  });

  it("returns false for a card without pairs", () => {
    expect(isMatchCorrect(card, fullCorrect())).toBe(false);
  });
});

describe("normalizeAnswer", () => {
  it("trims", () => {
    expect(normalizeAnswer("  x ")).toBe("x");
  });
});
