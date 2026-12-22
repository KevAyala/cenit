---
version: "alpha"
name: Cenit
description: "Editorial design system built from paper, a line and a disc. One typeface in two weights, large geometry and six color combinations."
colors:
  primary: "#16181b"
  papel: "#f4f4f3"
  papel-2: "#eaeae7"
  tarjeta: "#fbfbf9"
  tinta: "#16181b"
  tinta-2: "#3c4047"
  tenue: "#5d6168"
  linea: "#b9bdc3"
  sobre-color: "#fbfbf9"
  frio: "#0d4a86"
  medio: "#5b8fc4"
  calido: "#f06a2a"
  intenso: "#e2401a"
  hondo: "#8f1f08"
  gris: "#a9b1ba"
  gris-oscuro: "#6b7280"
  verde: "#12945f"
  ambar: "#c97d05"
  rojo: "#e2401a"
  rojo-texto: "#be2d0f"
  noche:
    papel: "#0b1a2c"
    tarjeta: "#13263c"
    tinta: "#eef1f4"
    tinta-2: "#c5cfda"
    tenue: "#9fb0c2"
    linea: "#3a4a5e"
    sobre-color: "#0b1a2c"
  medusa:
    frio: "#4b2e83"
    medio: "#9a86cf"
    calido: "#f58bb5"
    intenso: "#d6336c"
    hondo: "#7d1240"
  selva:
    frio: "#0f5a4a"
    medio: "#5fa893"
    calido: "#f2b632"
    intenso: "#c9541a"
    hondo: "#7a3208"
  aqua:
    frio: "#0b5563"
    medio: "#85ced1"
    calido: "#ffb199"
    intenso: "#d8483e"
    hondo: "#7c1c22"
  cobalto:
    frio: "#1f3fbf"
    medio: "#8aa2f0"
    calido: "#d8e04a"
    intenso: "#738000"
    hondo: "#3d4700"
  grafito:
    frio: "#3c4047"
    medio: "#a9b1ba"
    calido: "#c9cdd2"
    intenso: "#5d6168"
    hondo: "#2a2d32"
typography:
  display:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: -0.045em
  titulo:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.03em
  subtitulo:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  cuerpo:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  cuerpo-chico:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  cifra:
    fontFamily: Sora
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.045em
  cifra-m:
    fontFamily: Sora
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  nota:
    fontFamily: Sora
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  kicker:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  deck-portada:
    fontFamily: Sora
    fontSize: 104px
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: -0.045em
  deck-titulo:
    fontFamily: Sora
    fontSize: 60px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.03em
  deck-cifra:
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
  deck-cuerpo:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.45
  deck-nota:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  celda: 4px
  caja: 10px
  pildora: 40px
spacing:
  esp-4: 4px
  esp-8: 8px
  esp-12: 12px
  esp-16: 16px
  esp-24: 24px
  esp-32: 32px
  esp-48: 48px
  esp-64: 64px
  esp-96: 96px
motion:
  marcador:
    duration: 380ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  entrada:
    duration: 600ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
components:
  boton-primario:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.sobre-color}"
    rounded: "{rounded.pildora}"
    height: 48px
    padding: 24px
  boton-color:
    backgroundColor: "{colors.frio}"
    textColor: "{colors.sobre-color}"
    rounded: "{rounded.pildora}"
    height: 48px
    padding: 24px
  boton-contorno:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pildora}"
    height: 48px
    padding: 24px
  boton-peligro:
    backgroundColor: "{colors.rojo-texto}"
    textColor: "{colors.sobre-color}"
    rounded: "{rounded.pildora}"
    height: 48px
  campo:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    height: 50px
  dialogo:
    backgroundColor: "{colors.tarjeta}"
    textColor: "{colors.tinta}"
    padding: 48px
  fondo-frio:
    backgroundColor: "{colors.frio}"
    textColor: "{colors.sobre-color}"
  fondo-calido:
    backgroundColor: "{colors.calido}"
    textColor: "{colors.tinta}"
  fondo-medio:
    backgroundColor: "{colors.medio}"
    textColor: "{colors.tinta}"
---

# Cenit

*Cenit* is Spanish for zenith. Token, class and component names are in Spanish; use them exactly as written.

## Overview

The zenith is the highest point the sun reaches. The system starts there: a disc, a line, and everything measured against them. It feels like a printed poster: grey grained paper, black ink, huge geometric shapes and plenty of space.

It has two volumes. **Loud** (covers, dividers, campaigns): geometry organizes the screen and runs off its edges. **Quiet** (navigation, forms, tables): only the 1px line, the weight of the type and a small disc remain.

1. **Two weights, one sentence.** Sora 300 sets up and 600 lands it: "Three plans and **no overlaps**".
2. **One combination per project.** Choose it at the start and stick to it.
3. **One lead per screen.** A motif, a photo or a figure is in charge.
4. **Lines, not shadows.** Always 1px.
5. **Doubt is designed too.** If the system is unsure, it shows an empty ring and asks a person.

## Colors

**Papel** is the main theme and **Noche** the dark one. Use `tinta` for main text, strong lines and the primary button; `tinta-2` for paragraphs; `tenue` for notes; `linea` only to separate.

Graphics use five papers that change with the combination:

- `frio`: the main one. Works as text, chart series, button and full background.
- `medio`: supporting fill. Never text in Papel.
- `calido`: light contrast fill. Never text in Papel.
- `intenso`: the accent. Marks the selection. As text, only from 24px up.
- `hondo`: the dark end.

| Combination | Character | For |
|---|---|---|
| `iris` | blue and ember | the default |
| `medusa` | violet and pink | culture, music, fashion |
| `selva` | green and ochre | food, nature, travel |
| `aqua` | aqua and coral | health, services, wellness |
| `cobalto` | cobalt and lime | technology, events |
| `grafito` | no color | sober documents, strong photos |

Dark ink goes on `calido` and `medio`. Light text goes on `frio`, `intenso` and `hondo`. `verde`, `ambar` and `rojo` are statuses: they do not change with the combination and always carry text that names them.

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

No shadows and no gradients. Depth comes from overlapping flat shapes and from the paper grain, which appears only in Papel. A dialog is separated from the page by a scrim.

## Shapes

Everything comes from the circle: disc, half disc, arch, quarter and rings. Eight motifs: `anillos` (rings, the signature), `eclipse`, `arcos` (arches), `mosaico` (mosaic), `ondas` (waves), `orbitas` (orbits), `rejilla` (grid) and `pilares` (pillars). Pick one per project and repeat it.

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

**Horizon: where you are.** A 1px line and a disc that barely rises above it, exactly as wide as the active word. It is 11 to 14px tall and **never touches the text**. It uses `intenso`. Found in the top bar, tabs, pagination and app bar.

```css
.h{position:relative;display:inline-flex;align-items:center;overflow:hidden;min-height:56px;font-weight:300;color:var(--tinta-2)}
.h::after{content:"";position:absolute;left:0;right:0;bottom:0;height:11px;background:var(--intenso);
  clip-path:ellipse(57.7% 200% at 50% 200%);transform:translateY(101%);transition:transform 380ms cubic-bezier(.2,.8,.2,1)}
.h[aria-current],.h[aria-selected=true]{font-weight:600;color:var(--tinta)}
.h[aria-current]::after,.h[aria-selected=true]::after{transform:none}
```

**Phase: what state it is in.** A 14px disc: full (resolved), half (in progress or to review) or empty ring (unassigned). Found in statuses, messages, dots, radios and switches.

- **Button:** 48px pill. A single `primario` or `color` per view; the rest are outline or underlined text.
- **Field:** 13px label in 600, 22px text in 300 and an ink line below. No box.
- **Table and list:** a `tinta` line to open and to close, `linea` between rows. Numbers on the right.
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
- Do not mix combinations in the same project.
- Do not place small shapes as decoration next to text.
- Do not rely on color alone to communicate a status.
