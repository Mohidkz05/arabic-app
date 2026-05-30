import Link from "next/link";
import { Button, Card, Container } from "@/components/ui";
import { cardLabel } from "@/lib/format";

/**
 * The session-close screen. Frames completion as identity ("a vote for the kind
 * of learner you're becoming") rather than a score — per the retention thesis,
 * we reward showing up, not a streak number.
 */
export function SessionComplete({ reviewed }: { reviewed: number }) {
  return (
    <Container
      width="sm"
      className="flex flex-1 flex-col items-center justify-center py-24"
    >
      <Card className="flex flex-col items-center gap-4 text-center">
        <span className="text-success text-4xl" aria-hidden>
          ✓
        </span>
        <h1 className="text-ink text-2xl font-semibold">You showed up.</h1>
        <p className="text-muted">
          You reviewed {cardLabel(reviewed)} today — a vote for the kind of
          learner you&apos;re becoming.
        </p>
        <Link href="/">
          <Button>Done</Button>
        </Link>
      </Card>
    </Container>
  );
}
