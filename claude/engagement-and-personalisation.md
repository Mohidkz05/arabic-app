# Engagement & Personalisation Strategy

How we keep short-attention learners coming back **without** the loss-framed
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

## Sources

- Roediger & Karpicke (2006); Dunlosky et al. (2013); Donoghue & Hattie (2021) —
  active recall + spaced repetition efficacy.
- Microlearning 3–7 min sweet spot; novelty/dopamine and motivation — IACET,
  UpsideLearning, microlearning framework study (PMC10280576).
- Self-Determination Theory (Ryan & Deci) — autonomy/intrinsic motivation.
- Project [retention_and_motivation_guide.md](retention_and_motivation_guide.md)
  — the anti-gamification thesis this all serves.
