# Build Plan: A Retention-First Arabic Self-Learning Platform

A technical and product plan for a web app (phone-ready later) that teaches Fuṣḥā — with emphasis on Naḥw, Ṣarf, and vocabulary — built around the memory science from the retention guide rather than the shallow gamification that made Jibreel hard to stick with.

---

## Decisions Locked In

| Decision | Your answer | Implication |
|---|---|---|
| **Who's building** | You, real codebase (React) | We design a proper, maintainable architecture — not no-code |
| **Audience** | Eventually public | Needs real auth, per-user data, a backend that scales |
| **Platform now** | Web only | Ship a web app first |
| **Platform later** | Phones too | Architecture must make the web→mobile jump cheap |
| **Content source** | Recommendation needed | See Part 5 — curriculum skeleton from established books, original cards |

---

## Part 1: The Core Philosophy

The retention guide produced one central conclusion: **apps that optimise for engagement (streaks, points) fail serious learners because they're shallow and lean on extrinsic motivation that evaporates.** This product inverts that. Every feature must serve one of two goals:

1. **Genuine retention** — active recall, spaced repetition, interleaving, understanding over recognition
2. **Durable consistency** — identity-based habits, minimum viable sessions, real progress visibility, "never miss twice"

If a feature only drives engagement without serving learning, it doesn't ship. This is the line Jibreel and Duolingo cross.

---

## Part 2: How the App Embodies the Science

Each retention principle from the research maps to a concrete feature:

**Active recall → typed/produced answers, not multiple choice.**
The fluency illusion (recognising ≠ knowing) is the #1 reason apps feel productive but aren't. Wherever possible the learner *produces* the answer (types the I'rāb, conjugates the verb, recalls the meaning) before seeing it. Multiple-choice is used sparingly and only for early-stage recognition.

**Spaced repetition → FSRS scheduling engine.**
Every reviewable item is scheduled by the FSRS algorithm (the modern successor to Anki's SM-2). The app tracks each learner's personal forgetting curve per item and surfaces reviews precisely when a memory is about to fade.

**Interleaving → mixed review sessions by default.**
A daily session deliberately mixes Naḥw, Ṣarf, and vocabulary rather than blocking one topic. The discomfort is the mechanism.

**Feynman / understanding → "explain it" prompts + worked grammar.**
For grammar concepts, the app doesn't just test recall — it asks the learner to articulate *why* a rule applies, and provides tree-diagram parsing so structure is understood, not memorised.

**Dual coding → visual I'rāb trees and colour-coded cases.**
Marfū'/manṣūb/majrūr get consistent colours; sentence structure is shown as diagrams.

**Identity-based habits → framing and onboarding.**
Onboarding sets an identity ("I am someone who studies Arabic daily"), not just a goal. The dashboard reinforces identity language.

**Minimum Viable Session → an explicit "minimum" the learner defines.**
The app has a defined floor (e.g. "10 min / due reviews only") that always counts. No all-or-nothing pressure.

**Track behaviour not results → a calendar of days studied.**
The primary progress metric is *days shown up*, not lessons completed or a competitive streak. "Never miss twice" is built into the nudge logic.

**Anti-pattern guardrails.**
No public leaderboards, no loss-framed streak anxiety, no infinite-scroll mechanics. Consistency is encouraged through identity and visible mastery, not fear of breaking a number.

---

## Part 3: Feature Set — MVP vs Later

### MVP (web, ship first)

- **Auth & accounts** (needed even early since it's going public)
- **The review engine** — FSRS-scheduled daily review queue mixing all three domains
- **Three card types:**
  - *Vocabulary* — Arabic ↔ meaning, always with an example sentence (never isolated words)
  - *Ṣarf* — produce conjugations/derivations from a root + pattern
  - *Naḥw* — parse a word's case/role, or apply a rule to a sentence
- **Active-recall-first UI** — produce the answer, then self-grade (Again / Hard / Good / Easy → feeds FSRS)
- **Grammar lesson pages** — short concept explainers with I'rāb tree diagrams, each unlocking related cards
- **The consistency dashboard** — calendar of days studied, current mastery counts, minimum-session indicator
- **Minimum Viable Session setting** — learner defines their floor

### Phase 2

- **Reading mode** — graded passages (e.g. styled after Qiṣaṣ al-Nabiyyīn) with tap-to-parse words; reading feeds vocab acquisition in context
- **Feynman prompts** — "explain this rule in your own words," self-assessed
- **Progress analytics** — retention rate, weakest topics, monthly review summary
- **Notifications / reminders** (habit-stacking friendly: "after Fajr" style scheduling)

### Phase 3 (and the mobile jump)

- **Native mobile apps** (see architecture below)
- **Accountability features** — optional study-partner check-ins (not competitive leaderboards)
- **Audio** — native-speaker pronunciation for vocab and example sentences
- **Community-authored decks** (moderated) once content tooling is mature

---

## Part 4: Technical Architecture

### Recommended stack

| Layer | Recommendation | Why |
|---|---|---|
| **Web framework** | **Next.js (React, TypeScript)** | You know React; SSR/SEO for the public content; great DX |
| **Install on phones now** | **PWA** (installable Next.js app) | Phone-installable immediately, no app store, near-zero extra work |
| **Repo structure** | **Monorepo (Turborepo) with shared packages** | The core logic (SRS engine, data models, API client) lives in shared TS packages reusable by the future mobile app |
| **Backend + DB + Auth** | **Supabase (Postgres + Auth + RLS)** | Pragmatic solo-dev choice; real Postgres that scales; auth and row-level security built in; generous free tier |
| **SRS algorithm** | **FSRS via `ts-fsrs`** (open source) | Modern, proven, what Anki itself moved to; do NOT hand-roll scheduling |
| **Styling** | **Tailwind CSS** | Fast, consistent; pairs well with RTL Arabic layout work |
| **Mobile (later)** | **Expo / React Native** | Reuses your shared TS packages; least friction from a React web codebase |

### The web → mobile path (this is the key architectural decision)

The trap is building a web app whose logic is tangled into web-specific code, then rewriting everything for mobile. Avoid it by structuring as a **monorepo from day one**:

```
/apps
  /web        → Next.js (ships now, PWA-installable)
  /mobile     → Expo/React Native (Phase 3, reuses packages below)
/packages
  /core       → FSRS scheduling logic, review-session builder, interleaving rules
  /models     → TypeScript types + data schemas (cards, reviews, users)
  /api-client → typed client for talking to Supabase
  /content    → curriculum structure, card definitions
```

When you build mobile later, the *brain* of the app (`/packages`) is already written and tested. The mobile app is "just" a new UI layer over the same core. This is what makes the jump cheap.

**Immediate-future reality:** A polished Next.js **PWA** is installable on iOS and Android home screens today and works offline-ish. For your stated "website only for now, phones later," the PWA covers "phones" informally until you commit to native apps for app-store presence and better notifications.

### Data model (core tables)

- **users** — profile, identity statement, minimum-session setting, timezone
- **cards** — type (vocab/ṣarf/naḥw), front, back, example sentence, linked lesson, tags (root, pattern, topic)
- **lessons** — grammar concept pages, ordering, prerequisite links
- **reviews** — per-user per-card FSRS state: stability, difficulty, due date, last grade, review history
- **study_log** — one row per day studied (powers the calendar + "never miss twice" logic)

The `reviews` table is where retention lives — it's the per-user forgetting curve for every single item.

---

## Part 5: Content Strategy (My Recommendation)

You mentioned *First Steps to Understanding Naḥw/Ṣarf*, the *At-Takallum* series, and Al-Qalam materials. Here's how to use them responsibly and effectively:

### Use established books as the *skeleton*, not the *flesh*

- **What you can freely take:** the *sequence and scope* — the order concepts are taught, which rules come before which, the progression from basic to advanced. Grammar rules themselves (e.g. "the fā'il is marfū'") are facts, not copyrightable.
- **What you must NOT copy into a public app:** the specific exercises, example sentences, explanatory wording, and tables as written. These are the authors' copyrighted expression. Fine for your own private notes; infringement in a public product.

### The recommended approach

1. **Adopt a proven curriculum sequence** as your lesson backbone. *First Steps to Understanding Naḥw* and *Ṣarf* (Hashim Mohamed) are excellent skeletons because they're already designed for non-native English speakers and progress logically.
2. **Author your own cards and examples** following that sequence. Draw example sentences from the **public domain** — primarily the Qur'an and classical texts, which are the richest and most authentic source and carry no modern copyright. This is also pedagogically ideal since Qur'anic/classical Arabic is the target.
3. **Build content-authoring tooling early** (even a simple admin form or structured JSON/Markdown import) so adding cards isn't painful. This is the unglamorous part that determines whether the project survives.
4. **For Phase 2 reading mode**, use public-domain graded texts (classical stories, Qur'anic passages) rather than copyrighted readers.

### Mapping content to card types

| Domain | Card design |
|---|---|
| **Ṣarf** | Given root + pattern (wazn), produce the form. Given a form, identify root + pattern. Conjugation paradigm drills. |
| **Naḥw** | Given a sentence, parse a word's case + grammatical role (I'rāb). Given a rule, apply it. Tree-diagram completion. |
| **Vocabulary** | Arabic ↔ English, *always* embedded in an example sentence. Tagged by root so related words cluster. |

---

## Part 6: Roadmap

**Phase 0 — Foundation (setup)**
Monorepo scaffold, Supabase project, auth, data models, FSRS integration as a tested `/core` package. No UI polish yet — prove the engine works.

**Phase 1 — MVP (the learning loop)**
Daily mixed review queue, three card types, active-recall UI with self-grading, basic grammar lesson pages, consistency dashboard, minimum-session setting. Seed with a first unit of original Naḥw/Ṣarf/vocab content.

**Phase 2 — Depth**
Reading mode with tap-to-parse, Feynman prompts, progress analytics, reminders, more content units, audio.

**Phase 3 — Reach**
Expo mobile app reusing `/packages`, app-store release, accountability features, moderated community decks.

---

## Part 7: Open Decisions — Confirm These Next

I've made recommendations above; these are the ones I'd want your sign-off on before any code:

1. **Supabase vs. a custom Next.js API + Postgres (Neon/Railway).** I recommend Supabase for speed-to-public. If you'd rather own the backend fully, we go custom — more control, more work.
2. **PWA-only for "phones now" vs. committing to Expo mobile sooner.** I recommend PWA now, native in Phase 3. If app-store presence matters early, we'd front-load Expo.
3. **FSRS default parameters vs. tuned.** Start with FSRS defaults (well-validated); tune later once you have real review data. I recommend not optimising this early.
4. **How much grammar "teaching" vs. pure drilling in the MVP.** Lean toward drilling-heavy with light lessons, or richer lesson pages first? Affects MVP scope.
5. **Content unit to build first.** I'd suggest starting Ṣarf-first (matching the classical recommendation that non-Arabs benefit from morphology early) — one tight unit end-to-end to validate the whole loop before scaling content.

Tell me your calls on these (especially 1, 2, and 5) and I can turn this into a concrete technical spec — schema, package interfaces, and a Phase 0/1 task breakdown — whenever you're ready to start building.

---

*Built on: `arabic_learning_guide.md` (curriculum: Naḥw/Ṣarf/vocab sequence) and `retention_and_motivation_guide.md` (active recall, spaced repetition, interleaving, identity-based habits, and the structural failures of gamified apps).*
