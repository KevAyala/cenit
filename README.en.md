# Cenit

[Español](README.md)

Design system for websites, apps and slides. 42 components in HTML and React, 6 color combinations, light and dark themes. Class names and docs are in Spanish.

![The same cover in all six color combinations](capturas/combinaciones.png)

## With an AI

**Claude Code, Codex, Cursor:**

```bash
npx skills add KevAyala/cenit
```

**Claude web or app:** zip `skills/cenit` and upload it as a skill.

**ChatGPT, Gemini or any other chat:** attach `DESIGN.md` and `css/cenit.css`, and paste:

> Design with the Cenit system. Follow DESIGN.md and use the classes in cenit.css. Load the Sora font from Google Fonts. Pick one color combination and one motif. Give me one HTML file.

## In HTML

```html
<html lang="en" data-theme="papel">
<link rel="stylesheet" href="css/cenit.css">
<div class="cenit-hoja" data-combo="iris">
  <h1 class="cenit-display">Three plans and <b>no overlaps</b></h1>
  <button class="cenit-boton">Book a seat</button>
</div>
```

- `data-theme`: `papel` (light), `noche` (dark)
- `data-combo`: `iris`, `medusa`, `selva`, `aqua`, `cobalto`, `grafito`

## In React

```bash
npm install github:KevAyala/cenit
```

```jsx
import { Escena, Boton } from 'cenit';
import 'cenit/cenit.css';
```

## Files

| Path | What it is |
|---|---|
| `DESIGN.md` | Design rules for the AI |
| `skills/cenit/` | Complete skill, ready to install |
| `docs/componentes.md` | HTML for every component |
| `css/`, `js/`, `fonts/` | Styles, React components and typeface |
| `tokens/` | Colors and sizes as JSON |
| `motivos/`, `iconos/` | SVG graphics |
| `ejemplos/index.html` | Catalog; opens with no install |

## License

[MIT](LICENSE). Sora: [OFL](fonts/OFL.txt). Photos: [credits](ejemplos/fotos/CREDITOS.md).
