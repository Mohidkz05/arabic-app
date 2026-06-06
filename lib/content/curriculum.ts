/**
 * The macro-stages of the Ṣarf path (D22 progression tree), at the grain of the
 * verified chronology (D21). This is the spine the tree walks; lessons hang off
 * each stage. Order is load-bearing and research-backed (cross-checked against
 * Tasheel us-Sarf, SARF Level 1, FSTU, and the corpus.quran.com form tables):
 *
 *   roots+wazn → the māḍī base → completing the māḍī → the muḍāriʿ →
 *   the 6 abwāb (a māḍī–muḍāriʿ vowel *pair*, so it needs the muḍāriʿ first) →
 *   moods & derivatives → the derived forms II–X → the seven weak-verb categories.
 *
 * Stages 1–3 are authored (Unit 1); 4–8 are named-only for now — they appear as
 * the "ahead"/"horizon" nodes (D22) and get their lessons as content lands.
 * `outcome` is a learner-facing "what you'll be able to do", used as the
 * curiosity hook on revealed nodes (D22/D24).
 */
import type { CurriculumStage } from "../core/types";

export const curriculum: CurriculumStage[] = [
  {
    id: "stage-roots-patterns",
    title: "Roots & patterns",
    outcome: "Spot the root inside a word and shape it with a pattern.",
    lessonIds: ["l1-roots-patterns"],
  },
  {
    id: "stage-madi-base",
    title: "The past-tense base",
    outcome: "Read and build the basic “he did” past-tense verb.",
    lessonIds: ["l2-madi-meaning"],
  },
  {
    id: "stage-madi-complete",
    title: "Completing the māḍī",
    outcome: "Say who did it, and hear the verb’s middle vowel.",
    lessonIds: ["l3-past-endings", "l4-middle-vowel"],
  },
  {
    id: "stage-mudari",
    title: "The present tense",
    outcome: "Build the muḍāriʿ — “he is doing / will do”.",
    lessonIds: ["l5-mudari-intro", "l6-mudari-doers"],
  },
  {
    id: "stage-abwab",
    title: "The six families (abwāb)",
    outcome: "Sort Form I verbs into their six families.",
    lessonIds: [],
  },
  {
    id: "stage-moods-derivatives",
    title: "Moods & derivatives",
    outcome: "Give commands, negate, and form the doer/done-to words.",
    lessonIds: [],
  },
  {
    id: "stage-derived-forms",
    title: "The derived forms (II–X)",
    outcome: "Unlock the ten verb forms that multiply your vocabulary.",
    lessonIds: [],
  },
  {
    id: "stage-weak-verbs",
    title: "Weak-letter verbs",
    outcome: "Handle the verbs whose root letters bend the rules.",
    lessonIds: [],
  },
];
