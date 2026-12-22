---
name: cenit
description: "Diseña páginas, apps, componentes, carteles y presentaciones con el sistema de diseño Cenit: papel, línea de 1px, geometría grande y Sora en dos pesos. Úsala cuando pidan el estilo Cenit o un diseño editorial y geométrico con este sistema. Use when building UI, landing pages, apps, posters or slides in the Cenit design system."
license: MIT
metadata:
  author: Kev Ayala
  version: "1.0.0"
---

# Cenit

Un disco, una línea y todo medido respecto a ellos.

## Cómo trabajar

1. Lee `references/DESIGN.md`. Ahí están las reglas y sus porqués.
2. Elige **una** combinación (`iris`, `medusa`, `selva`, `aqua`, `cobalto`, `grafito`) y **un** motivo. Si no te dijeron cuál, escoge según el tema y dilo en una línea.
3. Decide el protagonista de cada pantalla antes de escribir código: una figura, una foto o una cifra.
4. Copia `assets/css/cenit.css` y `assets/fonts/` al proyecto sin cambiar su posición relativa. Si el resultado debe ser un solo archivo, incrusta el CSS y carga Sora desde Google Fonts.
5. Toma el HTML de cada componente de `references/componentes.md`. No inventes uno nuevo si ya existe.
6. Revisa la lista del final.

## Base

```html
<html lang="es" data-theme="papel">
<link rel="stylesheet" href="css/cenit.css">
<body style="margin:0">
  <div class="cenit-hoja" data-combo="iris"> … </div>
</body>
```

- `data-theme`: `papel` o `noche`. `data-combo` puede ir en cualquier contenedor.
- Usa siempre las variables (`var(--tinta)`, `var(--frio)`, `var(--esp-24)`), nunca valores sueltos.
- En React, usa `assets/js/cenit.mjs`; las props están en `assets/js/cenit.d.ts`.

## Clases que más vas a usar

| Clase | Qué hace |
|---|---|
| `cenit-hoja` | papel con grano; contenedor obligatorio |
| `cenit-display`, `cenit-xl` | título de portada; `<b>` para el remate |
| `cenit-titulo` con `cenit-titulo-t` adentro | título de sección con línea arriba; `<b>` para el remate |
| `cenit-texto`, `cenit-nota`, `cenit-kicker` | párrafo, nota y línea corta |
| `cenit-numeral` | cifra usada como imagen |
| `cenit-fondo` + `data-fondo="frio"` | sección inundada de color; adapta lo que lleva dentro |
| `cenit-h` | disco de selección (con `aria-current` o `aria-selected`) |
| `cenit-boton`, `-color`, `-contorno`, `-texto`, `-peligro`, `-s` | botones |

## Figuras

`assets/motivos/` tiene los motivos y las escenas en SVG. Pégalos **dentro** del HTML para que tomen los colores de la combinación; con `<img>` se quedan en azul y brasa. Agrándalos hasta que se corten por el borde. `assets/iconos/` tiene los íconos, que usan `currentColor`.

## Antes de entregar

- [ ] Una combinación y un motivo en todo el proyecto.
- [ ] Cada pantalla tiene un protagonista claro.
- [ ] Los títulos usan 300 y 600 en la misma frase.
- [ ] No hay sombras, degradados, cajas ni bordes de más de 1px.
- [ ] El disco de selección no toca el texto.
- [ ] El texto no cruza dos colores y cumple contraste.
- [ ] Los estados llevan texto, no solo color.
- [ ] Se ve bien a 390px de ancho y se maneja con teclado.
