import { Button } from "@/components/ui";
import type { Grade } from "@/lib/core/types";

/**
 * The four self-grade buttons that drive FSRS. Colour-coded by the feedback
 * tokens so the meaning (again=error … easy=info) is consistent app-wide.
 */
const GRADES: { grade: Grade; label: string; className: string }[] = [
  {
    grade: "again",
    label: "Again",
    className:
      "border-error text-error hover:border-error hover:bg-error-subtle",
  },
  {
    grade: "hard",
    label: "Hard",
    className:
      "border-warning text-warning hover:border-warning hover:bg-warning-subtle",
  },
  {
    grade: "good",
    label: "Good",
    className:
      "border-success text-success hover:border-success hover:bg-success-subtle",
  },
  {
    grade: "easy",
    label: "Easy",
    className: "border-info text-info hover:border-info hover:bg-info-subtle",
  },
];

export function GradeButtons({ onGrade }: { onGrade: (grade: Grade) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {GRADES.map(({ grade, label, className }) => (
        <Button
          key={grade}
          variant="outline"
          className={className}
          onClick={() => onGrade(grade)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
