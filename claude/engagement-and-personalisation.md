# Engagement, Teaching & Rewards — the product playbook

One doc for how the app engages, teaches, and rewards: keeping short-attention learners coming back **without** the loss-framed
gamification our [retention guide](retention_and_motivation_guide.md) shows
makes serious learners quit. Every principle here is evidence-backed; sources at
the bottom. Decisions are logged in [decisions-log.md](decisions-log.md);
delivery is tracked in Linear (IDs in brackets).

---

## The core reframe: returns, not time-on-site

Optimising for *time-on-site / attention* is the Duolingo/Jibreel trap — it
works for weeks, then collapses. For short-attention users the goal is
**frequent short returns**, not long sessions.

> **Success metric = "did they come back today and do their few minutes?"** —
> not minutes-on-site, not a streak number.

This fits short attention *and* the retention-first thesis: micro-sessions, done
daily, beat marathon sessions done rarely.

---

## Why cards stay (the retention engine is not the problem)

Active recall + spaced repetition is the most strongly supported pair in all of
learning science (recall practice ≈ 80% retained at a week vs ≈ 34% for
rereading; rated the two top "high-utility" techniques across a 242-study,
169k-participant meta-analysis). So the **engine** stays. What changes is that
"a card" becomes a *family of varied micro-interactions*, not a single flip-card.

---

## Motivation principles → concrete features

| Principle (research) | What we build | Linear |
|---|---|---|
| **Micro-sessions (3–7 min) fit short attention** | 5-min default session budget, with a clear start *and* finish | MOH-47 |
| **Autonomy drives intrinsic motivation** | Session length is user-editable anytime, up or down | MOH-47 |
| **Novelty/variety sustains attention** (dopamine responds to novelty) | Multiple card formats: flip / typed / cloze / tap-to-parse / listen | MOH-44 |
| **Dual coding (words + audio + visuals)** | Native-audio playback; colour-coded I'rāb; tree diagrams | MOH-45 |
| **Intrinsic meaning beats extrinsic rewards** | Show the word in a real Qur'anic/classical phrase ("I just read the Qur'an") | MOH-46 |
| **Completion closure gives a dopamine hit** | Bounded queue + a "you showed up" session-complete screen | MOH-30 |
| **Low friction to start** | One tap from open → first card | (Review UI, MOH-9) |
| **Track behaviour, not results** | Days-studied calendar; no loss-framed streak | MOH-32 |
| **Habit stacking + gentle return** | "Never miss twice" nudge; reminders ("after Fajr") | MOH-34 |

---

## Session model (confirmed 2026-05-30)

- **Default ≈ 5 minutes** (a time/card budget) — the Minimum Viable Session.
- **Editable anytime**, up or down — the learner is always in control. `[MOH-47]`
- **Grows by invitation, not force:** when you regularly finish with time to
  spare, the app *offers* a one-tap increase. Declining changes nothing; it's
  never auto-applied and **never reduced as a punishment**. `[MOH-48]`
- Session size also tracks **due-card load** naturally (FSRS), so it grows as you
  learn more — without an arbitrary timer.

**Why not "session grows with a login streak"?** A streak is breakable and
loss-framed — the exact mechanic the retention guide blames for quitting — and
auto-growing length can blow past a sustainable floor. We keep the growth, drop
the punishment. See [decisions-log.md](decisions-log.md) D5.

---

## Personalisation model (confirmed 2026-05-30)

Goal: keep material at the **edge of ability** ("desirable difficulty").

1. **Short, skippable adaptive placement** on first run — a few questions, plus
   an "I'm a beginner, skip" path. No heavy upfront exam (that would lose
   short-attention users on day one). `[MOH-41]`
2. **Continuous level inference** from real review performance — FSRS already
   measures difficulty/stability per item, so the level estimate keeps updating
   without re-testing. `[MOH-42]`
3. **Adaptive selection** — new material is introduced gated by the learner's
   level estimate and current due load. `[MOH-43]`

See [decisions-log.md](decisions-log.md) D6, D7.

---

## Consistency model

Behaviour calendar (days shown up) + **"never miss twice"** gentle nudge. **No
visible breakable streak counter** — the loss framing is what the retention
guide identifies as a quitting trigger. `[MOH-32, MOH-34]` · decisions-log D8.

---

## Learning from the attention economy (TikTok / Instagram / YouTube)

Researched 2026-06-04. These are the most effective retention machines ever
built — and the **explicit anti-pattern this app is designed against** (D8, D14,
D22). The point of studying them is *not* to copy them; it's to dissect their
mechanics and separate the levers we can use ethically from the ones that would
betray the thesis. The decision is logged as **D25**.

**They all run the same engine** — Nir Eyal's *Hook Model* (Trigger → Action →
Variable Reward → Investment), built on Skinner's operant conditioning. The
engine is morally neutral: the same four stages power Duolingo's skill-building
*and* TikTok's compulsion loop. The fork is **whether the reward is aligned with
the user's own goal or hijacked away from it.**

Signature mechanic per platform:
- **TikTok — the purest Skinner box:** variable-ratio reward (never know if the
  next swipe is the great one — the slot-machine schedule), infinite scroll (no
  decision to continue, no stopping point), watch-time-maximising feed → the
  "5 minutes became an hour" trance.
- **Instagram — social variable reward:** likes/comments on an unpredictable
  schedule; red-dot notifications as manufactured re-entry triggers; the
  Zeigarnik effect (unfinished/unseen loops nag you back).
- **YouTube — effort asymmetry:** autoplay makes *continuing* the default and
  *stopping* the active choice. That asymmetry is the whole trick.

The Center for Humane Technology's prescribed fixes (remove endless scroll,
require an action to see more, end autoplay, hide vanity metrics, give finite
stopping points) read like this app's spec sheet — D8/D14/D22 arrived there
independently. So "copy TikTok" = reverse the app's reason to exist.

**The mechanics decompose — sort each one:**

| Platform mechanic | Verdict | How it maps here |
|---|---|---|
| Curiosity gap (next great thing) | ✅ KEEP | Reveal-near/fog-far path (D22). The healthiest lever they have. |
| Zeigarnik open loop | ✅ KEEP | "You're here → next 2 stages" — an open loop pointing at *learning*, not unread counts. |
| Investment loop (effort → return) | ✅ KEEP | FSRS memory state accrues investment; mastery ripening (MOH-57) is the payoff. |
| Variable-ratio reward | ❌ REJECT | The slot machine. Replace with **predictable competence feedback** — dopamine from earned progress, not a gamble. |
| Infinite scroll / no stopping cue | 🔄 INVERT | Keep the **bounded session + completion summary** (MOH-30) as the deliberate stop. The finish *is* the feature. |
| Autoplay / effort asymmetry | 🔄 REFRAME | Use the asymmetry *for* the user: frictionless to *start* the next session; never auto-advance into endless practice. |
| Red-dot notifications | 🔄 REFRAME | Only an honest, suppressible "reviews due today" (real FSRS signal), never manufactured FOMO (MOH-34). |
| Vanity metrics / social comparison | ❌ REJECT | No leaderboards, no public streaks. Progress is private competence (D14). |
| Streaks (loss aversion) | ⚠️ CAREFUL | Only with Duolingo-style guardrails (freezes/repairs) so one bad day can't nuke months; otherwise the anxiety spiral D8 warns of. |

**The Duolingo lesson (closest ethical benchmark):** it runs the same machinery
but aims it at skill. Two takeaways that fit our thesis: (1) their stated ethical
line — *loss-aversion that creates user value differs from dark patterns that
exploit anxiety without benefit*; their freezes/repairs exist to prevent the
spiral. (2) The thing to steal: they optimise **"Time Spent Learning Well"** (a
learning proxy — session completion, retention) **not time-on-site.** That is our
north-star too (D25): the test every future engagement feature must pass.

## How the app teaches (D15 → D27)

Confirmed model: **teach → practice → review**, kept *micro*, refined to
**interleaved concept segments** (D27): a lesson is 2–3 small concept chunks,
each immediately followed by its 2–3 practice cards (`Lesson.segments[]`).
Teach-first because our learners are novices. Linear epic `MOH-60`.

**Why (research):**
- **Worked-example effect** — novices learn more from a worked example than
  problem-solving cold; **expertise-reversal** — that guidance *hurts* once
  advanced, so scaffolding must **fade** (`MOH-64`).
- **Segmenting principle** (Mayer) — learner-paced, concept-sized chunks beat one
  block (ES ≈ 1.36). Chunks must be *concepts*, not sentences — fragmenting
  without retrieval is pagination, not pedagogy.
- **Testing effect** + **forward testing effect** — retrieving right after
  learning beats re-reading, and being quizzed on chunk 1 improves learning of
  chunk 2. That's what the segment interleave delivers.
- **Recognition → recall progression** — matching/select are onboarding;
  build/typed are the goal; fade one to the other (D16, `MOH-64`).

**The delivered pieces:** plain-language prompts + on-demand Hint + glossary
chips (`MOH-61/67`, D18) · transliteration toggle (default on, fades) · segments
(`MOH-62`, D27) · system-driven pathway, no mode/chapter picking (`MOH-63/68`,
D19) · progression path (`MOH-69`, D22/D24) · format variety: select/build/
match/order now, cloze/listen later (`MOH-44/45`). Formats are **learning
mechanics, not minigames** (D14). How Ṣarf is taught: pattern/template discovery
(root → wazn → form), paradigm tables, incrementally — the `arabiyya/sarf`
library is a candidate data source pending license (D20).

## Rewards & progression (D14 → D26)

> **Reward competence and meaning — not currency and comparison.**

- **Layer 1 — celebration "juice" (built, D26):** a three-tier escalation so
  celebration stays meaningful (no hedonic adaptation) and **earned, never
  random** (no variable-ratio sizing): success flash + checkmark + haptic per
  correct answer → small confetti per lesson → bigger confetti + the "where
  you're headed" path echo per session. Wrong answers stay gentle. All effects
  route through `lib/celebrate.ts`, no-op under `prefers-reduced-motion`;
  sound deferred (opt-in later under the same rules). In-session "on a roll"
  only — never a daily login streak.
- **Layer 2 — mastery progression (built):** per-item mastery from FSRS
  stability (new → learning → familiar → known → mastered, `MOH-57`) colouring
  the progression path (`MOH-69`); the root-mastery tree (`MOH-58`) is Phase 2.
- **Layer 3 — cosmetic unlocks (Phase 2, `MOH-59`):** cosmetic only, voluntary,
  reversible; never gates learning, never comparative.
- **Explicitly rejected:** XP, ranks, leagues, leaderboards — extrinsic currency
  and comparison cause overjustification and quitting (D8/D14; the
  Duolingo/Jibreel trap the product rejects).

## Sources

- TikTok variable-ratio + infinite scroll: Politics Today, *The Dopamine Cycle*;
  davidlapadat.com, *TikTok's Skinner Box*. Instagram social reward + Zeigarnik:
  rijularora.com; Medium (Kher). YouTube autoplay asymmetry: MindLab
  Neuroscience. Hook Model: Amplitude; Yu-kai Chou (Octalysis). CHT fixes:
  humanetech.com. Duolingo ethical line + "Time Spent Learning Well": trypropel.ai;
  UX Magazine, *Psychology of Hot Streak Game Design*. (Researched 2026-06-04.)
- Roediger & Karpicke (2006); Dunlosky et al. (2013); Donoghue & Hattie (2021) —
  active recall + spaced repetition efficacy.
- Microlearning 3–7 min sweet spot; novelty/dopamine and motivation — IACET,
  UpsideLearning, microlearning framework study (PMC10280576).
- Self-Determination Theory (Ryan & Deci) — autonomy/intrinsic motivation.
- Project [retention_and_motivation_guide.md](retention_and_motivation_guide.md)
  — the anti-gamification thesis this all serves.
