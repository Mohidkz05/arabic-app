import { describe, expect, it } from "vitest";
import { interleave } from "./interleave";

const id = (s: string) => s;

function hasNoAdjacentDuplicates(arr: string[]): boolean {
  return arr.every((v, i) => i === 0 || v !== arr[i - 1]);
}

function maxRunLength(arr: string[]): number {
  if (arr.length === 0) return 0;
  let max = 1;
  let run = 1;
  for (let i = 1; i < arr.length; i++) {
    run = arr[i] === arr[i - 1] ? run + 1 : 1;
    if (run > max) max = run;
  }
  return max;
}

describe("interleave", () => {
  it("returns empty and singleton inputs unchanged", () => {
    expect(interleave([], id)).toEqual([]);
    expect(interleave(["a"], id)).toEqual(["a"]);
  });

  it("never drops or duplicates items", () => {
    const input = ["a", "a", "b", "b", "c"];
    const out = interleave(input, id);
    expect([...out].sort()).toEqual([...input].sort());
  });

  it("separates two balanced keys so none are adjacent", () => {
    const out = interleave(["a", "a", "a", "b", "b", "b"], id);
    expect(hasNoAdjacentDuplicates(out)).toBe(true);
  });

  it("respects maxRun = 2", () => {
    const input = ["a", "a", "a", "a", "b", "b"];
    const out = interleave(input, id, 2);
    expect(maxRunLength(out)).toBeLessThanOrEqual(2);
    expect([...out].sort()).toEqual([...input].sort());
  });

  it("is deterministic for the same input", () => {
    const input = ["a", "b", "a", "c", "a", "b"];
    expect(interleave(input, id)).toEqual(interleave(input, id));
  });

  it("does its best when one key dominates, keeping every item", () => {
    const input = ["a", "a", "a", "a", "b"];
    const out = interleave(input, id);
    expect([...out].sort()).toEqual([...input].sort());
    // The lone "b" should break the run, not sit at the very start/end.
    expect(out.indexOf("b")).toBeGreaterThan(0);
  });
});
