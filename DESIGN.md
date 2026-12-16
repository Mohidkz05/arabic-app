---
name: Arabic app (unnamed, D-open)
description: Classical Arabic built from the root. Beirut/Cairo modernist poster world (D33).
colors:
  paper: "#f3ecdc"
  surface: "#f9f5ec"
  border: "#d9cdb4"
  saffron: "#e9a83b"
  ink-field: "#1b1916"
  ink: "#1b1916"
  muted: "#5a5246"
  ink-soft: "#3d3220"
  paper-text: "#f3ecdc"
  paper-muted: "#c9bfa9"
  root-1: "#b8361f"
  root-2: "#1d4b9c"
  root-3: "#1c6a43"
  root-1-on-ink: "#f0765c"
  root-2-on-ink: "#8fb0ee"
  root-3-on-ink: "#6fcf97"
  primary: "#1d4b9c"
  primary-hover: "#163a7a"
  secondary: "#b8361f"
  secondary-hover: "#962a17"
typography:
  display:
    fontFamily: "Archivo (font-stretch 125%), system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Archivo (font-stretch 125%)"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, Noto Naskh Arabic, system-ui, sans-serif"
    fontSize: "1rem–1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  arabic:
    fontFamily: "Noto Naskh Arabic"
    fontSize: "1.2em of context"
    fontWeight: 500
    lineHeight: 1.9
  root-display:
    fontFamily: "Reem Kufi"
    fontSize: "clamp(3.5rem, 9vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.1
rounded:
  token: "4px"
  none: "0"
components:
  button-poster:
    backgroundColor: "{colors.ink-field}"
    textColor: "{colors.paper-text}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-poster-hover:
    backgroundColor: "{colors.secondary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.token}"
  chip-selected:
    backgroundColor: "{colors.ink-field}"
    textColor: "{colors.paper-text}"
    rounded: "{rounded.none}"
    height: "44px"
---

# Design System: Arabic app

## Overview

A 1960s–70s Beirut/Cairo modernist poster, made interactive. Flat
screen-printed fields of saffron, ink black and paper. No gradients, no
shadows, square corners. Arabic script is the hero: root letters appear at
poster scale, and the three root letters keep one colour each everywhere they
appear. A learner can always see the root survive inside a derived word.

The public landing page (`/`) wears the world at full strength. The app's
working screens (`/today`, `/review`, `/progress`, `/settings`) use the same
tokens with a calmer, Operate-mode layout. Their layouts predate D33 and
haven't been redesigned yet.

## Colors

Strategy: **Committed**. Saffron owns whole regions on Persuade surfaces, ink
owns the contrast band, and paper is the working ground.

### Primary

- **Cobalt** (`primary` #1d4b9c): the action colour inside the app. Paper text on it is 7:1.

### Secondary

- **Vermilion** (`secondary` #b8361f): moments only, such as celebration and the poster button's hover. Never urgency.

### Neutral

- **Paper** (#f3ecdc) ground, **surface** (#f9f5ec) raised sheet, **ink** (#1b1916) text and the black band, **muted** (#5a5246, 6.5:1 on paper).

### Named Rules

- **The Root Plates.** `root-1` (vermilion), `root-2` (cobalt), `root-3` (green) mark the 1st, 2nd and 3rd root letter, the ف ع ل slots. Pattern-supplied letters are always ink. Never reuse root colours for anything but root letters.
- **Plates sit on paper.** Root colours only appear on paper or surface (≥4.9:1). On the ink field use the `*-on-ink` variants (≥6.2:1). Never put any root colour on saffron.
- **Saffron takes ink.** On saffron, text is `ink` (8.5:1) or `ink-soft` (6:1) only.

## Typography

- **Display/heading:** Archivo at its widest (`font-stretch: 125%`), weight 900, tracking −0.02em, the `.font-display` class.
- **Body:** Archivo at normal width.
- **Arabic, vowelled:** Noto Naskh Arabic, applied automatically through `[lang="ar"]` (1.2em, line-height 1.9).
- **Arabic, root letters at poster scale:** Reem Kufi 700, unvowelled only.

### Named Rules

- **Vowels belong to Naskh.** Kufi never carries ḥarakāt.
- **`[lang="ar"]` is unlayered and beats Tailwind utilities.** Put size on a wrapper and weight on a child, never on the `lang="ar"` element itself.
- **Isolate inline Arabic.** Prose containing Arabic renders through `<MixedText>` (`components/ui/mixed-text.tsx`), so `فَعَلَ → جَلَسَ` never reads backwards (D32).

## Layout

Pages fill the viewport: the `frame` utility (globals.css) sets gutters of `clamp(1.25rem, 4.5vw, 7rem)` and caps content only at 160rem. Prose keeps its own ch-based measure. The dashboard `Container` (`xl`) uses the same frame; one-task screens (`sm`/`md`: lessons, first run) stay narrow on purpose.
Landing bands alternate saffron → ink → paper → saffron, each a full-bleed
field. Two-column grids open at `lg`. Phones stack, with the pattern machine
directly under the hero CTA.

## Elevation & Depth

None. Depth comes from flat colour fields and 2px ink rules, never shadows.

## Shapes

`--radius` is 4px for app primitives. The landing world is square (0
radius): poster buttons, chips and the machine panel. Rules are 2px ink.

## Components

### Buttons

- **Poster button** (landing CTA): ink block, paper text, 56px tall, hover pulls vermilion, arrow nudges 4px.
- **App button** (`components/ui/button.tsx`): cobalt primary, token-driven.

### Chips

Native radio inputs (`sr-only peer`) inside labels. Unselected: 2px ink
border. Selected: ink fill, paper text. Min height 44px. Focus ring 3px cobalt.

### Navigation

Bottom nav: 2px ink top rule, drawn 24px SVG icons (1.75 stroke, square
caps), uppercase labels. Hidden on `/` and during `/review`.

### Pattern machine (signature)

`components/landing/pattern-machine.tsx`. Pick a root, pick a pattern, and
`lib/core/morphology.applyPattern` builds the word. **The Print**, the
world's one authored motion: the word inks in right to left (`clip-path`,
380ms expo-out), then each root colour pulls as its own plate, staggered
110ms per slot (`.machine-plate`). Only colour and clip-path animate, because
transforms on letter spans break Arabic joining. The final state is the
default, and nothing animates until the visitor interacts.

## Do's and Don'ts

### Do:

- Show the root inside every derived word in its slot colours.
- Use real engine output and real authored cards as demo material. Label illustrative data (for example, the review intervals).
- Keep every claim true to what is built (D25).

### Don't:

- Use shadows, gradients, glass or rounded pills in the landing world.
- Use transforms on Arabic letter spans, or display them inline-block.
- Use streak, points or urgency language anywhere (D8/D25).
- Use unicode glyphs as icons. Draw them as SVG.
