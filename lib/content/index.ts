/**
 * Content loader — the single entry point the session builder reads from. It
 * also projects domain-specific fields (Ṣarf skill) onto the generic, UI-facing
 * card fields (`label`, `interleaveKey`) so the review UI stays domain-agnostic.
 */
import type { Card, Domain, Lesson } from "../core/types";
import { lessons } from "./lessons";
import { SARF_SKILL_LABELS } from "./schema";
import { sarfUnit1 } from "./sarf-unit-1";

/** All authored cards, with generic display/grouping fields filled in. */
export function getAllCards(): Card[] {
  return sarfUnit1.map((card) => ({
    ...card,
    label: SARF_SKILL_LABELS[card.skill],
    interleaveKey: card.skill,
  }));
}

/** Authored cards for a single domain. */
export function getCardsByDomain(domain: Domain): Card[] {
  return getAllCards().filter((card) => card.domain === domain);
}

/** The ordered lesson path. */
export function getLessons(): Lesson[] {
  return lessons;
}
