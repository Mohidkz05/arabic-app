import { describe, expect, it } from "vitest";
import { isAnswerCorrect, normalizeAnswer } from "./grade";
import type { Card } from "./types";

const card: Card = {
  id: "t",
  domain: "sarf",
  prompt: "p",
  answer: "كَتَبَتْ",
};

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

describe("normalizeAnswer", () => {
  it("trims", () => {
    expect(normalizeAnswer("  x ")).toBe("x");
  });
});
