# Project Docs — Index & Traceability

Start here. This folder holds the product thinking behind **arabic-app**. Code
lives in the repo root; *why* lives here.

**The one rule:** current status lives **only** in [STATUS.md](STATUS.md). Every
other doc is either *stable thinking* (kept true by design) or a *historical
plan* (a snapshot, marked as such). Never duplicate status into a topic doc —
that's how docs rot.

## Map

| Doc | Role | What it's for |
|---|---|---|
| **[STATUS.md](STATUS.md)** | **live** | **Resume here.** Current state, verified features, honest gaps, ordered next steps. |
| **[decisions-log.md](decisions-log.md)** | live (append-only) | Numbered record of every confirmed decision (D1–D27) — "why did we choose X?". Add a D# whenever a decision is confirmed; never renumber. |
| [retention_and_motivation_guide.md](retention_and_motivation_guide.md) | stable | The memory science + anti-gamification thesis everything serves. |
| [arabic_learning_guide.md](arabic_learning_guide.md) | stable | The traditional Naḥw/Ṣarf/vocab curriculum landscape. (Ṣarf chronology since verified & refined — see D21.) |
| [engagement-and-personalisation.md](engagement-and-personalisation.md) | stable | Keeping short-attention learners returning: session model, personalisation, the attention-economy teardown + D25 north-star. |
| [teaching-and-pathways.md](teaching-and-pathways.md) | stable | How the app teaches: worked examples, segments (D27), pathway, fading scaffolds, format variety. |
| [rewards-and-progression.md](rewards-and-progression.md) | stable | Rewarding competence without extrinsic currency: juice (D26), mastery tiers, cosmetic unlocks. |
| [ui-design-spec.md](ui-design-spec.md) | historical | The approved Phase-1 M3 UI baseline (since extended — responsive layout, new formats; see STATUS). |
| [arabic_app_build_plan.md](arabic_app_build_plan.md) | historical | The original end-to-end product & technical plan (founding doc). |
| [phases/phase-1.md](phases/phase-1.md) | historical | The Phase-1 plan as designed. Outcome ledger lives in STATUS. |
| [phases/phase-2.md](phases/phase-2.md) | plan | Depth, personalisation, accounts, more domains — next up after Phase 1. |

## How it all connects (traceability)

```
guides (why)  →  decisions-log (D#)  →  phase docs (when)  →  Linear epics/issues (MOH-#)  →  code
```

- Every consequential choice is a **D# in decisions-log.md**, cross-linked to the
  Linear issues that deliver it.
- **Linear** (team *Arabic-app*, prefix `MOH`) is the live task tracker — trust
  it over any doc snapshot.

## Linear epics

| Epic | Area | Phase |
|---|---|---|
| MOH-5 | Foundation & Dev Setup | 0–1 |
| MOH-6 | Design System | 1 |
| MOH-7 | Review Engine (core) | 1 |
| MOH-8 | Content — Ṣarf units (→ more domains) | 1–2 |
| MOH-9 | Active-Recall Review UI | 1 |
| MOH-10 | Local Persistence | 1 |
| MOH-11 | Consistency & Habits (+ session model) | 1–2 |
| MOH-12 | Accounts & Backend (Supabase) | 2 |
| MOH-39 | Personalisation & Adaptive Difficulty | 2 |
| MOH-40 | Engagement & Card Formats | 1–2 |
| MOH-49 | UI shell & navigation | 1 |
| MOH-60 | Teaching & Learning Pathways | 1 |

## Conventions

- New decision confirmed → add a **D#** to `decisions-log.md` (never renumber).
- Work state changed → update **STATUS.md** + the Linear issue. Nothing else.
- New feature area → an epic in Linear + a row above.
- Keep docs short and cross-linked; link to Linear IDs rather than duplicating detail.
