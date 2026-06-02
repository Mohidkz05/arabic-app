"use client";

import { useState } from "react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { NodeMastery, ProgressionNode } from "@/lib/core/progression";

/**
 * The read-only progression path on the Today hub (D22 / D24, MOH-69).
 *
 * Collapsed it's a **glanceable strip** — the current stage + the next 2,
 * nothing more. Tapping "See the path" expands it **in place** into the full
 * bounded map: the stages behind (coloured by mastery), the current/next, and a
 * single fogged "more, later" silhouette. It is deliberately NOT a feed: no
 * global %, no "N to go" count, no padlocks, no surprise reveals — the ethical
 * inversion of the variable-reward loop (D8/D14/D22). The hard-nos are already
 * enforced by `buildProgression()` (horizon nodes carry no title/outcome); this
 * just renders what it's given.
 */

/** Mastery → the marker colour. Competence feedback, never a score (D8/D14). */
const MASTERY_DOT: Record<NodeMastery, string> = {
  solid: "bg-success",
  learning: "bg-warning",
  new: "bg-border",
  empty: "bg-border/40",
};

const MASTERY_LABEL: Record<NodeMastery, string> = {
  solid: "Solid",
  learning: "Learning",
  new: "",
  empty: "",
};

function NodeRow({ node }: { node: ProgressionNode }) {
  const isCurrent = node.zone === "current";
  const masteryNote = node.zone === "behind" ? MASTERY_LABEL[node.mastery] : "";

  return (
    <div
      className={cn(
        "rounded-token flex items-start gap-3 border px-3 py-2.5",
        isCurrent
          ? "border-primary bg-primary-subtle"
          : "border-border bg-surface",
        node.zone === "next" && "border-dashed",
      )}
    >
      <span
        className={cn(
          "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full",
          MASTERY_DOT[node.mastery],
        )}
        aria-hidden
      />
      <div className="flex flex-col gap-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-ink font-medium">{node.title}</span>
          {isCurrent && <Badge tone="primary">You&apos;re here</Badge>}
          {masteryNote && (
            <span className="text-muted text-xs">{masteryNote}</span>
          )}
        </div>
        {node.outcome && (
          <span className="text-muted text-sm">{node.outcome}</span>
        )}
      </div>
    </div>
  );
}

/** The single fogged "more, later" silhouette — no detail, no count (D22). */
function HorizonRow() {
  return (
    <div
      className="rounded-token border-border/60 flex items-center gap-3 border border-dashed px-3 py-2.5 opacity-60"
      aria-label="More to come, later"
    >
      <span
        className="border-border h-2.5 w-2.5 shrink-0 rounded-full border border-dashed"
        aria-hidden
      />
      <span className="text-muted text-sm">More, later</span>
    </div>
  );
}

export function ProgressionPath({ nodes }: { nodes: ProgressionNode[] }) {
  const [expanded, setExpanded] = useState(false);

  const behind = nodes.filter((n) => n.zone === "behind");
  const revealed = nodes.filter(
    (n) => n.zone === "current" || n.zone === "next",
  );
  const hasHorizon = nodes.some((n) => n.zone === "horizon");
  const canExpand = behind.length > 0 || hasHorizon;

  return (
    <section className="flex flex-col gap-3" aria-label="Your learning path">
      <div className="flex items-center justify-between">
        <h2 className="text-muted text-sm font-medium">Your path</h2>
        {canExpand && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="text-primary focus-visible:outline-primary rounded text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {expanded ? "Hide" : "See the path"}
          </button>
        )}
      </div>

      <ol className="flex flex-col gap-2">
        {expanded &&
          behind.map((n) => (
            <li key={n.id}>
              <NodeRow node={n} />
            </li>
          ))}
        {revealed.map((n) => (
          <li key={n.id}>
            <NodeRow node={n} />
          </li>
        ))}
        {expanded && hasHorizon && (
          <li>
            <HorizonRow />
          </li>
        )}
      </ol>
    </section>
  );
}
