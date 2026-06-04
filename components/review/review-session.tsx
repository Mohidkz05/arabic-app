"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Badge, Button, Card, Container } from "@/components/ui";
import { useSettings } from "@/components/providers";
import { getAllCards, getLessons, getProgressionStages } from "@/lib/content";
import {
  masteryState,
  newReviewState,
  reviewCard,
  type ReviewState,
} from "@/lib/core/fsrs";
import { buildLearningSession, cardStepCount } from "@/lib/core/learning";
import { buildProgression } from "@/lib/core/progression";
import type { Grade } from "@/lib/core/types";
import { AnswerInput } from "./answer-input";
import { Hint } from "./hint";
import { ReviewFeedback } from "./review-feedback";
import { SessionComplete } from "./session-complete";
import { TeachStep } from "./teach-step";

const AUTO_ADVANCE_MS = 1600; // R2: dwell on a correct answer before moving on
const ON_A_ROLL_AT = 2; // show within-session momentum from this streak up

type Result = "correct" | "incorrect" | null;

/** Progress + within-session momentum + a subtle exit (R5). */
function SessionHeader({
  index,
  total,
  streak,
}: {
  index: number;
  total: number;
  streak: number;
}) {
  const progress = Math.round((index / total) * 100);
  return (
    <div className="flex flex-col gap-2">
      <div className="text-muted flex items-center justify-between text-sm">
        <span>
          Step {Math.min(index + 1, total)} of {total}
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
  );
}

export function ReviewSession() {
  const { sessionSize, showTransliteration } = useSettings();

  // Compose the session once: the system walks lessons (teach → practice),
  // it isn't a flat quiz (D19). FSRS state lives in a stable map (persisted in M6).
  const [{ steps, states }] = useState(() => {
    const now = new Date();
    const items = getAllCards().map((card) => ({
      card,
      state: newReviewState(now),
    }));
    const byId = new Map(items.map((it) => [it.card.id, it]));
    return {
      steps: buildLearningSession(getLessons(), byId, { limit: sessionSize }),
      states: new Map<string, ReviewState>(
        items.map((it) => [it.card.id, it.state]),
      ),
    };
  });

  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [streak, setStreak] = useState(0);

  const total = steps.length;
  const step = index < total ? steps[index] : null;

  const goNext = useCallback(() => {
    setIndex((i) => i + 1);
    setResult(null);
  }, []);

  const gradeAndAdvance = useCallback(
    (cardId: string, grade: Grade) => {
      const s = states.get(cardId);
      if (s) states.set(cardId, reviewCard(s, grade));
      goNext();
    },
    [states, goNext],
  );

  // R2: auto-advance only on a CORRECT answer; wrong answers wait for the learner.
  useEffect(() => {
    if (result !== "correct" || step?.kind !== "card") return;
    const id = step.item.card.id;
    const t = setTimeout(() => gradeAndAdvance(id, "good"), AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [result, step, gradeAndAdvance]);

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

  if (step === null) {
    // Peak-end open loop (D24/D25): tease the stage in progress, derived from
    // the session's own (in-memory) mastery. Persists for real once M6 lands.
    const masteryById = new Map(
      [...states].map(([id, s]) => [id, masteryState(s)]),
    );
    const nodes = buildProgression(getProgressionStages(masteryById));
    const current = nodes.find((n) => n.zone === "current");
    const nextUp =
      current?.title && current.outcome
        ? { title: current.title, outcome: current.outcome }
        : null;
    return <SessionComplete reviewed={cardStepCount(steps)} nextUp={nextUp} />;
  }

  if (step.kind === "teach") {
    return (
      <Container width="sm" className="flex flex-1 flex-col gap-6 py-8">
        <SessionHeader index={index} total={total} streak={streak} />
        <TeachStep lesson={step.lesson} onContinue={goNext} />
      </Container>
    );
  }

  const c = step.item.card;

  return (
    <Container width="sm" className="flex flex-1 flex-col gap-6 py-8">
      <SessionHeader index={index} total={total} streak={streak} />

      <Card className="flex flex-col gap-5">
        <Badge tone="primary">{c.label ?? c.domain}</Badge>
        <p className="text-ink text-xl">{c.prompt}</p>

        <AnswerInput
          key={c.id}
          card={c}
          result={result}
          onAnswer={(correct) => {
            setResult(correct ? "correct" : "incorrect");
            setStreak((s) => (correct ? s + 1 : 0));
          }}
          onGiveUp={() => {
            setResult("incorrect");
            setStreak(0);
          }}
        />

        {result === null && <Hint note={c.note} termIds={c.terms} />}

        {result !== null && (
          <ReviewFeedback
            card={c}
            result={result}
            transliteration={
              showTransliteration ? c.transliteration : undefined
            }
            onAdvance={(g) => gradeAndAdvance(c.id, g)}
          />
        )}
      </Card>
    </Container>
  );
}
