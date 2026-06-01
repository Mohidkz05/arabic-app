"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { shuffle } from "@/lib/shuffle";

interface Tile {
  id: number;
  value: string;
}

interface TokenBuilderProps {
  tiles: string[];
  distractorTiles?: string[];
  /** null while answering; set once submitted/revealed. */
  result: "correct" | "incorrect" | null;
  /** Joins assembled tiles into the answer string: "" for build, " " for order. */
  separator?: string;
  onSubmit: (assembled: string) => void;
}

/**
 * Tap tiles to assemble an answer in order — production-level recall without an
 * Arabic keyboard. Powers both "build" (morpheme tiles → a word, `separator=""`)
 * and "order" (word/form tiles → a sequence, `separator=" "`). Affordances per UI
 * spec R4: visible answer slot, tap an assembled tile to remove it, Clear button.
 */
export function TokenBuilder({
  tiles,
  distractorTiles = [],
  result,
  separator = "",
  onSubmit,
}: TokenBuilderProps) {
  const bank = useMemo<Tile[]>(
    () =>
      shuffle([...tiles, ...distractorTiles]).map((value, id) => ({
        id,
        value,
      })),
    [tiles, distractorTiles],
  );
  const [assembled, setAssembled] = useState<Tile[]>([]);
  const answered = result !== null;

  const used = new Set(assembled.map((t) => t.id));
  const available = bank.filter((t) => !used.has(t.id));
  const assembledText = assembled.map((t) => t.value).join(separator);

  return (
    <div className="flex flex-col gap-4">
      {/* Answer slot (RTL: first tile sits on the right) */}
      <div
        dir="rtl"
        className={cn(
          "rounded-token border-border flex min-h-16 flex-wrap items-center gap-1 border border-dashed p-3",
          result === "correct" && "border-success bg-success-subtle",
          result === "incorrect" && "border-error bg-error-subtle",
        )}
      >
        {assembled.length === 0 && (
          <span className="text-muted text-sm" dir="ltr">
            Tap tiles to build the answer…
          </span>
        )}
        {assembled.map((t) => (
          <button
            key={t.id}
            disabled={answered}
            onClick={() => setAssembled((a) => a.filter((x) => x.id !== t.id))}
            className={cn(
              "rounded-token bg-surface border-border border px-3 py-1 text-2xl",
              result === "correct" && "animate-correct",
            )}
            lang="ar"
          >
            {t.value}
          </button>
        ))}
      </div>

      {!answered && (
        <>
          {/* Tile bank */}
          <div dir="rtl" className="flex flex-wrap gap-2">
            {available.map((t) => (
              <button
                key={t.id}
                onClick={() => setAssembled((a) => [...a, t])}
                className="rounded-token border-border bg-surface hover:border-primary hover:bg-primary-subtle border px-3 py-1.5 text-2xl transition-colors"
                lang="ar"
              >
                {t.value}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => onSubmit(assembledText)}
              disabled={assembled.length === 0}
            >
              Check
            </Button>
            <Button
              variant="ghost"
              onClick={() => setAssembled([])}
              disabled={assembled.length === 0}
            >
              Clear
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
