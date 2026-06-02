import { describe, expect, it } from "vitest";
import {
  getAllCards,
  getCardsByDomain,
  getCurriculumStages,
  getLessons,
  getStageCardIds,
} from "./index";

describe("content loader", () => {
  it("loads the seeded Ṣarf unit", () => {
    expect(getAllCards().length).toBeGreaterThan(0);
  });

  it("gives every card a unique id and the required fields", () => {
    const cards = getAllCards();
    const ids = new Set(cards.map((c) => c.id));
    expect(ids.size).toBe(cards.length);
    for (const c of cards) {
      expect(c.id).toBeTruthy();
      expect(c.prompt).toBeTruthy();
      expect(c.answer).toBeTruthy();
    }
  });

  it("filters by domain", () => {
    expect(getCardsByDomain("sarf").length).toBe(getAllCards().length);
    expect(getCardsByDomain("nahw")).toEqual([]);
  });

  it("keeps each card's format-specific fields consistent with its answer", () => {
    for (const c of getAllCards()) {
      switch (c.format) {
        case "select":
          expect(c.choices).toContain(c.answer);
          break;
        case "build":
          expect(c.tiles?.join("")).toBe(c.answer);
          break;
        case "order":
          expect(c.sequence?.join(" ")).toBe(c.answer);
          break;
        case "match":
          expect(c.pairs?.length ?? 0).toBeGreaterThan(1);
          break;
      }
    }
  });

  it("keeps the curriculum outline consistent with lessons and cards", () => {
    const lessonIds = new Set(getLessons().map((l) => l.id));
    const cardIds = new Set(getAllCards().map((c) => c.id));
    const stages = getCurriculumStages();

    expect(stages.length).toBeGreaterThan(0);
    const seenStageIds = new Set<string>();
    for (const stage of stages) {
      expect(stage.id).toBeTruthy();
      expect(stage.title).toBeTruthy();
      expect(stage.outcome).toBeTruthy();
      expect(seenStageIds.has(stage.id)).toBe(false);
      seenStageIds.add(stage.id);
      // Every named lesson must exist, and resolve to real cards.
      for (const lessonId of stage.lessonIds) {
        expect(lessonIds.has(lessonId)).toBe(true);
      }
      for (const id of getStageCardIds(stage.id)) {
        expect(cardIds.has(id)).toBe(true);
      }
    }
  });

  it("covers every authored lesson by exactly one stage", () => {
    const stageLessonIds = getCurriculumStages().flatMap((s) => s.lessonIds);
    expect(new Set(stageLessonIds).size).toBe(stageLessonIds.length); // no dupes
    expect(new Set(stageLessonIds)).toEqual(
      new Set(getLessons().map((l) => l.id)),
    );
  });
});
