"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { getTerm, type GlossaryTerm } from "@/lib/content/glossary";

/**
 * Tap-to-define chips for the grammar terms a card touches (D15, MOH-61). One
 * tap reveals a plain-language definition inline — so jargon never blocks a
 * beginner, and it stays within the ≤2-tap rule (D11).
 */
export function GlossaryChips({ termIds }: { termIds?: string[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const terms = (termIds ?? [])
    .map(getTerm)
    .filter((t): t is GlossaryTerm => t !== undefined);
  if (terms.length === 0) return null;

  const open = terms.find((t) => t.id === openId);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {terms.map((t) => {
          const isOpen = t.id === openId;
          return (
            <button
              key={t.id}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : t.id)}
              className={cn(
                "rounded-token border px-2.5 py-1 text-xs font-medium transition-colors",
                isOpen
                  ? "border-primary bg-primary-subtle text-primary"
                  : "border-border text-muted hover:border-primary hover:text-primary",
              )}
            >
              {t.term} <span aria-hidden>ⓘ</span>
            </button>
          );
        })}
      </div>

      {open && (
        <div className="rounded-token border-border bg-canvas border p-3 text-sm">
          <p className="text-ink">{open.definition}</p>
          {open.example && (
            <p className="text-muted mt-1" dir="auto">
              {open.example}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
