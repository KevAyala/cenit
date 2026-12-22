---
name: cenit
description: "Build pages, apps, components, posters and slides with the Cenit design system: paper, 1px lines, large geometry and Sora in two weights. Use when the user asks for the Cenit style, or for an editorial, geometric design made with this system."
license: MIT
metadata:
  author: Kev Ayala
  version: "1.0.0"
---

# Cenit

A disc, a line, and everything measured against them.

Class, prop and token names are in Spanish; use them exactly as written. Write interface text in the user's language.

## How to work

1. Read `references/DESIGN.md`. It holds the rules and the reasons behind them.
2. Pick **one** combination (`iris`, `medusa`, `selva`, `aqua`, `cobalto`, `grafito`) and **one** motif. If nobody told you which, choose by topic and say so in one line.
3. Decide the lead of each screen before writing code: a shape, a photo or a figure.
4. Copy `assets/css/cenit.css` and `assets/fonts/` into the project, keeping their relative position. If the result must be a single file, inline the CSS and load Sora from Google Fonts.
5. Take the HTML of each component from `references/components.md`. Do not invent a new one if it already exists.
6. Go through the checklist at the end.

## Base

```html
<html lang="en" data-theme="papel">
<link rel="stylesheet" href="css/cenit.css">
<body style="margin:0">
  <div class="cenit-hoja" data-combo="iris"> … </div>
</body>
```

- `data-theme`: `papel` (light) or `noche` (dark). `data-combo` can go on any container.
- Always use the variables (`var(--tinta)`, `var(--frio)`, `var(--esp-24)`), never loose values.
- In React, use `assets/js/cenit.mjs`; the props are in `assets/js/cenit.d.ts`.

## Classes you will use most

| Class | What it does |
|---|---|
| `cenit-hoja` | grained paper; required container |
| `cenit-display`, `cenit-xl` | cover title; `<b>` for the ending |
| `cenit-titulo` with `cenit-titulo-t` inside | section title with a line above; `<b>` for the ending |
| `cenit-texto`, `cenit-nota`, `cenit-kicker` | paragraph, note and short line |
| `cenit-numeral` | a figure used as an image |
| `cenit-fondo` + `data-fondo="frio"` | section flooded with color; adapts what is inside |
| `cenit-h` | selection disc (with `aria-current` or `aria-selected`) |
| `cenit-boton`, `-color`, `-contorno`, `-texto`, `-peligro`, `-s` | buttons: primary, color, outline, text, danger, small |

## Graphics

`assets/motivos/` holds the motifs and scenes as SVG. Paste them **inside** the HTML so they take the colors of the combination; with `<img>` they stay blue and ember. Enlarge them until the edge crops them. `assets/iconos/` holds the icons, which use `currentColor`.

## Before you deliver

- [ ] One combination and one motif across the project.
- [ ] Every screen has a clear lead.
- [ ] Titles use 300 and 600 in the same sentence.
- [ ] No shadows, gradients, boxes or borders thicker than 1px.
- [ ] The selection disc does not touch the text.
- [ ] Text does not cross two colors and meets contrast.
- [ ] Statuses carry text, not just color.
- [ ] It looks right at 390px wide and works with the keyboard.
