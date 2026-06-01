"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { isAnswerCorrect, isMatchCorrect } from "@/lib/core/grade";
import type { Card } from "@/lib/core/types";
import { AnswerOptions } from "./answer-options";
import { MatchBoard } from "./match-board";
import { TokenBuilder } from "./token-builder";

type Result = "correct" | "incorrect" | null;

/**
 * Renders the answer affordance for a card's `format`, grades the produced answer
 * against core (so grading stays pure and testable), and reports correctness up.
 * All format-specific branching lives here, so the review session stays
 * format-agnostic and a new format (cloze, listen — MOH-44) is a change to this
 * one file. Mount with `key={card.id}` so input state resets per card.
 */
export function AnswerInput({
  card,
  result,
  onAnswer,
  onGiveUp,
}: {
  card: Card;
  result: Result;
  onAnswer: (correct: boolean) => void;
  onGiveUp: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const format = card.format ?? "flip";
  const answered = result !== null;

  return (
    <div className="flex flex-col gap-4">
      {format === "select" && card.choices && (
        <AnswerOptions
          choices={card.choices}
          correctAnswer={card.answer}
          answeredWith={picked}
          onSelect={(choice) => {
            setPicked(choice);
            onAnswer(isAnswerCorrect(card, choice));
          }}
        />
      )}

      {format === "build" && card.tiles && (
        <TokenBuilder
          tiles={card.tiles}
          distractorTiles={card.distractorTiles}
          result={result}
          onSubmit={(assembled) => onAnswer(isAnswerCorrect(card, assembled))}
        />
      )}

      {format === "match" && card.pairs && (
        <MatchBoard
          pairs={card.pairs}
          result={result}
          onCheck={(chosen) => onAnswer(isMatchCorrect(card, chosen))}
        />
      )}

      {format === "order" && card.sequence && (
        <TokenBuilder
          tiles={card.sequence}
          result={result}
          separator=" "
          onSubmit={(assembled) => onAnswer(isAnswerCorrect(card, assembled))}
        />
      )}

      {format === "typed" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!answered) onAnswer(isAnswerCorrect(card, typed));
          }}
        >
          <Input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="Type your answer…"
            dir="rtl"
            lang="ar"
            disabled={answered}
            autoFocus
          />
        </form>
      )}

      {(format === "flip" || format === "typed") && !answered && (
        <Button
          onClick={() =>
            onAnswer(format === "typed" ? isAnswerCorrect(card, typed) : false)
          }
          className="w-fit"
        >
          {format === "typed" ? "Check" : "Reveal answer"}
        </Button>
      )}

      {/* Escape hatch (R3) */}
      {!answered && (
        <button
          onClick={onGiveUp}
          className="text-muted hover:text-ink w-fit text-sm underline-offset-2 hover:underline"
        >
          I don&apos;t know
        </button>
      )}
    </div>
  );
}
