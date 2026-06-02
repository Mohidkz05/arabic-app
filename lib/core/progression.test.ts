import { describe, expect, it } from "vitest";
import type { MasteryState } from "./fsrs";
import {
  buildProgression,
  REVEAL_AHEAD,
  type StageProgress,
} from "./progression";

/** Build a stage with `n` items all at the given mastery tier. */
function stage(id: string, mastery: MasteryState | null, n = 3): StageProgress {
  return {
    id,
    title: `Title ${id}`,
    outcome: `Outcome ${id}`,
    itemMastery: mastery === null ? [] : Array<MasteryState>(n).fill(mastery),
  };
}

/** Eight stages: 1–3 authored at a given tier, 4–8 unauthored (ahead). */
function path(authored: MasteryState): StageProgress[] {
  return [
    stage("1", authored),
    stage("2", authored),
    stage("3", authored),
    stage("4", null),
    stage("5", null),
    stage("6", null),
    stage("7", null),
    stage("8", null),
  ];
}

describe("buildProgression", () => {
  it("a fresh learner sits at stage 1, with the next 2 revealed and the rest fogged", () => {
    const nodes = buildProgression(path("new"));
    expect(nodes.map((n) => n.zone)).toEqual([
      "current",
      "next",
      "next",
      "horizon",
      "horizon",
      "horizon",
      "horizon",
      "horizon",
    ]);
    expect(REVEAL_AHEAD).toBe(2);
  });

  it("horizon nodes are fogged: no title, no outcome", () => {
    const nodes = buildProgression(path("new"));
    for (const n of nodes.filter((x) => x.zone === "horizon")) {
      expect(n.title).toBeUndefined();
      expect(n.outcome).toBeUndefined();
    }
  });

  it("current and next nodes carry the outcome (the curiosity hook)", () => {
    const nodes = buildProgression(path("new"));
    const current = nodes.find((n) => n.zone === "current")!;
    const next = nodes.filter((n) => n.zone === "next");
    expect(current.outcome).toBe("Outcome 1");
    expect(next.map((n) => n.outcome)).toEqual(["Outcome 2", "Outcome 3"]);
  });

  it("completing a stage advances 'current' to the next one", () => {
    // Stage 1 started (learning), stages 2–3 untouched.
    const stages = path("new");
    stages[0] = stage("1", "learning");
    const nodes = buildProgression(stages);
    expect(nodes[0].zone).toBe("behind");
    expect(nodes[1].zone).toBe("current");
    expect(nodes[2].zone).toBe("next");
    expect(nodes[3].zone).toBe("next");
    expect(nodes[4].zone).toBe("horizon");
  });

  it("a behind node is coloured by mastery and shows a title but no outcome", () => {
    const stages = path("new");
    stages[0] = stage("1", "learning");
    const behind = buildProgression(stages)[0];
    expect(behind.mastery).toBe("learning");
    expect(behind.title).toBe("Title 1");
    expect(behind.outcome).toBeUndefined();
  });

  it("rolls a stage up to 'solid' only when every item is durable", () => {
    const stages = path("new");
    stages[0] = stage("1", "mastered");
    stages[1] = {
      ...stage("2", "familiar"),
      itemMastery: ["familiar", "new", "known"],
    };
    const nodes = buildProgression(stages);
    expect(nodes[0].mastery).toBe("solid"); // all mastered
    expect(nodes[1].mastery).toBe("learning"); // one item still new
  });

  it("unauthored stages roll up to 'empty'", () => {
    const nodes = buildProgression(path("new"));
    expect(nodes[3].mastery).toBe("empty");
  });

  it("when every authored stage is complete, current moves to the first unauthored stage", () => {
    const nodes = buildProgression(path("mastered"));
    expect(nodes.slice(0, 3).map((n) => n.zone)).toEqual([
      "behind",
      "behind",
      "behind",
    ]);
    expect(nodes[3].zone).toBe("current");
    expect(nodes[3].mastery).toBe("empty");
  });
});
