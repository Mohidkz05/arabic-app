import { describe, expect, it } from "vitest";
import { applyPattern, clusters, derive } from "./morphology";

describe("clusters", () => {
  it("keeps each mark with its base letter", () => {
    expect(clusters("كَتَبَ")).toEqual(["كَ", "تَ", "بَ"]);
    expect(clusters("مَفْعُول")).toEqual(["مَ", "فْ", "عُ", "و", "ل"]);
  });
});

describe("applyPattern", () => {
  it("tags root letters by slot and pattern letters as null", () => {
    expect(applyPattern(["ك", "ت", "ب"], "مَفْعُول")).toEqual([
      { text: "مَ", slot: null },
      { text: "كْ", slot: 0 },
      { text: "تُ", slot: 1 },
      { text: "و", slot: null },
      { text: "ب", slot: 2 },
    ]);
  });

  it("works when a root letter is itself a placeholder letter", () => {
    // ف ت ح: the root's own ف must not be re-read as a placeholder.
    expect(derive(["ف", "ت", "ح"], "فَاعِل")).toBe("فَاتِح");
  });

  it("rejects patterns that omit or repeat a placeholder", () => {
    expect(() => applyPattern(["ك", "ت", "ب"], "فَعَا")).toThrow();
    expect(() => applyPattern(["ك", "ت", "ب"], "فَعْلَلَ")).toThrow();
  });
});
