import Link from "next/link";
import { Button, Card, Container } from "@/components/ui";
import { relativeDay } from "@/lib/format";
import type { NextUp } from "./session-complete";

/**
 * The "all caught up" state — shown when no reviews are due and there's no new
 * material right now. An empty state is a retention surface (MOH-71): it
 * **celebrates** the cleared queue (an earned state), tells the learner
 * **honestly when reviews next unlock** (real FSRS due date, no countdown
 * pressure — D25), and **echoes the path** forward (D24). Calm, not confetti —
 * the big celebration is reserved for finishing an actual session (D26).
 */
export function NothingDue({
  nextDue,
  nextUp,
}: {
  /** Earliest future due date across all items, or null if none scheduled. */
  nextDue: Date | null;
  nextUp?: NextUp | null;
}) {
  return (
    <Container
      width="sm"
      className="flex flex-1 flex-col items-center justify-center py-16 sm:py-24"
    >
      <Card className="flex w-full flex-col items-center gap-4 text-center sm:p-8">
        <span className="text-success text-4xl" aria-hidden>
          ✓
        </span>
        <h1 className="text-ink text-2xl font-semibold">All caught up.</h1>
        <p className="text-muted">
          You&apos;ve cleared your reviews — nothing&apos;s due right now.
          Coming back when they&apos;re ready is exactly the habit.
        </p>

        {nextDue && (
          <p className="text-ink text-sm">
            Next review{" "}
            <span className="font-medium">{relativeDay(nextDue)}</span>.
          </p>
        )}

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
          <Button>Back to Today</Button>
        </Link>
      </Card>
    </Container>
  );
}
