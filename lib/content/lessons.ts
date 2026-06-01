/**
 * Ṣarf Unit 1 lessons — the ordered learning path. Each lesson opens with a
 * **micro** worked example (teach step, D15), then practises it. Order is fixed
 * and system-driven (D19): patterns first (the foundation), then the endings
 * that change "who did it" — the way Ṣarf is taught to English speakers (D20).
 */
import type { Lesson } from "../core/types";

export const lessons: Lesson[] = [
  {
    id: "l1-roots-patterns",
    title: "Roots & patterns",
    teach: {
      body: "Most Arabic words grow from a root — usually three core letters carrying the meaning (e.g. ك-ت-ب = writing). You shape a root with a pattern (wazn), written with the placeholders ف-ع-ل. The simplest past-tense verb uses the pattern فَعَلَ — “he did [it]”.",
      example: "root ك-ت-ب + pattern فَعَلَ → كَتَبَ (kataba) — “he wrote”",
    },
    cardIds: [
      "sarf-1-match-root-form",
      "sarf-1-identify-nasara",
      "sarf-1-identify-fataha",
      "sarf-1-derive-jalasa",
    ],
  },
  {
    id: "l2-past-endings",
    title: "Who did it: past-tense endings",
    teach: {
      body: "Start from the base “he did” verb (e.g. كَتَبَ = “he wrote”). Change the ending to show who did it: she → add ـَتْ, the two of them → ـَا, they (m) → ـُوا.",
      example: "كَتَبَ (he wrote) → كَتَبَتْ (she wrote)",
    },
    cardIds: [
      "sarf-1-kataba-fem-sing",
      "sarf-1-kataba-masc-dual",
      "sarf-1-darasa-masc-plural",
      "sarf-1-order-number",
    ],
  },
];
