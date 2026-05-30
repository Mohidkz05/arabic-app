/** "1 card" / "3 cards" — shared pluralization for session sizes. */
export function cardLabel(n: number): string {
  return `${n} ${n === 1 ? "card" : "cards"}`;
}
