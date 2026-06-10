import { Button, Card } from "@/components/ui";
import type { TeachContent } from "@/lib/core/types";

/**
 * A single teaching beat: one **concept chunk** (D27) — a short explanation and
 * a worked example — shown right before the 2–3 cards that practise it. Lessons
 * interleave several of these with their practice (teach a little, test a little)
 * instead of one wall of text up front. Novice-first: the worked example leads
 * (worked-example effect, D15).
 */
export function TeachStep({
  title,
  teach,
  lessonStart,
  onContinue,
}: {
  title: string;
  teach: TeachContent;
  /** First segment of its lesson → "New lesson"; otherwise a continuing concept. */
  lessonStart: boolean;
  onContinue: () => void;
}) {
  return (
    <Card className="animate-reveal flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-secondary text-xs font-semibold tracking-wide uppercase">
          {lessonStart ? "New lesson" : "Next"}
        </span>
        <h2 className="text-ink text-xl font-semibold">{title}</h2>
      </div>

      <p className="text-ink leading-arabic">{teach.body}</p>

      {teach.example && (
        <div className="rounded-token bg-primary-subtle p-3">
          <p className="text-primary text-xs font-medium tracking-wide uppercase">
            Example
          </p>
          <p className="text-ink leading-arabic mt-1" dir="auto">
            {teach.example}
          </p>
        </div>
      )}

      <Button onClick={onContinue} className="w-fit">
        {lessonStart ? "Start practice →" : "Practise this →"}
      </Button>
    </Card>
  );
}
