---
version: "alpha"
name: Cenit
description: "Editorial design system built from paper, a line and a disc. One typeface in two weights, large geometry and six palettes."
colors:
  primary: "#16181b"
  paper: "#f4f4f3"
  paper-2: "#eaeae7"
  card: "#fbfbf9"
  ink: "#16181b"
  ink-2: "#3c4047"
  muted: "#5d6168"
  line: "#b9bdc3"
  on-color: "#fbfbf9"
  cool: "#0d4a86"
  mid: "#5b8fc4"
  warm: "#f06a2a"
  vivid: "#e2401a"
  deep: "#8f1f08"
  gray: "#a9b1ba"
  gray-dark: "#6b7280"
  green: "#12945f"
  amber: "#c97d05"
  red: "#e2401a"
  red-text: "#be2d0f"
  night:
    paper: "#0b1a2c"
    card: "#13263c"
    ink: "#eef1f4"
    ink-2: "#c5cfda"
    muted: "#9fb0c2"
    line: "#3a4a5e"
    on-color: "#0b1a2c"
  medusa:
    cool: "#4b2e83"
    mid: "#9a86cf"
    warm: "#f58bb5"
    vivid: "#d6336c"
    deep: "#7d1240"
  selva:
    cool: "#0f5a4a"
    mid: "#5fa893"
    warm: "#f2b632"
    vivid: "#c9541a"
    deep: "#7a3208"
  aqua:
    cool: "#0b5563"
    mid: "#85ced1"
    warm: "#ffb199"
    vivid: "#d8483e"
    deep: "#7c1c22"
  cobalto:
    cool: "#1f3fbf"
    mid: "#8aa2f0"
    warm: "#d8e04a"
    vivid: "#738000"
    deep: "#3d4700"
  grafito:
    cool: "#3c4047"
    mid: "#a9b1ba"
    warm: "#c9cdd2"
    vivid: "#5d6168"
    deep: "#2a2d32"
typography:
  display:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: -0.045em
  title:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.03em
  subtitle:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  body:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  figure:
    fontFamily: Sora
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.045em
  figure-m:
    fontFamily: Sora
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  note:
    fontFamily: Sora
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  kicker:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  deck-cover:
    fontFamily: Sora
    fontSize: 104px
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: -0.045em
  deck-title:
    fontFamily: Sora
    fontSize: 60px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.03em
  deck-figure:
    fontFamily: Sora
    fontSize: 112px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.045em
  deck-lead:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.45
  deck-body:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.45
  deck-note:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  cell: 4px
  box: 10px
  pill: 40px
spacing:
  space-4: 4px
  space-8: 8px
  space-12: 12px
  space-16: 16px
  space-24: 24px
  space-32: 32px
  space-48: 48px
  space-64: 64px
  space-96: 96px
motion:
  marker:
    duration: 380ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  entrance:
    duration: 600ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-color}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: 24px
  button-color:
    backgroundColor: "{colors.cool}"
    textColor: "{colors.on-color}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: 24px
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: 24px
  button-danger:
    backgroundColor: "{colors.red-text}"
    textColor: "{colors.on-color}"
    rounded: "{rounded.pill}"
    height: 48px
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: 50px
  dialog:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    padding: 48px
  fill-cool:
    backgroundColor: "{colors.cool}"
    textColor: "{colors.on-color}"
  fill-warm:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.ink}"
  fill-mid:
    backgroundColor: "{colors.mid}"
    textColor: "{colors.ink}"
---

# Cenit

*Cenit* is Spanish for zenith.

## Overview

The zenith is the highest point the sun reaches. The system starts there: a disc, a line, and everything measured against them. It feels like a printed poster: grey grained paper, black ink, huge geometric shapes and plenty of space.

It has two volumes. **Loud** (covers, dividers, campaigns): geometry organizes the screen and runs off its edges. **Quiet** (navigation, forms, tables): only the 1px line, the weight of the type and a small disc remain.

1. **Two weights, one sentence.** Sora 300 sets up and 600 lands it: "Three plans and **no overlaps**".
2. **One palette per project.** Choose it at the start and stick to it.
3. **One lead per screen.** A motif, a photo or a figure is in charge.
4. **Lines, not shadows.** Always 1px.
5. **Doubt is designed too.** If the system is unsure, it shows an empty ring and asks a person.

## Colors

**Paper** is the main theme and **Night** the dark one. Use `ink` for main text, strong lines and the primary button; `ink-2` for paragraphs; `muted` for notes; `outline` only to separate.

Graphics use five papers that change with the palette:

- `cool`: the main one. Works as text, chart series, button and full background.
- `mid`: supporting fill. Never text in Paper.
- `warm`: light contrast fill. Never text in Paper.
- `vivid`: the accent. Marks the selection. As text, only from 24px up.
- `deep`: the dark end.

| Palette | Character | For |
|---|---|---|
| `iris` | blue and ember | the default |
| `medusa` | violet and pink | culture, music, fashion |
| `selva` | green and ochre | food, nature, travel |
| `aqua` | aqua and coral | health, services, wellness |
| `cobalto` | cobalt and lime | technology, events |
| `grafito` | no color | sober documents, strong photos |

Dark ink goes on `warm` and `mid`. Light text goes on `cool`, `vivid` and `deep`. `green`, `amber` and `red` are statuses: they do not change with the palette and always carry text that names them.

## Typography

**Sora** for everything (Google Fonts, OFL license). There is no second family and no monospace.

Hierarchy comes from weight and scale: 300 opens, 600 closes (700 on covers), 500 at 13px for dates, units and sources. Tabular figures only in table columns. The `deck-*` styles are for 1920 × 1080 slides, where nothing goes below 24px.

A time, a figure or a name at 200px or more works as an image.

## Layout

Graphics do not accompany: they **organize the screen**. Five moves:

1. **Bleed.** The shape is larger than the canvas and is cropped by its edges.
2. **Flood.** A whole section of color instead of a line or a box.
3. **Scale.** One huge piece of data as an image.
4. **Fit.** The photo lives inside the shape: circle, arch or cell.
5. **Turn data into shape.** The chart takes over the screen.

Alternate loud and quiet screens: after a color scene comes paper with space. Text goes on flat areas and never crosses two colors. Margins of 56px on desktop and 24px on mobile.

## Elevation & Depth

No shadows and no gradients. Depth comes from overlapping flat shapes and from the paper grain, which appears only in Paper. A dialog is separated from the page by a scrim.

## Shapes

Everything comes from the circle: disc, half disc, arch, quarter and rings. Eight motifs: `rings` (the signature), `eclipse`, `arches`, `mosaic`, `waves`, `orbits`, `grid` and `pillars`. Pick one per project and repeat it.

Buttons are pills. Sections, tables and fields have no box: they are built with lines. Line icons with a 1.5 stroke on a 24 grid, with round caps.

## Motion & Micro-interaction

Blocks rise 16px and appear in 600ms, staggered every 110ms, only once. The selection disc rises in 380ms. With reduced motion there is no animation.

## Voice & Content Strategy

- Titles that conclude, not announce.
- Buttons with the full action: "Book a seat", not "OK".
- Errors that say what is missing.
- Natural, direct language, with no emoji.

## Components

The whole interface comes from two gestures.

**Horizon: where you are.** A 1px line and a disc that barely rises above it, exactly as wide as the active word. It is 11 to 14px tall and **never touches the text**. It uses `vivid`. Found in the top bar, tabs, pagination and app bar.

```css
.h{position:relative;display:inline-flex;align-items:center;overflow:hidden;min-height:56px;font-weight:300;color:var(--ink-2)}
.h::after{content:"";position:absolute;left:0;right:0;bottom:0;height:11px;background:var(--vivid);
  clip-path:ellipse(57.7% 200% at 50% 200%);transform:translateY(101%);transition:transform 380ms cubic-bezier(.2,.8,.2,1)}
.h[aria-current],.h[aria-selected=true]{font-weight:600;color:var(--ink)}
.h[aria-current]::after,.h[aria-selected=true]::after{transform:none}
```

**Phase: what state it is in.** A 14px disc: full (resolved), half (in progress or to review) or empty ring (unassigned). Found in statuses, messages, dots, radios and switches.

- **Button:** 48px pill. A single `primary` or `color` per view; the rest are outline or underlined text.
- **Field:** 13px label in 600, 22px text in 300 and an ink line below. No box.
- **Table and list:** a `ink` line to open and to close, `outline` between rows. Numbers on the right.
- **Tabs:** large titles on a single line. Two to four.
- **Breadcrumbs:** words joined by short 1px lines.
- **Message:** one row between two lines, with its phase, title in 600 and text in 400.
- **Dialog:** large title in two weights and a quarter disc in the corner that holds the close button.
- **Bars and progress:** a line that thickens to 3px up to the value, with the figure large in 300.
- **Pillars:** the chart as a landscape, with round-topped columns.
- **Card:** photo in its shape, date, title in 600 and one line of text. No border or background.
- **Footer:** flooded with color, with the huge name cropped by the edge.

Ready-made implementations are in `assets/css/cenit.css`, `references/components.md` and `assets/js/`.

## Do's and Don'ts

- Use a single accent per component.
- Let weight show what is active: 300 available, 600 active.
- Make shapes large and crop them at the edge.
- If a photo informs, leave it natural. If it sets a mood, pick one treatment and use it on all of them.
- Do not use shadows, gradients, thick borders or boxed cards.
- Do not mark navigation with pills or color fills.
- Do not let the selection disc touch or cut the word.
- Do not mix palettes in the same project.
- Do not place small shapes as decoration next to text.
- Do not rely on color alone to communicate a status.
