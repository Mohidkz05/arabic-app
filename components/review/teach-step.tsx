"use client";

import { useMemo, useState } from "react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Lesson } from "@/lib/core/types";

/**
 * The micro worked-example shown when a new lesson begins (D15, MOH-62) — now
 * revealed in **beats** (progressive disclosure) instead of one wall of text:
 * one idea appears per tap, then the worked example, then practice. Each beat
 * fades in, and a row of dots shows how far through the explanation you are
 * (a tiny goal-gradient). Keeps first exposure light and active, not a textbook.
 */

/** Split the body into sentence-sized beats, guarding common abbreviations. */
function toBeats(body: string): string[] {
  const GUARD = "․"; // one-dot leader, stands in for a period mid-abbreviation
  return body
    .replace(/(\b[ei])\.(g|e)\./gi, `$1${GUARD}$2${GUARD}`)
    .split(/(?<=[.!?؟])\s+/)
    .map((s) => s.replaceAll(GUARD, ".").trim())
    .filter(Boolean);
}

export function TeachStep({
  lesson,
  onContinue,
}: {
  lesson: Lesson;
  onContinue: () => void;
}) {
  const beats = useMemo(() => toBeats(lesson.teach.body), [lesson.teach.body]);
  const hasExample = Boolean(lesson.teach.example);
  // Total reveal steps: each sentence, plus the example as its own beat.
  const totalBeats = beats.length + (hasExample ? 1 : 0);

  // How many beats are shown. Start with the first sentence already visible.
  const [shown, setShown] = useState(1);
  const exampleVisible = hasExample && shown >= totalBeats;
  const moreToReveal = shown < totalBeats;

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-secondary text-xs font-semibold tracking-wide uppercase">
          New lesson
        </span>
        {/* Progress dots — how far through the explanation. */}
        <div className="flex gap-1.5" aria-hidden>
          {Array.from({ length: totalBeats }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                i < shown ? "bg-primary" : "bg-border",
              )}
            />
          ))}
        </div>
      </div>

      <h2 className="text-ink text-xl font-semibold">{lesson.title}</h2>

      <div className="flex flex-col gap-3">
        {beats.slice(0, shown).map((beat, i) => (
          <p key={i} className="text-ink animate-reveal leading-relaxed">
            {beat}
          </p>
        ))}

        {exampleVisible && (
          <div className="rounded-token bg-primary-subtle animate-reveal p-3">
            <p className="text-primary text-xs font-medium tracking-wide uppercase">
              Example
            </p>
            <p className="text-ink mt-1" dir="auto">
              {lesson.teach.example}
            </p>
          </div>
        )}
      </div>

      {moreToReveal ? (
        <Button
          variant="outline"
          onClick={() => setShown((n) => n + 1)}
          className="w-fit"
        >
          Continue →
        </Button>
      ) : (
        <Button onClick={onContinue} className="w-fit">
          Start practice →
        </Button>
      )}
    </Card>
  );
}
