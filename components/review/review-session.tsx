"use client";

import { useState } from "react";
import { Badge, Button, Card, Container, Input } from "@/components/ui";
import { getAllCards } from "@/lib/content";
import type { SarfCard } from "@/lib/content/schema";
import { newReviewState, reviewCard, type ReviewState } from "@/lib/core/fsrs";
import { buildSession, type ReviewItem } from "@/lib/core/session";
import type { Card as CardModel, Grade } from "@/lib/core/types";
import { GradeButtons } from "./grade-buttons";
import { SessionComplete } from "./session-complete";

const SKILL_LABELS: Record<string, string> = {
  conjugate: "Ṣarf · conjugate",
  "identify-pattern": "Ṣarf · identify pattern",
  derive: "Ṣarf · derive",
};

/** Interleave (and label) by Ṣarf skill when present, else by domain. */
function keyOf(card: CardModel): string {
  return (card as Partial<SarfCard>).skill ?? card.domain;
}

/** Build today's queue once, with fresh review states (persistence is M3). */
function buildInitialQueue(): ReviewItem[] {
  const now = new Date();
  const items = getAllCards().map((card) => ({
    card,
    state: newReviewState(now),
  }));
  return buildSession(items, { now, keyOf, maxConsecutiveSameType: 1 });
}

export function ReviewSession() {
  const [queue] = useState<ReviewItem[]>(buildInitialQueue);
  // Per-card memory state, updated by FSRS on each grade. Not yet persisted
  // across reloads — Milestone 3 (MOH-31) saves this map to local storage.
  const [states, setStates] = useState<Map<string, ReviewState>>(
    () => new Map(queue.map((item) => [item.card.id, item.state])),
  );
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [reviewed, setReviewed] = useState(0);

  const total = queue.length;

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
        </Card>
      </Container>
    );
  }

  if (index >= total) return <SessionComplete reviewed={reviewed} />;

  const card = queue[index].card;
  const format = card.format ?? "flip";
  const note = (card as Partial<SarfCard>).note;
  const progress = Math.round((index / total) * 100);

  function reveal() {
    setRevealed(true);
  }

  function grade(g: Grade) {
    const next = reviewCard(states.get(card.id)!, g);
    setStates((prev) => new Map(prev).set(card.id, next));
    setReviewed((n) => n + 1);
    setIndex((i) => i + 1);
    setRevealed(false);
    setTyped("");
  }

  return (
    <Container width="sm" className="flex flex-1 flex-col gap-6 py-12">
      {/* Progress: cards done, not a streak — track behaviour, not a score. */}
      <div className="flex flex-col gap-2">
        <div className="text-muted flex justify-between text-sm">
          <span>
            Card {index + 1} of {total}
          </span>
          <span>{reviewed} reviewed</span>
        </div>
        <div className="bg-border h-1.5 w-full overflow-hidden rounded-full">
          <div
            className="bg-primary h-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Card className="flex flex-col gap-5">
        <Badge tone="primary">{SKILL_LABELS[keyOf(card)] ?? card.domain}</Badge>
        <p className="text-ink text-xl">{card.prompt}</p>

        {!revealed ? (
          <div className="flex flex-col gap-3">
            {format === "typed" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  reveal();
                }}
              >
                <Input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="Type your answer…"
                  dir="rtl"
                  lang="ar"
                  autoFocus
                />
              </form>
            )}
            <Button onClick={reveal} className="w-fit">
              Reveal answer
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {format === "typed" && typed && (
              <p className="text-muted text-sm">
                You typed:{" "}
                <span dir="rtl" lang="ar">
                  {typed}
                </span>
              </p>
            )}
            <div className="border-border flex flex-col gap-2 border-t pt-4">
              <p className="text-ink text-2xl" dir="rtl" lang="ar">
                {card.answer}
              </p>
              {card.example && (
                <p className="text-ink" dir="rtl" lang="ar">
                  {card.example}
                </p>
              )}
              {note && <p className="text-muted text-sm">{note}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-muted text-sm">How well did you recall it?</p>
              <GradeButtons onGrade={grade} />
            </div>
          </div>
        )}
      </Card>
    </Container>
  );
}
