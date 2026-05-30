/**
 * Interleaving — mixing item types within a session rather than blocking one
 * type. Research shows blocked practice (all Ṣarf, then all Naḥw) feels easier
 * but retains worse; interleaving forces the brain to keep discriminating
 * between concepts, which deepens encoding. This is the mechanism, made
 * concrete.
 *
 * Framework-agnostic, pure, deterministic — no React/Next/DOM imports.
 */

/**
 * Reorder `items` so that no more than `maxRun` consecutive items share the same
 * key, whenever the distribution allows it.
 *
 * Strategy: greedily emit the eligible key with the most remaining items
 * (ties broken by first appearance, for determinism) — the standard approach
 * for "rearrange so identical items aren't adjacent". If one key is so dominant
 * that it can't be separated, the surplus is placed contiguously as a
 * best-effort; items are never dropped or duplicated.
 *
 * @param items  the items to reorder (not mutated)
 * @param keyOf  extracts the grouping key for an item (e.g. card domain/skill)
 * @param maxRun maximum allowed consecutive items of the same key (default 1)
 */
export function interleave<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
  maxRun = 1,
): T[] {
  if (items.length <= 1) return [...items];

  // Group into buckets, preserving each key's original relative order.
  const buckets = new Map<string, T[]>();
  const firstSeen = new Map<string, number>();
  items.forEach((item, index) => {
    const key = keyOf(item);
    if (!buckets.has(key)) {
      buckets.set(key, []);
      firstSeen.set(key, index);
    }
    buckets.get(key)!.push(item);
  });

  const result: T[] = [];
  let lastKey: string | null = null;
  let run = 0;

  for (let emitted = 0; emitted < items.length; emitted++) {
    let bestKey: string | null = null;
    let bestCount = -1;
    let bestFirstSeen = Number.POSITIVE_INFINITY;

    for (const [key, bucket] of buckets) {
      if (bucket.length === 0) continue;
      // Skip the previous key if it has already run for maxRun in a row.
      if (key === lastKey && run >= maxRun) continue;

      const count = bucket.length;
      const seen = firstSeen.get(key)!;
      if (count > bestCount || (count === bestCount && seen < bestFirstSeen)) {
        bestKey = key;
        bestCount = count;
        bestFirstSeen = seen;
      }
    }

    // Forced move: only the run-limited key has items left. Place it anyway.
    if (bestKey === null) bestKey = lastKey!;

    const bucket = buckets.get(bestKey)!;
    result.push(bucket.shift()!);

    if (bestKey === lastKey) {
      run += 1;
    } else {
      lastKey = bestKey;
      run = 1;
    }
  }

  return result;
}
