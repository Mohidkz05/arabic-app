/**
 * Content loader — the single entry point the session builder reads from. It
 * also projects domain-specific fields (Ṣarf skill) onto the generic, UI-facing
 * card fields (`label`, `interleaveKey`) so the review UI stays domain-agnostic.
 */
import type { Card, CurriculumStage, Domain, Lesson } from "../core/types";
import { curriculum } from "./curriculum";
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

/** The ordered macro-stages of the path (the progression-tree spine, D22). */
export function getCurriculumStages(): CurriculumStage[] {
  return curriculum;
}

/** Card ids belonging to a stage, in lesson order (empty if unauthored). */
export function getStageCardIds(stageId: string): string[] {
  const stage = curriculum.find((s) => s.id === stageId);
  if (!stage) return [];
  return stage.lessonIds.flatMap(
    (lessonId) => lessons.find((l) => l.id === lessonId)?.cardIds ?? [],
  );
}
