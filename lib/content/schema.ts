/**
 * Authored-content schema. Cards are authored as plain data (not prose copied
 * from any book) so adding content is painless and the engine can read it
 * directly.
 *
 * Framework-agnostic — no React/Next/DOM imports.
 */
import type { Card } from "../core/types";

/**
 * Ṣarf practice sub-types. Also used as the **interleave key** within the Ṣarf
 * domain so a single-domain Phase 1 session still mixes skills.
 */
export type SarfSkill =
  | "conjugate" // given a base verb + target person/number → produce the form
  | "identify-pattern" // given a form → name its wazn (pattern)
  | "derive" // given a root + wazn → produce the form
  | "recognize"; // recognition-level: form ↔ meaning / vowel

/**
 * The verb form (measure) in Hans-Wehr Roman numerals (D21). Form I is the bare
 * triliteral (mujarrad); II–X are the augmented (mazīd) forms. Unit 1 is all
 * Form I; the `bāb` (which of Form I's six) is deferred until Unit 2 introduces
 * the muḍāriʿ, where the bāb becomes load-bearing.
 */
export type VerbForm =
  | "I"
  | "II"
  | "III"
  | "IV"
  | "V"
  | "VI"
  | "VII"
  | "VIII"
  | "IX"
  | "X";

/** A Ṣarf card: morphology drill built on a root and a wazn (pattern). */
export interface SarfCard extends Card {
  domain: "sarf";
  /** Root radicals, space-separated, e.g. "ك ت ب". */
  root: string;
  /** The wazn (pattern), e.g. "فَعَلَ". */
  pattern: string;
  /** Verb form/measure (Hans-Wehr numeral). Unit 1 is all "I". */
  form: VerbForm;
  /** Sub-skill — drives interleaving within the Ṣarf domain. */
  skill: SarfSkill;
}

/** Human-readable badge labels per Ṣarf skill. Lives with the data it describes. */
export const SARF_SKILL_LABELS: Record<SarfSkill, string> = {
  conjugate: "Ṣarf · conjugate",
  "identify-pattern": "Ṣarf · identify pattern",
  derive: "Ṣarf · derive",
  recognize: "Ṣarf · recognize",
};
