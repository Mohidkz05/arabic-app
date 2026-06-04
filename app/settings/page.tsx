"use client";

import { Button, Card, Container, Input } from "@/components/ui";
import {
  estimateMinutes,
  MAX_SESSION,
  MIN_SESSION,
  useSettings,
} from "@/components/providers";

export default function SettingsPage() {
  const {
    sessionSize,
    setSessionSize,
    identity,
    setIdentity,
    showTransliteration,
    setShowTransliteration,
  } = useSettings();

  return (
    <Container
      width="md"
      className="flex flex-1 flex-col gap-6 py-8 sm:py-10 lg:py-14"
    >
      <h1 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl">
        Settings
      </h1>

      <Card className="flex flex-col gap-3">
        <div className="flex flex-col">
          <span className="text-ink font-medium">Session length</span>
          <span className="text-muted text-sm">
            Your minimum that always counts. You&apos;re in control — change it
            anytime.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            aria-label="Fewer cards"
            disabled={sessionSize <= MIN_SESSION}
            onClick={() =>
              setSessionSize(Math.max(MIN_SESSION, sessionSize - 1))
            }
          >
            −
          </Button>
          <span className="text-ink min-w-28 text-center text-lg font-medium">
            {sessionSize} cards · ~{estimateMinutes(sessionSize)} min
          </span>
          <Button
            variant="outline"
            size="sm"
            aria-label="More cards"
            disabled={sessionSize >= MAX_SESSION}
            onClick={() =>
              setSessionSize(Math.min(MAX_SESSION, sessionSize + 1))
            }
          >
            +
          </Button>
        </div>
      </Card>

      <Card className="flex flex-col gap-3">
        <div className="flex flex-col">
          <span className="text-ink font-medium">Identity</span>
          <span className="text-muted text-sm">
            Who you&apos;re becoming. Shown on your Today screen.
          </span>
        </div>
        <Input
          value={identity}
          onChange={(e) => setIdentity(e.target.value)}
          dir="ltr"
        />
      </Card>

      <Card className="flex flex-row items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-ink font-medium">Transliteration</span>
          <span className="text-muted text-sm">
            Show romanized pronunciation (e.g. “katabat”) alongside Arabic.
          </span>
        </div>
        <Button
          variant={showTransliteration ? "primary" : "outline"}
          size="sm"
          role="switch"
          aria-checked={showTransliteration}
          onClick={() => setShowTransliteration(!showTransliteration)}
        >
          {showTransliteration ? "On" : "Off"}
        </Button>
      </Card>

      <p className="text-muted text-sm">
        Settings are in-memory for now; saving them locally arrives with the
        next milestone.
      </p>
    </Container>
  );
}
