# Phase 2 — Depth, Personalisation & Reach-to-Public

> **Prerequisite:** Phase 1 done — a usable, fully-local Ṣarf review loop. Phase 2
> turns that into a personalised, multi-format, multi-user product.
>
> Phase 2 is large; treat the workstreams below as independently shippable. See
> [decisions-log.md](decisions-log.md) and
> [engagement-and-personalisation.md](engagement-and-personalisation.md) for
> the "why".

---

## Workstreams

### A. Personalisation & adaptive difficulty `[Epic MOH-39]`
- Short, skippable **adaptive placement** on first run `[MOH-41]`
- **Continuous level inference** from review performance (FSRS signals) `[MOH-42]`
- **Adaptive card selection** — new material at the edge of ability `[MOH-43]`

### B. Engagement & card formats `[Epic MOH-40]`
- **Multi-format cards**: cloze / tap-to-parse / listen `[MOH-44]` (match/order
  landed in Phase 1; mastery tiers `[MOH-57]` + the progression path `[MOH-69]`
  also pulled forward — see STATUS)
- **Audio** for words & example sentences (dual coding) `[MOH-45]`
- **Qur'anic/classical context** per card `[MOH-46]` (cards already carry āyah
  examples; the richer reveal treatment remains)

### C. Richer consistency & session model `[Epic MOH-11]`
- **Editable session-length budget**, 5-min default `[MOH-47]`
- **Opt-in "increase session?" suggestions** `[MOH-48]`
- "Never miss twice" nudge + reminders `[MOH-34]`; identity onboarding `[MOH-35]`

### D. Accounts & backend `[Epic MOH-12]`
- **Supabase** project: Postgres + Auth + RLS `[MOH-36]`
- **Auth** (sign up / sign in) `[MOH-37]`
- **Sync** local review state → `reviews` table `[MOH-38]`

### E. More content & domains `[Epic MOH-8]`
- Expand Ṣarf; add **Naḥw** and **vocabulary** units (each needs its card-type UI)
- Grammar **lesson pages** + I'rāb tree diagrams (the "teach" side, deferred from P1)

### F. Depth features (from the build plan)
> **D30 (2026-11):** reading mode is pulled forward into Phase 1.5; audio
> (MOH-45) likewise via D31. See STATUS.md next steps.

- **Reading mode** — graded public-domain passages with tap-to-parse
- **Feynman "explain it"** prompts; progress analytics

---

## Suggested sequencing

1. **Accounts (D)** once the local loop is loved — unlocks multi-device + a real
   audience. Keep the local→cloud migration lossless (`MOH-38`).
2. **Card formats (B)** early — biggest lever on short-attention engagement, and
   cheap if the Phase-1 review screen was built format-aware (see phase-1 note).
3. **Personalisation (A)** once there's enough content to adapt across.
4. **Content/domains (E)** continuously, in parallel.
5. **Depth (F)** last.

## Definition of Done (Phase 2)
- [ ] A new learner is placed at roughly the right level without a heavy exam.
- [ ] Difficulty keeps adapting from real performance.
- [ ] Reviews use varied formats + audio; cards show real Qur'anic/classical context.
- [ ] Accounts work; local progress syncs to the cloud with nothing lost.
- [ ] Naḥw and vocabulary exist alongside Ṣarf, interleaved in one session.
- [ ] All checks green (`pnpm test`, `lint`, `format:check`, `tsc`).
