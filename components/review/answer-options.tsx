"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";
import { shuffle } from "@/lib/shuffle";

interface AnswerOptionsProps {
  choices: string[];
  correctAnswer: string;
  /** The choice the learner picked, or null while still answering. */
  answeredWith: string | null;
  onSelect: (choice: string) => void;
}

/**
 * "select" format: tap one option. Answering is a single tap (≤2-tap rule).
 * After answering, the correct choice goes green and a wrong pick goes red.
 */
export function AnswerOptions({
  choices,
  correctAnswer,
  answeredWith,
  onSelect,
}: AnswerOptionsProps) {
  const ordered = useMemo(() => shuffle(choices), [choices]);
  const answered = answeredWith !== null;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {ordered.map((choice) => {
        const isCorrect = choice === correctAnswer;
        const isPicked = choice === answeredWith;
        return (
          <button
            key={choice}
            disabled={answered}
            onClick={() => onSelect(choice)}
            className={cn(
              "rounded-token border-border bg-surface flex min-h-14 items-center justify-center border px-4 py-3 transition-colors",
              "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
              !answered && "hover:border-primary hover:bg-primary-subtle",
              answered && isCorrect && "border-success bg-success-subtle",
              answered &&
                isPicked &&
                !isCorrect &&
                "border-error bg-error-subtle",
              answered && !isCorrect && !isPicked && "opacity-60",
            )}
          >
            <span className="text-2xl" lang="ar" dir="rtl">
              {choice}
            </span>
          </button>
        );
      })}
    </div>
  );
}
