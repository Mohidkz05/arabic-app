# Teaching & Learning Pathways

Closes the gap that Phase 0–1 left open: the app currently **assesses** but
doesn't **teach**. You can't retrieve what was never encoded. Confirmed model
(D15): **teach → practice → review**, kept *micro*. Linear epic `MOH-60`.

## Why (research)

- **Worked-example effect:** novices learn far more from studying a worked
  example than from problem-solving cold.
- **Expertise-reversal effect:** that same guidance *hurts* once a learner is
  advanced — so scaffolding must **fade**.
- **Retrieval still wins**, and **guess-before-learning** helps — so we keep the
  produce-an-answer loop, but pair every attempt with instruction/feedback
  instead of testing in a vacuum.
- **Recognition → recall progression:** matching/select are great *onboarding*
  (low barrier); build/typed are the goal. Fade from one to the other.

(Sources in the session log: worked-example & expertise-reversal literature;
recognition-vs-recall in language apps; scaffolding research.)

## How Ṣarf is taught to English speakers (research)

The method is **pattern/template discovery**: learn the *wazn* system so forms are
**derivable** (root → pattern → form), supported by **paradigm tables** and short
principles built up incrementally — not rote memorization. Transliteration is
commonly shown alongside Arabic for beginners. The open `arabiyya/sarf` data
library models exactly this (verb types → chapters → conjugation tables); we'll
evaluate it as a schema/data source pending license (D20). This shapes our cards
(foreground root→pattern→form) and our content model.

## What we build

1. **Plain-language prompts + in-context help** `[MOH-61, MOH-67]` — lead with
   meaning ("build 'she wrote'"); **optional transliteration** (default on, fades)
   and an **on-demand Hint** (method note + term definitions). *No standalone
   glossary* — people won't open a separate reference (D18). ✅ done.
2. **Micro worked-example "teach" step** `[MOH-62]` — a ~20-second, one-screen
   example before a concept's first practice. *Not* a textbook page (that would
   break the micro-session feel).
3. **Curriculum pathway, system-driven** `[MOH-63]` — the learning-guide sequence
   as units → lessons (`teach → practice → spaced review`), fixed order.
4. **Auto-composed sessions** `[MOH-68]` — *the system decides learn vs review*,
   not the user (D19). One "Start" → due reviews (FSRS) + a trickle of new
   material from the next step. No mode/chapter picking (avoids choice overload —
   like a teacher choosing the path).
5. **Progression tree** `[MOH-69]` — a *read-only* view of where you are / what's
   mastered, for orientation & motivation (not a chooser). Ties to mastery `MOH-58`.
6. **Scaffolding that fades** `[MOH-64]` — hints/worked-examples/matching show
   early and give way to recall as mastery grows (ties to `MOH-57` + `MOH-43`).

## Format variety (D16 — fatigue-adverse)

Rotate formats so sessions don't feel monotonous, ordered roughly
recognition → recall:

- **Matching pairs** `[MOH-65]` — recognition, best for onboarding
- **Select** ✓ (built) · **Cloze** `[MOH-44]` · **Build/tap-to-build** ✓ (built)
- **Sentence/word ordering** `[MOH-66]` — syntax (Naḥw)
- **Listening** `[MOH-45]` — needs audio (Phase 2)

Guardrail: these are **learning mechanics, not arbitrary minigames** (consistent
with D14 — engage through the learning itself).

## Phasing

Pulled into **Phase 1, before persistence** (D17): the teaching layer changes the
data shape (lessons, formats, mastery), so it must settle before we store anything.

- ✅ **Done:** seed prompts reworded to plain language; grammar term moved to the note.
- **Phase 1 · M4 (next):** glossary, micro teach step, pathway structure, the new
  formats, fading scaffolds.
- **Phase 1 · M5:** author the full Ṣarf unit into the pathway (`MOH-27`).
- **Phase 1 · M6:** local persistence (`MOH-31`) — once the model is final.
