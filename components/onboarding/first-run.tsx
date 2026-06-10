"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Container, Input } from "@/components/ui";
import { useAppStore } from "@/lib/store/app-store";

/**
 * The first-run beat (MOH-35). Two short screens, then straight into lesson 1 —
 * no tour, no feature carousel (the teach→test segments are the tutorial, D27).
 *
 * Its only job is to reach the app's **aha moment** — building a real word of
 * the Qur'an — inside the first few minutes (activation is the top retention
 * predictor; aha < 5 min ≈ +40% 30-day retention, practices §6). Screen 1 sets
 * the *identity* (habit science — identity, not a goal, D8/MOH-11); screen 2
 * frames the payoff and launches.
 */
export function FirstRun() {
  const identity = useAppStore((s) => s.identity);
  const setIdentity = useAppStore((s) => s.setIdentity);
  const setOnboarded = useAppStore((s) => s.setOnboarded);
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);

  const start = () => {
    setOnboarded(true);
    router.push("/review");
  };

  return (
    <Container
      width="sm"
      className="flex flex-1 flex-col justify-center gap-6 py-12"
    >
      {step === 1 ? (
        <Card className="flex flex-col gap-4 sm:p-8">
          <Badge tone="primary">Welcome</Badge>
          <h1 className="text-ink text-display font-semibold tracking-tight">
            You&apos;re not setting a goal — you&apos;re becoming someone.
          </h1>
          <p className="text-muted">
            Habits last when they&apos;re part of who you are. Set your
            identity; you can change it anytime in Settings.
          </p>
          <Input
            value={identity}
            onChange={(e) => setIdentity(e.target.value)}
            aria-label="Your identity statement"
            dir="ltr"
          />
          <Button
            onClick={() => setStep(2)}
            disabled={!identity.trim()}
            className="w-full sm:w-fit"
          >
            Continue →
          </Button>
        </Card>
      ) : (
        <Card className="flex flex-col gap-4 sm:p-8">
          <Badge tone="primary">How it works</Badge>
          <h1 className="text-ink text-display font-semibold tracking-tight">
            Learn by building, not memorising.
          </h1>
          <p className="text-muted">
            No lectures. A little teaching, then you build real Arabic words
            yourself. In a few minutes you&apos;ll read your first word of the
            Qur&apos;an.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={start} size="lg" className="w-full sm:w-fit">
              Start your first lesson →
            </Button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-muted hover:text-ink text-sm"
            >
              ← Back
            </button>
          </div>
        </Card>
      )}
    </Container>
  );
}
