"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Badge, Button, Card, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { celebrateLesson } from "@/lib/celebrate";
import { useHasHydrated, useSettings } from "@/components/providers";
import { getAllCards, getLessons, getProgressionStages } from "@/lib/content";
import { newReviewState } from "@/lib/core/fsrs";
import { cardStepCount, composeDailySession } from "@/lib/core/learning";
import { buildProgression } from "@/lib/core/progression";
import type { ReviewItem } from "@/lib/core/session";
import type { Grade } from "@/lib/core/types";
import { masteryMap, useAppStore } from "@/lib/store/app-store";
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

/**
 * The review session. Gated on store hydration so the queue is composed from the
 * learner's *persisted* memory state (M6), not the empty default — otherwise a
 * pre-hydration mount would treat every card as new.
 */
export function ReviewSession() {
  const hydrated = useHasHydrated();
  if (!hydrated) {
    return (
      <Container
        width="sm"
        className="flex flex-1 items-center justify-center py-24"
      >
        <p className="text-muted">Loading…</p>
      </Container>
    );
  }
  return <ReviewSessionInner />;
}

function ReviewSessionInner() {
  const { sessionSize, showTransliteration } = useSettings();
  const gradeCard = useAppStore((s) => s.gradeCard);
  const markStudiedToday = useAppStore((s) => s.markStudiedToday);

  // Compose the session once, from a snapshot of persisted state at mount. The
  // system walks due reviews then new material (D19); it isn't a flat quiz.
  const [steps] = useState(() => {
    const now = new Date();
    const reviewStates = useAppStore.getState().reviewStates;
    const itemsById = new Map<string, ReviewItem>(
      getAllCards().map((card) => [
        card.id,
        { card, state: reviewStates[card.id] ?? newReviewState(now) },
      ]),
    );
    return composeDailySession(getLessons(), itemsById, {
      limit: sessionSize,
      now,
      keyOf: (card) => card.interleaveKey ?? card.domain,
    });
  });

  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [streak, setStreak] = useState(0);

  const total = steps.length;
  const step = index < total ? steps[index] : null;
  const done = step === null && total > 0;

  const goNext = useCallback(() => {
    setIndex((i) => i + 1);
    setResult(null);
  }, []);

  const gradeAndAdvance = useCallback(
    (cardId: string, grade: Grade) => {
      gradeCard(cardId, grade);
      goNext();
    },
    [gradeCard, goNext],
  );

  // R2: auto-advance only on a CORRECT answer; wrong answers wait for the learner.
  useEffect(() => {
    if (result !== "correct" || step?.kind !== "card") return;
    const id = step.item.card.id;
    const t = setTimeout(() => gradeAndAdvance(id, "good"), AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [result, step, gradeAndAdvance]);

  // Record the studied day once the session is finished (behaviour, not a score).
  useEffect(() => {
    if (done) markStudiedToday();
  }, [done, markStudiedToday]);

  // Tier-2 celebration (D26): entering a new lesson's teach step (not the first)
  // means the previous lesson — or the cleared review block — just finished.
  useEffect(() => {
    if (step?.kind === "teach" && index > 0) celebrateLesson();
  }, [step, index]);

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
    // Peak-end open loop (D24/D25): tease the stage in progress from the now
    // *persisted* mastery, so it reflects real progress across sessions.
    const reviewStates = useAppStore.getState().reviewStates;
    const cardIds = getAllCards().map((c) => c.id);
    const nodes = buildProgression(
      getProgressionStages(masteryMap(reviewStates, cardIds)),
    );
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
        <TeachStep
          title={step.title}
          teach={step.teach}
          lessonStart={step.lessonStart}
          onContinue={goNext}
        />
      </Container>
    );
  }

  const c = step.item.card;

  return (
    <Container width="sm" className="flex flex-1 flex-col gap-6 py-8">
      <SessionHeader index={index} total={total} streak={streak} />

      <Card
        className={cn(
          "flex flex-col gap-5",
          result === "correct" && "animate-flash-success",
        )}
      >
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
