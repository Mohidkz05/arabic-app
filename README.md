# arabic-app

A **retention-first** self-learning platform for Classical Arabic (Fuṣḥā) — Naḥw,
Ṣarf, and vocabulary. Built around memory science (active recall, spaced
repetition, interleaving, identity-based habits) rather than streak/points
gamification.

See [`claude/`](claude/) for the product and learning rationale:

- [`arabic_app_build_plan.md`](claude/arabic_app_build_plan.md) — product & technical plan
- [`arabic_learning_guide.md`](claude/arabic_learning_guide.md) — curriculum sequence
- [`retention_and_motivation_guide.md`](claude/retention_and_motivation_guide.md) — the memory science

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **`ts-fsrs`** for spaced-repetition scheduling (the modern successor to SM-2)
- **Vitest** for tests
- **pnpm** package manager

Backend (Supabase: Postgres + Auth + RLS) is deferred until the local learning
loop is validated.

## Architecture

The review engine lives in [`lib/core/`](lib/core/) as **framework-agnostic**
TypeScript — no React/Next imports. This keeps the "brain" (FSRS scheduling,
session building, interleaving) reusable by a future mobile (Expo) UI without a
rewrite.

```
app/        Next.js routes & UI (the web UI layer)
lib/core/   Pure-TS review engine — reusable across web & future mobile
public/     Static assets
claude/     Product & learning strategy docs
```

## Development

This project is developed **inside WSL Ubuntu 24.04** (Node via nvm).

```bash
pnpm install     # install dependencies
pnpm dev         # run the dev server
pnpm test        # run the test suite (Vitest)
pnpm test:watch  # tests in watch mode
pnpm lint        # eslint
```

## Status

**Phase 0 — engine-first.** Building and validating the FSRS review loop with one
Ṣarf unit, fully local (no backend/auth yet).
