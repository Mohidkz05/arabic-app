import { Button, Card } from "@/components/ui";
import type { Lesson } from "@/lib/core/types";

/**
 * The micro worked-example shown when a new lesson begins (D15, MOH-62). One
 * screen: the rule in plain language + a single worked example, then into
 * practice. Not a textbook page.
 */
export function TeachStep({
  lesson,
  onContinue,
}: {
  lesson: Lesson;
  onContinue: () => void;
}) {
  return (
    <Card className="flex flex-col gap-4">
      <span className="text-secondary text-xs font-semibold tracking-wide uppercase">
        New lesson
      </span>
      <h2 className="text-ink text-xl font-semibold">{lesson.title}</h2>
      <p className="text-ink leading-relaxed">{lesson.teach.body}</p>

      {lesson.teach.example && (
        <div className="rounded-token bg-primary-subtle p-3">
          <p className="text-primary text-xs font-medium tracking-wide uppercase">
            Example
          </p>
          <p className="text-ink mt-1" dir="auto">
            {lesson.teach.example}
          </p>
        </div>
      )}

      <Button onClick={onContinue} className="w-fit">
        Start practice →
      </Button>
    </Card>
  );
}
