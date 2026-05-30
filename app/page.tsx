import Link from "next/link";
import { Badge, Button, Container } from "@/components/ui";

export default function Home() {
  return (
    <Container
      width="md"
      className="flex flex-1 flex-col justify-center gap-8 py-24"
    >
      <div className="flex flex-col gap-4">
        <Badge tone="primary">Phase 0 · engine-first</Badge>
        <h1 className="text-ink text-4xl font-semibold tracking-tight">
          Learn Classical Arabic that actually sticks.
        </h1>
        <p className="text-muted text-lg leading-relaxed">
          Naḥw, Ṣarf, and vocabulary built around active recall and spaced
          repetition — not streaks and points. You produce the answer, then the
          schedule brings it back exactly when you&apos;re about to forget.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/review">
          <Button>Start today&apos;s review</Button>
        </Link>
        <Link href="/styleguide">
          <Button variant="outline">View design system</Button>
        </Link>
      </div>
    </Container>
  );
}
