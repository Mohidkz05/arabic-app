/**
 * Plain-language glossary for grammar jargon. Cards reference these by id
 * (`Card.terms`), and the UI renders tap-to-define chips — so a beginner is
 * never blocked by a term they haven't learned (D15, MOH-61).
 *
 * Definitions are deliberately plain and example-led. This is light teaching,
 * not a textbook.
 */
export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  example?: string;
}

const TERMS: GlossaryTerm[] = [
  {
    id: "past-tense",
    term: "past tense",
    definition: "An action that already happened (الماضي).",
    example: "كَتَبَ — he wrote",
  },
  {
    id: "present-tense",
    term: "present tense",
    definition:
      "An action happening now or in the future (المضارع). Formed by adding a prefix (أ ن ي ت) to the verb.",
    example: "يَكْتُبُ — he writes",
  },
  {
    id: "root",
    term: "root",
    definition:
      "The 2–4 core consonants that carry a word’s basic meaning. Most Arabic words are built from a root.",
    example: "ك-ت-ب → writing (kataba, kitāb, maktab…)",
  },
  {
    id: "pattern",
    term: "pattern (wazn)",
    definition:
      "A template that shapes a root into a word, written with the placeholders ف-ع-ل.",
    example: "root ج-ل-س + pattern فَعَلَ → جَلَسَ",
  },
  {
    id: "feminine-singular",
    term: "feminine singular",
    definition:
      "“She” — a single female doer. In the past tense the verb adds the ending ـَتْ.",
    example: "كَتَبَتْ — she wrote",
  },
  {
    id: "masculine-dual",
    term: "masculine dual",
    definition:
      "“The two of them” (male/mixed) — exactly two doers. The past tense adds ـَا.",
    example: "كَتَبَا — the two of them wrote",
  },
  {
    id: "masculine-plural",
    term: "masculine plural",
    definition:
      "“They” (male/mixed) — three or more doers. The past tense adds ـُوا.",
    example: "دَرَسُوا — they studied",
  },
  {
    id: "feminine-plural",
    term: "feminine plural",
    definition:
      "“They” (female) — three or more female doers. The past tense adds ـْنَ.",
    example: "كَتَبْنَ — they (women) wrote",
  },
  {
    id: "first-person",
    term: "first person",
    definition:
      "The speaker — “I” (or “we”). In the past tense “I” adds the ending ـْتُ.",
    example: "كَتَبْتُ — I wrote",
  },
  {
    id: "middle-vowel",
    term: "middle vowel",
    definition:
      "The vowel on the middle root letter. In the past tense it is usually a, but some verbs take i or u. Together with the present-tense (muḍāriʿ) vowel, it sorts verbs into families (the abwāb).",
    example: "نَصَرَ (a) · سَمِعَ (i) · كَرُمَ (u)",
  },
];

const BY_ID = new Map(TERMS.map((t) => [t.id, t]));

/** Look up a glossary term by id (undefined if unknown). */
export function getTerm(id: string): GlossaryTerm | undefined {
  return BY_ID.get(id);
}
