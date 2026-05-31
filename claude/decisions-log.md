# Decisions Log

A running, numbered record of confirmed product/technical decisions — the
single place to answer "why did we choose X?". Each entry: the decision, the
date, the rationale, and the Linear issues / docs it touches. Newest decisions
keep their number forever (don't renumber).

Status: ✅ active · ⏸ deferred · ❌ reversed (with a note).

---

### D1 — Engine-first Phase 0, no backend until the loop is validated ✅
*2026-05-30.* Build and prove the FSRS review loop locally before adding
auth/Supabase. **Why:** validate that the learning loop is actually good before
investing in infrastructure. → `arabic_app_build_plan.md`, `phases/phase-1.md`.

### D2 — Single Next.js app + framework-agnostic `lib/core` (not a monorepo yet) ✅
*2026-05-30.* One app; all engine logic in `lib/core` with zero React/Next
imports. **Why:** keeps the future web→mobile reuse without day-one monorepo
friction; extract to `/packages` later. → MOH-15.

### D3 — Supabase as the eventual backend (Phase 2) ✅
*2026-05-30.* Postgres + Auth + RLS, added only after the loop is validated.
**Why:** fastest path to a public, multi-user app for a solo dev. → MOH-12, MOH-36.

### D4 — Reference PDFs are a private skeleton only ✅
*2026-05-30.* Take teaching *sequence/scope* from the books; author **original**
cards; draw examples from **public-domain** sources (Qur'an/classical). **Why:**
the app will go public; copying authors' content would infringe. → MOH-27,
`content-copyright-constraint` (memory).

### D5 — Session length: user-controlled + opt-in suggestions, NOT streak-driven ✅
*2026-05-30.* Default ≈5 min, editable anytime; the app *offers* increases when
you finish early (opt-in, reversible, never auto-forced or reduced as a penalty);
size also tracks due-card load. **Rejected:** "session grows with a login
streak" — breakable, loss-framed (the quitting trigger from the retention guide)
and risks blowing past a sustainable floor. → MOH-47, MOH-48,
`engagement-and-personalisation.md`.

### D6 — Assessment: short adaptive placement + continuous inference (no big exam) ✅
*2026-05-30.* A few skippable adaptive questions on first run, then keep
inferring level from real review performance. **Rejected:** a full upfront
diagnostic — a heavy day-one exam loses the short-attention users we target. →
MOH-41, MOH-42.

### D7 — Personalise to "desirable difficulty" ✅
*2026-05-30.* Introduce new material at the edge of the learner's ability, gated
by the inferred level estimate. **Why:** strongest-supported difficulty model. →
MOH-43.

### D8 — Consistency = behaviour calendar + "never miss twice", no loss-framed streak ✅
*2026-05-30.* Track days shown up; gentle nudge after one miss; no breakable
streak counter. **Why:** loss-framed streaks are the retention guide's named
quitting trigger. → MOH-32, MOH-34.

### D9 — Phase 1 scope: usable local loop · Ṣarf-only · drill-first · minimal habit layer ✅
*2026-05-30.* Phase 1 ships a fully-local, studyable loop with one Ṣarf unit,
drilling over lessons, and a minimal consistency layer. **Why:** prove the loop
end-to-end with the least scope. → `phases/phase-1.md`.

### D10 — Success metric = frequent short returns, not time-on-site ✅
*2026-05-30.* Optimise for daily short returns; treat "a card" as a *family of
varied micro-interactions*, not a single flip-card. **Why:** fits short attention
and avoids the engagement-optimisation trap. → MOH-40, MOH-44,
`engagement-and-personalisation.md`.

### D11 — ≤2 taps to anywhere ✅
*2026-05-30.* Every destination is reachable in at most two taps from the hub; no
deep menus. **Why:** short-attention users disengage from heavy clicking. →
MOH-55, `ui-design-spec.md`.

### D12 — Objective answering → auto-grade (not pure self-report) ✅
*2026-05-30.* The learner produces/picks a real answer; correctness sets the FSRS
grade (wrong=Again, right=Good), with an *optional* one-tap Easy/Hard nudge.
**Rejected:** pure Anki-style self-grade as the only input — it's subjective and
prone to the fluency illusion, so the algorithm can't predict reliably. Formats
include tap-to-build (production-level recall without an Arabic keyboard). →
MOH-52 (supersedes the self-grade-only MOH-29), `ui-design-spec.md`.

### D13 — Define & build the UI before bridging the backend ✅
*2026-05-30.* Next milestone is a UI/UX spec + clickable static screens (seed/
in-memory data) before any Supabase work. **Why:** can't design a schema for
screens that don't exist; locks scope first. → Epic MOH-49, `ui-design-spec.md`.

### D14 — Rewards model = juice + mastery progression (no extrinsic currency) ✅
*2026-05-30.* Make learning feel rewarding via (1) **script-native correct-answer
"juice"**, (2) **mastery progression that reflects real FSRS knowledge**, and (3)
**voluntary cosmetic unlocks**. **Rejected:** XP currency, rank ladders, leagues,
leaderboards — research shows extrinsic rewards/comparison undermine intrinsic
motivation (overjustification), and it's the Duolingo model the product rejects.
Principle: *reward competence and meaning, not currency and comparison.* →
`rewards-and-progression.md`, MOH-56–59.

### D15 — Add a teaching layer (teach → practice → review), kept micro ✅
*2026-05-30. Updates D9 (drill-first was the right MVP call; now closing the gap.)*
Novices can't retrieve what was never taught (worked-example + expertise-reversal
effects). Add plain-language prompts + glossary, a ~20-sec worked-example teach
step before first practice, a units→lessons pathway, and scaffolding that fades
with mastery. Keep teaching **micro**, not textbook pages. → Epic MOH-60,
`teaching-and-pathways.md`.

### D16 — Variety of answer formats (fatigue-adverse), recognition → recall ✅
*2026-05-30.* Rotate formats so sessions don't feel monotonous: matching
(onboarding/recognition) → select/cloze → build/typed → ordering → listening.
Formats stay **learning mechanics, not minigames** (per D14). → MOH-65, MOH-66,
MOH-44, MOH-45.

### D17 — Build the teaching layer before local persistence ✅
*2026-05-31.* Sequence: teaching layer & pathways (MOH-60) + content, **then**
local persistence (MOH-31). **Why:** the teaching layer adds lessons, new card
formats, and mastery to the data shape; persisting first would store a schema we'd
immediately have to migrate. Settle the model, then save it. → phases/phase-1.md
(M4 → M5 → M6 reorder).

### D18 — In-context card help, not a standalone glossary ✅
*2026-05-31.* People won't consult a separate reference. Make the *card* clear:
plain-language prompts (done), **optional transliteration** (toggle, default on,
fades with confidence), and an **on-demand "Hint"** that folds in the method note
+ term definitions. Always-on glossary chips removed. → MOH-67, MOH-61.

### D19 — The system composes sessions; the learner doesn't choose ✅
*2026-05-31.* No learn/review mode toggle and no chapter-picking. One "Start";
the system serves due reviews (FSRS) + new material in fixed curriculum order —
like a teacher deciding the path (avoids choice overload). A **progression tree**
is a *read-only* orientation view, not a chooser. → MOH-68, MOH-69, MOH-63.

### D20 — Content modelled on the pattern/paradigm method; evaluate arabiyya/sarf ✅
*2026-05-31.* Teach Ṣarf the way English speakers learn it: root → wazn → form +
paradigm tables (patterns are derivable, not rote). Evaluate the open
`arabiyya/sarf` JSON data library as a schema model and possible card-generation
source — **pending its license**; still author originals / public-domain examples
otherwise. → MOH-27.
