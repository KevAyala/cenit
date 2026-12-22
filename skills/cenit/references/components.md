# Cenit components in HTML

The exact HTML for every component. Works with `assets/css/cenit.css`, with no JavaScript, inside a container with the `cenit-hoja` class.

- State lives in attributes: `aria-current`, `aria-selected`, `aria-pressed`, `aria-checked`, `open`. Change them with your own code or use the React components.
- Repeat the text in `data-t` inside navigation: it reserves the width so nothing jumps when the text switches to 600.
- Link every `label` to its field with `for` and `id`, and every tab to its panel with `aria-controls`.
- The large graphics (motifs and scenes) are SVG files in `assets/motivos/`.
- Component, class and prop names are in Spanish. Use them exactly as written.
- In React, built-in screen reader labels such as "Cerrar" (close) and "Página" (page) are in Spanish.

## Graphics

### Fondo

A full block of color that adapts whatever sits inside it.
Text, buttons and lines switch on their own to stay readable. On `intenso`, use text of 24px or larger. Alternate color and paper to set a rhythm.

```html
<div style="display: grid; grid-template-columns: repeat(5, minmax(0px, 1fr)); gap: 12px; align-items: start;">
  <div class="cenit-fondo " data-fondo="frio" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">frio</span>
        <button type="button" class="cenit-boton cenit-boton-s">Button</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="medio" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">medio</span>
        <button type="button" class="cenit-boton cenit-boton-s">Button</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="calido" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">calido</span>
        <button type="button" class="cenit-boton cenit-boton-s">Button</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="intenso" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">intenso</span>
        <button type="button" class="cenit-boton cenit-boton-s">Button</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="hondo" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">hondo</span>
        <button type="button" class="cenit-boton cenit-boton-s">Button</button>
      </div>
    </div>
  </div>
</div>
```

## Actions

### Boton

Pill-shaped action: primary, color, outline, text and danger.
Only one `primario` or `color` per view. Comes in three sizes, with an icon on either side, a loading state and full width. The label names the action: "Book a seat", not "OK".

```html
<div style="display: grid; gap: 20px;">
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton">Book a seat</button>
    <button type="button" class="cenit-boton cenit-boton-color">Book a seat</button>
    <button type="button" class="cenit-boton cenit-boton-contorno">View details</button>
    <button type="button" class="cenit-boton cenit-boton-texto">Change date</button>
    <button type="button" class="cenit-boton cenit-boton-peligro"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"></path></svg>Delete</button>
  </div>
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton cenit-boton-s">Small</button>
    <button type="button" class="cenit-boton">Medium</button>
    <button type="button" class="cenit-boton cenit-boton-l">Large<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"></path></svg></button>
  </div>
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton cenit-boton-contorno"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path></svg>Download</button>
    <button type="button" aria-busy="true" disabled="" class="cenit-boton"><svg class="cenit-icono cenit-giro" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500a8.500 8.500 0 1 0 8.500 8.500"></path></svg>Saving</button>
    <button disabled="" type="button" class="cenit-boton">Sold out</button><span data-combo="medusa">
      <button type="button" class="cenit-boton cenit-boton-color">Medusa</button></span><span data-combo="selva">
      <button type="button" class="cenit-boton cenit-boton-color">Selva</button></span>
  </div>
</div>
```

### BotonIcono

Round button for familiar, repeated actions.
`texto` is required: it is what a screen reader announces and what shows on hover.

```html
<div class="cenit-fila" style="gap: 16px;">
  <button type="button" class="cenit-bi" aria-label="Save" title="Save"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Edit" title="Edit"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Download" title="Download"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Notifications on" title="Notifications on" aria-pressed="true"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="More options" title="More options"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h1v2h-1zM11.500 11h1v2h-1zM18 11h1v2h-1z"></path></svg></button>
</div>
```

### Segmento

Pick one of two to seven options, always visible.
For more options, use `Selector`.

```html
<div class="cenit-segmento" role="group" aria-label="Period">
  <button type="button" aria-pressed="true">Today</button>
  <button type="button" aria-pressed="false">Week</button>
  <button type="button" aria-pressed="false">Month</button>
</div>
```

## Forms

### Campo

You type on the line, with a visible label and a help note.
The error says what is missing. The placeholder is an example, not the label.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 32px; align-items: start;">
  <div class="cenit-campo">
    <label for="c-Nombredelevento">Event name</label><input placeholder="Outdoor cinema" id="c-Nombredelevento" aria-describedby="c-Nombredelevento-n"><span class="cenit-nota" id="c-Nombredelevento-n">60 characters max</span>
  </div>
  <div class="cenit-campo cenit-campo-error">
    <label for="c-Correo">Email</label><input id="c-Correo" aria-invalid="true" aria-describedby="c-Correo-n" value="hello@"><span class="cenit-nota" id="c-Correo-n">The email domain is missing</span>
  </div>
</div>
```

### AreaTexto

Multi-line input.
The help note says how much to write.

```html
<div class="cenit-campo">
  <label>Description</label><textarea placeholder="What is happening, where and for whom"></textarea><span class="cenit-nota">Two or three lines are enough</span>
</div>
```

### Selector

Native dropdown list.
Use it from five options up; with fewer, use `Segmento` or `Opcion`.

```html
<div style="max-width: 360px;">
  <div class="cenit-campo">
    <label>City</label>
    <div class="cenit-select"><select><option>Guadalajara</option><option>Rio de Janeiro</option><option>Mexico City</option></select><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
    </div>
  </div>
</div>
```

### Opcion

Checkbox or radio button with its text.
Checkbox to pick several, radio to pick one. The whole row is clickable.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;">
  <div style="display: grid; gap: 10px;">
    <label class="cenit-opcion"><input type="checkbox" checked="">Free entry</label>
    <label class="cenit-opcion"><input type="checkbox">Outdoors</label>
  </div>
  <div style="display: grid; gap: 10px;">
    <label class="cenit-opcion"><input type="radio" name="q" checked="">Every day</label>
    <label class="cenit-opcion"><input type="radio" name="q">Weekends only</label>
  </div>
</div>
```

### Interruptor

Turns something on or off right away.
If the change has to be saved afterwards, use a checkbox.

```html
<div style="display: grid; max-width: 420px;">
  <div class="cenit-interruptor"><span>Remind me the day before</span>
    <button type="button" role="switch" aria-checked="true"></button>
  </div>
  <div class="cenit-interruptor"><span>Show sold-out events</span>
    <button type="button" role="switch" aria-checked="false"></button>
  </div>
</div>
```

### Deslizador

An approximate value within a range. The handle is a half disc that travels along the line.
The number is always shown large. If the exact value matters, use a field.

```html
<div style="max-width: 420px;">
  <label class="cenit-desliza"><span class="cenit-medida">Maximum distance<b>12<small>km</small></b></span><input min="1" max="40" type="range" value="12" style="--p: calc(16px + (100% - 32px)*0.28205128205128205);"></label>
</div>
```

## Navigation

### Navegacion

Top bar with brand, links and one action.
Up to five links. On the current page the text gains weight and a disc rises over the line, as wide as the word.

```html
<nav class="cenit-nav" aria-label="Main"><strong>Ronda</strong><a class="cenit-h" href="#" aria-current="page"><span data-t="Events">Events</span></a><a class="cenit-h" href="#"><span data-t="Venues">Venues</span></a><a class="cenit-h" href="#"><span data-t="Magazine">Magazine</span></a>
  <button type="button" class="cenit-boton cenit-boton-s">Post an event</button>
</nav>
```

### Pestanas

Splits content of the same level using large titles on a single line.
Two to four, with one- or two-word names. Works with the arrow keys. Do not use it for ordered steps.

```html
<div>
  <div class="cenit-tabs" role="tablist">
    <button class="cenit-h" type="button" role="tab" aria-selected="true" tabindex="0"><span data-t="Details">Details</span></button>
    <button class="cenit-h" type="button" role="tab" aria-selected="false" tabindex="-1"><span data-t="Venue">Venue</span></button>
    <button class="cenit-h" type="button" role="tab" aria-selected="false" tabindex="-1"><span data-t="Reviews">Reviews</span></button>
  </div>
  <div role="tabpanel" class="cenit-tabs-p"><p class="cenit-texto">Outdoor screening. <b>Bring something to sit on.</b></p>
  </div>
</div>
```

### Migas

The path as a stroke: each level joins the next with a line, and the last one is set in 600.
Only from the third level of depth onwards.

```html
<nav class="cenit-migas" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Home</a>
    </li>
    <li><a href="#">Events</a>
    </li>
    <li aria-current="page">Outdoor cinema</li>
  </ol>
</nav>
```

### Paginacion

Numbers on the line; a low disc marks the current one.
With more than seven pages it shortens itself with an ellipsis.

```html
<div style="display: grid; gap: 24px;">
  <nav class="cenit-pag" aria-label="Pages">
    <button type="button" class="lado" aria-label="Previous"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
    <button type="button" class="cenit-h" aria-label="Page 1"><span data-t="1">1</span></button>
    <button type="button" class="cenit-h" aria-label="Page 2" aria-current="page"><span data-t="2">2</span></button>
    <button type="button" class="cenit-h" aria-label="Page 3"><span data-t="3">3</span></button>
    <button type="button" class="cenit-h" aria-label="Page 4"><span data-t="4">4</span></button>
    <button type="button" class="cenit-h" aria-label="Page 5"><span data-t="5">5</span></button>
    <button type="button" class="lado" aria-label="Next"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
  </nav>
  <nav class="cenit-pag" aria-label="Pages">
    <button type="button" class="lado" aria-label="Previous"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
    <button type="button" class="cenit-h" aria-label="Page 1"><span data-t="1">1</span></button><span aria-hidden="true">…</span>
    <button type="button" class="cenit-h" aria-label="Page 11"><span data-t="11">11</span></button>
    <button type="button" class="cenit-h" aria-label="Page 12" aria-current="page"><span data-t="12">12</span></button>
    <button type="button" class="cenit-h" aria-label="Page 13"><span data-t="13">13</span></button><span aria-hidden="true">…</span>
    <button type="button" class="cenit-h" aria-label="Page 24"><span data-t="24">24</span></button>
    <button type="button" class="lado" aria-label="Next"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
  </nav>
</div>
```

### BarraApp

Main navigation for a mobile app. The disc rises from the edge of the screen.
Three to five sections with short names. Sits against the bottom edge.

```html
<div style="max-width: 420px;">
  <nav class="cenit-app" aria-label="Sections">
    <button type="button" class="cenit-h" aria-current="page"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4"></path></svg><span data-t="Events">Events</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20"></path></svg><span data-t="Search">Search</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z"></path></svg><span data-t="Mine">Mine</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500"></path></svg><span data-t="Profile">Profile</span></button>
  </nav>
</div>
```

### PieDePagina

Page footer in full color, with a huge brand name cropped by the edge.
Two or three groups. Works best with names of 4 to 10 letters.

```html
<footer>
  <div class="cenit-fondo " data-fondo="frio">
    <div class="cenit-fondo-i">
      <div class="cenit-pie">
        <div class="cenit-pie-a">
          <nav aria-label="Explore">
            <h3>Explore</h3><a href="#">Events</a><a href="#">Venues</a><a href="#">Magazine</a>
          </nav>
          <nav aria-label="Help">
            <h3>Help</h3><a href="#">Contact</a><a href="#">Privacy</a>
          </nav><span class="cenit-nota">Guadalajara, 2027</span>
        </div>
        <div class="cenit-pie-m" style="--l: 5;">Ronda</div>
      </div>
    </div>
  </div>
</footer>
```

## Content

### Titulo

Opens each section with an ink line and two weights in the same sentence.
The light part sets up and the bold part lands it. The kicker numbers or locates.

```html
<div class="cenit-titulo"><p class="cenit-kicker">01 · This weekend</p>
  <h2 class="cenit-titulo-t">Three plans and <b>no overlaps</b></h2>
</div>
```

### Tarjeta

Summary of something you can open.
Image and text are enough, with no frame. `caja` adds a thin line when it sits on another surface.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 28px; align-items: start;"><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="What the photo shows">
      </div></figure><span class="cenit-nota">Sat 11:00</span>
    <h3>Coffee workshop</h3><p class="cenit-cifra-t">Learn to roast at home.</p></a><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="What the photo shows">
      </div></figure><span class="cenit-nota">Sat 20:00</span>
    <h3>Outdoor cinema</h3><p class="cenit-cifra-t">Science fiction on the big screen.</p></a><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="What the photo shows">
      </div></figure><span class="cenit-nota">Sun 10:00</span>
    <h3>Adopt in the park</h3><p class="cenit-cifra-t">Meet the one who will choose you.</p></a>
</div>
```

### Columna

A block that hangs from a line, with a half disc in the color of the idea.
Two to four columns.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 40px; align-items: start;">
  <div class="cenit-columna" style="--_t: var(--frio);">
    <h3>Discover</h3><p class="cenit-texto">See what is on near you, by day and time.</p>
  </div>
  <div class="cenit-columna" style="--_t: var(--intenso);">
    <h3>Book</h3><p class="cenit-texto">Save your seat without queuing.</p>
  </div>
  <div class="cenit-columna" style="--_t: var(--tinta);">
    <h3>Share</h3><p class="cenit-texto">Send the whole plan to your friends.</p>
  </div>
</div>
```

### Insignia

A short fact attached to another element.
One or two words. It is not a button.

```html
<div class="cenit-fila" style="gap: 16px;"><span class="cenit-insignia">Free</span><span class="cenit-insignia cenit-insignia-llena">New</span><span class="cenit-insignia cenit-insignia-linea"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 14px; height: 14px;"><path d="M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2"></path></svg>2 h</span><span class="cenit-insignia"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 14px; height: 14px;"><path d="M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Downtown</span>
</div>
```

### Etiqueta

Color dot, number, name and detail.
Good for steps and legends.

```html
<div style="display: flex; flex-wrap: wrap; gap: 12px;"><span class="cenit-etiqueta"><i style="background: var(--frio);"></i><strong><em>1</em>Explore</strong><span class="cenit-nota">week 1</span></span><span class="cenit-etiqueta"><i style="background: var(--medio);"></i><strong><em>2</em>Define</strong><span class="cenit-nota">week 2</span></span><span class="cenit-etiqueta"><i style="background: var(--calido);"></i><strong><em>3</em>Design</strong><span class="cenit-nota">weeks 3 and 4</span></span><span class="cenit-etiqueta"><i style="background: var(--hondo);"></i><strong><em>4</em>Test</strong><span class="cenit-nota">week 5</span></span>
</div>
```

### Acordeon

Questions that open one by one.
The title makes sense without opening it.

```html
<div class="cenit-acordeon">
  <details open="">
    <summary>Can I cancel my seat?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">Yes, up to two hours before. The seat goes to someone else.</p>
  </details>
  <details>
    <summary>Are pets allowed?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">It depends on the venue. Check the details of each event.</p>
  </details>
  <details>
    <summary>How do I post an event?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">Create an account and fill in the form.</p>
  </details>
</div>
```

### Cita

A sentence that deserves space.
One per page, with a real author.

```html
<blockquote class="cenit-cita"><p>You do not look for a good plan, <b>you find it.</b></p><span class="cenit-nota">Sample text</span></blockquote>
```

## Data

### Cifra

A large number with one line that explains it.
Four per view at most, always with unit and context.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 40px; align-items: start;">
  <div class="cenit-cifra"><p class="cenit-cifra-n t-frio">128</p><p class="cenit-cifra-t">events this month</p>
  </div>
  <div class="cenit-cifra"><p class="cenit-cifra-n t-intenso">86%</p><p class="cenit-cifra-t">of seats taken</p>
  </div>
  <div class="cenit-cifra"><p class="cenit-cifra-n t-tinta">4.7</p><p class="cenit-cifra-t">average rating</p>
  </div>
</div>
```

### Barras

Compares two to seven values.
The lead value goes in `frio` and the rest in `medio` or `gris`. The value is always written out.

```html
<div class="cenit-barras">
  <div class="cenit-barra"><span>Music</span>
    <div style="width: 72%; background: var(--frio);">
    </div><b>72%</b>
  </div>
  <div class="cenit-barra"><span>Cinema</span>
    <div style="width: 54%; background: var(--medio);">
    </div><b>54%</b>
  </div>
  <div class="cenit-barra"><span>Workshops</span>
    <div style="width: 31%; background: var(--gris);">
    </div><b>31%</b>
  </div>
</div>
```

### Pilares

Column chart that fills the space and runs off the bottom edge.
Three to eight values. The most important goes in `intenso`. Give it at least 300px of height.

```html
<div style="height: 344px; margin-bottom: -28px;">
  <div class="cenit-pilares" role="img" aria-label="Events per day: Mon 6, Tue 9, Wed 12, Thu 18, Fri 27, Sat 34, Sun 22">
    <div style="height: 17.6471%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>6</b><span>Mon</span>
    </div>
    <div style="height: 26.4706%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>9</b><span>Tue</span>
    </div>
    <div style="height: 35.2941%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>12</b><span>Wed</span>
    </div>
    <div style="height: 52.9412%; min-height: 96px; background: var(--calido); color: rgb(22, 24, 27);"><b>18</b><span>Thu</span>
    </div>
    <div style="height: 79.4118%; min-height: 96px; background: var(--calido); color: rgb(22, 24, 27);"><b>27</b><span>Fri</span>
    </div>
    <div style="height: 100%; min-height: 96px; background: var(--intenso); color: var(--sobre-color);"><b>34</b><span>Sat</span>
    </div>
    <div style="height: 64.7059%; min-height: 96px; background: var(--frio); color: var(--sobre-color);"><b>22</b><span>Sun</span>
    </div>
  </div>
</div>
```

### Linea

Change over time, with one to three series.
The main one in `frio` and the comparison in `gris`. Each series carries its name and last value at the end of the line, with no separate legend.

```html
<div style="max-width: 640px;">
  <div class="cenit-linea"><svg viewBox="0 0 640 250" role="img" aria-label="Sample attendance by month, this year against last year"><line x1="0" x2="640" y1="216" y2="216" style="stroke: var(--tinta); stroke-width: 1;"></line><g><line x1="564" x2="564" y1="20" y2="216" style="stroke: var(--frio); stroke-width: 1;"></line><polyline points="0,130.7826086956522 112.8,105.21739130434783 225.6,111.6086956521739 338.4,71.13043478260872 451.2,58.34782608695653 564,20" style="fill: none; stroke: var(--frio); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round;"></polyline><circle cx="564" cy="20" r="6" style="fill: var(--frio);"></circle><text x="580" y="24" style="fill: var(--tinta); font: 600 22px var(--font-sans); letter-spacing: -0.03em;">92</text><text x="580" y="41" style="fill: var(--tenue); font: 500 12px var(--font-sans);">2027</text></g><g><polyline points="0,141.43478260869563 112.8,135.04347826086956 225.6,122.26086956521739 338.4,120.13043478260869 451.2,105.21739130434783 564,98.82608695652173" style="fill: none; stroke: var(--gris); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round;"></polyline><circle cx="564" cy="98.82608695652173" r="3.5" style="fill: var(--gris);"></circle><text x="580" y="102.82608695652173" style="fill: var(--tenue); font: 400 15px var(--font-sans); letter-spacing: -0.03em;">55</text><text x="580" y="119.82608695652173" style="fill: var(--tenue); font: 500 12px var(--font-sans);">2026</text></g><text x="0" y="240" text-anchor="start" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Jan</text><text x="112.8" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Feb</text><text x="225.6" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Mar</text><text x="338.4" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Apr</text><text x="451.2" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">May</text><text x="564" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Jun</text></svg>
  </div>
</div>
```

### Puntos

Counts units one by one. Filled means taken; a ring means available.
Works up to about 200. State what each dot is worth.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px;">
  <div class="cenit-puntos" style="--_t: var(--frio);">
    <div class="cenit-puntos-n"><b>46</b><span class="cenit-nota">seats booked</span>
    </div>
    <div class="cenit-puntos-g" aria-hidden="true"><i></i><i></i><i></i><!-- one per unit -->
    </div>
  </div>
  <div class="cenit-puntos" style="--_t: var(--gris);">
    <div class="cenit-puntos-n"><b>18</b><span class="cenit-nota">seats available</span>
    </div>
    <div class="cenit-puntos-g" aria-hidden="true"><i class="aro"></i><i class="aro"></i><i class="aro"></i><!-- one per unit -->
    </div>
  </div>
</div>
```

### Progreso

Progress of a task, with a percentage.
If you do not know how much is left, use `Carga`.

```html
<div style="max-width: 420px;">
  <div class="cenit-progreso"><span class="cenit-medida">Uploading photos<b>64<small>%</small></b></span>
    <div role="progressbar" aria-label="Uploading photos" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100"><i style="width: 64%;"></i>
    </div>
  </div>
</div>
```

### Tabla

Rows to compare.
Text on the left, numbers on the right. The first column identifies the row.

```html
<table class="cenit-tabla"><caption class="cenit-oculto">Sample events</caption>
  <thead>
    <tr><th scope="col">Event</th><th scope="col">Venue</th><th scope="col" class="n">Bookings</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Outdoor cinema</td><td>Patio Norte</td><td class="n">46</td>
    </tr>
    <tr><td>Coffee workshop</td><td>Casa Barro</td><td class="n">12</td>
    </tr>
    <tr><td>Rooftop jazz</td><td>Terraza Luz</td><td class="n">80</td>
    </tr>
  </tbody>
</table>
```

## Feedback

### Estado

Says what to do, not just what happened.
The phase of the disc shows the level: full (all good or act now), half (review) and empty ring (unsure). **Unsure** assigns no color and hands the decision to a person. Never remove the label.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;">
  <section class="cenit-estado">
    <div class="cenit-estado-c"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--rojo); stroke: var(--rojo); stroke-width: 1.2;"></circle></svg>Act soon</div>
    <h3>Your event <b>needs a venue</b></h3><p class="cenit-texto">It cannot be posted without an address.</p>
    <button type="button" class="cenit-boton">Add address</button>
  </section>
  <section class="cenit-estado">
    <div class="cenit-estado-c"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: none; stroke: var(--tinta); stroke-width: 1.2;"></circle></svg>A person will review it</div>
    <h3>The assistant <b>is not sure</b></h3><p class="cenit-texto">It found two events with the same name. You choose which one.</p>
    <button type="button" class="cenit-boton cenit-boton-contorno">See both</button>
  </section>
</div>
```

### Aviso

Short message that can be dismissed.
A line and the phase of the disc, with no color box. First what happened, then what to do.

```html
<div style="display: grid; border-top: 1px solid var(--tinta);">
  <div class="cenit-aviso" role="status"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--verde); stroke: var(--verde); stroke-width: 1.2;"></circle></svg>
    <div><b>Seat booked.</b>See you on Saturday at 20:00.</div>
    <button type="button" aria-label="Dismiss message"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
  <div class="cenit-aviso" role="status"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: none; stroke: var(--ambar); stroke-width: 1.2;"></circle><path d="M7 .6A6.4 6.4 0 0 1 7 13.4Z" style="fill: var(--ambar);"></path></svg>
    <div><b>3 seats left.</b>Book soon if you are a group.</div>
    <button type="button" aria-label="Dismiss message"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
  <div class="cenit-aviso" role="alert"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--rojo); stroke: var(--rojo); stroke-width: 1.2;"></circle></svg>
    <div><b>Not saved.</b>Check your connection and try again.</div>
    <button type="button" aria-label="Dismiss message"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
</div>
```

### Dialogo

Interrupts to confirm something that cannot be undone.
The quarter disc in the corner is the close button. Buttons state the full action.

```html
<dialog class="cenit-dialogo cenit-dialogo-fijo" open="" style="--_t: var(--calido); --_x: #16181b;">
  <h2>Cancel <b>your seat?</b></h2><p class="cenit-texto">We will give it to the next person on the list.</p>
  <div class="cenit-fila">
    <button type="button" class="cenit-boton cenit-boton-peligro">Cancel seat</button>
    <button type="button" class="cenit-boton cenit-boton-texto">Keep it</button>
  </div>
  <button type="button" class="cenit-dialogo-x" aria-label="Close"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 24px; height: 24px;"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
</dialog>
```

### Carga

Reserved space while content arrives.
Same size as what is about to appear.

```html
<div style="max-width: 420px;">
  <div class="cenit-carga" role="status"><span class="cenit-oculto">Loading</span><i style="width: 100%;"></i><i style="width: 92%;"></i><i style="width: 64%;"></i>
  </div>
</div>
```

### Vacio

A screen with no content yet.
Explains what will be there and offers the first step.

```html
<div class="cenit-vacio"><!-- graphic or photo -->
  <div style="display: grid; gap: 12px; justify-items: start;">
    <h3>You have no <b>saved plans yet</b></h3><p class="cenit-texto">Save an event and it will show up here.</p>
    <button type="button" class="cenit-boton cenit-boton-s">See events</button>
  </div>
</div>
```
