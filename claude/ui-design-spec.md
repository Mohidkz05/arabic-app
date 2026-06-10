# UI/UX Design Spec (Phase 1)

> **Historical baseline** — the approved M3 UI as designed. Since extended:
> responsive layout (wider containers, two-column Today/Progress at `lg`),
> match/order formats with guided UX, segmented teach steps (D27), the
> progression path (D22/D24), and tiered celebrations (D26). For current
> behaviour, trust the code + [STATUS.md](STATUS.md).

The screens, navigation, and interaction model for the local MVP — to **approve
before building** (`MOH-50`). Built as clickable static UI on seed/in-memory data;
no backend. Tracks Linear epic `MOH-49`. Decisions: D11 (≤2 taps), D12 (objective
answering), D13 (UI-first).

---

## 1. Design principles

1. **≤2 taps to anywhere.** Every destination is reachable in at most two taps
   from the hub. No deep menus. `[D11, MOH-55]`
2. **Objective answering, not self-report.** The learner *produces or picks* an
   answer; the system grades correctness. No fluency-illusion, reliable FSRS
   signal. `[D12, MOH-52]`
3. **Mobile-first, thumb-reachable.** Primary actions sit low on the screen
   (bottom), where a thumb rests. Short-attention users are on phones.
4. **Micro-session, with a finish line.** ~5-min default; a visible start *and*
   end; closure beats length.
5. **Calm + token-driven.** Reuse the existing design tokens/components; no new
   colours. Arabic renders RTL.
6. **Behaviour over score.** Progress = days shown up + cards done; never a
   loss-framed streak.

---

## 2. Screen inventory (Phase 1)

| # | Screen | Route | Purpose |
|---|---|---|---|
| 1 | **Today (hub)** | `/` | The home base. One tap to start; glance at due count, today's minimum status, and a small days-studied strip. `MOH-51` |
| 2 | **Review** | `/review` | The loop. One card at a time: prompt → **answer** → instant feedback → next. `MOH-52` |
| 3 | **Session complete** | (within `/review`) | Closure: "you showed up", cards done, one tap home. `MOH-30` ✓ |
| 4 | **Progress** | `/progress` | Days-studied calendar + due/known counts. `MOH-53` |
| 5 | **Settings** | `/settings` | Session-length budget + identity statement. `MOH-54` |
| – | Styleguide | `/styleguide` | Dev-only reference (not in user nav). ✓ |

*Deferred to Phase 2: onboarding/placement, auth, lesson pages, reading mode.*

---

## 3. Navigation map (proves the ≤2-tap rule)

```
                 ┌─────────────────────────┐
                 │        TODAY (/)        │  ← home base / hub
                 │  [ Start session ]      │
                 │  due · min · streak-strip│
                 └───┬─────────┬─────────┬──┘
            1 tap │       1 tap │   1 tap │
                  ▼             ▼         ▼
            /review        /progress   /settings
                │
        (auto-advances card→card; no taps to move between cards)
                ▼
        Session complete ──1 tap──▶ Today
```

- A persistent **top bar**: app name (→ Today) on the left, a single icon to
  Progress and one to Settings on the right. So from *any* screen: Today is 1
  tap, Progress/Settings are 1 tap. Everything is ≤2 taps. `[MOH-55]`
- Within a session the flow **auto-advances** — answering a card moves to the
  next with **zero navigation taps**.

---

## 4. The review interaction (the important part) `[MOH-52]`

Each card declares a `format`. The learner always gives a real answer; the result
auto-grades.

```
┌──────────────────────────────┐
│ Ṣarf · conjugate      2 / 8   │  progress (cards, not a streak)
│                              │
│  Conjugate كَتَبَ for         │  ← prompt
│  "she" (3rd fem. sing.)      │
│                              │
│   answer affordance ↓        │
│  ┌────────┐  ┌────────┐      │
│  │كَتَبَتْ │  │كَتَبُوا │  …   │  ← FORMAT renders here
│  └────────┘  └────────┘      │
└──────────────────────────────┘
        │ taps an option (1 tap)
        ▼
┌──────────────────────────────┐
│  ✓ Correct        كَتَبَتْ     │  instant feedback + correct answer
│  (example / why note)        │
│            [ Next ]  ·  ⤴ easy │ ⤵ hard   (optional 1-tap nudge)
└──────────────────────────────┘
```

**Formats (all objective):**
- **Select** — tap one of 3–4 options. Fastest; recognition. Good for early items.
- **Tap-to-build** — tap letter/word tiles to assemble the form. *Production-level
  recall without needing an Arabic keyboard* — the key format for this app.
- **Type** — full typed recall, for users who can.
- **Cloze** — tap/fill a blank in a sentence.

**Grading (objective → FSRS):**
| Outcome | FSRS grade | Notes |
|---|---|---|
| Wrong answer | **Again** | Show the correct answer + note; the card returns soon. |
| Right answer | **Good** | Auto-advances (or one tap "Next"). |
| Right + "too easy" nudge | **Easy** | Optional single tap. |
| Right + "that was hard" nudge | **Hard** | Optional single tap. |

So the *answer itself* is the grade — the algorithm no longer depends on honest
self-report. Self-rating shrinks to an **optional** nudge, never required. Per-card
interaction stays within the ≤2-tap budget (1 to answer, 1 optional nudge).

*Speed could later refine the grade (fast+correct → lean Easy); deferred.*

**Feedback = the reward (the "juice").** A correct answer is celebrated
script-natively — the letters snap together in cursive and the ḥarakāt bloom into
place (soft glow + sound), so the dopamine hit is tied to *getting it right*. A
wrong answer is gentle and shows the correct form assembling. Full design +
rationale in [`rewards-and-progression.md`](rewards-and-progression.md) `[MOH-56]`.
Mastery progression (Layer 2/3) is Phase 2.

---

## 5. Component inventory

**Reuse (built):** Button, Card (+ parts), Badge, Input, Container, `cn()`.

**New for Phase 1:**
| Component | Used by |
|---|---|
| `TopBar` (hub + Progress/Settings icons) | nav shell `MOH-55` |
| `AnswerOptions` (tappable choice chips) | review · select format |
| `TokenBuilder` (tap tiles to assemble an answer) | review · tap-to-build |
| `FeedbackBanner` (correct/incorrect + correct answer) | review |
| `ProgressBar` (cards done) | review (extract from current screen) |
| `StatTile` (a labelled count) | Today, Progress |
| `StudyCalendar` (month grid, days marked) | Progress, Today strip |
| `Stepper` (− / value / +) | Settings · session length |
| `SettingRow` | Settings |

---

## 6. Data the UI needs (informs the future schema)

Surfacing this now so the Phase-2 backend schema matches the UI:
- per-card: `format`, options/tiles (for select/build), correct answer, note, example
- per-learner-per-card: FSRS review state (exists)
- per-day: studied? (for the calendar) → `study_log`
- settings: session-length budget, identity statement

---

## 7. Out of scope (this milestone)

Persistence (M-persistence / `MOH-31`), real authored content (`MOH-27`), audio
(`MOH-45`), Qur'anic context (`MOH-46`), onboarding/placement (`MOH-41`), auth &
sync (`MOH-12`). The UI is built to *accept* these but ships on seed/in-memory data.

---

## 8. Expert UX review — refinements to build in (2026-05-30)

A senior-UX pass against Nielsen heuristics + our research. These are **part of
the M3 build**, not optional polish:

- **R1 · First run → straight into a session.** A brand-new user opens *into* a
  short session (instant value), not a cold/empty hub. Show the hub once they
  have state. (time-to-first-value)
- **R2 · Asymmetric advance.** Correct → brief juice, auto-advance. Incorrect →
  **require a tap** to continue, so the correct form is actually studied. Never
  auto-skip a wrong answer. (encoding + error visibility)
- **R3 · Escape hatch on every card** — "Show answer / I don't know" → graded
  *Again*. No traps. (user control & freedom)
- **R4 · Tap-to-build affordances** — visible answer slots, tap-to-remove last
  tile, Clear. (error recovery)
- **R5 · Focused review mode** — hide the bottom nav during a session; one
  subtle, resumable exit. Protects the micro-session from drop-off.
- **R6 · Enforce the session budget** — cap the queue to the ~5-min budget (card
  limit); don't dump the whole due pile. (microlearning ≤7 min)
- **R7 · Honour reduced-motion & mute** for the juice; keep it snappy (<~300ms).

## 9. Arabic typography & accessibility (requirement, not polish)

A diacritic can *be* the answer, so legibility is correctness.

- **Arabic ~20% larger** than equivalent Latin; prompts/answers larger still.
- **line-height ≥ 1.8**, with generous vertical room so ḥarakāt/tashkīl never clip.
- **Medium weight** (avoid thin Arabic faces).
- Proper **RTL** handling; mixed RTL/LTR (Arabic + transliteration/English) laid
  out correctly.
- **Tap targets ≥ 44px**; mind Arabic density on small screens.
- **WCAG AA contrast (4.5:1)** — re-check the muted tokens (muted text on warm
  canvas) and adjust if they fail.
- Screen-reader labels; transliteration/translation aids a11y.

## 10. Build order (once approved)

1. `TopBar` + nav shell + routes; **focused review mode (R5)** (`MOH-55`)
2. Today hub + **first-run-into-session (R1)** (`MOH-51`)
3. Review redesign — objective answering, select + tap-to-build with **R2/R3/R4**;
   script-native juice (`MOH-52`, `MOH-56`)
4. Progress (`MOH-53`) + Settings (`MOH-54`)
5. Polish pass: tap-count audit, **Arabic type + contrast (§9)**, thumb-reach
