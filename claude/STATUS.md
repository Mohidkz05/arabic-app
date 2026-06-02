# Project Status & Resume Point

**Last updated:** 2026-06-02 · **Phase:** 1 (local MVP) · **In:** Milestone 4 — Teaching layer (formats landing)

**M4 progress:** ✅ glossary→Hint + transliteration (MOH-61/67) · ✅ **lessons + teach steps + system-composed sessions** (MOH-62/63) · ✅ **matching (MOH-65) + ordering (MOH-66) formats** (grading moved into `AnswerInput`/core; `MatchBoard` + parametrized `TokenBuilder`) · ✅ **per-item mastery from FSRS** (MOH-57, `masteryState()`) · ✅ **progression path** (MOH-69, in progress) — 8-stage `curriculum` outline + pure `buildProgression()` (reveal-near/fog-far, D22) + `ProgressionPath` on Today (placement = D24). Remaining: fading scaffolds (MOH-64), mix due reviews (MOH-68, needs persistence), MOH-69 live-mastery + node-tap + session-complete echo (all gated on persistence). Then M5 content (MOH-27, verified D21 chronology), M6 persistence (MOH-31).

Read this first when resuming. For the full doc map see [README.md](README.md);
for *why* any choice was made see [decisions-log.md](decisions-log.md) (D1–D17).

---

## TL;DR

A retention-first Classical-Arabic learning app. The **engine + UI are built and
working**: you can run it, get an interleaved Ṣarf session, answer cards
objectively (tap-to-build / select), get graded by FSRS, and see Today / Progress
/ Settings. **Nothing persists yet** (resets on refresh) — that's deliberate and
comes last (M6), after the teaching layer settles the data model (D17).

## How to run

Inside WSL: `cd ~/projects/arabic-app && pnpm dev` → http://localhost:3000.
Checks: `pnpm test` · `pnpm lint` · `pnpm format` · `pnpm exec tsc --noEmit`.
(Agent runs commands via `MOH`-machine wrapper `.dev.sh`; see [dev env notes](#dev-environment-notes).)

## What's built & verified ✅

- **Toolchain:** Next.js 16 + React 19 + TS + Tailwind 4, pnpm, Vitest. (Phase 0)
- **Engine** (`lib/core`, pure/framework-agnostic): FSRS scheduling, session
  builder, interleaving, grading. (M1)
- **Design system** (`components/ui`) + tokens; `/styleguide`.
- **Objective review UI** (M3): nav shell (hides during review), Today hub,
  review with **select** + **tap-to-build** formats, asymmetric advance, escape
  hatch, script-native "juice", Progress (calendar), Settings (session budget +
  identity). Arabic a11y (Noto Naskh, larger type, AA contrast).
- **Content seam** (`lib/content`): schema + loader; starter Ṣarf unit (6 cards)
  with **plain-language prompts**.
- **Status:** build passes (all 6 routes prerender), 23 tests green, tsc/lint/
  format clean. Verified in-browser via screenshots.

## Caveats / not done yet

- **No persistence** — progress, settings, and study days reset on reload.
  (FSRS state is updated in a ref as the seam; M6 saves it.)
- **Only 6 starter cards**; full unit is M5.
- **No teaching** — prompts have light notes, but no lessons/worked-examples/
  glossary/pathway yet. That's M4 (next).
- Mastery progression, audio, Qur'anic context, accounts/Supabase = Phase 2.

## Roadmap — remaining Phase 1 (in order, D17)

**▶ M4 — Teaching layer & pathways** `[Epic MOH-60]`
1. ✅ Plain-language prompts + in-context Hint/transliteration `[MOH-61/67]`
2. ✅ **Micro worked-example teach step** before first practice `[MOH-62]`
3. ✅ **Curriculum pathway**: units → lessons (teach→practice→review) `[MOH-63]`
4. ✅ **Format variety**: matching `[MOH-65]` + ordering `[MOH-66]` (cloze `[MOH-44]` → Phase 2)
5. ◀ **Fading scaffolds** as mastery grows `[MOH-64]` ← next (needs per-item mastery MOH-57)

**M5 — Content** `[MOH-27]` — author the full Ṣarf unit (~15–25 cards) into the pathway.

**M6 — Local persistence** `[MOH-31]` — save review state / mastery / settings /
study log once the model is final. (Linear: blocked by MOH-60.)

Then **Phase 2**: personalisation `[MOH-39]`, rewards/mastery `[MOH-40]`,
accounts/Supabase `[MOH-12]`, more domains (Naḥw/vocab). See
[phases/phase-2.md](phases/phase-2.md).

## Linear snapshot (team "Arabic-app", prefix MOH)

- **Done:** Phase 0 + Phase 1 M1–M3 (epics MOH-49 done; MOH-24/25/26/28/29/30/50–56).
- **Next:** MOH-60 family (MOH-61–66), then MOH-27, then MOH-31.
- Spawned-but-deferred Phase 2 epics: MOH-39 (personalisation), MOH-40 (engagement/
  formats), MOH-60 (teaching), MOH-11/12.

## Dev environment notes

- Develop **inside WSL Ubuntu 24.04**; repo at `/home/mohid/projects/arabic-app`.
- **If the agent is running inside WSL (current setup):** run `pnpm …` directly;
  HMR/file-ownership all work normally. `pnpm dev` → http://localhost:3000.
- The gitignored `.dev.sh`, `.fmt-root.sh`, `.claude/launch.json` were workarounds
  for a *previous Windows-hosted* agent (reaching into WSL over a share — broke
  HMR and made files root-owned). **Ignore them when running inside WSL.** If you
  ever find stray root-owned files from that era, `sudo chown -R mohid:mohid .`.
