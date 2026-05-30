import { cn } from "@/lib/cn";

/** A labelled count tile, used on the Today hub and Progress screens. */
export function Stat({
  label,
  value,
  className,
}: {
  label: string;
  value: number | string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-token border-border bg-surface flex flex-col items-center gap-0.5 border p-4",
        className,
      )}
    >
      <span className="text-ink text-2xl font-semibold">{value}</span>
      <span className="text-muted text-xs">{label}</span>
    </div>
  );
}
