"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { haptic } from "@/lib/celebrate";
import { cn } from "@/lib/cn";
import { shuffle } from "@/lib/shuffle";
import type { MatchPair } from "@/lib/core/types";

interface MatchBoardProps {
  pairs: MatchPair[];
  /** null while answering; set once checked/revealed. */
  result: "correct" | "incorrect" | null;
  /** Fired on Check with the learner's left→right connections. */
  onCheck: (chosen: ReadonlyMap<string, string>) => void;
}

/** Per-chip direction: Arabic renders RTL in the Arabic font; anything else LTR. */
function scriptProps(s: string): { lang?: string; dir: "rtl" | "ltr" } {
  return /[؀-ۿ]/.test(s) ? { lang: "ar", dir: "rtl" } : { dir: "ltr" };
}

/**
 * "match" format: connect each left cue to its right partner, then Check
 * (all-or-nothing, mirroring the "build" format). Tap a left to select it, then
 * a right to link them; a shared number marks each connection. The lowest-barrier
 * recognition format (D16). After answering, each cue gets a ✓/✗ glyph (not
 * colour alone — MOH-70) plus green/red; wrong cues reveal the correct partner.
 */
export function MatchBoard({ pairs, result, onCheck }: MatchBoardProps) {
  const lefts = useMemo(() => pairs.map((p) => p.left), [pairs]);
  const rights = useMemo(() => shuffle(pairs.map((p) => p.right)), [pairs]);
  const correctRight = useMemo(
    () => new Map(pairs.map((p) => [p.left, p.right])),
    [pairs],
  );

  // left value → right value the learner linked it to.
  const [chosen, setChosen] = useState<Map<string, string>>(new Map());
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const answered = result !== null;

  // Which left (if any) is connected to a given right — drives the shared number.
  const leftForRight = (right: string): string | undefined => {
    for (const [l, r] of chosen) if (r === right) return l;
    return undefined;
  };
  const numberOf = (left: string) => lefts.indexOf(left) + 1;

  const selectLeft = (left: string) => {
    if (answered) return;
    setSelectedLeft((cur) => (cur === left ? null : left));
    // Re-opening a connected left frees its current link for reassignment.
    setChosen((prev) => {
      if (!prev.has(left)) return prev;
      const next = new Map(prev);
      next.delete(left);
      return next;
    });
  };

  const selectRight = (right: string) => {
    if (answered || selectedLeft === null) return;
    setChosen((prev) => {
      const next = new Map(prev);
      // A right belongs to one left at a time — free it from any prior owner.
      for (const [l, r] of next) if (r === right) next.delete(l);
      next.set(selectedLeft, right);
      return next;
    });
    setSelectedLeft(null);
    haptic(8); // a small blip confirms the connection landed
  };

  const allConnected = chosen.size === pairs.length;
  const pickingMatch = selectedLeft !== null;

  // Tell the learner exactly what to do next — the format isn't self-evident.
  const guidance = answered
    ? ""
    : pickingMatch
      ? "Now tap its match →"
      : chosen.size === 0
        ? "Tap a word on the left, then tap its match on the right."
        : allConnected
          ? "Tap Check — or tap a pair to change it."
          : "Tap the next word.";

  return (
    <div className="flex flex-col gap-4">
      {!answered && (
        <p className="text-muted text-sm" aria-live="polite">
          {guidance}
        </p>
      )}
      <div className="grid grid-cols-2 gap-3">
        {/* Cues (left) — authored order */}
        <div className="flex flex-col gap-2">
          {lefts.map((left) => {
            const linked = chosen.has(left);
            const isRight =
              answered && chosen.get(left) === correctRight.get(left);
            const isWrong = answered && !isRight;
            return (
              <button
                key={left}
                disabled={answered}
                onClick={() => selectLeft(left)}
                aria-label={
                  answered
                    ? isRight
                      ? `${left}: correct`
                      : `${left}: incorrect, correct match is ${correctRight.get(left)}`
                    : undefined
                }
                className={cn(
                  "rounded-token border-border bg-surface relative flex min-h-12 items-center justify-center border px-3 py-2 text-xl transition-colors",
                  "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                  !answered &&
                    selectedLeft === left &&
                    "border-primary ring-primary ring-2",
                  !answered &&
                    selectedLeft !== left &&
                    "hover:border-primary hover:bg-primary-subtle",
                  isRight && "border-success bg-success-subtle",
                  isWrong && "border-error bg-error-subtle",
                )}
              >
                <span {...scriptProps(left)}>{left}</span>
                {linked && !answered && (
                  <span className="bg-primary text-on-primary absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full text-xs">
                    {numberOf(left)}
                  </span>
                )}
                {/* Correctness as a glyph, not just colour (D-§7 / MOH-70). */}
                {answered && (
                  <span
                    className={cn(
                      "text-on-primary absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full text-xs",
                      isRight ? "bg-success" : "bg-error",
                    )}
                    aria-hidden
                  >
                    {isRight ? "✓" : "✗"}
                  </span>
                )}
                {isWrong && (
                  <span
                    className="text-success absolute right-2 text-sm"
                    {...scriptProps(correctRight.get(left) ?? "")}
                  >
                    {correctRight.get(left)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Partners (right) — shuffled */}
        <div className="flex flex-col gap-2">
          {rights.map((right) => {
            const owner = leftForRight(right);
            return (
              <button
                key={right}
                disabled={answered}
                onClick={() => selectRight(right)}
                className={cn(
                  "rounded-token border-border bg-surface relative flex min-h-12 items-center justify-center border px-3 py-2 text-xl transition-colors",
                  "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                  !answered &&
                    owner === undefined &&
                    "hover:border-primary hover:bg-primary-subtle",
                  // When a cue is selected, the unlinked partners are the next
                  // action — ring them so it's obvious where to tap.
                  !answered &&
                    pickingMatch &&
                    owner === undefined &&
                    "border-primary ring-primary/40 ring-2",
                  !answered && owner !== undefined && "border-primary",
                  answered && "opacity-80",
                )}
              >
                <span {...scriptProps(right)}>{right}</span>
                {owner !== undefined && !answered && (
                  <span className="bg-primary text-on-primary absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full text-xs">
                    {numberOf(owner)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {!answered && (
        <Button onClick={() => onCheck(chosen)} disabled={!allConnected}>
          {allConnected ? "Check" : `Check · ${chosen.size}/${pairs.length}`}
        </Button>
      )}
    </div>
  );
}
