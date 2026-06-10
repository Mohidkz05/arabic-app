# Project Status & Resume Point

**Last updated:** 2026-06-10 · **Phase:** 1 (local MVP) — core loop complete; deepening content

> **This is the only doc that tracks current status.** Everything else in this
> folder is stable thinking (guides, the playbook, the decisions log) or the
> Phase-2 plan. If a status claim elsewhere conflicts with this file, this file
> wins. For *why* any choice was made, see [decisions-log.md](decisions-log.md)
> (D1–D27).

## TL;DR

A retention-first Classical-Arabic (Ṣarf-first) learning app. **The full local
learning loop works and persists:** open the app → one "Start session" → the
system composes due FSRS reviews + new material in curriculum order → lessons
teach in small concept chunks each followed by 2–3 practice cards → answers are
graded objectively → progress (memory state, mastery, study days) survives
reload. Engagement is deliberately anti-casino (D8/D14/D22/D25): curiosity-gap
progression path, earned escalating celebrations, bounded sessions with a real
finish.

## How to run

Inside WSL: `cd ~/projects/arabic-app && pnpm dev` → http://localhost:3000.
Checks (all must pass before committing): `pnpm test` · `pnpm lint` ·
`pnpm format` · `pnpm exec tsc --noEmit`.

## What's built & verified ✅

- **Toolchain:** Next.js 16 + React 19 + TS + Tailwind 4, pnpm, Vitest,
  Zustand (persist), ts-fsrs, canvas-confetti. 51 tests green; build prerenders
  all routes.
- **Engine** (`lib/core`, pure, no React): FSRS scheduling + per-item mastery
  tiers (`masteryState`, MOH-57) · grading (`grade.ts`, incl. match) ·
  interleaving · due-session builder · `composeDailySession` (due reviews →
  new material, one budget, MOH-68) · `buildLearningSession` walking **lesson
  segments** (teach→test→teach, D27) · `buildProgression` (path zones, D22).
- **Content** (`lib/content`, typed-in-repo behind a loader seam, D23):
  8-stage verified curriculum spine (D21) · **Unit 1** (Form-I māḍī: 4 lessons,
  16 cards) · **Unit 2 stage 4** (muḍāriʿ: 2 lessons, 10 cards — *awaiting the
  user's Ṣarf review*) · glossary with tap-to-define terms · card formats:
  select / build / match / order / typed / flip.
- **Persistence** (M6, `lib/store/app-store.ts`): Zustand `persist` →
  localStorage (settings + per-card FSRS state + studied days), hydration-safe,
  versioned, Date-reviving; reset-progress in Settings. Supabase = Phase 2.
- **Review UI** (`components/review`): session header w/ progress + in-session
  streak · segmented teach steps ("New lesson"/"Next") · objective answering
  for all formats (match board has live guidance + ringed targets) · Hint
  (note + glossary chips) · transliteration toggle · asymmetric advance
  (auto-advance on correct only) · **escalating celebration** (D26): pop/flash/
  haptic per correct → confetti per lesson → bigger confetti + path echo
  ("Where you're headed") on session complete. All reduced-motion-safe.
- **Dashboards:** Today (responsive 2-col: session CTA + real Due/Mastered/Days
  stats beside the **progression path** — current + next-2 revealed, rest
  fogged, mastery-coloured, D22/D24) · Progress (stats + filled study calendar)
  · Settings (session budget, identity, transliteration, reset).
- **First-run + retention edges:** ≤2-screen first-run (identity → lesson 1,
  MOH-35) · "all caught up" state when the queue is clear (honest next-due time
  + path echo, MOH-71) · colour-blind-safe status (✓/✗ glyphs + SR labels,
  MOH-70) · Arabic typography conformance (inline-Arabic Naskh + ≥1.8 leading,
  MOH-72). Research basis: `practices/ui-and-landing-page-practices.md`.

## Caveats / honest gaps

- **Content is the bottleneck:** ~26 cards ≈ 2–3 sessions of new material;
  stages 5–8 (abwāb onward) are named-only. The habit loop can't be fully felt
  yet.
- **Unit 2 muḍāriʿ forms not yet user-verified** (he's the Ṣarf authority).
- **Visuals unverified by agent** — no browser in the dev environment, so
  animations/breakpoints have only the user's eyes (no Playwright/screenshots).
- **No instrumentation** for the D25 north-star ("Time Spent Learning Well").
- Mastery thresholds (7/21/60 days) are reasonable guesses, untuned.
- Not built: audio (MOH-45), nudges (MOH-34), sound effects (deferred by D26),
  fading scaffolds (MOH-64), accounts/sync (Phase 2). Single-device only.

**UI-research fixes ✅ (2026-06-10)** — the near-term tracker from the practices
doc is done: colour-blind glyphs on the match board `[MOH-70]` · "all caught up"
retention state replacing the empty dead-end `[MOH-71]` · Arabic typography
conformance (inline-Arabic font + ≥1.8 leading) `[MOH-72]` · first-run beat
(identity → straight into lesson 1) `[MOH-35]`. Tracker table in
[../practices/ui-and-landing-page-practices.md](../practices/ui-and-landing-page-practices.md).

## Next steps (in order)

1. **User reviews Unit 2 muḍāriʿ forms** (gates everything stacked on it).
2. **Stage 5 content: the 6 abwāb** — adds the `bab` field (D21); the payoff
   Units 1–2 have been seeding.
3. **Fading scaffolds** `[MOH-64]` — last M4 item; unblocked now (persisted
   mastery + segments exist). Formats harden as mastery grows.
4. **"Never miss twice" nudge** `[MOH-34]` — the one honest notification (D25).
5. **Playwright + screenshots** — so the agent can verify visuals itself.
6. Then **Phase 2**: audio, Supabase accounts/sync, analytics, the landing
   page `[MOH-73]`, dark-mode unlock `[MOH-59]`, more domains. See
   [phase-2.md](phase-2.md).

## Milestone ledger (Phase 1)

M1 engine ✅ · M2 loop proof ✅ · M3 review UI ✅ · M4 teaching layer ✅ *except
MOH-64* · M5 content 🔄 *ongoing (Units 1–2 of 8 stages)* · M6 persistence ✅.

## Linear (team "Arabic-app", prefix MOH)

Live tracker — trust Linear over any doc snapshot. Open threads: MOH-27
(content, in progress) · MOH-64 (scaffolds) · MOH-69 (path: node-tap detail
outstanding) · MOH-34/35/44/45/46 + Phase-2 epics (MOH-11/12/39/40) in backlog.
D20 (`arabiyya/sarf` license evaluation) still pending before MOH-27 closes.

## Dev environment notes

- Develop **inside WSL Ubuntu 24.04**; repo at `/home/mohid/projects/arabic-app`.
- Run `pnpm …` directly (the agent runs inside WSL; HMR works).
- The gitignored `.dev.sh`, `.fmt-root.sh`, `.claude/launch.json` are artifacts
  of a *previous Windows-hosted* agent — **ignore them**. Stray root-owned
  files from that era: `sudo chown -R mohid:mohid .`.
- Reference PDFs in `resources/` are **gitignored, private skeleton only** (D4):
  author original cards; public-domain examples (Qur'an/classical) only. The
  PDFs' Arabic layer is glyph-encoded — extract the English layer via
  `pdftotext` (poppler is installed).
