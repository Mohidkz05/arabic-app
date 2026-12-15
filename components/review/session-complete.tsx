"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button, Card, Container } from "@/components/ui";
import { celebrateSession } from "@/lib/celebrate";
import { cardLabel } from "@/lib/format";

/** The single forward step to tease at the close — the ethical open loop (D24). */
export interface NextUp {
  /** "You're building X" — the stage in progress. */
  title: string;
  outcome: string;
}

/**
 * The session-close screen — the peak-end moment (D24/D25). It frames completion
 * as identity ("a vote for the kind of learner you're becoming"), never a score;
 * we reward showing up, not a streak.
 *
 * It also plants the **ethical open loop**: a single, named "what's next" with
 * its one-line outcome — the Zeigarnik/curiosity hook pointed at *learning*
 * (D22/D24), the opposite of an autoplay "next episode". The primary action is
 * **Done → Today**: the bounded finish is the feature (D25), so there is no
 * "start another round" nudge into endless practice.
 */
export function SessionComplete({
  reviewed,
  nextUp,
}: {
  reviewed: number;
  nextUp?: NextUp | null;
}) {
  // Tier-3 celebration — the biggest moment, once, on arrival (D26).
  useEffect(() => {
    celebrateSession();
  }, []);

  return (
    <Container
      width="sm"
      className="flex flex-1 flex-col items-center justify-center py-16 sm:py-24"
    >
      <Card className="flex w-full flex-col items-center gap-4 text-center sm:p-8">
        <span className="text-success text-4xl" aria-hidden>
          ✓
        </span>
        <h1 className="text-ink text-2xl font-semibold">You showed up.</h1>
        <p className="text-muted">
          You reviewed {cardLabel(reviewed)} today — a vote for the kind of
          learner you&apos;re becoming.
        </p>

        {nextUp && (
          <div className="rounded-token border-border bg-canvas mt-2 flex w-full flex-col gap-0.5 border p-4 text-left">
            <span className="text-muted text-xs font-medium tracking-wide uppercase">
              Where you&apos;re headed
            </span>
            <span className="text-ink font-medium">{nextUp.title}</span>
            <span className="text-muted text-sm">{nextUp.outcome}</span>
          </div>
        )}

        <Link href="/today" className="mt-2">
          <Button>Done</Button>
        </Link>
      </Card>
    </Container>
  );
}
