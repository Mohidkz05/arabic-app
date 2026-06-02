/**
 * Ṣarf Unit 1 lessons — the ordered learning path for the Form I past-tense verb.
 * Each lesson opens with a **micro** worked example (teach step, D15), then
 * practises it. Order is fixed and system-driven (D19) and follows the verified
 * chronology (D21): roots + wazn → the māḍī base + meaning → who-did-it endings
 * → a soft preview of the middle-vowel families (abwāb). The muḍāriʿ and the full
 * 6 abwāb come in Unit 2 (D21).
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
    id: "l2-madi-meaning",
    title: "“He did it”: the past-tense base",
    teach: {
      body: "The bare فَعَلَ verb is the past tense (الماضي) for “he” — a completed action by one male. It's the form you'll build everything else from, and the form dictionaries list. Change only the root letters and you change the meaning, not the pattern.",
      example:
        "دَخَلَ (he entered) · خَرَجَ (he went out) — same pattern, different roots",
    },
    cardIds: [
      "sarf-1-derive-kataba",
      "sarf-1-match-meaning",
      "sarf-1-meaning-dakhala",
    ],
  },
  {
    id: "l3-past-endings",
    title: "Who did it: past-tense endings",
    teach: {
      body: "Start from the base “he did” verb (e.g. كَتَبَ = “he wrote”). Change the ending to show who did it: she → ـَتْ, the two of them → ـَا, they (m) → ـُوا, they (f) → ـْنَ, I → ـْتُ.",
      example:
        "كَتَبَ (he wrote) → كَتَبَتْ (she) → كَتَبُوا (they) → كَتَبْتُ (I)",
    },
    cardIds: [
      "sarf-1-kataba-fem-sing",
      "sarf-1-kataba-masc-dual",
      "sarf-1-darasa-masc-plural",
      "sarf-1-kataba-fem-plural",
      "sarf-1-kataba-first-sing",
      "sarf-1-order-number",
    ],
  },
  {
    id: "l4-middle-vowel",
    title: "The middle vowel",
    teach: {
      body: "Most Form I past verbs put a fatḥa (a) on the middle letter — كَتَبَ, نَصَرَ. But some take a kasra (i) like سَمِعَ (“he heard”), and a few a ḍamma (u) like كَرُمَ (“he was noble”). This middle vowel is fixed per verb — and it's *half* of what sorts verbs into families (the abwāb). The other half is the present-tense vowel: you'll meet it with the muḍāriʿ next, and the two together unlock the families.",
      example: "نَصَرَ (a) · سَمِعَ (i) · كَرُمَ (u)",
    },
    cardIds: [
      "sarf-1-vowel-samia",
      "sarf-1-match-vowel",
      "sarf-1-quran-khalaqa",
    ],
  },
];
