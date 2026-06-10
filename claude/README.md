# Project Docs — Index & Traceability

Start here. This folder holds the product thinking behind **arabic-app**. Code
lives in the repo root; *why* lives here.

**The one rule:** current status lives **only** in [STATUS.md](STATUS.md). Every
other doc is stable thinking, kept deliberately small. Never duplicate status
into a topic doc — that's how docs rot.

## Map (7 files, each with one job)

| Doc | Role | What it's for |
|---|---|---|
| **[STATUS.md](STATUS.md)** | **live** | **Resume here.** Current state, verified features, honest gaps, ordered next steps, milestone ledger. |
| **[decisions-log.md](decisions-log.md)** | live (append-only) | Every confirmed decision (D1–D27) with rationale — "why did we choose X?". Add a D# whenever a decision is confirmed; never renumber. |
| [retention_and_motivation_guide.md](retention_and_motivation_guide.md) | stable | The founding thesis: memory science + anti-gamification. |
| [arabic_learning_guide.md](arabic_learning_guide.md) | stable | The traditional Naḥw/Ṣarf/vocab curriculum landscape (Ṣarf chronology since verified & refined — see D21). |
| [engagement-and-personalisation.md](engagement-and-personalisation.md) | stable | **The product playbook:** session & personalisation models, the attention-economy teardown (D25), how the app teaches (D15/D27), rewards & celebration (D14/D26). |
| [phase-2.md](phase-2.md) | plan | What comes after Phase 1: depth, personalisation, accounts, more domains. |
| [../practices/ui-and-landing-page-practices.md](../practices/ui-and-landing-page-practices.md) | stable | Research-backed colour-psychology + landing-page rules (lives in `practices/`). |
| README.md (this file) | live | The map + conventions. |

Retired docs (original build plan, Phase-1 plan, M3 UI spec, separate
teaching/rewards docs) were folded into the decisions log, STATUS, and the
playbook — see git history if archaeology is ever needed.

## How it all connects (traceability)

```
guides (why)  →  decisions-log (D#)  →  Linear epics/issues (MOH-#)  →  code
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
