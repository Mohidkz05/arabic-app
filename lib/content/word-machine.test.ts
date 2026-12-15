import { describe, expect, it } from "vitest";
import { derive } from "../core/morphology";
import { MACHINE_PATTERNS, MACHINE_ROOTS, MACHINE_WORDS } from "./word-machine";

describe("landing pattern machine content", () => {
  // Pinned spellings: every combination the landing page can show.
  const expected: Record<string, string> = {
    "ktb:faala": "كَتَبَ",
    "ktb:faail": "كَاتِب",
    "ktb:mafool": "مَكْتُوب",
    "ktb:mafal": "مَكْتَب",
    "sne:faala": "صَنَعَ",
    "sne:faail": "صَانِع",
    "sne:mafool": "مَصْنُوع",
    "sne:mafal": "مَصْنَع",
    "tbkh:faala": "طَبَخَ",
    "tbkh:faail": "طَابِخ",
    "tbkh:mafool": "مَطْبُوخ",
    "tbkh:mafal": "مَطْبَخ",
  };

  it("generates the attested word for every root × pattern", () => {
    for (const root of MACHINE_ROOTS) {
      for (const pattern of MACHINE_PATTERNS) {
        const key = `${root.id}:${pattern.id}`;
        expect(derive(root.letters, pattern.template), key).toBe(expected[key]);
        expect(MACHINE_WORDS[key], key).toBeDefined();
      }
    }
  });
});
