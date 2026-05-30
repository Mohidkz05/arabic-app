/**
 * Ṣarf Unit 1 — the sound triliteral past-tense verb (الفِعْل الماضي الصحيح).
 *
 * STARTER SET. Original, hand-authored cards covering basic morphological facts
 * (facts, not copyrightable). Full unit (~15–25 cards) is Milestone 4 / MOH-27.
 * Each card declares an objective answer format (D12): "select" (tap a choice)
 * or "build" (tap tiles to assemble — no Arabic keyboard needed). For "build",
 * `tiles` joined in order must equal `answer` exactly.
 */
import type { SarfCard } from "./schema";

export const sarfUnit1: SarfCard[] = [
  {
    id: "sarf-1-kataba-fem-sing",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "build",
    prompt:
      "Build كَتَبَ (to write) for the 3rd person feminine singular, past tense.",
    answer: "كَتَبَتْ",
    tiles: ["كَ", "تَ", "بَ", "تْ"],
    distractorTiles: ["نَ", "تِ", "وا"],
    note: "Past-tense 3rd-person feminine singular attaches ـَتْ to the base.",
  },
  {
    id: "sarf-1-kataba-masc-dual",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "select",
    prompt:
      "Which is كَتَبَ (to write) for the 3rd person masculine dual, past tense?",
    answer: "كَتَبَا",
    choices: ["كَتَبَا", "كَتَبَتْ", "كَتَبُوا", "كَتَبْنَ"],
    note: "The masculine dual attaches ـَا.",
  },
  {
    id: "sarf-1-darasa-masc-plural",
    domain: "sarf",
    root: "د ر س",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "build",
    prompt:
      "Build دَرَسَ (to study) for the 3rd person masculine plural, past tense.",
    answer: "دَرَسُوا",
    tiles: ["دَ", "رَ", "سُ", "وا"],
    distractorTiles: ["تْ", "نَ", "بَ"],
    note: "The masculine plural attaches ـُوا.",
  },
  {
    id: "sarf-1-identify-nasara",
    domain: "sarf",
    root: "ن ص ر",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    format: "select",
    prompt: "What is the wazn (pattern) of نَصَرَ?",
    answer: "فَعَلَ",
    choices: ["فَعَلَ", "فَعُلَ", "فَعِلَ", "فَاعَلَ"],
    note: "Map the radicals onto ف-ع-ل: ن→ف, ص→ع, ر→ل.",
  },
  {
    id: "sarf-1-identify-fataha",
    domain: "sarf",
    root: "ف ت ح",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    format: "select",
    prompt: "What is the wazn (pattern) of فَتَحَ?",
    answer: "فَعَلَ",
    choices: ["فَعَلَ", "فَعَّلَ", "أَفْعَلَ", "فَاعَلَ"],
  },
  {
    id: "sarf-1-derive-jalasa",
    domain: "sarf",
    root: "ج ل س",
    pattern: "فَعَلَ",
    skill: "derive",
    format: "build",
    prompt: "Apply the wazn فَعَلَ to the root ج-ل-س (to sit).",
    answer: "جَلَسَ",
    tiles: ["جَ", "لَ", "سَ"],
    distractorTiles: ["مَ", "تُ", "نْ"],
  },
];
