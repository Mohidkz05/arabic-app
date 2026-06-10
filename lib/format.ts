/** "1 card" / "3 cards" — shared pluralization for session sizes. */
export function cardLabel(n: number): string {
  return `${n} ${n === 1 ? "card" : "cards"}`;
}

/**
 * A calm, honest relative day for a future date ("later today" / "tomorrow" /
 * "in 3 days") — used to tell a caught-up learner when reviews next unlock,
 * without countdown pressure (MOH-71, D25). Calendar-day based, not 24h.
 */
export function relativeDay(due: Date, now: Date = new Date()): string {
  const atMidnight = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((atMidnight(due) - atMidnight(now)) / 86_400_000);
  if (days <= 0) return "later today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}
