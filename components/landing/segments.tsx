import { cn } from "@/lib/cn";
import type { RootSlot, Segment } from "@/lib/core/morphology";

const TONES: Record<"paper" | "ink", Record<RootSlot, string>> = {
  paper: { 0: "text-root-1", 1: "text-root-2", 2: "text-root-3" },
  ink: {
    0: "text-root-1-on-ink",
    1: "text-root-2-on-ink",
    2: "text-root-3-on-ink",
  },
};

/**
 * Arabic text with root letters coloured by slot (ف · ع · ل). Spans stay
 * inline, never inline-block, so letters keep joining across colour changes.
 * `pull` runs the colour-plate animation (see .machine-plate in globals.css).
 */
export function Segments({
  segments,
  tone = "paper",
  pull = false,
}: {
  segments: Segment[];
  tone?: "paper" | "ink";
  pull?: boolean;
}) {
  return (
    <>
      {segments.map((s, i) =>
        s.slot === null ? (
          <span key={i}>{s.text}</span>
        ) : (
          <span
            key={i}
            className={cn(TONES[tone][s.slot], pull && "machine-plate")}
            style={
              pull
                ? ({
                    "--plate-delay": `${140 + s.slot * 110}ms`,
                  } as React.CSSProperties)
                : undefined
            }
          >
            {s.text}
          </span>
        ),
      )}
    </>
  );
}
