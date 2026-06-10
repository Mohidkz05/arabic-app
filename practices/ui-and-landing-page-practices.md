# UI Colour & Landing-Page Practices

Research-backed rules for how arabic-app should use colour and how its future
landing page should be built. Researched 2026-06-08/10. Apply these together
with the engagement guardrails (D25/D26 — earned, predictable reward; no casino
mechanics) and the existing token palette in `app/globals.css`.

**How to use this doc:** each section ends in **"Rules to hold"** — those are
the enforceable bar for any UI work (check new components against them at
review time). Every _shortcoming this research found in the app_ is tracked as
a Linear issue below, with the research baked into the issue description, so
the work is referenceable even without this doc open.

## Implementation tracker (research → Linear)

| §        | Finding / shortcoming                                                                                                                                         | Linear                     | Priority                   |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | -------------------------- |
| §7       | Match board signals correct/wrong by green-vs-red border only — the worst pair for deuteranopia (~6–8% of men). Add ✓/✗ glyphs; rule: never colour-alone.     | **MOH-70** ✅              | High                       |
| §6       | "Nothing due right now" is an informational dead-end; make it celebratory + honest next-due time + path echo (84%-abandon-on-blank-states research).          | **MOH-71** ✅              | Medium                     |
| §3       | Vocalised Arabic needs ≥1.8 line-height and ~1.2× Latin size everywhere — conformance not yet audited.                                                        | **MOH-72** ✅              | Medium                     |
| §6       | No first-run beat; the aha moment (first Qur'anic word) is unframed. ≤2 screens: identity → straight into lesson 1; aha within 5 min ≈ +40% 30-day retention. | **MOH-35** (rescoped)      | Medium                     |
| §2       | Public landing page to the conversion spec (≤600 words, hero-carries-all, single CTA, F-pattern, honest).                                                     | **MOH-73**                 | Low (Phase 2, with MOH-12) |
| §5       | Dark mode as the first cosmetic unlock (real value, zero pay-to-win, D14).                                                                                    | **MOH-59** (comment added) | Phase 2                    |
| §1/§4/§5 | Palette, motion budget, typography choices **validated as-is** — no change needed; the "Rules to hold" prevent regressions.                                   | — (review-time bar)        | —                          |

---

## 1. Colour psychology for a learning app

### What the research says

- **Cool hues (blue/green) measurably improve focus and learning.** Students in
  cold-hue environments perform significantly better on attention tasks than in
  warm-hue ones; blue relieves stress, improves accuracy and speed, and supports
  the calm "flow state" learning needs; green recalls nature, renewal, and
  growth and lowers anxiety.
- **Warm hues (red/orange/yellow) arouse — they don't focus.** Red signals
  danger/urgency (and famously stimulates appetite — why fast-food brands use
  it); it raises arousal and is best reserved for _errors and warnings only_.
  Used as a learning backdrop it works against concentration.
- **Colour guides attention and aids retention when used sparingly.** Bright
  accents highlight what matters and increase retention by managing cognitive
  load; if everything is colourful, nothing is. High contrast between text and
  background directly improves comprehension.
- **Context beats colour superstition.** The same colour reads differently
  against different surroundings; what matters is _contrast with the page_,
  consistency of meaning, and testing real outcomes.

### How this maps to arabic-app (the palette is already right)

| Token                             | Colour                   | Psychology role                                                                                                     |
| --------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `--color-primary`                 | muted teal `#2b8a82`     | The focus/trust colour — blue-green family: calm, concentration, growth. Correct choice for a learning brand.       |
| `--color-secondary`               | warm orange `#de8a43`    | The _energy accent_ — enthusiasm without red's alarm. Use for CTAs and celebratory moments, never for body content. |
| `--color-canvas`                  | warm off-white `#f7f5f0` | Low-stimulation reading surface; keeps cognitive load down.                                                         |
| `--color-success/-error/-warning` | muted green/red/amber    | Feedback only. Red stays _exclusively_ an error signal — never decoration, never urgency-marketing.                 |

### Rules to hold

1. **Cool colours own the learning surface; warm colours own moments.** Teach
   and review screens stay teal/neutral; orange appears at action points (Start
   session) and celebrations (D26) so its arousal value is _earned and spent_,
   not background noise.
2. **One accent at a time per view.** Colour highlights the single most
   important element (the CTA, the correct answer, the current path node).
   More than ~3 hues in a view raises load and lowers retention.
3. **Never use red for urgency/FOMO marketing** ("streak about to die!") — it's
   both bad colour practice for learning _and_ a D8/D25 violation. Red = "this
   answer was wrong", gently, nothing else.
4. **Contrast is non-negotiable:** body text ≥ 4.5:1 (WCAG AA) — already the
   token bar; Arabic script gets larger type because diacritics need it.
5. **Meaning stays consistent:** teal = progress/trust, green = mastered/solid,
   amber = learning, orange = act/celebrate. Don't reassign per screen.
6. **Test outcomes, not opinions.** A HubSpot A/B test famously had red beat
   green by 21% — _because of contrast against the page_, not redness. When we
   A/B anything, measure completed sessions/returns (D25), not clicks.

---

## 2. Landing-page practices (for when arabic-app goes public)

### The numbers that matter

- **Most visitors never scroll:** ~57% of desktop and ~64% of mobile visitors
  never get past the first viewport. The first screen must carry the whole
  pitch: headline + one-line value + CTA + visual.
- **Wordy pages convert worse.** SaaS pages converting best sit around
  **250–725 words total** (median ~3.8% conversion in that band). Walls of
  text are a bounce trigger — say less, show more.
- **One CTA.** A single, unmistakable primary action (repeated 2–3× down the
  page: hero → after the benefits → end) consistently beats split-attention
  designs with competing buttons. CTAs above the fold lift conversions 20–30%.
- **The big four levers** (in order of impact): **headline → hero image →
  primary CTA → form.** Test these before anything else.
- **Warm, high-contrast CTA buttons win:** red/orange buttons show 32–40%
  higher click rates — driven by _contrast_, not the hue itself. Our orange
  secondary on the teal/cream page is exactly this pattern.

### Structure that works (top to bottom)

1. **Hero (the only guaranteed impression):** benefit-led headline (what the
   learner _becomes_, e.g. "Read the Qur'an's grammar yourself"), one
   subline, one orange CTA, one visual of the actual product (the review
   card or the path — not stock art).
2. **Benefits as scannable points, not paragraphs** — 3 short benefit blocks
   (icon + 5–8 words + one line). People scan in an **F-pattern**: headline
   across the top, key points down the left edge, CTA where the eye rests.
3. **Show the product working** (short looping demo/screens beat prose).
4. **Social proof near the decision point** (testimonials/counts once they
   exist; never fabricated).
5. **Single closing CTA.** No footer link-farm on a landing page.

### Rules to hold

1. **Under ~600 words total.** Every sentence must earn its place; cut until
   it hurts, then once more.
2. **White space is a feature** — it reduces cognitive load, guides the eye,
   and makes the page feel calm: the brand promise itself. Generous padding
   over density, always.
3. **One page, one goal.** The landing page sells _starting the first 5-minute
   session_. No nav maze, no competing offers.
4. **Visual hierarchy = size, colour, position.** The most important thing is
   the biggest, highest-contrast, highest-placed thing. If everything shouts,
   nothing does.
5. **The page must match the product's honesty (D25):** no fake urgency
   ("offer ends tonight!"), no dark patterns, no inflated claims — the calm
   confidence of the page _is_ the differentiator against Duolingo-style
   noise.
6. **Mobile-first:** the 64%-never-scroll number is mobile; design the hero
   for a phone screen first, then widen (matches the app's responsive
   approach).

---

## 3. Typography for engagement & learning

### What the research says

- **Good typography is invisible engagement.** Well-set type reduces cognitive
  load and lifts reading speed by up to ~7% — readers stay longer simply
  because reading feels effortless. Poor type is a silent bounce trigger.
- **Sans-serif wins on screens** (easier to process digitally); serifs read as
  traditional/print. Clean geometric sans-serifs also measurably raise _trust_
  (one fintech study: +41% trust vs decorative faces).
- **Weight builds hierarchy, not decoration:** semibold/bold for headings and
  key numbers, regular (400+) for body. Light weights (<400) for body text
  hurt legibility, especially on low-DPI screens.
- **Line length and leading are load-bearing:** ~45–75 characters per line for
  Latin body text; line height ≥1.5. Longer lines and tight leading both
  measurably slow reading.
- **Arabic script has its own rules (critical for this app):**
  - Arabic must be set **~20–25% larger** than the Latin equivalent (16px
    English ≈ 18–20px Arabic) — its x-height is visually smaller and the
    letterforms denser.
  - **Line height ≥1.8** for vocalised Arabic — the ḥarakāt (fatḥa/kasra/
    ḍamma/sukūn) need vertical room or they collide and become unreadable;
    a single misread dot changes the letter.
  - Use faces designed for it: **Noto Naskh Arabic** (what we use), IBM Plex
    Sans Arabic, Cairo. Never synthetic-bold an Arabic face.

### Rules to hold

1. **Two typefaces, total:** one UI sans (Geist — current) + one Arabic face
   (Noto Naskh Arabic — current). More faces = noise.
2. **Arabic is always larger than the surrounding Latin** (already the app's
   §9 convention — keep ~1.2× and generous leading wherever Arabic carries
   diacritics; never tighten line height on a vocalised word).
3. **Hierarchy by weight + size, max ~3 levels per view** (heading / body /
   caption). If everything is bold, nothing is.
4. **Body stays ≥16px Latin / ≥18px Arabic**; captions are the floor, never
   body copy.
5. **No all-caps for sentences** (slower to read); fine for tiny labels
   ("NEW LESSON").

### Conformance (audited — MOH-72, done)

- **Wholly-Arabic elements** (match chips, build tiles, typed answer, answer
  options, revealed answer) carry `lang="ar"` → the global `[lang="ar"]` rule:
  Noto Naskh, **1.2em**, **line-height 1.9**, weight 500. ✅
- **Inline Arabic in mixed/English text** (card prompts, teach body/example,
  notes, hint) now: (a) renders in Noto Naskh via the **base font stack**
  (next/font unicode-range fallback — Latin stays Geist); (b) sits in a
  `.leading-arabic` block (**line-height 1.8**) so ḥarakāt never clip.
- **No faux bold:** only the loaded 400/500/700 Naskh weights are used; pure
  Arabic is pinned to 500 by the rule. Avoid `font-semibold` (600, unloaded)
  on Arabic.
- Implemented in `app/globals.css` (`body` stack + `.leading-arabic`) so future
  Arabic-bearing surfaces inherit correctness by default.

## 4. Motion & animation — the dopamine that serves learning

The honest framing first: motion _is_ a dopamine lever, and the research
splits it cleanly into motion that **serves the learner** (feedback, guidance,
celebration) and motion that **farms attention** (random, looping,
decoration-while-thinking). We use the first kind only (D25/D26).

### What the research says

- **Timing is everything: 150–300ms** for micro-interactions (button presses,
  hovers, state changes); up to ~500ms for larger transitions. Faster reads as
  "didn't happen"; slower blocks flow and _frustrates_ (anti-dopamine).
- **Easing makes it feel alive:** linear = robotic. Ease-out for entrances
  (fast start, gentle landing), ease-in for exits, a _spring/bounce only for
  delight moments_ — used sparingly, it's the playfulness signal.
- **Feedback must be instant:** a user action should produce a visible
  response immediately — the anticipation→confirmation loop is where the
  dopamine actually fires. Delay kills the reward.
- **Animation helps learning when it directs attention** (signalling: showing
  _where to look_, confirming _what happened_); it **hurts learning when it
  decorates during cognitive work** — moving things while someone is thinking
  steals working memory.
- **Unpredictable/looping motion sustains raw attention** (the animated-logo
  studies) — but that's the variable-reward lever. **Rejected** here (D25):
  our motion is predictable and earned, never random.

### Rules to hold

1. **Every animation must clarify, guide, or confirm — otherwise cut it.**
2. **Learning surfaces stay still.** While the learner reads a teach chunk or
   thinks about an answer: no motion. Spend all motion on _feedback moments_
   (answer result, lesson done, session done) — which is exactly the D26
   tier system.
3. **Stay in the timing budget:** 150–300ms micro / ≤500ms transitions /
   springs (`cubic-bezier(0.34,1.56,0.64,1)` — our `animate-pop`) only at
   celebration moments.
4. **Escalate, don't saturate** (D26): same-size celebration for same-size
   achievement; reserve the big burst for the big finish — hedonic adaptation
   makes constant fireworks meaningless.
5. **`prefers-reduced-motion` is absolute** — every effect no-ops (already
   enforced via `lib/celebrate.ts` + the global CSS guard).
6. **Haptics accompany, never carry, meaning** — a blip alongside the visual,
   useless alone, harmless absent.

## 5. Speed & feel — the most underrated engagement levers

- **Perceived speed is a dopamine lever:** <100ms feels instant; ~1s keeps
  flow; >3s loses people. Optimistic UI + skeletons over spinners; instant
  responses are why the answer-check must never lag.
- **Rounded corners read as friendly/safe** (sharp corners read as alert) —
  the token radius already encodes this; keep it consistent.
- **Calm is the brand:** warm canvas, whitespace, still learning surfaces,
  motion only at earned moments — the _absence_ of noise is what makes the
  earned moments land. Don't let future features erode it one "small banner"
  at a time.
- **Dark mode** is a candidate **cosmetic unlock** (D14/MOH-59): real user
  value, zero pay-to-win, fits "celebration not coercion".

---

## 6. First-run & retention moments (onboarding, empty states)

The retention research is unambiguous: **what happens in the first session and
at the "nothing to do" moments decides who comes back.**

### What the research says

- **The first session is the whole game:** users who don't engage within the
  first 3 days have a ~90% chance of churning; users who experience real value
  in their _first session_ are 2–3× more likely to retain; reaching the "aha
  moment" within ~5 minutes correlates with ~40% higher 30-day retention.
- **Activation is the metric that predicts everything downstream** — activated
  users retain; non-activated users almost never come back. Interactive
  first-runs (do the thing, don't read about the thing) show ~50% higher
  activation than static instructions.
- **Blank screens kill:** ~84% of users who hit an empty state with no
  contextual help abandon within the first session. Empty states are not
  gaps — they are **retention surfaces** with three jobs: explain why it's
  empty, point at the next action, or **celebrate** ("all done") and set up
  the return.

### How this maps to arabic-app

- **The app's aha moment is already designed — it just isn't framed.** It's
  the first time a learner builds a real Qur'anic word (خَلَقَ / نَعْبُدُ) and
  realises "I just read a word of the Qur'an." The first-run job is to get a
  brand-new user from landing → that moment in **under 5 minutes** — which the
  5-minute session + one-tap start already structurally permit (D11). What's
  missing is the _framing_: a first-run beat (≤2 screens) that sets the
  identity ("I study Arabic every day", MOH-35) and launches straight into
  lesson 1. Never a tour; the product _is_ the tutorial (teach→test segments
  D27 already onboard the mechanics).
- **"Nothing due right now" is currently an informational dead-end** — the
  research says make it a **celebratory + forward state**: acknowledge the
  cleared queue (that's an achievement), show _when_ the next reviews unlock
  (honest FSRS fact, not FOMO), and echo the path's next stage (the D24
  curiosity hook). One state change, three retention levers.
- **Day-1 → day-3 is the cliff.** The honest re-entry nudge ("never miss
  twice", MOH-34) earns its priority here — it's the only lever that operates
  _outside_ the app during the churn window.

## 7. Colour-blind safety — never colour alone

### What the research says

- **Deuteranopia (weak/missing green perception) affects ~6–8% of men** — the
  most common form. For them **green, amber, orange, and light red are
  near-indistinguishable**: exactly the hues most apps (and ours) use for
  status.
- **The rule: colour must never be the only signal.** Pair every
  colour-coded state with a second channel — icon, text label, shape, or
  position. Accessible palettes _reduce_ the problem; redundancy _solves_ it.

### How this maps to arabic-app (audit)

| Surface         | Today                                                                                        | Verdict                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Answer feedback | green "Correct ✓" / red "Not quite."                                                         | ✅ text + icon redundancy already there                                                    |
| Path nodes      | green (solid) / amber (learning) dots **+ text labels** ("Solid"/"Learning") on behind-nodes | ✅ mostly — keep the labels mandatory, never dot-only                                      |
| **Match board** | correct pair = green border, wrong = red border (+ revealed partner)                         | ⚠️ **green-vs-red border is the worst-case pair** — add a ✓/✗ glyph per chip when revealed |
| Calendar        | filled teal vs outline                                                                       | ✅ shape-based already                                                                     |

### Rules to hold

1. **Every status colour ships with a glyph or label** (✓ ✗ ⚠ / "Solid" /
   "Learning"). New components inherit this rule at review time.
2. **Don't pair green-vs-red as the only differentiator** anywhere; if two
   states differ, they differ in _shape or text_ too.
3. When charts/heat-maps arrive (Progress, Phase 2), use **pattern or
   intensity + labels**, not hue alone.

---

## Sources

- Colour & learning: Adobe Express (colour/mood/learning) · psychology.town
  (educational environments) · dyndevice + Shift eLearning (colour in
  eLearning) · trainingjournal.com (colour-wise e-learning practice).
- CTA colour & conversion: CXL (_Which color converts best?_) · usertesting.com
  (colour UX & conversion) · wisernotify / popupsmart (CTA colour studies,
  HubSpot red-vs-green 21%).
- Landing pages: digitalapplied.com (120+ landing-page statistics 2026) · VWO
  (landing-page statistics) · Unbounce (high-converting examples) ·
  Leadpages/Seer (layout, hierarchy, whitespace) · Sessions College / uxpilot
  (visual hierarchy, F-pattern).
- Typography: developerux.com (typography UX practices) · cognitiontoday.com
  (font-psychology research) · todaymade.com (font psychology guide) ·
  proof3.co (readability techniques).
- Arabic typography: W3C _Arabic & Persian Layout Requirements_ (alreq) ·
  Dubai/UAE government design-system typography guidelines · codeguru.ae +
  aivensoft.com (Arabic web readability: +20–25% size, ≥1.8 line height).
- Motion: pixelfreestudio + netcodesign (micro-interaction timing/easing) ·
  Ripplix (UI animation principles 2026) · educationalvoice.co.uk (UX
  animation) · elmlearning (animation & the learning brain) · PMC12364914
  (animated-logo unpredictability & attention — the rejected lever).
- Onboarding/activation: userguiding.com (100+ onboarding statistics) ·
  amplitude.com (time-to-value & retention) · designwithvalue.com (aha
  moment) · digitalapplied.com (TTV metrics framework).
- Empty states: NN/g (_Designing Empty States in Complex Applications_) ·
  Toptal (_The Most Overlooked Aspect of UX_) · eleken.co + pencilandpaper.io
  (empty-state patterns).
- Colour-blindness: courseux.com + colorblind.io (designing for colour
  blindness) · atmos.style (colour blindness in UI) · designsystemproblems.com
  (deuteranopia palettes) · Medium/Queer Design Club (_Going beyond color_).
- Internal: `app/globals.css` (tokens) · `claude/decisions-log.md`
  (D8/D25/D26) · `claude/engagement-and-personalisation.md` (the playbook).
