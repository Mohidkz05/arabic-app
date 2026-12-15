/**
 * Deterministic root-and-pattern morphology (D28, D32). Pure TS, no framework.
 *
 * Arabic derives words by pouring a root's consonants into a pattern (wazn).
 * Patterns are written with the placeholder letters ف ع ل standing for the
 * first, second and third root letters, e.g. فَاعِل "one who does". Pouring
 * ك ت ب into فَاعِل yields كَاتِب "writer".
 *
 * The output is segmented so a UI can colour each root letter by its slot:
 * every segment is one base letter plus the combining marks (ḥarakāt) that sit
 * on it, tagged with the root slot it came from, or `null` for letters the
 * pattern itself adds (the م of مَفْعُول, the long ā of فَاعِل …). Marks always
 * stay with their base letter so shaping never breaks.
 *
 * Scope: sound (ṣaḥīḥ, non-weak, non-doubled) triliteral roots. Weak and doubled
 * roots need assimilation rules this function does not apply.
 */

export type RootSlot = 0 | 1 | 2;

/** Three consonants, first to last in reading order. */
export type Root = readonly [string, string, string];

export interface Segment {
  /** One base letter with its combining marks. */
  text: string;
  /** Which root letter this is, or null when the pattern supplies it. */
  slot: RootSlot | null;
}

/** The placeholder letters of the morphological scale (al-mīzān aṣ-ṣarfī). */
export const PLACEHOLDERS: readonly [string, string, string] = ["ف", "ع", "ل"];

/** Arabic combining marks: tanwīn, ḥarakāt, shadda, sukūn, dagger alif … */
export function isCombiningMark(ch: string): boolean {
  const code = ch.codePointAt(0) ?? 0;
  return (code >= 0x064b && code <= 0x065f) || code === 0x0670;
}

/** Split a vowelled Arabic string into base letter + marks clusters. */
export function clusters(text: string): string[] {
  const out: string[] = [];
  for (const ch of text) {
    if (isCombiningMark(ch) && out.length > 0) {
      out[out.length - 1] += ch;
    } else {
      out.push(ch);
    }
  }
  return out;
}

/**
 * Pour `root` into `pattern`. Each placeholder in the pattern is replaced by
 * the root letter for its slot, keeping the placeholder's marks.
 */
export function applyPattern(root: Root, pattern: string): Segment[] {
  const seen = new Set<RootSlot>();
  const segments = clusters(pattern).map((cluster): Segment => {
    const base = cluster[0];
    const slot = PLACEHOLDERS.indexOf(base);
    if (slot === -1) return { text: cluster, slot: null };
    const rootSlot = slot as RootSlot;
    if (seen.has(rootSlot)) {
      throw new Error(
        `Pattern "${pattern}" repeats placeholder ${base}; doubled patterns are out of scope.`,
      );
    }
    seen.add(rootSlot);
    return {
      text: root[rootSlot] + cluster.slice(base.length),
      slot: rootSlot,
    };
  });
  if (seen.size !== 3) {
    throw new Error(`Pattern "${pattern}" must contain each of ف ع ل once.`);
  }
  return segments;
}

/** The derived word as one plain string. */
export function derive(root: Root, pattern: string): string {
  return applyPattern(root, pattern)
    .map((s) => s.text)
    .join("");
}
