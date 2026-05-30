/**
 * Ṣarf Unit 1 — the sound triliteral past-tense verb (الفِعْل الماضي الصحيح).
 *
 * STARTER SET. These are original, hand-authored cards covering basic
 * morphological facts (which are facts, not copyrightable). The full unit
 * (~15–25 cards) is completed in Milestone 4 / Linear MOH-27. Example sentences,
 * where present, are original and simple, or drawn from public-domain sources —
 * never copied from the reference PDFs.
 */
import type { SarfCard } from "./schema";

export const sarfUnit1: SarfCard[] = [
  {
    id: "sarf-1-kataba-fem-sing",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    prompt:
      "Conjugate كَتَبَ (to write) for the 3rd person feminine singular, past tense.",
    answer: "كَتَبَتْ",
    note: "Past-tense 3rd-person feminine singular attaches ـَتْ to the base.",
  },
  {
    id: "sarf-1-kataba-masc-dual",
    domain: "sarf",
    root: "ك ت ب",
    pattern: "فَعَلَ",
    skill: "conjugate",
    prompt:
      "Conjugate كَتَبَ (to write) for the 3rd person masculine dual, past tense.",
    answer: "كَتَبَا",
    note: "The masculine dual attaches ـَا.",
  },
  {
    id: "sarf-1-darasa-masc-plural",
    domain: "sarf",
    root: "د ر س",
    pattern: "فَعَلَ",
    skill: "conjugate",
    prompt:
      "Conjugate دَرَسَ (to study) for the 3rd person masculine plural, past tense.",
    answer: "دَرَسُوا",
    note: "The masculine plural attaches ـُوا.",
  },
  {
    id: "sarf-1-identify-nasara",
    domain: "sarf",
    root: "ن ص ر",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    prompt: "Identify the wazn (pattern) of نَصَرَ.",
    answer: "فَعَلَ",
    note: "Map the radicals onto ف-ع-ل: ن→ف, ص→ع, ر→ل.",
  },
  {
    id: "sarf-1-identify-fataha",
    domain: "sarf",
    root: "ف ت ح",
    pattern: "فَعَلَ",
    skill: "identify-pattern",
    prompt: "Identify the wazn (pattern) of فَتَحَ.",
    answer: "فَعَلَ",
  },
  {
    id: "sarf-1-derive-jalasa",
    domain: "sarf",
    root: "ج ل س",
    pattern: "فَعَلَ",
    skill: "derive",
    prompt: "Apply the wazn فَعَلَ to the root ج-ل-س (to sit).",
    answer: "جَلَسَ",
  },
];
