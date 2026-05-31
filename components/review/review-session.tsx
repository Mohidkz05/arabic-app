"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge, Button, Card, Container } from "@/components/ui";
import { useSettings } from "@/components/providers";
import { getAllCards } from "@/lib/content";
import { isAnswerCorrect } from "@/lib/core/grade";
import { newReviewState, reviewCard, type ReviewState } from "@/lib/core/fsrs";
import { buildSession, type ReviewItem } from "@/lib/core/session";
import type { Card as CardModel, Grade } from "@/lib/core/types";
import { AnswerInput } from "./answer-input";
import { Hint } from "./hint";
import { ReviewFeedback } from "./review-feedback";
import { SessionComplete } from "./session-complete";

// Session "feel" knobs (UI spec). Named so they're discoverable and tunable.
const AUTO_ADVANCE_MS = 1600; // R2: dwell on a correct answer before moving on
const ON_A_ROLL_AT = 2; // show within-session momentum from this streak up
const MAX_CONSECUTIVE_SAME = 1; // interleave: don't repeat a card type in a row

const keyOf = (card: CardModel): string => card.interleaveKey ?? card.domain;

function buildQueue(limit: number): ReviewItem[] {
  const now = new Date();
  const items = getAllCards().map((card) => ({
    card,
    state: newReviewState(now),
  }));
  return buildSession(items, {
    now,
    keyOf,
    maxConsecutiveSameType: MAX_CONSECUTIVE_SAME,
    limit,
  });
}

type Result = "correct" | "incorrect" | null;

export function ReviewSession() {
  const { sessionSize, showTransliteration } = useSettings();
  const [queue] = useState<ReviewItem[]>(() => buildQueue(sessionSize));
  // Per-card FSRS state, updated on each grade. Held in a ref (not rendered) for
  // now; Milestone 5 (MOH-31) persists this map to local storage.
  const statesRef = useRef<Map<string, ReviewState> | null>(null);
  if (statesRef.current === null) {
    statesRef.current = new Map(queue.map((it) => [it.card.id, it.state]));
  }
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [streak, setStreak] = useState(0);

  const total = queue.length;
  const card = index < total ? queue[index].card : null;
  const cardId = card?.id ?? "";

  const advance = useCallback(
    (grade: Grade) => {
      const store = statesRef.current!;
      const s = store.get(cardId);
      if (s) store.set(cardId, reviewCard(s, grade));
      setIndex((i) => i + 1);
      setResult(null);
    },
    [cardId],
  );

  // R2: auto-advance only on a CORRECT answer; wrong answers wait for the learner.
  useEffect(() => {
    if (result !== "correct") return;
    const t = setTimeout(() => advance("good"), AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [result, advance]);

  if (total === 0) {
    return (
      <Container
        width="sm"
        className="flex flex-1 flex-col items-center justify-center py-24"
      >
        <Card className="text-center">
          <p className="text-ink text-lg font-medium">Nothing due right now.</p>
          <p className="text-muted mt-1">
            Come back later for your next review.
          </p>
          <Link href="/" className="mt-4 inline-block">
            <Button variant="outline">Back to Today</Button>
          </Link>
        </Card>
      </Container>
    );
  }

  if (index >= total) return <SessionComplete reviewed={total} />;

  const c = card!;
  const progress = Math.round((index / total) * 100);

  function answer(given: string) {
    const correct = isAnswerCorrect(c, given);
    setResult(correct ? "correct" : "incorrect");
    setStreak((s) => (correct ? s + 1 : 0));
  }

  function giveUp() {
    setResult("incorrect");
    setStreak(0);
  }

  return (
    <Container width="sm" className="flex flex-1 flex-col gap-6 py-8">
      {/* Header: progress + within-session momentum + a subtle exit (R5) */}
      <div className="flex flex-col gap-2">
        <div className="text-muted flex items-center justify-between text-sm">
          <span>
            Card {index + 1} of {total}
          </span>
          <div className="flex items-center gap-3">
            {streak >= ON_A_ROLL_AT && (
              <span className="text-secondary font-medium">
                On a roll · {streak}
              </span>
            )}
            <Link href="/" className="hover:text-ink" aria-label="End session">
              ✕
            </Link>
          </div>
        </div>
        <div className="bg-border h-1.5 w-full overflow-hidden rounded-full">
          <div
            className="bg-primary h-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Card className="flex flex-col gap-5">
        <Badge tone="primary">{c.label ?? c.domain}</Badge>
        <p className="text-ink text-xl">{c.prompt}</p>

        <AnswerInput
          key={c.id}
          card={c}
          result={result}
          onAnswer={answer}
          onGiveUp={giveUp}
        />

        {result === null && <Hint note={c.note} termIds={c.terms} />}

        {result !== null && (
          <ReviewFeedback
            card={c}
            result={result}
            transliteration={
              showTransliteration ? c.transliteration : undefined
            }
            onAdvance={advance}
          />
        )}
      </Card>
    </Container>
  );
}
