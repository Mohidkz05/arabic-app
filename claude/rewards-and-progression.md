# Rewards & Progression

How we make learning *feel* rewarding without the extrinsic-currency trap. Chosen
model: **juice + mastery progression** (decision D14). The guiding principle:

> **Reward competence and meaning — not currency and comparison.**

Backed by SDT (support autonomy, mastery, purpose; voluntary; aligned with the
real goal) and the evidence that points/badges/ranks/leaderboards undermine
intrinsic motivation (overjustification). See `engagement-and-personalisation.md`
for sources. Linear: epic `MOH-40` (+ `MOH-49` for the in-review feedback).

---

## Layer 1 — Celebration "juice" (built — D26) `[MOH-56, MOH-40]`

The dopamine moment, tied directly to *getting it right* (competence). As built
(D26), it's a **three-tier escalation** so celebration stays meaningful (no
hedonic adaptation) and **earned, never random** (no variable-ratio sizing —
the D25 casino line):

- **Tier 1 — every correct answer:** success flash on the card + a springing
  checkmark + a light haptic blip.
- **Tier 2 — a lesson finished:** a small confetti burst.
- **Tier 3 — session complete:** a bigger confetti moment + the "where you're
  headed" path echo (D24).
- **Wrong:** gentle and non-punishing — the correct answer is shown calmly. No
  harsh buzzer.
- **Within-session "on a roll"** for consecutive correct answers. Resets each
  session — *not* a daily login streak (no loss framing).
- Everything routes through `lib/celebrate.ts` and no-ops under
  `prefers-reduced-motion`. **Sound deferred** (study is often silent/public);
  a future opt-in toggle is allowed under the same rules. The original
  "script-native" idea (letters snapping, ḥarakāt blooming) remains a Phase-2
  upgrade direction.

## Layer 2 — Mastery progression `[MOH-57 ✅, MOH-69 ✅, MOH-58]`

Progress that *is* knowledge, derived from real FSRS performance — not points.

- **Per-item mastery state** from FSRS stability (new → learning → familiar →
  known → mastered) — built (`masteryState`, MOH-57); colours the progression
  path and feeds the Mastered counts.
- **Progression path** (MOH-69, D22/D24): the read-only reveal-near/fog-far map
  on Today + session-complete — built.
- **Root mastery tree** `[MOH-58]` (a root lights up as its derived forms are
  mastered) — still Phase 2.

## Layer 3 — Cosmetic unlocks (Phase 2) `[MOH-59]`

Celebration, never coercion.

- Unlock **cosmetic** personalisation only (e.g. a theme / script style) at
  mastery milestones.
- **Voluntary, celebratory, reversible.** Never gate *learning* features. Never
  loss-framed. Never comparative.

---

## Explicitly rejected (and why)

- **XP currency, rank ladders, leagues, leaderboards.** Extrinsic currency and
  comparison → overjustification; people study for the rank, then quit when it
  goes stale. This is the Duolingo/Jibreel model the whole product rejects
  (`retention_and_motivation_guide.md`). See decisions-log D8 (no loss-framed
  streak) and D14.

## Phasing

Layers 1–2 are built (see [STATUS.md](STATUS.md)); Layer 3 (cosmetic unlocks)
and the root mastery tree remain Phase 2.
