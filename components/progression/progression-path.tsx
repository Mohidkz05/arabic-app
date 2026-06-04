"use client";

import { useState } from "react";
import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { NodeMastery, ProgressionNode } from "@/lib/core/progression";

/**
 * The read-only progression path on the Today hub (D22 / D24, MOH-69).
 *
 * Collapsed it's a **glanceable strip** — the current stage + the next 2,
 * nothing more. "See the path" expands it **in place** into the full bounded
 * map: the stages behind (coloured by mastery), the current/next, and a single
 * fogged "more, later" silhouette. It is deliberately NOT a feed: no global %,
 * no "N to go" count, no padlocks, no surprise reveals — the ethical inversion
 * of the variable-reward loop (D8/D14/D22). The hard-nos are already enforced by
 * `buildProgression()` (horizon nodes carry no title/outcome); this just renders.
 *
 * The nodes sit on a connected vertical rail so the path reads as a *path* — the
 * goal-gradient made visible (a healthy competence/curiosity driver), which is
 * also what gives the panel visual weight without revealing extra stages.
 */

/** Mastery → marker colour for stages behind you. Competence feedback (D8/D14). */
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

/** The dot's look depends on the zone, not just mastery: "here" must stand out. */
function dotClass(node: ProgressionNode): string {
  switch (node.zone) {
    case "current":
      return "bg-primary ring-primary/25";
    case "next":
      // Hollow — revealed but not yet reached.
      return "bg-surface border-2 border-border ring-transparent";
    case "behind":
      return cn(MASTERY_DOT[node.mastery], "ring-transparent");
    case "horizon":
      return "bg-transparent border border-dashed border-border ring-transparent";
  }
}

interface RowProps {
  isFirst: boolean;
  isLast: boolean;
  children: React.ReactNode;
  dot: string;
}

/** One rail row: a connecting line + a dot, beside its content. */
function RailRow({ isFirst, isLast, dot, children }: RowProps) {
  return (
    <li className="flex gap-3 sm:gap-4">
      <div className="flex flex-col items-center self-stretch" aria-hidden>
        {/* line above the dot — transparent on the first row */}
        <span
          className={cn("h-3 w-px", isFirst ? "bg-transparent" : "bg-border")}
        />
        <span
          className={cn(
            "ring-canvas h-3 w-3 shrink-0 rounded-full ring-4",
            dot,
          )}
        />
        {/* line below the dot — fills to the next row; transparent on the last */}
        <span
          className={cn("w-px flex-1", isLast ? "bg-transparent" : "bg-border")}
        />
      </div>
      <div className="min-w-0 flex-1 pb-5">{children}</div>
    </li>
  );
}

function NodeContent({ node }: { node: ProgressionNode }) {
  const isCurrent = node.zone === "current";
  const masteryNote = node.zone === "behind" ? MASTERY_LABEL[node.mastery] : "";

  return (
    <div
      className={cn(
        "rounded-token px-3 py-2",
        isCurrent && "bg-primary-subtle",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-ink font-medium">{node.title}</span>
        {isCurrent && <Badge tone="primary">You&apos;re here</Badge>}
        {masteryNote && (
          <span className="text-muted text-xs">{masteryNote}</span>
        )}
      </div>
      {node.outcome && (
        <p className="text-muted mt-0.5 text-sm">{node.outcome}</p>
      )}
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

  // What's actually rendered, top to bottom — drives the rail's first/last ends.
  const visible: ProgressionNode[] = [...(expanded ? behind : []), ...revealed];
  const lastIsHorizon = expanded && hasHorizon;

  return (
    <Card
      role="region"
      className="flex flex-col gap-4 sm:p-8"
      aria-label="Your learning path"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-ink font-semibold">Your path</h2>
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

      <ol className="flex flex-col">
        {visible.map((n, i) => (
          <RailRow
            key={n.id}
            isFirst={i === 0}
            isLast={!lastIsHorizon && i === visible.length - 1}
            dot={dotClass(n)}
          >
            <NodeContent node={n} />
          </RailRow>
        ))}
        {lastIsHorizon && (
          <RailRow
            isFirst={visible.length === 0}
            isLast
            dot="bg-transparent border border-dashed border-border ring-transparent"
          >
            <p className="text-muted px-3 py-2 text-sm opacity-70">
              More, later
            </p>
          </RailRow>
        )}
      </ol>
    </Card>
  );
}
