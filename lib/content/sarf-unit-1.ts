/**
 * Ṣarf Unit 1 — the sound triliteral past-tense verb (الفِعْل الماضي الصحيح).
 *
 * STARTER SET. Original, hand-authored cards covering basic morphological facts
 * (facts, not copyrightable). Full unit (~15–25 cards) is Milestone 5 / MOH-27.
 *
 * Prompts lead with **plain meaning** ("she wrote") so a beginner can start cold;
 * `transliteration` + an on-demand Hint (note + terms) keep cards accessible
 * (D15/D18). Each card declares an objective format (D12). For "build", `tiles`
 * in order must equal `answer`.
 */
import type { SarfCard } from "./schema";

export const sarfUnit1: SarfCard[] = [
  {
    id: "sarf-1-match-root-form",
    domain: "sarf",
    root: "ك ت ب", // representative; this recognition card spans several roots
    pattern: "فَعَلَ",
    skill: "derive",
    format: "match",
    prompt: "Match each root to its basic “he did” verb (the pattern فَعَلَ).",
    // Not shown to the learner — the board reveals the pairing. Kept readable.
    answer: "root → فَعَلَ verb",
    pairs: [
      { left: "ك-ت-ب", right: "كَتَبَ" },
      { left: "ج-ل-س", right: "جَلَسَ" },
      { left: "د-ر-س", right: "دَرَسَ" },
      { left: "ف-ت-ح", right: "فَتَحَ" },
    ],
    terms: ["root", "pattern"],
    note: "Each root keeps its three letters in order; the pattern فَعَلَ just pours in the vowels (a-a-a).",
  },
  {
    id: "sarf-1-kataba-fem-sing",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "build",
    prompt: "Build the verb for “she wrote”. Start from كَتَبَ (“he wrote”).",
    answer: "كَتَبَتْ",
    transliteration: "katabat",
    tiles: ["كَ", "تَ", "بَ", "تْ"],
    distractorTiles: ["نَ", "تِ", "وا"],
    terms: ["feminine-singular", "past-tense"],
    note: "Adding ـَتْ makes it “she” (feminine singular). Grammar name: 3rd-person feminine singular.",
  },
  {
    id: "sarf-1-kataba-masc-dual",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "select",
    prompt:
      "Which word means “the two of them (m) wrote”? Base: كَتَبَ (“he wrote”).",
    answer: "كَتَبَا",
    transliteration: "katabā",
    choices: ["كَتَبَا", "كَتَبَتْ", "كَتَبُوا", "كَتَبْنَ"],
    terms: ["masculine-dual"],
    note: "The ending ـَا marks exactly two (the masculine dual).",
  },
  {
    id: "sarf-1-darasa-masc-plural",
    domain: "sarf",
    root: "د ر س",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "build",
    prompt:
      "Build the verb for “they (m) studied”. Start from دَرَسَ (“he studied”).",
    answer: "دَرَسُوا",
    transliteration: "darasū",
    tiles: ["دَ", "رَ", "سُ", "وا"],
    distractorTiles: ["تْ", "نَ", "بَ"],
    terms: ["masculine-plural"],
    note: "The ending ـُوا marks a group of three or more (the masculine plural).",
  },
  {
    id: "sarf-1-order-number",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    format: "order",
    prompt:
      "Arrange these past-tense verbs by how many did it: one → two → many.",
    answer: "كَتَبَ كَتَبَا كَتَبُوا",
    sequence: ["كَتَبَ", "كَتَبَا", "كَتَبُوا"],
    transliteration: "kataba · katabā · katabū",
    terms: ["masculine-dual", "masculine-plural"],
    note: "The ending grows with number: bare (he) → ـَا (two) → ـُوا (three or more).",
  },
  {
    id: "sarf-1-identify-nasara",
    domain: "sarf",
    root: "ن ص ر",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    format: "select",
    prompt:
      "Arabic verbs follow patterns written with ف-ع-ل. Which pattern fits نَصَرَ (“he helped”)?",
    answer: "فَعَلَ",
    transliteration: "faʿala",
    choices: ["فَعَلَ", "فَعُلَ", "فَعِلَ", "فَاعَلَ"],
    terms: ["pattern", "root"],
    note: "Line the root up with ف-ع-ل: ن→ف, ص→ع, ر→ل.",
  },
  {
    id: "sarf-1-identify-fataha",
    domain: "sarf",
    root: "ف ت ح",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    format: "select",
    prompt: "Which pattern fits فَتَحَ (“he opened”)?",
    answer: "فَعَلَ",
    transliteration: "faʿala",
    choices: ["فَعَلَ", "فَعَّلَ", "أَفْعَلَ", "فَاعَلَ"],
    terms: ["pattern"],
    note: "Three plain root letters, each with a fatḥa → the pattern فَعَلَ.",
  },
  {
    id: "sarf-1-derive-jalasa",
    domain: "sarf",
    root: "ج ل س",
    pattern: "فَعَلَ",
    skill: "derive",
    format: "build",
    prompt: "Make the basic “he did” verb from the root ج-ل-س (“to sit”).",
    answer: "جَلَسَ",
    transliteration: "jalasa",
    tiles: ["جَ", "لَ", "سَ"],
    distractorTiles: ["مَ", "تُ", "نْ"],
    terms: ["root", "pattern"],
    note: "Pour the root into the pattern فَعَلَ → جَلَسَ.",
  },
];
