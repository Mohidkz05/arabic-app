import { Button } from "@/components/ui";
import type { Card, Grade } from "@/lib/core/types";

/**
 * Post-answer feedback + advance controls. Correct → celebrate + optional
 * Easy/Hard nudge (auto-advances anyway). Incorrect → show the answer + the
 * note, and wait for the learner to continue (R2).
 */
export function ReviewFeedback({
  card,
  result,
  transliteration,
  onAdvance,
}: {
  card: Card;
  result: "correct" | "incorrect";
  /** Romanization to show under the answer (when the toggle is on). */
  transliteration?: string;
  onAdvance: (grade: Grade) => void;
}) {
  // "match" reveals the correct pairing on the board itself, so there's no single
  // answer/transliteration line to show here.
  const isMatch = card.format === "match";

  if (result === "correct") {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-success font-medium">Correct ✓</p>
        {!isMatch && transliteration && (
          <p className="text-muted text-sm">
            <span lang="ar" dir="rtl">
              {card.answer}
            </span>{" "}
            · <span className="italic">{transliteration}</span>
          </p>
        )}
        {card.note && <p className="text-muted text-sm">{card.note}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => onAdvance("good")}>
            Next →
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onAdvance("easy")}>
            Too easy
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onAdvance("hard")}>
            Tricky
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-error font-medium">Not quite.</p>
      {!isMatch && (
        <p className="text-muted text-sm">
          Answer:{" "}
          <span className="text-ink text-xl" lang="ar" dir="rtl">
            {card.answer}
          </span>
          {transliteration && (
            <span className="italic"> · {transliteration}</span>
          )}
        </p>
      )}
      {card.note && <p className="text-muted text-sm">{card.note}</p>}
      <Button size="sm" onClick={() => onAdvance("again")} className="w-fit">
        Got it, continue →
      </Button>
    </div>
  );
}
