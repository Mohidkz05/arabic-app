"use client";

import Link from "next/link";
import { Badge, Button, Card, Container, Stat } from "@/components/ui";
import { ProgressionPath } from "@/components/progression/progression-path";
import { estimateMinutes, useSettings } from "@/components/providers";
import { getAllCards, getProgressionStages } from "@/lib/content";
import { buildProgression } from "@/lib/core/progression";
import { cardLabel } from "@/lib/format";

export default function Home() {
  const { sessionSize, identity } = useSettings();
  // No persistence yet (M5): every card is new, so everything is "due".
  const due = getAllCards().length;
  const sessionCount = Math.min(sessionSize, due);
  const minutes = estimateMinutes(sessionCount);
  // Mastery seam: empty until persistence (M6) → every item reads "new", so the
  // path shows stage 1 current with the next 2 revealed and the rest fogged.
  const pathNodes = buildProgression(getProgressionStages());

  return (
    <Container
      width="xl"
      className="flex flex-1 flex-col gap-8 py-8 sm:py-10 lg:py-14"
    >
      <header className="flex flex-col gap-1">
        <Badge tone="primary">Today</Badge>
        <h1 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          {identity}
        </h1>
        <p className="text-muted sm:text-lg">
          Every session is a vote for that.
        </p>
      </header>

      {/* Two-column on wide screens: action + stats beside the path, so the
          room is filled with real content instead of whitespace. Stacks on
          phones/tablets. */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-10">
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
            <Stat label="Mastered" value={0} />
            <Stat label="Days studied" value={0} />
          </div>
        </div>

        <ProgressionPath nodes={pathNodes} />
      </div>
    </Container>
  );
}
