"use client";

import Link from "next/link";
import { Badge, Button, Card, Container } from "@/components/ui";
import { estimateMinutes, useSettings } from "@/components/providers";
import { getAllCards } from "@/lib/content";

export default function Home() {
  const { sessionSize, identity } = useSettings();
  // No persistence yet (M5): every card is new, so everything is "due".
  const due = getAllCards().length;
  const sessionCount = Math.min(sessionSize, due);
  const minutes = estimateMinutes(sessionCount);

  return (
    <Container
      width="md"
      className="flex flex-1 flex-col justify-center gap-6 py-12"
    >
      <div className="flex flex-col gap-1">
        <Badge tone="primary">Today</Badge>
        <h1 className="text-ink text-2xl font-semibold tracking-tight">
          {identity}
        </h1>
        <p className="text-muted">Every session is a vote for that.</p>
      </div>

      {/* The one-tap start — the hero action */}
      <Card className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-muted text-sm">Today&apos;s session</span>
          <span className="text-ink text-lg font-medium">
            {sessionCount} {sessionCount === 1 ? "card" : "cards"} · ~{minutes}{" "}
            min
          </span>
        </div>
        <Link href="/review">
          <Button size="lg" className="w-full sm:w-auto">
            Start session
          </Button>
        </Link>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Stat label="Due" value={due} />
        <Stat label="Mastered" value={0} />
        <Stat label="Days studied" value={0} />
      </div>
    </Container>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-token border-border bg-surface flex flex-col items-center gap-0.5 border p-4">
      <span className="text-ink text-2xl font-semibold">{value}</span>
      <span className="text-muted text-xs">{label}</span>
    </div>
  );
}
