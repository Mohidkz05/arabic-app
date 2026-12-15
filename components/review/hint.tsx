"use client";

import { useState } from "react";
import { getTerm, type GlossaryTerm } from "@/lib/content/glossary";
import { MixedText } from "@/components/ui";

/**
 * On-demand help for a card (D18). Surfaces the method note + plain-language
 * definitions of the grammar terms it touches — *contextually*, only when the
 * learner asks. Replaces the always-on glossary chips (people don't consult a
 * separate reference; they want help in the moment).
 */
export function Hint({ note, termIds }: { note?: string; termIds?: string[] }) {
  const [open, setOpen] = useState(false);

  const terms = (termIds ?? [])
    .map(getTerm)
    .filter((t): t is GlossaryTerm => t !== undefined);
  if (!note && terms.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="text-primary w-fit text-sm font-medium underline-offset-2 hover:underline"
      >
        {open ? "Hide hint" : "Need a hint?"}
      </button>

      {open && (
        <div className="rounded-token border-border bg-canvas leading-arabic flex flex-col gap-2 border p-3 text-sm">
          {note && (
            <p className="text-ink">
              <MixedText text={note} />
            </p>
          )}
          {terms.map((t) => (
            <p key={t.id} className="text-muted">
              <span className="text-ink font-medium">{t.term}:</span>{" "}
              {t.definition}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
