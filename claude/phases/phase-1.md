# Phase 1 — The Usable Local Learning Loop

> **Historical plan.** This is Phase 1 as designed (2026-05-30). Outcome: **all
> milestones delivered** except fading scaffolds (MOH-64); content authoring
> continues beyond the original "one unit" scope. Live state:
> [../STATUS.md](../STATUS.md). Notable refinements along the way: teaching went
> from "drill-first, minimal lessons" to a full segmented teach→test layer
> (D15→D27), and persistence landed as a Zustand store rather than a bespoke
> `lib/storage` module (M6).

> **Goal:** turn the Phase 0 foundation (FSRS engine, design system, component
> library) into an app you can genuinely **study Arabic with every day** — fully
> local, no account, no backend. By the end of Phase 1 you open the app, get a
> mixed daily queue, produce answers, self-grade, and your progress persists.
>
> **Guiding test:** *"Would I actually use this tomorrow morning?"* If a feature
> doesn't serve genuine retention or durable consistency, it doesn't ship in
> Phase 1.

---

## Confirmed decisions (2026-05-30)

| Decision | Choice | Implication |
|---|---|---|
| **Scope / deliverable** | Usable local loop, **no backend** | No Supabase/auth/cloud sync this phase — that's Phase 2. State lives in the browser. |
| **Content domains** | **Ṣarf only** | One tight Ṣarf unit end-to-end. Validates the whole loop with minimal authoring. Other domains come later. |
| **Teaching vs drilling** | **Drill-first, minimal lessons** | The active-recall review loop is the core. Cards may show a short "why" note; no full lesson pages / I'rāb trees yet. |
| **Consistency layer** | **Minimal version now** | Days-studied calendar + a Minimum-Viable-Session setting. The rest (nudges, identity onboarding) is Phase 2. |

These build on the locked Phase 0 decisions: single Next.js app + framework-agnostic
`lib/core`, `ts-fsrs` (no hand-rolled SRS), Supabase deferred. See
`../arabic_app_build_plan.md` and the project memory.

---

## In scope vs. out of scope

**In scope (Phase 1)**
- Daily review **session builder** (selects due cards, caps the queue)
- **Interleaving** logic (even though Ṣarf-only now, the engine mixes by sub-type
  so the mechanism exists and is tested for when more domains arrive)
- **Active-recall review UI**: produce-then-reveal → self-grade (Again/Hard/Good/Easy)
- One authored **Ṣarf unit** (original cards, public-domain examples)
- **Card data model + loader** the engine reads
- **Local persistence** of review state + study log (survives refresh)
- **Consistency dashboard (minimal)**: days-studied calendar + current due/known counts
- **Minimum-Viable-Session** setting (the learner-defined floor)

**Out of scope (later phases)**
- Auth, accounts, Supabase, cloud sync (Phase 2)
- Naḥw & vocabulary content + their card-type UIs (Phase 2)
- Grammar lesson pages, I'rāb tree diagrams, Feynman prompts (Phase 2)
- "Never miss twice" nudges, identity-based onboarding (Phase 2)
- Reading mode, audio, analytics, notifications (Phase 2/3)
- Mobile / Expo (Phase 3)

---

## Architecture additions

Everything that is *logic* goes in framework-agnostic `lib/core` (pure TS, no
React) so it stays reusable and unit-testable. The UI layer in `app/` calls into it.

```
lib/core/
  types.ts          (exists) Card / Domain / Grade
  fsrs.ts           (exists) scheduling wrapper + ReviewState
  session.ts        NEW  buildSession(): pick due cards, cap, order
  interleave.ts     NEW  reorder a queue so same-type cards don't cluster
  progress.ts       NEW  study-log helpers (days studied, counts, MVS check)

lib/content/
  schema.ts         NEW  authored-card schema (extends core Card with Ṣarf fields)
  sarf-unit-1.ts    NEW  the first authored unit (data, not prose from books)
  index.ts          NEW  loader the session builder consumes

lib/storage/
  local.ts          NEW  load/save review state + study log to browser storage

app/
  review/page.tsx       NEW  the study screen ("use client")
  dashboard/page.tsx    NEW  calendar + counts + MVS setting
  (page.tsx)            update landing CTA -> /review
components/review/       NEW  ReviewCard, GradeButtons, SessionComplete, etc.
```

**Persistence choice:** start with `localStorage` (simplest; our data is small —
a few dozen cards' review states + a date log). Wrap it behind `lib/storage` so
swapping to IndexedDB or Supabase later touches one module. Keep the stored shape
identical to what the future `reviews` table will hold, so Phase 2 sync is a copy.

**Server vs client components:** the review screen and dashboard are interactive,
so they're `"use client"`. Content loading is static and can stay server-side.

---

## Workstreams & sequencing

Ordered so each step is testable and unblocks the next. Linear issues in brackets.

### Milestone 1 — Engine completes the loop (pure logic, no UI)
1. **Card data model + loader** `[MOH-26]` — define the authored-card schema and a
   loader; seed a handful of placeholder cards to test against.
2. **Session builder** `[MOH-24]` — `buildSession(cards, reviewStates, now, limit)`
   returns only **due** cards, capped, new-before-overdue order. *Unit tested.*
3. **Interleaving** `[MOH-25]` — reorder so no more than N consecutive cards share a
   type. *Unit tested.*

### Milestone 2 — Review loop proof ✅ (done)
A minimal flip + self-grade screen wired to the M1 engine `[MOH-28, 29, 30]`. It
proved the loop end-to-end. **Superseded** by Milestone 3's objective-answer UI
(D12) — self-grade-only (MOH-29) is replaced by answer→auto-grade (MOH-52).

### Milestone 3 — UI definition & build ✅ (done) `[Epic MOH-49]`
Built all Phase-1 screens as clickable static UI on seed/in-memory data — nav
shell, Today hub, objective review (select + tap-to-build + juice), Progress,
Settings. Per D11/D12/D13. Detail in [`../ui-design-spec.md`](../ui-design-spec.md).

### Milestone 4 — Teaching layer & pathways ✅ (done, except MOH-64) `[Epic MOH-60]`
Done **before persistence** so the data model is settled before we store anything
(D17). Per D15 (teach→practice→review, micro) and D16 (format variety).
1. **Plain-language prompts + glossary** `[MOH-61]` — prompts already reworded;
   add the tap-to-define glossary.
2. **Micro worked-example teach step** `[MOH-62]` — one screen before first practice.
3. **Curriculum pathway** `[MOH-63]` — units → lessons (teach→practice→review).
4. **Format variety** — matching `[MOH-65]`, ordering `[MOH-66]`, cloze `[MOH-44]`.
5. **Fading scaffolds** `[MOH-64]` — ease → recall as mastery grows.

### Milestone 5 — Content 🔄 (ongoing — Units 1–2 authored, more stages to come)
6. **Author Ṣarf Unit 1** `[MOH-27]` — ~15–25 **original** cards authored *into the
   pathway*. Public-domain examples (Qur'an/classical) only — nothing copied from
   the reference PDFs.

### Milestone 6 — Local persistence ✅ (done)
7. **Local storage** `[MOH-31]` — save/restore review state, mastery, settings, and
   the study log once the model above is final. Powers the Progress calendar/counts
   and survives refresh.

> Why teaching before persistence (D17): the teaching layer adds lessons, formats,
> and mastery to the data shape; persisting first would store a schema we'd then
> have to migrate. Settle the model, then save it.

---

## Definition of Done (Phase 1)

- [x] `pnpm dev` → open the app → a daily session of due Ṣarf cards appears.
- [x] Each card: I produce/recall, reveal, and grade; the next due date updates.
- [x] The queue interleaves card sub-types (mechanism in place + tested).
- [x] Closing and reopening the browser preserves my review progress.
- [x] A real authored Ṣarf unit (no copyrighted content) drives the session.
- [x] A dashboard shows days studied + due/known counts; I can set my minimum session.
- [x] `pnpm test`, `pnpm lint`, `pnpm format:check`, `tsc --noEmit` all pass.

---

## Open questions to revisit at Phase 2 (not now)

- Typed input vs. mental-recall-then-self-grade as the default interaction.
- Whether to add Naḥw next or vocabulary next.
- localStorage → Supabase migration/sync strategy.
- FSRS default parameters vs. tuning (keep defaults until real data exists).
