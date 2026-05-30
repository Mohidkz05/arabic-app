# Project Docs — Index & Traceability

Start here. This folder holds the product thinking behind **arabic-app**. Code
lives in the repo root; *why* lives here.

## Map

| Doc | What it's for |
|---|---|
| **[STATUS.md](STATUS.md)** | **Resume here.** Current state of the app, what's built/verified, caveats, and the ordered next steps. |
| **[decisions-log.md](decisions-log.md)** | Numbered record of every confirmed decision (D1, D2, …) — the "why did we choose X?" reference. **Update this whenever a decision is confirmed.** |
| [arabic_app_build_plan.md](arabic_app_build_plan.md) | The original end-to-end product & technical plan. |
| [arabic_learning_guide.md](arabic_learning_guide.md) | The Arabic curriculum sequence (Naḥw/Ṣarf/vocab). |
| [retention_and_motivation_guide.md](retention_and_motivation_guide.md) | The memory science + the anti-gamification thesis everything serves. |
| [engagement-and-personalisation.md](engagement-and-personalisation.md) | How we keep short-attention learners returning (session model, personalisation, motivation principles). |
| [ui-design-spec.md](ui-design-spec.md) | Phase-1 UI: screen inventory, ≤2-tap navigation map, the objective-answer review interaction, component inventory. |
| [rewards-and-progression.md](rewards-and-progression.md) | How learning feels rewarding without the extrinsic-currency trap: script-native "juice", mastery progression, cosmetic unlocks. |
| [teaching-and-pathways.md](teaching-and-pathways.md) | Closing the "assess but don't teach" gap: micro worked-examples, plain-language prompts + glossary, units→lessons pathway, fading scaffolds, format variety. |
| [phases/phase-1.md](phases/phase-1.md) | **Current.** The usable local learning loop (Ṣarf-only, drill-first). |
| [phases/phase-2.md](phases/phase-2.md) | Depth, personalisation, accounts, more domains. |
| [linear_backlog.md](linear_backlog.md) | Original epics/stories staging doc (now mirrored in Linear). |

## How it all connects (traceability)

```
guides (why)  →  decisions-log (D#)  →  phase docs (when)  →  Linear epics/issues (MOH-#)  →  code
```

- Every consequential choice is a **D# in decisions-log.md**, cross-linked to the
  Linear issues that deliver it.
- **Phase docs** map milestones → Linear issue IDs.
- **Linear** (team *Arabic-app*, prefix `MOH`) is the live task tracker.

## Linear epics

| Epic | Area | Phase |
|---|---|---|
| MOH-5 | Foundation & Dev Setup | 0–1 |
| MOH-6 | Design System | 1 |
| MOH-7 | Review Engine (core) | 1 |
| MOH-8 | Content — Ṣarf Unit 1 (→ more domains) | 1–2 |
| MOH-9 | Active-Recall Review UI | 1 |
| MOH-10 | Local Persistence | 1 |
| MOH-11 | Consistency & Habits (+ session model) | 1–2 |
| MOH-12 | Accounts & Backend (Supabase) | 2 |
| MOH-39 | Personalisation & Adaptive Difficulty | 2 |
| MOH-40 | Engagement & Card Formats | 2 |
| MOH-49 | UI shell & navigation | 1 |
| MOH-60 | Teaching & Learning Pathways | 1 |

## Conventions

- New decision confirmed → add a **D#** to `decisions-log.md` (never renumber).
- New feature area → add an epic in Linear + a row above + a line in the relevant phase doc.
- Keep docs short and cross-linked; link to Linear IDs rather than duplicating detail.
