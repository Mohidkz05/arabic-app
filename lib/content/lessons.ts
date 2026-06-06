/**
 * Ṣarf Unit 1 lessons — the ordered learning path for the Form I past-tense verb.
 *
 * Each lesson is a sequence of **concept segments** (D27): a small teach chunk,
 * then 2–3 cards that immediately practise *that* chunk — teach a little, test a
 * little, rather than one big lesson then all the questions. This interleaving
 * is the segmenting principle + the testing effect (retrieving right after
 * learning, including the forward effect on the next chunk). Teach-first, since
 * our learners are novices (worked-example effect, D15).
 *
 * Order is fixed and system-driven (D19) and follows the verified chronology
 * (D21): roots + wazn → the māḍī base + meaning → who-did-it endings → a soft
 * preview of the middle-vowel families (abwāb). The muḍāriʿ and the full 6 abwāb
 * come in Unit 2. Teach copy is original (facts, not book prose — D4).
 */
import type { Lesson } from "../core/types";

export const lessons: Lesson[] = [
  {
    id: "l1-roots-patterns",
    title: "Roots & patterns",
    segments: [
      {
        teach: {
          body: "Arabic words are built from a root — usually three consonants that carry the core meaning. The root ك-ت-ب is about writing, and a whole family grows from it: كَتَبَ (he wrote), كِتاب (book), مَكْتَب (desk). Learning to spot the root is the first skill — it's the skeleton hiding inside almost every word.",
          example: "ك-ت-ب → writing · د-ر-س → studying · ج-ل-س → sitting",
        },
        cardIds: ["sarf-1-match-root-form"],
      },
      {
        teach: {
          body: "A root on its own is just bare consonants. A pattern (wazn) adds the vowels that turn it into a real word. Patterns are written with three placeholder letters — ف-ع-ل — standing in for the 1st, 2nd, and 3rd root letters. The simplest past-tense pattern is فَعَلَ: each letter carries a fatḥa (the “a” vowel).",
          example: "root ن-ص-ر on the pattern فَعَلَ → نَصَرَ (he helped)",
        },
        cardIds: ["sarf-1-identify-nasara", "sarf-1-identify-fataha"],
      },
      {
        teach: {
          body: "To make the verb, pour the root into the pattern: the 1st root letter lands on ف, the 2nd on ع, the 3rd on ل, each taking the pattern's vowel. Do that to ج-ل-س with فَعَلَ and you get جَلَسَ.",
          example: "ج-ل-س + فَعَلَ → جَلَسَ (he sat)",
        },
        cardIds: ["sarf-1-derive-jalasa"],
      },
    ],
  },
  {
    id: "l2-madi-meaning",
    title: "“He did it”: the past-tense base",
    segments: [
      {
        teach: {
          body: "The bare فَعَلَ verb is the past tense (الماضي) for “he” — one completed action by a single male. This is the base form: it's what dictionaries list, and what every other form is built from. Get comfortable building it from any root.",
          example: "ك-ت-ب + فَعَلَ → كَتَبَ (kataba) — “he wrote”",
        },
        cardIds: ["sarf-1-derive-kataba"],
      },
      {
        teach: {
          body: "Here's the payoff of roots and patterns: change only the root letters and the meaning changes — the pattern stays the same. One pattern, slotted onto different roots, gives you a whole vocabulary of past-tense verbs.",
          example:
            "دَخَلَ (he entered) · خَرَجَ (he went out) — same فَعَلَ, different roots",
        },
        cardIds: ["sarf-1-match-meaning", "sarf-1-meaning-dakhala"],
      },
    ],
  },
  {
    id: "l3-past-endings",
    title: "Who did it: past-tense endings",
    segments: [
      {
        teach: {
          body: "The bare verb كَتَبَ already means “he wrote” — one male. To say a single female did it, add ـَتْ: كَتَبَتْ (she wrote). For exactly two people, add ـَا: كَتَبَا (the two of them wrote). The root and pattern never change — only the ending does.",
          example: "كَتَبَ (he) → كَتَبَتْ (she) → كَتَبَا (the two)",
        },
        cardIds: ["sarf-1-kataba-fem-sing", "sarf-1-kataba-masc-dual"],
      },
      {
        teach: {
          body: "For a group of three or more, the ending tells you who: men (or a mixed group) take ـُوا → دَرَسُوا (they studied); a group of women takes ـْنَ → كَتَبْنَ (they wrote). Same verb — the tail tells you the crowd.",
          example: "دَرَسُوا (they, m studied) · كَتَبْنَ (they, f wrote)",
        },
        cardIds: ["sarf-1-darasa-masc-plural", "sarf-1-kataba-fem-plural"],
      },
      {
        teach: {
          body: "To say you did it yourself, add ـْتُ: كَتَبْتُ (I wrote). Notice that every ending so far is just a different tail on the same كَتَبَ — that's the entire past tense in one move: keep the root and pattern, swap the ending for the doer.",
          example: "كَتَبَ (he) → كَتَبْتُ (I)",
        },
        cardIds: ["sarf-1-kataba-first-sing", "sarf-1-order-number"],
      },
    ],
  },
  {
    id: "l4-middle-vowel",
    title: "The middle vowel",
    segments: [
      {
        teach: {
          body: "Most Form I past verbs put a fatḥa (a) on the middle letter — كَتَبَ, نَصَرَ. But some take a kasra (i) like سَمِعَ (“he heard”), and a few a ḍamma (u) like كَرُمَ (“he was noble”). This middle vowel is fixed per verb — and it's *half* of what sorts verbs into families (the abwāb). The other half is the present-tense vowel, which you'll meet with the muḍāriʿ next.",
          example: "نَصَرَ (a) · سَمِعَ (i) · كَرُمَ (u)",
        },
        cardIds: ["sarf-1-vowel-samia", "sarf-1-match-vowel"],
      },
      {
        teach: {
          body: "You've now built real Qur'anic words. The verb خَلَقَ (“created”) that opens Sūrat al-ʿAlaq is nothing more than the فَعَلَ pattern you've been practising — same three slots, same fatḥas.",
          example: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ — Qur'an 96:1",
        },
        cardIds: ["sarf-1-quran-khalaqa"],
      },
    ],
  },
];
