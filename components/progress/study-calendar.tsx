import { cn } from "@/lib/cn";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

/**
 * Days-studied calendar — tracks *showing up* (behaviour), not a streak score
 * (D8). Studied days are marked; today is outlined. Real data arrives with
 * persistence (M5); until then `studiedDays` is empty.
 */
export function StudyCalendar({
  studiedDays = new Set<string>(),
}: {
  studiedDays?: Set<string>;
}) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayKey = iso(now);

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="flex flex-col gap-2">
      <div className="text-ink font-medium">
        {now.toLocaleString("en", { month: "long", year: "numeric" })}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="text-muted py-1 text-xs">
            {d}
          </span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={i} />;
          const key = iso(new Date(year, month, day));
          const studied = studiedDays.has(key);
          const isToday = key === todayKey;
          return (
            <span
              key={i}
              className={cn(
                "flex aspect-square items-center justify-center rounded-md text-sm",
                studied
                  ? "bg-primary text-on-primary font-medium"
                  : "text-muted",
                isToday && !studied && "border-primary text-ink border",
              )}
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function iso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
