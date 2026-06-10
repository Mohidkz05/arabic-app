# CLAUDE.md — agent context for arabic-app

A **retention-first** Classical-Arabic (Fuṣḥā) learning app: teach + actively
recall Ṣarf/Naḥw/vocab via spaced repetition. Deliberately **anti-gamification**
(no streaks/points/leaderboards) — engagement comes from learning itself.

## Start here (resume context)

1. **[claude/STATUS.md](claude/STATUS.md)** — current state, what's built/verified, and the ordered next steps. **Read this first — it is the only doc that tracks status.**
2. **[claude/decisions-log.md](claude/decisions-log.md)** — every confirmed decision (D1–D27, append-only) with rationale. The "why".
3. **[claude/README.md](claude/README.md)** — index/map of all docs (live vs stable vs historical) + the Linear epic table.

When resuming, read STATUS.md and continue from its "Next steps". When work
state changes, update STATUS.md + Linear — never status notes in other docs.

## How we work

- **Track in Linear** (team "Arabic-app", prefix `MOH`) via the Linear MCP — update issue state as you complete work. Keep it in sync with the code.
- **Confirm consequential product decisions** with the user, then log them as a new `D#` in decisions-log.md (never renumber).
- **Verify before committing:** `pnpm test`, `pnpm lint`, `pnpm format`, `pnpm exec tsc --noEmit` must all pass.
- **Commit** when a coherent increment is done; end messages with the `Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>` trailer. Build in increments and check in.

## Commands

`pnpm dev` (dev server) · `pnpm test` · `pnpm lint` · `pnpm format` · `pnpm exec tsc --noEmit`.
Run them directly — you're inside WSL. HMR works for edits made here.

> Note: `.dev.sh`, `.fmt-root.sh`, `.claude/launch.json` are gitignored artifacts
> from a previous _Windows-hosted_ agent (which reached into WSL over a share and
> had to work around file-watching/ownership). **Inside WSL, ignore them** and use
> `pnpm` directly.

## Architecture

- `lib/core/` — **framework-agnostic** engine (NO React/Next imports): FSRS
  scheduling + mastery tiers, session builders (due + learning + daily compose),
  interleaving, grading, progression-path zones, domain types. Keep it pure
  (reusable by a future mobile UI).
- `lib/content/` — authored content (Ṣarf units, segmented lessons, curriculum
  stages, glossary) behind the loader seam (`index.ts`) — D23.
- `lib/store/` — the persisted Zustand store (settings + FSRS review state +
  study log → localStorage, hydration-safe). `lib/celebrate.ts` — all
  celebration effects (reduced-motion-gated, D26).
- `components/ui/` — token-driven primitives; `components/review/` — the session
  UI; `components/progression/` — the path view.
- `app/` — Next.js routes (Today, review, progress, settings). Tokens in `app/globals.css`.

## Hard constraints

- **Copyright:** `resources/` PDFs are a **private skeleton only** (gitignored).
  Author **original** cards; draw examples from **public-domain** sources
  (Qur'an/classical). Never copy book exercises/wording into the app.
- **Retention-first thesis** (see `claude/retention_and_motivation_guide.md`):
  reward competence & meaning, not currency/comparison.

## Stack

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 · `ts-fsrs` ·
Zustand (persist) · canvas-confetti · Vitest · pnpm. Develop inside WSL Ubuntu.
