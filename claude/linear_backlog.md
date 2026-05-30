# Linear Backlog — arabic-app

Staging doc for the Linear project. Structured as **Epics → User stories** with
acceptance criteria and status, so it can be pushed to Linear once the connector
is connected. Status legend: ✅ done · 🔄 in progress · ⬜ todo.

---

## Epic 1 — Foundation & Dev Setup (Phase 0)

- ✅ **Toolchain in WSL.** As a developer, I want Node/pnpm installed in WSL so I
  can build the app. *Done: Node 24 via nvm, pnpm 11.*
- ✅ **App scaffold.** Next.js 16 + React 19 + TS + Tailwind 4 at repo root.
- ✅ **Framework-agnostic core.** `lib/core/` with no React/Next imports, reusable
  by future mobile.
- 🔄 **Linting & formatting.** ESLint (next config) + Prettier with Tailwind class
  sorting; `pnpm lint` / `pnpm format` pass clean.
  - AC: `pnpm format:check` and `pnpm lint` exit 0 on a clean tree.
- ⬜ **Fix WSL file ownership** so all project files are owned by the dev user.

## Epic 2 — Design System

- ✅ **Design tokens.** As a developer, I want a single token layer (colours,
  radius, type) so restyling happens in one place.
  - AC: changing a token in `globals.css` updates the whole app. ✅
- ✅ **Button primitive** driven by tokens (variants + sizes).
- ✅ **Styleguide page** (`/styleguide`) previewing palette + components.
- ⬜ **RTL support** baseline for Arabic text rendering.
- ⬜ **Card / Badge primitives** for review prompts.

## Epic 3 — Review Engine (core)

- ✅ **FSRS scheduling.** As a learner, I want each card scheduled by its own
  forgetting curve so reviews land just before I forget.
  - AC: `reviewCard` returns a later due date for higher grades. ✅ (tested)
- ⬜ **Session builder.** As a learner, I want a daily queue of *due* cards so I
  know exactly what to study.
  - AC: returns only due cards, capped at a configurable limit, newest-first.
- ⬜ **Interleaving.** As a learner, I want the queue to mix Ṣarf / Naḥw / vocab
  so I retain better.
  - AC: no more than N consecutive cards of the same domain.

## Epic 4 — Content: Ṣarf Unit 1

- ⬜ **Card data model + loader.** Author cards as structured data the engine reads.
- ⬜ **First Ṣarf unit** (root + wazn → form), original cards, public-domain
  examples (Qur'an/classical). No copyrighted exercises.
  - AC: ~15–25 cards covering one coherent concept end-to-end.

## Epic 5 — Active-Recall Review UI

- ⬜ **Produce-then-reveal.** As a learner, I want to produce the answer before
  seeing it, so I actually retrieve (not recognise).
- ⬜ **Self-grade (Again/Hard/Good/Easy)** feeding FSRS, colour-coded by feedback
  tokens.
- ⬜ **Session complete screen** showing what was reviewed.

## Epic 6 — Local Persistence (Phase 0)

- ⬜ **Save review state locally** (browser storage) so progress survives reloads,
  with no backend yet.
  - AC: due dates and review history persist across page refresh.

## Epic 7 — Consistency & Habits (Phase 1)

- ⬜ **Days-studied calendar** (track showing up, not results).
- ⬜ **Minimum Viable Session** setting the learner defines.
- ⬜ **"Never miss twice"** nudge logic.
- ⬜ **Identity statement** in onboarding.

## Epic 8 — Accounts & Backend (Phase 1)

- ⬜ **Supabase project** (Postgres + Auth + RLS).
- ⬜ **Auth** (sign up / sign in).
- ⬜ **Sync review state** from local to the `reviews` table.

---

### Suggested Linear setup
- One **Project**: "arabic-app".
- Each Epic above → a Linear **label** or sub-project; each story → an **issue**.
- Phase 0 issues (Epics 1–6) into the current cycle; Phase 1 (7–8) into backlog.
