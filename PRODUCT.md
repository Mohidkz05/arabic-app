# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary (delegated choice, 2026-11-26):** an adult self-studier who can already
sound out Arabic script, often from Qur'an recitation, but does not understand the
grammar behind what they read or recite. Their job is to _understand_ the text,
not to converse. They study in short, often interrupted sessions on a phone,
frequently in silent or public settings.

**Secondary:** serious students of Fuṣḥā (a dars, madrasa or online course working
through classical Ṣarf/Naḥw texts) who use the app to drill and retain what class
or the book introduced.

Not targeted: conversational/dialect learners and complete beginners who can't
yet read the alphabet (the app assumes script literacy).

## Product Purpose

Teach Classical Arabic morphology (Ṣarf first, then Naḥw and vocabulary) so it
**sticks**, through active recall on a spaced-repetition schedule (FSRS). The
learner should come away able to analyse words they have never seen, not just
recognise drilled ones.

**Success** ("Time Spent Learning Well", D25) means frequent short returns that
measurably build retention. It does not mean minutes on site, session length or a
streak count.

## Positioning

_(Delegated choice, 2026-11-26.)_ Arabic is generative: a root poured into a pattern
yields a predictable word. Flashcard apps and Duolingo-style courses treat each
word as a separate item to memorise; this app makes the **mechanism** visible and
hands-on.

1. **See how words are built:** root letters drop into the ف-ع-ل pattern and the
   vowels and affixes attach visibly. The learner derives new words instead of
   memorising lists (D32).
2. **Mistakes explained by rule:** a deterministic morphology engine names the
   rule you broke ("you used the ضَرَبَ a–i vowels; this verb is نَصَرَ a–u"),
   rather than only marking right or wrong (D28).
3. **Real-text payoff:** drilled morphology leads straight into parsing real
   public-domain āyāt and classical lines (D30).

## Operating Context

- **The sessions:** one "Start session". The system composes due reviews plus new
  material in fixed curriculum order; the learner never picks chapters (D19).
  Sessions are bounded, about 5 minutes by default, and end deliberately (D5, D25).
- **The lessons:** short concept segments, each followed immediately by 2–3
  retrieval cards (D27). Card formats are select, build, match, order, typed and
  flip.
- **Learning environments:** a phone, one-handed and interruptible, often without
  sound. Desktop is also used.
- **Reference material:** the user's classical Ṣarf books act as a private
  curriculum skeleton only (D4).

## Capabilities and Constraints

- **Built today:** Ṣarf Units 1–2 (Form I māḍī + muḍāriʿ), about 26 cards; an
  8-stage curriculum spine (D21); FSRS scheduling with mastery tiers; a
  progression path; a study calendar; first-run.
- **Stack:** Next.js 16 + React 19 + Tailwind 4, static on Vercel. No backend and
  no accounts yet. Progress lives in per-browser localStorage (Phase 2 adds
  Supabase).
- **Engine boundary:** `lib/core` stays framework-agnostic so a future mobile UI
  can reuse it.
- **AI:** build-time authoring aid only; no runtime LLM (D29). Forms shown to
  learners must come from the deterministic engine, never an LLM (D28).
- **Audio:** pre-generated TTS from fully vowelled text, opt-in, and never the sole
  carrier of meaning (D31).
- **Terminology:** Ṣarf, Naḥw, wazn (pattern), root, bāb (abwāb), māḍī, muḍāriʿ,
  Form I–X (Hans Wehr numerals). Introduce terms with plain-language glosses.
- **Open decisions:** product name; when Naḥw begins; mastery thresholds
  (7/21/60 days are untuned).

## Brand Commitments

- **No name yet:** an open decision. Do not invent one in UI or copy.
- **Anti-casino stance is binding (D8/D14/D25/D26):** no streak counters, points,
  XP, leaderboards, hearts, variable or surprise rewards, or loss framing.
  Celebration is earned, escalates with the size of the achievement, and is
  predictable.
- **Visual identity is being replaced (D33):** the incumbent look is reference
  only. Arabic script must be the visual hero.

## Evidence on Hand

- **Real authored content:** `lib/content/sarf-unit-1.ts`, `sarf-unit-2.ts`,
  `lessons.ts`, `curriculum.ts`, `glossary.ts`.
- **Research and rationale:** `claude/retention_and_motivation_guide.md`,
  `claude/engagement-and-personalisation.md`,
  `practices/ui-and-landing-page-practices.md`,
  `claude/decisions-log.md` (D1–D33).
- **Critique baseline:** `.impeccable/critique/` (21/40, 2026-11-26).
- **What does not exist:** users, testimonials, usage data or outcome metrics. Do
  not fabricate learner counts, results or quotes.
- **Copyright:** `resources/` PDFs are private and gitignored. Never copy book
  wording or exercises. Examples come from the Qur'an or other public-domain
  classical sources only.

## Product Principles

1. **Mechanism over memorisation:** every interaction should leave the learner
   better able to handle a root they haven't seen.
2. **Germane load only:** if a UI element doesn't serve understanding or recall,
   remove it. Never hand the learner the part of the answer that _is_ the skill
   (e.g. pre-vowelled tiles).
3. **Errors are the lesson:** wrong answers get a rule-level diagnosis and come
   back within the session.
4. **Competence, not currency:** reward what the learner can now do (words built,
   roots known, a line parsed), never attendance or points.
5. **Bounded and honest:** sessions end; nudges are truthful and suppressible; the
   finish is a feature.

## Accessibility & Inclusion

- WCAG 2.2 AA minimum: 4.5:1 text contrast, visible focus, full keyboard paths,
  44×44px targets.
- **Bidi correctness is a correctness issue:** Arabic runs are isolated
  (`<bdi>`/`lang="ar"`), and transformation arrows must never reorder.
- **Arabic typography:** a Naskh face with full harakāt legible at body size and
  line-height ≥1.8. Joined letterforms are shown wherever a word is a word.
- Status is never conveyed by colour alone (✓/✗ plus SR labels).
- All motion honours `prefers-reduced-motion`. Haptics and sound never carry
  meaning on their own.
