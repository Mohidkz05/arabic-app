"use client";

import Link from "next/link";
import { Badge, Button, Card, Container, Stat } from "@/components/ui";
import { ProgressionPath } from "@/components/progression/progression-path";
import { FirstRun } from "@/components/onboarding/first-run";
import {
  estimateMinutes,
  useHasHydrated,
  useSettings,
} from "@/components/providers";
import { getAllCards, getProgressionStages } from "@/lib/content";
import { newReviewState } from "@/lib/core/fsrs";
import { buildProgression } from "@/lib/core/progression";
import { dueCount } from "@/lib/core/session";
import { cardMastery, masteryMap, useAppStore } from "@/lib/store/app-store";
import { cardLabel } from "@/lib/format";

export default function Home() {
  const { sessionSize, identity } = useSettings();
  const hydrated = useHasHydrated();
  const onboarded = useAppStore((s) => s.onboarded);
  const reviewStates = useAppStore((s) => s.reviewStates);
  const studiedDays = useAppStore((s) => s.studiedDays);

  // Wait for the persisted store before deciding what to show, so a returning
  // (onboarded) learner never flashes the first-run, and a new one never flashes
  // the dashboard. Pre-hydration both server and client render this placeholder.
  if (!hydrated) {
    return (
      <Container
        width="xl"
        className="flex flex-1 flex-col gap-8 py-8 sm:py-10 lg:py-14"
      />
    );
  }
  // First-run beat → identity, then straight into lesson 1 (MOH-35).
  if (!onboarded) return <FirstRun />;

  // Real, persisted progress (M6). Before hydration the store is empty (every
  // card new), which matches the server render; real values flow in after.
  const cards = getAllCards();
  const now = new Date();
  const items = cards.map((card) => ({
    card,
    state: reviewStates[card.id] ?? newReviewState(now),
  }));
  const due = dueCount(items, now);
  const mastered = cards.filter(
    (c) => cardMastery(reviewStates, c.id) === "mastered",
  ).length;
  const sessionCount = Math.min(sessionSize, Math.max(due, 1));
  const minutes = estimateMinutes(sessionCount);
  const pathNodes = buildProgression(
    getProgressionStages(
      masteryMap(
        reviewStates,
        cards.map((c) => c.id),
      ),
    ),
  );

  return (
    <Container
      width="xl"
      className="flex flex-1 flex-col gap-8 py-8 sm:py-10 lg:py-14"
    >
      <header className="flex flex-col gap-1">
        <Badge tone="primary">Today</Badge>
        <h1 className="text-ink text-display font-semibold tracking-tight">
          {identity}
        </h1>
        <p className="text-muted text-lead">
          Every session is a vote for that.
        </p>
      </header>

      {/* Two columns from tablet up (action + stats beside the path) so mid-size
          windows don't show one over-wide column; stacks on phones. Gap scales. */}
      <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-8 lg:gap-10">
        <div className="flex flex-col gap-6">
          {/* The one-tap start — the hero action */}
          <Card className="flex flex-col gap-4 sm:p-8">
            <div className="flex flex-col gap-1">
              <span className="text-muted text-sm">Today&apos;s session</span>
              <span className="text-ink text-lg font-medium sm:text-xl">
                {cardLabel(sessionCount)} · ~{minutes} min
              </span>
            </div>
            <Link href="/review">
              <Button size="lg" className="w-full">
                Start session
              </Button>
            </Link>
          </Card>

          <div className="grid grid-cols-3 gap-3">
            <Stat label="Due" value={due} />
            <Stat label="Mastered" value={mastered} />
            <Stat label="Days studied" value={studiedDays.length} />
          </div>
        </div>

        <ProgressionPath nodes={pathNodes} />
      </div>
    </Container>
  );
}
