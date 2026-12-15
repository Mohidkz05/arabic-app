"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import {
  applyPattern,
  PLACEHOLDERS,
  type RootSlot,
} from "@/lib/core/morphology";
import { Segments } from "./segments";
import {
  MACHINE_PATTERNS,
  MACHINE_ROOTS,
  machineWord,
} from "@/lib/content/word-machine";

const SLOT_TEXT: Record<RootSlot, string> = {
  0: "text-root-1",
  1: "text-root-2",
  2: "text-root-3",
};

/**
 * The pattern machine (D32), public edition: pick a root and a pattern, and
 * the deterministic engine in lib/core/morphology builds the word. Root
 * letters keep their slot colour in every form, so the root stays visible.
 */
export function PatternMachine() {
  const [rootId, setRootId] = useState(MACHINE_ROOTS[0].id);
  const [patternId, setPatternId] = useState(MACHINE_PATTERNS[1].id);
  const [touched, setTouched] = useState(false);
  const name = useId();

  const root = MACHINE_ROOTS.find((r) => r.id === rootId)!;
  const pattern = MACHINE_PATTERNS.find((p) => p.id === patternId)!;
  const segments = applyPattern(root.letters, pattern.template);
  const word = machineWord(rootId, patternId);
  const runKey = `${rootId}:${patternId}`;

  return (
    <div className="bg-surface border-ink flex flex-col border-2">
      {/* The root at poster scale, each letter over its slot on the scale. */}
      <div className="border-ink flex items-end justify-between gap-4 border-b-2 px-5 pt-4 pb-3 sm:px-7">
        <p className="text-muted max-w-[12ch] pb-2 text-sm leading-snug font-medium">
          Root <span className="text-ink">·</span> {root.sense}
        </p>
        <bdi
          lang="ar"
          dir="rtl"
          key={`root-${rootId}`}
          className="flex gap-3 sm:gap-5"
          aria-label={`Root ${root.letters.join(" ")}`}
        >
          {root.letters.map((letter, i) => {
            const slot = i as RootSlot;
            return (
              <span key={slot} className="flex flex-col items-center">
                <span
                  className={cn(
                    "font-kufi text-[clamp(3.5rem,9vw,6rem)] leading-[1.1] font-bold",
                    SLOT_TEXT[slot],
                    touched && "machine-plate",
                  )}
                  style={
                    touched
                      ? ({
                          "--plate-delay": `${slot * 110}ms`,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  {letter}
                </span>
                <span
                  className={cn(
                    "font-arabic text-lg leading-none",
                    SLOT_TEXT[slot],
                  )}
                  aria-hidden
                >
                  {PLACEHOLDERS[slot]}
                </span>
              </span>
            );
          })}
        </bdi>
      </div>

      <div className="flex flex-col gap-5 px-5 py-5 sm:px-7">
        <fieldset className="flex flex-col gap-2">
          <legend className="text-ink mb-2 text-sm font-semibold">
            1. Pick a root
          </legend>
          <div className="flex flex-wrap gap-2">
            {MACHINE_ROOTS.map((r) => (
              <label key={r.id} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${name}-root`}
                  value={r.id}
                  checked={rootId === r.id}
                  onChange={() => {
                    setRootId(r.id);
                    setTouched(true);
                  }}
                  className="peer sr-only"
                />
                <span className="border-ink text-ink peer-checked:bg-ink-field peer-checked:text-paper-text peer-focus-visible:outline-primary hover:bg-canvas flex min-h-11 items-center gap-2 border-2 px-3 text-sm font-medium peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2">
                  <bdi lang="ar" dir="rtl" className="text-base">
                    {r.letters.join(" ")}
                  </bdi>
                  <span>{r.sense}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-ink mb-2 text-sm font-semibold">
            2. Pour it into a pattern
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {MACHINE_PATTERNS.map((p) => (
              <label key={p.id} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${name}-pattern`}
                  value={p.id}
                  checked={patternId === p.id}
                  onChange={() => {
                    setPatternId(p.id);
                    setTouched(true);
                  }}
                  className="peer sr-only"
                />
                <span className="border-border peer-checked:border-ink peer-checked:bg-canvas hover:border-ink peer-focus-visible:outline-primary flex min-h-11 items-center justify-between gap-2 border-2 px-3 py-1.5 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2">
                  <span className="text-muted text-xs leading-tight">
                    {p.meaning}
                  </span>
                  <span className="text-ink shrink-0 text-lg">
                    <bdi lang="ar" dir="rtl">
                      <Segments
                        segments={applyPattern(PLACEHOLDERS, p.template)}
                      />
                    </bdi>
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* The built word. Keyed so each new build replays the print. */}
        <output
          aria-live="polite"
          className="bg-canvas flex items-center justify-between gap-4 px-4 py-3"
        >
          <span className="flex flex-col">
            <span className="text-ink text-lg font-semibold italic">
              {word.translit}
            </span>
            <span className="text-muted text-sm">{word.gloss}</span>
          </span>
          {/* Size lives on the wrapper and weight on the child: the global
              [lang="ar"] rule is unlayered and would override utilities. */}
          <span className="text-ink text-[clamp(2.1rem,5vw,2.9rem)]">
            <bdi
              key={runKey}
              lang="ar"
              dir="rtl"
              className={cn("block", touched && "machine-ink")}
            >
              <span className="font-bold">
                <Segments segments={segments} pull={touched} />
              </span>
            </bdi>
          </span>
        </output>
      </div>
    </div>
  );
}
