# Decisions Log

A running, numbered record of confirmed product/technical decisions — the
single place to answer "why did we choose X?". Each entry: the decision, the
date, the rationale, and the Linear issues / docs it touches. Newest decisions
keep their number forever (don't renumber).

Status: ✅ active · ⏸ deferred · ❌ reversed (with a note).

---

### D1 — Engine-first Phase 0, no backend until the loop is validated ✅
*2026-05-30.* Build and prove the FSRS review loop locally before adding
auth/Supabase. **Why:** validate that the learning loop is actually good before
investing in infrastructure. → (founding build plan / Phase-1 plan, since retired; outcomes in STATUS.md).

### D2 — Single Next.js app + framework-agnostic `lib/core` (not a monorepo yet) ✅
*2026-05-30.* One app; all engine logic in `lib/core` with zero React/Next
imports. **Why:** keeps the future web→mobile reuse without day-one monorepo
friction; extract to `/packages` later. → MOH-15.

### D3 — Supabase as the eventual backend (Phase 2) ✅
*2026-05-30.* Postgres + Auth + RLS, added only after the loop is validated.
**Why:** fastest path to a public, multi-user app for a solo dev. → MOH-12, MOH-36.

### D4 — Reference PDFs are a private skeleton only ✅
*2026-05-30.* Take teaching *sequence/scope* from the books; author **original**
cards; draw examples from **public-domain** sources (Qur'an/classical). **Why:**
the app will go public; copying authors' content would infringe. → MOH-27,
`content-copyright-constraint` (memory).

### D5 — Session length: user-controlled + opt-in suggestions, NOT streak-driven ✅
*2026-05-30.* Default ≈5 min, editable anytime; the app *offers* increases when
you finish early (opt-in, reversible, never auto-forced or reduced as a penalty);
size also tracks due-card load. **Rejected:** "session grows with a login
streak" — breakable, loss-framed (the quitting trigger from the retention guide)
and risks blowing past a sustainable floor. → MOH-47, MOH-48,
`engagement-and-personalisation.md`.

### D6 — Assessment: short adaptive placement + continuous inference (no big exam) ✅
*2026-05-30.* A few skippable adaptive questions on first run, then keep
inferring level from real review performance. **Rejected:** a full upfront
diagnostic — a heavy day-one exam loses the short-attention users we target. →
MOH-41, MOH-42.

### D7 — Personalise to "desirable difficulty" ✅
*2026-05-30.* Introduce new material at the edge of the learner's ability, gated
by the inferred level estimate. **Why:** strongest-supported difficulty model. →
MOH-43.

### D8 — Consistency = behaviour calendar + "never miss twice", no loss-framed streak ✅
*2026-05-30.* Track days shown up; gentle nudge after one miss; no breakable
streak counter. **Why:** loss-framed streaks are the retention guide's named
quitting trigger. → MOH-32, MOH-34.

### D9 — Phase 1 scope: usable local loop · Ṣarf-only · drill-first · minimal habit layer ✅
*2026-05-30.* Phase 1 ships a fully-local, studyable loop with one Ṣarf unit,
drilling over lessons, and a minimal consistency layer. **Why:** prove the loop
end-to-end with the least scope. → (Phase-1 plan, retired; outcomes in STATUS.md).

### D10 — Success metric = frequent short returns, not time-on-site ✅
*2026-05-30.* Optimise for daily short returns; treat "a card" as a *family of
varied micro-interactions*, not a single flip-card. **Why:** fits short attention
and avoids the engagement-optimisation trap. → MOH-40, MOH-44,
`engagement-and-personalisation.md`.

### D11 — ≤2 taps to anywhere ✅
*2026-05-30.* Every destination is reachable in at most two taps from the hub; no
deep menus. **Why:** short-attention users disengage from heavy clicking. →
MOH-55. (UI spec retired; the code is the spec.)

### D12 — Objective answering → auto-grade (not pure self-report) ✅
*2026-05-30.* The learner produces/picks a real answer; correctness sets the FSRS
grade (wrong=Again, right=Good), with an *optional* one-tap Easy/Hard nudge.
**Rejected:** pure Anki-style self-grade as the only input — it's subjective and
prone to the fluency illusion, so the algorithm can't predict reliably. Formats
include tap-to-build (production-level recall without an Arabic keyboard). →
MOH-52 (supersedes the self-grade-only MOH-29).

### D13 — Define & build the UI before bridging the backend ✅
*2026-05-30.* Next milestone is a UI/UX spec + clickable static screens (seed/
in-memory data) before any Supabase work. **Why:** can't design a schema for
screens that don't exist; locks scope first. → Epic MOH-49. (UI spec retired; the code is the spec.)

### D14 — Rewards model = juice + mastery progression (no extrinsic currency) ✅
*2026-05-30.* Make learning feel rewarding via (1) **script-native correct-answer
"juice"**, (2) **mastery progression that reflects real FSRS knowledge**, and (3)
**voluntary cosmetic unlocks**. **Rejected:** XP currency, rank ladders, leagues,
leaderboards — research shows extrinsic rewards/comparison undermine intrinsic
motivation (overjustification), and it's the Duolingo model the product rejects.
Principle: *reward competence and meaning, not currency and comparison.* →
`engagement-and-personalisation.md`, MOH-56–59.

### D15 — Add a teaching layer (teach → practice → review), kept micro ✅
*2026-05-30. Updates D9 (drill-first was the right MVP call; now closing the gap.)*
Novices can't retrieve what was never taught (worked-example + expertise-reversal
effects). Add plain-language prompts + glossary, a ~20-sec worked-example teach
step before first practice, a units→lessons pathway, and scaffolding that fades
with mastery. Keep teaching **micro**, not textbook pages. → Epic MOH-60,
`engagement-and-personalisation.md`.

### D16 — Variety of answer formats (fatigue-adverse), recognition → recall ✅
*2026-05-30.* Rotate formats so sessions don't feel monotonous: matching
(onboarding/recognition) → select/cloze → build/typed → ordering → listening.
Formats stay **learning mechanics, not minigames** (per D14). → MOH-65, MOH-66,
MOH-44, MOH-45.

### D17 — Build the teaching layer before local persistence ✅
*2026-05-31.* Sequence: teaching layer & pathways (MOH-60) + content, **then**
local persistence (MOH-31). **Why:** the teaching layer adds lessons, new card
formats, and mastery to the data shape; persisting first would store a schema we'd
immediately have to migrate. Settle the model, then save it. → (Phase-1 plan, retired)
(M4 → M5 → M6 reorder).

### D18 — In-context card help, not a standalone glossary ✅
*2026-05-31.* People won't consult a separate reference. Make the *card* clear:
plain-language prompts (done), **optional transliteration** (toggle, default on,
fades with confidence), and an **on-demand "Hint"** that folds in the method note
+ term definitions. Always-on glossary chips removed. → MOH-67, MOH-61.

### D19 — The system composes sessions; the learner doesn't choose ✅
*2026-05-31.* No learn/review mode toggle and no chapter-picking. One "Start";
the system serves due reviews (FSRS) + new material in fixed curriculum order —
like a teacher deciding the path (avoids choice overload). A **progression tree**
is a *read-only* orientation view, not a chooser. → MOH-68, MOH-69, MOH-63.

### D20 — Content modelled on the pattern/paradigm method; evaluate arabiyya/sarf ✅
*2026-05-31. Chronology refined by D21.* Teach Ṣarf the way English speakers learn it: root → wazn → form +
paradigm tables (patterns are derivable, not rote). Evaluate the open
`arabiyya/sarf` JSON data library as a schema model and possible card-generation
source — **pending its license**; still author originals / public-domain examples
otherwise. → MOH-27.

### D21 — Ṣarf chronology (verified vs Tasheel) + two-axis form labelling ✅
*2026-06-02. Refines D20.* **Verified against the source PDFs** (Tasheel us-Ṣarf
Parts 1–4 + "The Science of Ṣarf" L1; English layers extracted via `pdftotext`,
since the Arabic is a non-Unicode glyph font). Both texts agree the 6 abwāb are
**not** taught in a vacuum — you first need the māḍī/muḍāriʿ idea and the wazn.
Correcting the initial draft ("abwāb literally first"), the **sequence** is:

1. **Word-building** — root (جذر) + the scale/mīzān (ف-ع-ل); mujarrad vs mazīd.
2. **Māḍī & muḍāriʿ** introduced on one concrete Form I verb (what the tenses are).
3. **The 6 أبواب** as the organizing framework — every Form I verb is one of six
   māḍī–muḍāriʿ vowel combinations: نَصَرَ a–u, ضَرَبَ a–i, فَتَحَ a–a, سَمِعَ i–a,
   كَرُمَ u–u, حَسِبَ i–i. (Science-of-Ṣarf foregrounds this early; Tasheel reaches
   it after fully conjugating one verb — we take the earlier framing, lighter for
   short-attention learners: map before territory.)
4. **Full Form I conjugation** across persons/number/gender (the ~14-form
   paradigm): māḍī, muḍāriʿ, negatives/emphatics, **amr**, **nahy**.
5. **Form I derivatives:** maṣdar, ism fāʿil, ism mafʿūl, ism makān/zamān,
   ism ālah, ism tafḍīl. (Tasheel Part 1.)
6. **Mazīd (derived) forms** — triliteral mazīd II–X & rubāʿī: pattern + meaning
   (causative/intensive/reciprocal/reflexive…). (Tasheel Part 2.)
7. **Verb categories by root composition** ("seven categories"): sālim, mahmūz,
   muḍāʿaf, then weak — mithāl, ajwaf, nāqis, lafīf — with iʿlāl/idghām laws.
   (Tasheel Part 3.)
8. **Advanced:** quadriliteral detail; noun morphology (jamʿ taksīr, taṣghīr,
   nisbah). (Tasheel Part 4 / Phase 2.)

**Two-axis labelling:** (1) **form number** in Hans-Wehr Roman numerals (I–X) —
the dictionary lingua franca, so the app's knowledge transfers; emphasise
high-frequency II/III/IV/V/VIII/X, de-emphasise rare IX/VI/VII — and (2) for
Form I, its **bāb**. They're independent: the bāb is an *intra-Form-I*
classification that gates the muḍāriʿ vowel and isn't predictable from the root
(Hans Wehr's citation vowel, e.g. "kataba *u*"); the Roman numeral is the
*inter-form* axis. **Schema:** model `form` (I–X) and `bab` (Form-I only) as
separate fields, not one "pattern" string. Source order is a spine, adapted not
copied (D4). → MOH-27, MOH-66 (ordering can drill abwāb/paradigm sequences).

### D22 — Progression view = read-only mastery map, "reveal-near / fog-far" ✅
*2026-06-02.* The progression tree (D19's read-only orientation view, MOH-69) uses
a **three-zone** model at the grain of the D21 macro-stages (~8 nodes, each
expanding to its lessons only when current):
1. **Behind (done)** — fully shown, coloured by **mastery state** (new/learning/
   solid, from FSRS / MOH-57). Competence feedback, not a score.
2. **Ahead — reveal the next 2 steps**, named, with a one-line "what you'll be
   able to do." This is the deliberate *moderate* curiosity gap.
3. **Horizon — fogged.** A silhouette ("more, later"); **no detail, no count, no
   %, no padlocks.**
**Hard nos** (keep it off the dopamine-casino schedule): no global completion %,
no "N to go", no locks (loss-framing, D8/D14), no variable/surprise reveals
(predictable, *not* slot-machine), and it stays a **bounded glanceable map**
(≤2 taps, D11) — not a scrollable feed; the bounded session keeps its stopping
cue (MOH-30). **Why:** information-gap curiosity peaks at a *moderate* gap and
turns aversive (overwhelm) when too large (Loewenstein 1994); the Zeigarnik open
loop pulls returns; goal-gradient is exploited only at the *current-module* scale,
never the full "mountain" (distance = pressure + demotivation); SDT competence is
fed by mastery feedback and starved by overwhelm; and this is the explicit
opposite of the Reels/TikTok variable-reward, no-stopping-cue loop. → MOH-69,
D19, D14, D8, D10, D11, MOH-57.

### D23 — Authored content stays typed-in-repo behind the loader; Supabase is for user-state ✅
*2026-06-02.* **Authored content** (cards, lessons) and **user state** (FSRS
review state, mastery, settings, study log) are different data with different
homes. Authored content stays as **typed TS data in `lib/content/`**, read only
through the `getAllCards()`/`getLessons()` **loader seam** (`index.ts`) — so the
source is swappable without touching core/UI. **Why TS over JSON now:**
compile-time validation against `Card`/`SarfCard` (tsc catches authoring errors),
no parser/fetch, and the schema is still settling (D17). **JSON later** only when
content is authored by non-devs, edited without a rebuild, or **generated from an
external source** (the `arabiyya/sarf` library, D20) — then JSON + a runtime
validator behind the same loader. **Supabase** (D3) is the firm target for
**user-state** (M6 local persistence MOH-31 → Supabase Phase 2); moving *content*
into Supabase is optional and only if a content-management/authoring UI is wanted.
Migration cost is near-zero because of the loader seam (TS objects ≅ JSON).
→ MOH-27, MOH-31, D1/D2/D3/D17/D20.

### D25 — North-star = "Time Spent Learning Well" (frequent short returns), never time-on-site ✅
*2026-06-04.* Researched the retention machinery of TikTok / Instagram / YouTube
(the most effective — and the explicit anti-pattern, D8/D14/D22). They all run the
same neutral engine (Eyal's Hook Model: Trigger→Action→Variable Reward→Investment,
on Skinner conditioning); the fork is whether the reward serves the *user's* goal
or hijacks it. **Decision:** the app's success metric is **frequent short returns
that build retention of Arabic** ("Time Spent Learning Well", borrowed from
Duolingo's stated bar) — *not* minutes-on-site, session length, or a streak number.
Every future engagement feature must pass this test. **The mechanic-by-mechanic
ruling** (full table in engagement-and-personalisation.md): KEEP the healthy levers
— curiosity gap (D22 path), Zeigarnik open loop (path echo), investment loop (FSRS
state + mastery ripening MOH-57); REJECT the casino levers — variable-ratio reward
(→ replace with *predictable* competence feedback), vanity metrics/social
comparison; INVERT/REFRAME the rest — keep the bounded session + completion summary
as the deliberate stopping cue (the finish *is* the feature, MOH-30); make starting
the next session frictionless but never autoplay endless practice; notifications
only as an honest, suppressible "reviews due" (MOH-34), never manufactured FOMO;
streaks only with Duolingo-style freezes/repairs or not at all (D8). **Why:** the
casino schedule works for weeks then collapses for serious learners (retention
guide); aligning reward with the learner's own goal is what makes engagement
durable. → MOH-30, MOH-34, MOH-32, MOH-47, MOH-48, MOH-57, MOH-69, D8/D14/D22/D24.

### D24 — Progression tree lives on the surfaces the user already lands on (Today + session-complete), not a standalone tab ✅
*2026-06-02.* The D22 path map is **placed**, not just built, for retention.
Primary placement: a **small glanceable strip on the Today hub** (current node +
the next 2 revealed — *not* the full scrollable map) and the **same strip echoed
on the session-complete summary** (MOH-30); the **full bounded map** opens from
the strip in one tap (≤2 taps, D11/D22). **Not** a standalone "Path" nav tab, and
**not** buried in Progress. **Why (retention research):** the three pull
mechanisms each dictate *when* the map must be seen — the **Zeigarnik open loop**
needs visibility at **app open** (a tab you must seek has low passive exposure);
the **Loewenstein curiosity gap** (next 2 steps) lands hardest at **session
completion**, when competence is fresh (peak-end); **goal-gradient** (current-
module scale only, D22) works on the surface already visited. Progress is a
"look-back" surface, but the path's pull is look-back *and* forward, so it doesn't
belong there. The guardrail: the home presence stays a **bounded, glanceable
strip** so we get the ethical inversion of the Reels hook — same "what's next"
pull, but **predictable, bounded, stopping-cue intact** (D22, D8/D14) — never a
feed to compulsively check. → MOH-69, MOH-30, D22, D19, D11, D8, D14.

### D26 — Celebratory "juice" is escalating + earned, never random ✅
*2026-06-04.* Correct-answer and milestone feedback (the dopamine the learner
asked for) is delivered as a **three-tier escalation**: a *light* beat per correct
answer (pop + success flash + checkmark spring + a haptic blip), a *medium*
confetti burst per **lesson** finished, a *bigger* one per **session** complete.
**Why escalate:** constant max-celebration causes *hedonic adaptation* — confetti
on every answer stops meaning anything (the "juice problem"); reserving bigger
effects for bigger achievements keeps each meaningful and maps effort→reward.
**The line (D25):** every effect is tied to a **genuine** achievement and is the
same size for the same achievement — **no variable-ratio/surprise reward sizing**
(we explicitly do *not* copy Duolingo's random XP), no loss framing. **Accessible:**
all effects route through `lib/celebrate.ts` and no-op under
`prefers-reduced-motion`; haptics are best-effort and never carry meaning on their
own; nothing flashes fast enough to be a seizure risk. Sound is deliberately
deferred (study is often silent/public) — visual + haptic only for now; a future
opt-in sound toggle is allowed under the same rules. → MOH-40, MOH-30, D25, D8, D14.

### D27 — Lessons interleave teaching and practice in concept segments (teach a little, test a little) ✅
*2026-06-04.* A lesson is no longer one teach block followed by all its cards; it
is an ordered list of **segments**, each a small **concept** chunk + the 2–3
cards that immediately practise it. The session walks `segment.teach → its cards
→ next segment.teach → its cards`. ~2–3 concepts per lesson, 2–3 questions each.
**Why:** Mayer's *segmenting principle* (learner-paced concept-sized chunks beat
one block, ES ≈ 1.36) **+** the *testing effect* (retrieving right after learning
beats re-reading, and the *forward testing effect* means being quizzed on chunk 1
improves learning of chunk 2). The earlier one-sentence-per-tap reveal was
rejected as *pagination, not pedagogy* — segments must be **concept-sized**, not
arbitrary fragments, and must be followed by **retrieval** to earn the
interruption. **Teach-first, not pretest** (unlike Brilliant): our learners are
novices, so the worked example leads (worked-example effect / expertise-reversal,
D15) — try-first can come as scaffolds fade (MOH-64). This refines D15/D19 and
required authoring more comprehensive, concept-by-concept teach copy for Unit 1.
Model: `Lesson.segments: { teach, cardIds }[]` (`lessonCardIds()` flattens).
→ MOH-62, MOH-60, MOH-27, D15, D19, D21.

---

## 2026-11 re-configuration (after a ~5-month break)

A full review of approach + build against the state of AI/tooling in late 2026.
**Outcome:** the learning-science core stands (FSRS, D12/D16/D27 teaching loop,
anti-casino engagement D8/D14/D25, Ṣarf chronology D21, stack). What changed is
the *cost of producing content and audio* — exactly the Phase-1 bottleneck
(26 hand-authored cards in two weeks). D28–D31 reconfigure around that.

### D28 — Content comes from a deterministic morphology generator, not hand-authoring ✅
*2026-11-17. Refines D20/D23.* Ṣarf is rule-governed: given a root + its bāb
(Form I) or form number (II–X), every conjugation and derivative follows from
patterns. Build a **pure rule engine in `lib/core`** (no React, no LLM) that
generates paradigms; the user verifies the *rules* and a *root list* once, and
cards are generated from templates × roots behind the existing loader seam.
**Also unlocks diagnostic feedback:** the engine can explain a wrong answer
("you used the ضَرَبَ a–i vowels; this verb is نَصَرَ a–u") instead of only
marking it wrong. **Rejected:** LLM-generated forms as the source of truth —
2026 benchmarks (YallaMorph, EMNLP Findings 2026) show LLMs still err on rare/
cliticised forms despite fluent output; a Ṣarf app cannot ship wrong forms.
**Rejected:** continued hand-authoring as the primary path (doesn't scale to
stages 3–8). Root/bāb facts (e.g. Hans Wehr citation vowels) are facts, not
copyrightable prose — D4 still holds for teach copy and examples. → MOH-27.

### D29 — AI is a build-time authoring tool, not a runtime feature (for now) ✅
*2026-11-17.* LLMs draft teach copy, distractors and notes **offline**; the user
reviews as Ṣarf authority before anything ships. The app stays static (Vercel,
no backend, no API cost, no accounts required). **Why:** keeps D4 (original,
reviewed content) and D1 (no backend before it's needed); 2026 tutoring
evidence is mixed — answer-giving AI tutors lowered outcomes in at least one
2026 trial — and the D28 engine already provides precise wrong-answer feedback
without an LLM. **Revisit** when accounts land (Phase 2): a tightly scoped,
Socratic "why?" explainer is the first candidate. → D1, D3, D4, D28.

### D30 — Reading mode is pulled forward as the payoff for drills ✅
*2026-11-17. Updates phase-2.md workstream F.* Once the generator exists, add
**tap-to-parse on public-domain āyāt/classical text** (root, pattern, form,
bāb) right after the generated stages land — before accounts/personalisation.
**Why:** connects drilled morphology to real meaning (the strongest intrinsic
motivator in the retention guide; SDT competence) and the engine makes the
analysis largely free. D21 order and D19 (system composes sessions) are
unchanged; reading is a payoff surface, not a new path. → D21, D19, D25.

### D31 — Audio is pre-generated TTS from fully vowelled text, shipped static ✅
*2026-11-17. Pulls MOH-45 forward from Phase 2.* Generate speech once at build
time from fully diacritised text (diacritised input measurably improves Arabic
TTS), ship as static files, user spot-checks by ear. No runtime cost or
backend. Playback stays opt-in and never carries meaning alone (study is often
silent/public, D26). → MOH-45, D26.

---

## 2026-11-26 UX reframe (after an impeccable critique, 21/40)

### D32 — The ف-ع-ل "pattern machine" is the core interaction (teach, practice and feedback) ✅
*2026-11-26. Refines D27/D28.* A critique of the live app found that teach steps were
passive prose and practice was echo: the next card asked for the exact example just
shown, build tiles came **pre-vowelled** (the learner never applied the pattern), and
select distractors were untaught forms (pass by elimination). **Decision:** teaching
is rebuilt around one manipulable artefact, a ف-ع-ل slot template. Root letters drop
into slots and the pattern's vowels and affixes attach visibly. The teach step *is*
an interaction with it. Practice uses **unseen roots**, build cards give bare
consonants plus separate vowel/ending pieces, and conjugation locks the stem and asks
only for the ending. Wrong answers are diffed inside the same template, and missed
cards re-queue within the session. Transformations are structured data (`from → to`)
rendered as isolated LTR rows of Arabic chips: inline mixed-direction strings
reversed the arrows (a mis-teaching bug). **Why:** germane load instead of copying;
transfer to new roots; the template doubles as the diagnostic surface D28 promised
and as the app's distinctive identity. Scope of the first pass: Unit 1 plus the
critique's bug and a11y fixes, then review before Unit 2. → D27, D28, D15.

### D33 — Bold new visual identity, replacing the incumbent look ✅
*2026-11-26.* The detector and the review both judged the current look category-
interchangeable (Geist everywhere, cream background, teal pills). The primary and
secondary tokens also fail WCAG AA (3.55–4.14:1 and 2.59:1). **Decision:** replace the
visual identity rather than polish it. Arabic script is the hero, with a real
display Naskh face and root letters colour-coded consistently app-wide. The new
system is documented in a project `DESIGN.md` (the visual source of truth). Product
truth (anti-casino D25, bounded sessions, FSRS) is unchanged; the old look is
reference only. → D26, D24, MOH-59.

### D34 — Public landing page at `/`; the Today dashboard moves to `/today` ✅
*2026-12-16. Implements MOH-73 and starts D33.* The live site needed to explain
itself to a first-time visitor who hasn't signed up. **Decision:** `/` is now a
static, prerendered landing page in the new D33 world (the Beirut/Cairo
modernist poster: saffron/ink/paper, root letters colour-coded by slot). Its
hero is an interactive **pattern machine** driven by a new pure engine,
`lib/core/morphology.ts`, whose 12 demo words are pinned by tests. Onboarded
learners who open `/` are redirected to `/today`; the first-run flow still
lives there. The palette tokens were replaced app-wide, which fixes the D33
AA failures; inner screens keep their layouts for now. Landing copy leads with
language and memory science; religious framing is not used on public
surfaces. Inline Arabic in card notes now renders through `<MixedText>`, which
fixes the reversed-arrow bug (D32). Visual system recorded in `DESIGN.md`.
→ D33, D32, D25.
