---
version: "alpha"
name: Cenit
description: "Sistema de diseño editorial de papel, línea y disco. Una letra en dos pesos, geometría grande y seis combinaciones de color."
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

## Overview

Cenit es el punto más alto que alcanza el sol. El sistema parte de ahí: un disco, una línea y todo medido respecto a ellos. Se siente como un cartel impreso: papel gris con grano, tinta negra, figuras geométricas enormes y mucho aire.

Tiene dos volúmenes. En **voz alta** (portadas, separadores, campañas) la geometría organiza la pantalla y se sale por los bordes. En **voz baja** (navegación, formularios, tablas) quedan solo la línea de 1px, el peso de la letra y un disco pequeño.

1. **Dos pesos, una frase.** Sora 300 plantea y 600 remata: "Tres planes y **ninguno se encima**".
2. **Una combinación por proyecto.** Se elige al empezar y se respeta.
3. **Un protagonista por pantalla.** Un motivo, una foto o una cifra manda.
4. **Líneas, no sombras.** Siempre de 1px.
5. **La duda también se diseña.** Si el sistema no está seguro, muestra un aro vacío y le pregunta a una persona.

## Colors

**Papel** es el tema principal y **Noche** el alterno. `tinta` se usa para texto principal, líneas fuertes y botón primario; `tinta-2` para párrafos; `tenue` para notas; `linea` solo para separar.

Lo gráfico usa cinco papeles que cambian con la combinación:

- `frio`: el principal. Sirve como texto, serie de gráfica, botón y fondo completo.
- `medio`: relleno de apoyo. Nunca texto en Papel.
- `calido`: relleno claro de contraste. Nunca texto en Papel.
- `intenso`: el acento. Marca la selección. Como texto, solo desde 24px.
- `hondo`: el extremo oscuro.

| Combinación | Carácter | Para |
|---|---|---|
| `iris` | azul y brasa | la opción por defecto |
| `medusa` | violeta y rosa | cultura, música, moda |
| `selva` | verde y ocre | comida, naturaleza, viajes |
| `aqua` | aqua y coral | salud, servicios, bienestar |
| `cobalto` | cobalto y lima | tecnología, eventos |
| `grafito` | sin color | documentos sobrios, fotos fuertes |

Sobre `calido` y `medio` va tinta oscura. Sobre `frio`, `intenso` y `hondo`, texto claro. `verde`, `ambar` y `rojo` son estados: no cambian con la combinación y siempre llevan un texto que los nombre.

## Typography

**Sora** para todo (Google Fonts, licencia OFL). No hay segunda familia ni monoespaciada.

La jerarquía sale del peso y la escala: 300 abre, 600 remata (700 en portadas), 500 a 13px para fechas, unidades y fuentes. Las cifras tabulares van solo en columnas de tablas. Los estilos `deck-*` son para diapositivas de 1920 × 1080, donde nada baja de 24px.

Una hora, una cifra o un nombre a 200px o más funciona como imagen.

## Layout

El gráfico no acompaña: **organiza la pantalla**. Cinco jugadas:

1. **Sangrar.** La figura es más grande que el lienzo y se corta por los bordes.
2. **Inundar.** Una sección completa de color en lugar de una línea o un recuadro.
3. **Escalar.** Un dato enorme como imagen.
4. **Encajar.** La foto vive dentro de la figura: círculo, arco o celda.
5. **Convertir el dato en forma.** La gráfica ocupa la pantalla.

Alterna pantallas ruidosas y tranquilas: después de una escena de color viene papel con aire. El texto va en zonas planas, nunca cruzando dos colores. Márgenes de 56px en escritorio y 24px en móvil.

## Elevation & Depth

No hay sombras ni degradados. La profundidad sale de la superposición de figuras planas y del grano del papel, que va solo en Papel. El diálogo se separa del fondo con un velo.

## Shapes

Todo sale del círculo: disco, semidisco, arco, cuarto y anillos. Ocho motivos: anillos (la firma), eclipse, arcos, mosaico, ondas, órbitas, rejilla y pilares. Escoge uno por proyecto y repítelo.

Los botones son píldoras. Las secciones, tablas y campos no llevan caja: se arman con líneas. Íconos de línea de 1.5 en cuadrícula de 24, con puntas redondas.

## Motion & Micro-interaction

Los bloques suben 16px y aparecen en 600ms, escalonados cada 110ms, una sola vez. El disco de selección se asoma en 380ms. Con movimiento reducido no hay animación.

## Voice & Content Strategy

- Títulos que concluyen, no que anuncian.
- Botones con la acción completa: "Reservar lugar", no "Aceptar".
- Errores que dicen qué falta.
- Lenguaje natural y directo, sin emojis.

## Components

Toda la interfaz sale de dos gestos.

**Horizonte: dónde estás.** Una línea de 1px y un disco que apenas asoma sobre ella, del ancho exacto de la palabra activa. Mide de 11 a 14px de alto y **nunca toca el texto**. Usa `intenso`. Va en la barra, las pestañas, la paginación y la barra de app.

```css
.h{position:relative;display:inline-flex;align-items:center;overflow:hidden;min-height:56px;font-weight:300;color:var(--tinta-2)}
.h::after{content:"";position:absolute;left:0;right:0;bottom:0;height:11px;background:var(--intenso);
  clip-path:ellipse(57.7% 200% at 50% 200%);transform:translateY(101%);transition:transform 380ms cubic-bezier(.2,.8,.2,1)}
.h[aria-current],.h[aria-selected=true]{font-weight:600;color:var(--tinta)}
.h[aria-current]::after,.h[aria-selected=true]::after{transform:none}
```

**Fase: en qué estado va.** Un disco de 14px: lleno (resuelto), medio (en proceso o por revisar) o aro vacío (sin asignar). Va en estados, avisos, puntos, radio e interruptor.

- **Botón:** píldora de 48px. Uno solo `primario` o `color` por vista; los demás van en contorno o como texto subrayado.
- **Campo:** etiqueta de 13px en 600, texto de 22px en 300 y una línea de tinta abajo. Sin caja.
- **Tabla y lista:** línea de `tinta` al abrir y al cerrar, `linea` entre renglones. Números a la derecha.
- **Pestañas:** títulos grandes sobre una sola línea. De dos a cuatro.
- **Migas:** palabras unidas por líneas cortas de 1px.
- **Aviso:** un renglón entre dos líneas, con su fase, título en 600 y texto en 400.
- **Diálogo:** título grande en dos pesos y un cuarto de disco en la esquina que contiene el botón de cerrar.
- **Barras y progreso:** una línea que engrosa a 3px hasta el valor, con la cifra grande en 300.
- **Pilares:** la gráfica como paisaje, con columnas de punta redonda.
- **Tarjeta:** foto con su forma, fecha, título en 600 y una línea de texto. Sin borde ni fondo.
- **Pie de página:** inundado de color, con el nombre enorme cortado por el borde.

Las implementaciones listas están en `assets/css/cenit.css`, `references/componentes.md` y `assets/js/`.

## Do's and Don'ts

- Usa un solo acento por componente.
- Deja que el peso indique lo activo: 300 disponible, 600 activo.
- Haz las figuras grandes y córtalas por el borde.
- Si la foto informa, déjala natural. Si ambienta, elige un tratamiento y úsalo en todas.
- No uses sombras, degradados, bordes gruesos ni tarjetas con caja.
- No pongas píldoras o rellenos de color para marcar la navegación.
- No dejes que el disco de selección toque o corte la palabra.
- No mezcles combinaciones en un mismo proyecto.
- No pongas figuras pequeñas como adorno junto al texto.
- No uses solo el color para comunicar un estado.
