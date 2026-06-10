# UI Colour & Landing-Page Practices

Research-backed rules for how arabic-app should use colour and how its future
landing page should be built. Researched 2026-06-08. Apply these together with
the engagement guardrails (D25/D26 — earned, predictable reward; no casino
mechanics) and the existing token palette in `app/globals.css`.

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
- Internal: `app/globals.css` (tokens) · `claude/decisions-log.md`
  (D8/D25/D26) · `claude/engagement-and-personalisation.md` (the playbook).
