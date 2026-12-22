# Cenit

[English](README.en.md)

Sistema de diseño para web, apps y presentaciones. 42 componentes en HTML y React, 6 combinaciones de color, tema claro y oscuro.

![La misma portada en las seis combinaciones de color](capturas/combinaciones.png)

## Con una IA

**Claude Code, Codex, Cursor:**

```bash
npx skills add KevAyala/cenit
```

**Claude web o app:** comprime `skills/cenit` y súbela como skill.

**ChatGPT, Gemini u otro chat:** adjunta `DESIGN.md` y `css/cenit.css`, y pega:

> Diseña con el sistema Cenit. Sigue DESIGN.md y usa las clases de cenit.css. Carga la letra Sora desde Google Fonts. Elige una combinación de color y un motivo. Entrégame un archivo HTML.

## En HTML

```html
<html lang="es" data-theme="papel">
<link rel="stylesheet" href="css/cenit.css">
<div class="cenit-hoja" data-combo="iris">
  <h1 class="cenit-display">Tres planes y <b>ninguno se encima</b></h1>
  <button class="cenit-boton">Reservar lugar</button>
</div>
```

- `data-theme`: `papel`, `noche`
- `data-combo`: `iris`, `medusa`, `selva`, `aqua`, `cobalto`, `grafito`

## En React

```bash
npm install github:KevAyala/cenit
```

```jsx
import { Escena, Boton } from 'cenit';
import 'cenit/cenit.css';
```

## Archivos

| Ruta | Qué es |
|---|---|
| `DESIGN.md` | Reglas de diseño para la IA |
| `skills/cenit/` | Skill completa, lista para instalar |
| `docs/componentes.md` | HTML de cada componente |
| `css/`, `js/`, `fonts/` | Estilos, componentes de React y tipografía |
| `tokens/` | Colores y medidas en JSON |
| `motivos/`, `iconos/` | Gráficos en SVG |
| `ejemplos/index.html` | Catálogo; se abre sin instalar nada |

## Licencia

[MIT](LICENSE). Sora: [OFL](fonts/OFL.txt). Fotos: [créditos](ejemplos/fotos/CREDITOS.md).
