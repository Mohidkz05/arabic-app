"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge, Button, Card, Container, Input } from "@/components/ui";
import { useSettings } from "@/components/providers";
import { getAllCards } from "@/lib/content";
import type { SarfCard } from "@/lib/content/schema";
import { newReviewState, reviewCard, type ReviewState } from "@/lib/core/fsrs";
import { buildSession, type ReviewItem } from "@/lib/core/session";
import type { Card as CardModel, Grade } from "@/lib/core/types";
import { AnswerOptions } from "./answer-options";
import { SessionComplete } from "./session-complete";
import { TokenBuilder } from "./token-builder";

const SKILL_LABELS: Record<string, string> = {
  conjugate: "Ṣarf · conjugate",
  "identify-pattern": "Ṣarf · identify pattern",
  derive: "Ṣarf · derive",
};

const keyOf = (card: CardModel): string =>
  (card as Partial<SarfCard>).skill ?? card.domain;

const norm = (s: string): string => s.trim();

function buildQueue(limit: number): ReviewItem[] {
  const now = new Date();
  const items = getAllCards().map((card) => ({
    card,
    state: newReviewState(now),
  }));
  return buildSession(items, { now, keyOf, maxConsecutiveSameType: 1, limit });
}

type Result = "correct" | "incorrect" | null;

export function ReviewSession() {
  const { sessionSize } = useSettings();
  const [queue] = useState<ReviewItem[]>(() => buildQueue(sessionSize));
  // Per-card FSRS state, updated on each grade. Held in a ref (not rendered) for
  // now; Milestone 5 (MOH-31) persists this map to local storage.
  const statesRef = useRef<Map<string, ReviewState> | null>(null);
  if (statesRef.current === null) {
    statesRef.current = new Map(queue.map((it) => [it.card.id, it.state]));
  }
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [streak, setStreak] = useState(0);
  const [reviewed, setReviewed] = useState(0);

  const total = queue.length;
  const card = index < total ? queue[index].card : null;
  const cardId = card?.id ?? "";

  const advance = useCallback(
    (grade: Grade) => {
      const store = statesRef.current!;
      const s = store.get(cardId);
      if (s) store.set(cardId, reviewCard(s, grade));
      setReviewed((n) => n + 1);
      setIndex((i) => i + 1);
      setResult(null);
      setPicked(null);
      setTyped("");
    },
    [cardId],
  );

  // R2: auto-advance only on a CORRECT answer; wrong answers wait for the learner.
  useEffect(() => {
    if (result !== "correct") return;
    const t = setTimeout(() => advance("good"), 1600);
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

  if (index >= total) return <SessionComplete reviewed={reviewed} />;

  const c = card!;
  const format = c.format ?? "flip";
  const note = (c as Partial<SarfCard>).note;
  const progress = Math.round((index / total) * 100);

  function answerWith(given: string) {
    const correct = norm(given) === norm(c.answer);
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
            {streak >= 2 && (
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
        <Badge tone="primary">{SKILL_LABELS[keyOf(c)] ?? c.domain}</Badge>
        <p className="text-ink text-xl">{c.prompt}</p>

        {/* Answer affordance, by format */}
        {format === "select" && c.choices && (
          <AnswerOptions
            choices={c.choices}
            correctAnswer={c.answer}
            answeredWith={picked}
            onSelect={(choice) => {
              setPicked(choice);
              answerWith(choice);
            }}
          />
        )}

        {format === "build" && c.tiles && (
          <TokenBuilder
            key={c.id}
            tiles={c.tiles}
            distractorTiles={c.distractorTiles}
            correctAnswer={c.answer}
            result={result}
            onSubmit={answerWith}
          />
        )}

        {format === "typed" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (result === null) answerWith(typed);
            }}
          >
            <Input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Type your answer…"
              dir="rtl"
              lang="ar"
              disabled={result !== null}
              autoFocus
            />
          </form>
        )}

        {(format === "flip" || format === "typed") && result === null && (
          <Button onClick={() => answerWith(typed)} className="w-fit">
            {format === "typed" ? "Check" : "Reveal answer"}
          </Button>
        )}

        {/* Escape hatch (R3) */}
        {result === null && (
          <button
            onClick={giveUp}
            className="text-muted hover:text-ink w-fit text-sm underline-offset-2 hover:underline"
          >
            I don&apos;t know
          </button>
        )}

        {/* Result + actions */}
        {result === "correct" && (
          <div className="flex flex-col gap-3">
            <p className="text-success font-medium">Correct ✓</p>
            {note && <p className="text-muted text-sm">{note}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" onClick={() => advance("good")}>
                Next →
              </Button>
              <Button size="sm" variant="ghost" onClick={() => advance("easy")}>
                Too easy
              </Button>
              <Button size="sm" variant="ghost" onClick={() => advance("hard")}>
                Tricky
              </Button>
            </div>
          </div>
        )}

        {result === "incorrect" && (
          <div className="flex flex-col gap-3">
            <p className="text-error font-medium">Not quite.</p>
            {format !== "build" && (
              <p className="text-muted text-sm">
                Answer:{" "}
                <span className="text-ink text-xl" lang="ar" dir="rtl">
                  {c.answer}
                </span>
              </p>
            )}
            {note && <p className="text-muted text-sm">{note}</p>}
            <Button
              size="sm"
              onClick={() => advance("again")}
              className="w-fit"
            >
              Got it, continue →
            </Button>
          </div>
        )}
      </Card>
    </Container>
  );
}
