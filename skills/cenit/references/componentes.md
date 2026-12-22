# Componentes de Cenit en HTML

HTML exacto de cada componente. Funciona con `assets/css/cenit.css`, sin JavaScript, dentro de un contenedor con la clase `cenit-hoja`.

- Los estados van en atributos: `aria-current`, `aria-selected`, `aria-pressed`, `aria-checked`, `open`. Cámbialos con tu propio código o usa los componentes de React.
- Repite el texto en `data-t` dentro de la navegación: reserva el ancho para que no brinque al pasar a 600.
- Asocia cada `label` con su campo con `for` e `id`, y cada pestaña con su panel con `aria-controls`.
- Las figuras grandes (motivos y escenas) están como SVG en `assets/motivos/`.

## Gráficos

### Fondo

Superficie completa de color que adapta lo que tiene dentro.
Textos, botones y líneas cambian solos para leerse bien. En `intenso` usa textos de 24px o más. Alterna color y papel para dar ritmo.

```html
<div style="display: grid; grid-template-columns: repeat(5, minmax(0px, 1fr)); gap: 12px; align-items: start;">
  <div class="cenit-fondo " data-fondo="frio" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">frio</span>
        <button type="button" class="cenit-boton cenit-boton-s">Botón</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="medio" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">medio</span>
        <button type="button" class="cenit-boton cenit-boton-s">Botón</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="calido" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">calido</span>
        <button type="button" class="cenit-boton cenit-boton-s">Botón</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="intenso" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">intenso</span>
        <button type="button" class="cenit-boton cenit-boton-s">Botón</button>
      </div>
    </div>
  </div>
  <div class="cenit-fondo " data-fondo="hondo" style="height: 164px;">
    <div class="cenit-fondo-i">
      <div style="padding: 16px; display: grid; height: 100%; align-content: space-between; justify-items: start;"><span class="cenit-nota">hondo</span>
        <button type="button" class="cenit-boton cenit-boton-s">Botón</button>
      </div>
    </div>
  </div>
</div>
```

## Acciones

### Boton

Acción en píldora: primario, color, contorno, texto y peligro.
Un solo `primario` o `color` por vista. Tiene tres tamaños, ícono a cualquier lado, estado de carga y ancho completo. El texto dice la acción: "Reservar lugar", no "Aceptar".

```html
<div style="display: grid; gap: 20px;">
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton">Reservar lugar</button>
    <button type="button" class="cenit-boton cenit-boton-color">Reservar lugar</button>
    <button type="button" class="cenit-boton cenit-boton-contorno">Ver detalles</button>
    <button type="button" class="cenit-boton cenit-boton-texto">Cambiar fecha</button>
    <button type="button" class="cenit-boton cenit-boton-peligro"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"></path></svg>Eliminar</button>
  </div>
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton cenit-boton-s">Chico</button>
    <button type="button" class="cenit-boton">Normal</button>
    <button type="button" class="cenit-boton cenit-boton-l">Grande<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"></path></svg></button>
  </div>
  <div class="cenit-fila" style="gap: 16px;">
    <button type="button" class="cenit-boton cenit-boton-contorno"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path></svg>Descargar</button>
    <button type="button" aria-busy="true" disabled="" class="cenit-boton"><svg class="cenit-icono cenit-giro" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500a8.500 8.500 0 1 0 8.500 8.500"></path></svg>Guardando</button>
    <button disabled="" type="button" class="cenit-boton">Sin cupo</button><span data-combo="medusa">
      <button type="button" class="cenit-boton cenit-boton-color">Medusa</button></span><span data-combo="selva">
      <button type="button" class="cenit-boton cenit-boton-color">Selva</button></span>
  </div>
</div>
```

### BotonIcono

Botón redondo para acciones conocidas y repetidas.
`texto` es obligatorio: es lo que oye un lector de pantalla y lo que aparece al pasar el cursor.

```html
<div class="cenit-fila" style="gap: 16px;">
  <button type="button" class="cenit-bi" aria-label="Guardar" title="Guardar"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Editar" title="Editar"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Descargar" title="Descargar"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Avisos activados" title="Avisos activados" aria-pressed="true"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"></path></svg></button>
  <button type="button" class="cenit-bi" aria-label="Más opciones" title="Más opciones"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h1v2h-1zM11.500 11h1v2h-1zM18 11h1v2h-1z"></path></svg></button>
</div>
```

### Segmento

Elige una opción entre dos y siete, siempre a la vista.
Para más opciones usa `Selector`.

```html
<div class="cenit-segmento" role="group" aria-label="Periodo">
  <button type="button" aria-pressed="true">Hoy</button>
  <button type="button" aria-pressed="false">Semana</button>
  <button type="button" aria-pressed="false">Mes</button>
</div>
```

## Formularios

### Campo

Se escribe sobre la línea, con etiqueta visible y nota de ayuda.
El error explica qué falta. El placeholder es un ejemplo, no la etiqueta.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 32px; align-items: start;">
  <div class="cenit-campo">
    <label for="c-Nombredelevento">Nombre del evento</label><input placeholder="Cine al aire libre" id="c-Nombredelevento" aria-describedby="c-Nombredelevento-n"><span class="cenit-nota" id="c-Nombredelevento-n">Máximo 60 letras</span>
  </div>
  <div class="cenit-campo cenit-campo-error">
    <label for="c-Correo">Correo</label><input id="c-Correo" aria-invalid="true" aria-describedby="c-Correo-n" value="hola@"><span class="cenit-nota" id="c-Correo-n">Falta el dominio del correo</span>
  </div>
</div>
```

### AreaTexto

Entrada de varias líneas.
La ayuda dice cuánto escribir.

```html
<div class="cenit-campo">
  <label>Descripción</label><textarea placeholder="Qué va a pasar, dónde y para quién"></textarea><span class="cenit-nota">Dos o tres líneas bastan</span>
</div>
```

### Selector

Lista desplegable nativa.
Úsala desde cinco opciones; con menos, `Segmento` u `Opcion`.

```html
<div style="max-width: 360px;">
  <div class="cenit-campo">
    <label>Ciudad</label>
    <div class="cenit-select"><select><option>Guadalajara</option><option>Río de Janeiro</option><option>Ciudad de México</option></select><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
    </div>
  </div>
</div>
```

### Opcion

Casilla o botón de radio con su texto.
Casilla para elegir varias, radio para elegir una. Todo el renglón se puede tocar.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;">
  <div style="display: grid; gap: 10px;">
    <label class="cenit-opcion"><input type="checkbox" checked="">Entrada libre</label>
    <label class="cenit-opcion"><input type="checkbox">Al aire libre</label>
  </div>
  <div style="display: grid; gap: 10px;">
    <label class="cenit-opcion"><input type="radio" name="q" checked="">Todos los días</label>
    <label class="cenit-opcion"><input type="radio" name="q">Solo fin de semana</label>
  </div>
</div>
```

### Interruptor

Enciende o apaga algo al instante.
Si hay que guardar después, usa una casilla.

```html
<div style="display: grid; max-width: 420px;">
  <div class="cenit-interruptor"><span>Avisarme un día antes</span>
    <button type="button" role="switch" aria-checked="true"></button>
  </div>
  <div class="cenit-interruptor"><span>Mostrar eventos llenos</span>
    <button type="button" role="switch" aria-checked="false"></button>
  </div>
</div>
```

### Deslizador

Valor aproximado dentro de un rango. El control es medio disco que recorre la línea.
El número siempre se ve en grande. Si importa el valor exacto, usa un campo.

```html
<div style="max-width: 420px;">
  <label class="cenit-desliza"><span class="cenit-medida">Distancia máxima<b>12<small>km</small></b></span><input min="1" max="40" type="range" value="12" style="--p: calc(16px + (100% - 32px)*0.28205128205128205);"></label>
</div>
```

## Navegación

### Navegacion

Barra superior con marca, enlaces y una acción.
Hasta cinco enlaces. En la página actual el texto gana peso y un disco asoma sobre la línea, del ancho de la palabra.

```html
<nav class="cenit-nav" aria-label="Principal"><strong>Ronda</strong><a class="cenit-h" href="#" aria-current="page"><span data-t="Agenda">Agenda</span></a><a class="cenit-h" href="#"><span data-t="Lugares">Lugares</span></a><a class="cenit-h" href="#"><span data-t="Revista">Revista</span></a>
  <button type="button" class="cenit-boton cenit-boton-s">Publicar evento</button>
</nav>
```

### Pestanas

Divide contenido del mismo nivel con títulos grandes sobre una sola línea.
De dos a cuatro, con nombres de una o dos palabras. Se maneja con flechas del teclado. No la uses para pasos en orden.

```html
<div>
  <div class="cenit-tabs" role="tablist">
    <button class="cenit-h" type="button" role="tab" aria-selected="true" tabindex="0"><span data-t="Detalles">Detalles</span></button>
    <button class="cenit-h" type="button" role="tab" aria-selected="false" tabindex="-1"><span data-t="Lugar">Lugar</span></button>
    <button class="cenit-h" type="button" role="tab" aria-selected="false" tabindex="-1"><span data-t="Reseñas">Reseñas</span></button>
  </div>
  <div role="tabpanel" class="cenit-tabs-p"><p class="cenit-texto">Función al aire libre. <b>Lleva algo para sentarte.</b></p>
  </div>
</div>
```

### Migas

La ruta como un trazo: cada nivel se une al siguiente con una línea y el último va en 600.
Solo desde el tercer nivel de profundidad.

```html
<nav class="cenit-migas" aria-label="Ruta">
  <ol>
    <li><a href="#">Inicio</a>
    </li>
    <li><a href="#">Agenda</a>
    </li>
    <li aria-current="page">Cine al aire libre</li>
  </ol>
</nav>
```

### Paginacion

Números sobre la línea; un disco bajo marca el actual.
Con más de siete páginas se resume sola con puntos suspensivos.

```html
<div style="display: grid; gap: 24px;">
  <nav class="cenit-pag" aria-label="Páginas">
    <button type="button" class="lado" aria-label="Anterior"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
    <button type="button" class="cenit-h" aria-label="Página 1"><span data-t="1">1</span></button>
    <button type="button" class="cenit-h" aria-label="Página 2" aria-current="page"><span data-t="2">2</span></button>
    <button type="button" class="cenit-h" aria-label="Página 3"><span data-t="3">3</span></button>
    <button type="button" class="cenit-h" aria-label="Página 4"><span data-t="4">4</span></button>
    <button type="button" class="cenit-h" aria-label="Página 5"><span data-t="5">5</span></button>
    <button type="button" class="lado" aria-label="Siguiente"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
  </nav>
  <nav class="cenit-pag" aria-label="Páginas">
    <button type="button" class="lado" aria-label="Anterior"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
    <button type="button" class="cenit-h" aria-label="Página 1"><span data-t="1">1</span></button><span aria-hidden="true">…</span>
    <button type="button" class="cenit-h" aria-label="Página 11"><span data-t="11">11</span></button>
    <button type="button" class="cenit-h" aria-label="Página 12" aria-current="page"><span data-t="12">12</span></button>
    <button type="button" class="cenit-h" aria-label="Página 13"><span data-t="13">13</span></button><span aria-hidden="true">…</span>
    <button type="button" class="cenit-h" aria-label="Página 24"><span data-t="24">24</span></button>
    <button type="button" class="lado" aria-label="Siguiente"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
  </nav>
</div>
```

### BarraApp

Navegación principal de una app móvil. El disco asoma desde el borde de la pantalla.
De tres a cinco secciones, con nombres cortos. Va pegada al borde inferior.

```html
<div style="max-width: 420px;">
  <nav class="cenit-app" aria-label="Secciones">
    <button type="button" class="cenit-h" aria-current="page"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4"></path></svg><span data-t="Agenda">Agenda</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20"></path></svg><span data-t="Buscar">Buscar</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z"></path></svg><span data-t="Míos">Míos</span></button>
    <button type="button" class="cenit-h"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500"></path></svg><span data-t="Perfil">Perfil</span></button>
  </nav>
</div>
```

### PieDePagina

Cierre de página a todo color, con la marca enorme cortada por el borde.
Dos o tres grupos. Funciona mejor con marcas de 4 a 10 letras.

```html
<footer>
  <div class="cenit-fondo " data-fondo="frio">
    <div class="cenit-fondo-i">
      <div class="cenit-pie">
        <div class="cenit-pie-a">
          <nav aria-label="Explorar">
            <h3>Explorar</h3><a href="#">Agenda</a><a href="#">Lugares</a><a href="#">Revista</a>
          </nav>
          <nav aria-label="Ayuda">
            <h3>Ayuda</h3><a href="#">Contacto</a><a href="#">Privacidad</a>
          </nav><span class="cenit-nota">Guadalajara, 2027</span>
        </div>
        <div class="cenit-pie-m" style="--l: 5;">Ronda</div>
      </div>
    </div>
  </div>
</footer>
```

## Contenido

### Titulo

Abre cada sección con una línea de tinta y dos pesos en la misma frase.
La parte ligera plantea y la fuerte remata. El kicker numera o ubica.

```html
<div class="cenit-titulo"><p class="cenit-kicker">01 · Este fin de semana</p>
  <h2 class="cenit-titulo-t">Tres planes y <b>ninguno se encima</b></h2>
</div>
```

### Tarjeta

Resumen de algo que se puede abrir.
La imagen y el texto bastan, sin marco. `caja` agrega una línea fina cuando va sobre otra superficie.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 28px; align-items: start;"><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="Qué se ve">
      </div></figure><span class="cenit-nota">Sáb 11:00</span>
    <h3>Taller de café</h3><p class="cenit-cifra-t">Aprende a tostar en casa.</p></a><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="Qué se ve">
      </div></figure><span class="cenit-nota">Sáb 20:00</span>
    <h3>Cine al aire libre</h3><p class="cenit-cifra-t">Ciencia ficción en pantalla grande.</p></a><a href="#" class="cenit-tarjeta"><figure class="cenit-img">
      <div class="cenit-img-c" style="aspect-ratio:3/2"><img src="foto.jpg" alt="Qué se ve">
      </div></figure><span class="cenit-nota">Dom 10:00</span>
    <h3>Adopta en el parque</h3><p class="cenit-cifra-t">Conoce a quien te va a elegir.</p></a>
</div>
```

### Columna

Bloque que cuelga de una línea, con medio disco del color de la idea.
De dos a cuatro columnas.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 40px; align-items: start;">
  <div class="cenit-columna" style="--_t: var(--frio);">
    <h3>Descubre</h3><p class="cenit-texto">Mira qué pasa cerca de ti, por día y por hora.</p>
  </div>
  <div class="cenit-columna" style="--_t: var(--intenso);">
    <h3>Reserva</h3><p class="cenit-texto">Aparta tu lugar sin hacer fila.</p>
  </div>
  <div class="cenit-columna" style="--_t: var(--tinta);">
    <h3>Comparte</h3><p class="cenit-texto">Manda el plan completo a tus amigos.</p>
  </div>
</div>
```

### Insignia

Dato corto pegado a otro elemento.
Una o dos palabras. No es un botón.

```html
<div class="cenit-fila" style="gap: 16px;"><span class="cenit-insignia">Gratis</span><span class="cenit-insignia cenit-insignia-llena">Nuevo</span><span class="cenit-insignia cenit-insignia-linea"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 14px; height: 14px;"><path d="M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2"></path></svg>2 h</span><span class="cenit-insignia"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 14px; height: 14px;"><path d="M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Centro</span>
</div>
```

### Etiqueta

Punto de color, número, nombre y detalle.
Sirve para pasos y leyendas.

```html
<div style="display: flex; flex-wrap: wrap; gap: 12px;"><span class="cenit-etiqueta"><i style="background: var(--frio);"></i><strong><em>1</em>Explorar</strong><span class="cenit-nota">semana 1</span></span><span class="cenit-etiqueta"><i style="background: var(--medio);"></i><strong><em>2</em>Definir</strong><span class="cenit-nota">semana 2</span></span><span class="cenit-etiqueta"><i style="background: var(--calido);"></i><strong><em>3</em>Diseñar</strong><span class="cenit-nota">semanas 3 y 4</span></span><span class="cenit-etiqueta"><i style="background: var(--hondo);"></i><strong><em>4</em>Probar</strong><span class="cenit-nota">semana 5</span></span>
</div>
```

### Acordeon

Preguntas que se abren una por una.
El título se entiende sin abrirlo.

```html
<div class="cenit-acordeon">
  <details open="">
    <summary>¿Puedo cancelar mi lugar?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">Sí, hasta dos horas antes. El lugar se libera para alguien más.</p>
  </details>
  <details>
    <summary>¿Aceptan mascotas?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">Depende del lugar. Aparece en los detalles de cada evento.</p>
  </details>
  <details>
    <summary>¿Cómo publico un evento?<svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
    </summary><p class="cenit-texto">Crea una cuenta y llena el formulario.</p>
  </details>
</div>
```

### Cita

Una frase que merece aire.
Una por página, con autor real.

```html
<blockquote class="cenit-cita"><p>Un buen plan no se busca, <b>se encuentra.</b></p><span class="cenit-nota">Texto de ejemplo</span></blockquote>
```

## Datos

### Cifra

Un número grande con una línea que lo explica.
Máximo cuatro por vista, siempre con unidad y contexto.

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 40px; align-items: start;">
  <div class="cenit-cifra"><p class="cenit-cifra-n t-frio">128</p><p class="cenit-cifra-t">eventos este mes</p>
  </div>
  <div class="cenit-cifra"><p class="cenit-cifra-n t-intenso">86%</p><p class="cenit-cifra-t">de los lugares ocupados</p>
  </div>
  <div class="cenit-cifra"><p class="cenit-cifra-n t-tinta">4.7</p><p class="cenit-cifra-t">calificación promedio</p>
  </div>
</div>
```

### Barras

Compara de dos a siete valores.
El protagonista va en `frio` y el resto en `medio` o `gris`. El valor siempre va escrito.

```html
<div class="cenit-barras">
  <div class="cenit-barra"><span>Música</span>
    <div style="width: 72%; background: var(--frio);">
    </div><b>72%</b>
  </div>
  <div class="cenit-barra"><span>Cine</span>
    <div style="width: 54%; background: var(--medio);">
    </div><b>54%</b>
  </div>
  <div class="cenit-barra"><span>Talleres</span>
    <div style="width: 31%; background: var(--gris);">
    </div><b>31%</b>
  </div>
</div>
```

### Pilares

Gráfica de columnas que llena el espacio y sale del borde inferior.
De tres a ocho valores. El más importante va en `intenso`. Dale al menos 300px de alto.

```html
<div style="height: 344px; margin-bottom: -28px;">
  <div class="cenit-pilares" role="img" aria-label="Eventos por día: Lun 6, Mar 9, Mié 12, Jue 18, Vie 27, Sáb 34, Dom 22">
    <div style="height: 17.6471%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>6</b><span>Lun</span>
    </div>
    <div style="height: 26.4706%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>9</b><span>Mar</span>
    </div>
    <div style="height: 35.2941%; min-height: 96px; background: var(--medio); color: rgb(22, 24, 27);"><b>12</b><span>Mié</span>
    </div>
    <div style="height: 52.9412%; min-height: 96px; background: var(--calido); color: rgb(22, 24, 27);"><b>18</b><span>Jue</span>
    </div>
    <div style="height: 79.4118%; min-height: 96px; background: var(--calido); color: rgb(22, 24, 27);"><b>27</b><span>Vie</span>
    </div>
    <div style="height: 100%; min-height: 96px; background: var(--intenso); color: var(--sobre-color);"><b>34</b><span>Sáb</span>
    </div>
    <div style="height: 64.7059%; min-height: 96px; background: var(--frio); color: var(--sobre-color);"><b>22</b><span>Dom</span>
    </div>
  </div>
</div>
```

### Linea

Cambio en el tiempo, con una a tres series.
La principal en `frio` y la comparación en `gris`. Cada serie lleva su nombre y último valor al final de la línea, sin leyenda aparte.

```html
<div style="max-width: 640px;">
  <div class="cenit-linea"><svg viewBox="0 0 640 250" role="img" aria-label="Asistencia de ejemplo por mes, este año contra el anterior"><line x1="0" x2="640" y1="216" y2="216" style="stroke: var(--tinta); stroke-width: 1;"></line><g><line x1="564" x2="564" y1="20" y2="216" style="stroke: var(--frio); stroke-width: 1;"></line><polyline points="0,130.7826086956522 112.8,105.21739130434783 225.6,111.6086956521739 338.4,71.13043478260872 451.2,58.34782608695653 564,20" style="fill: none; stroke: var(--frio); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round;"></polyline><circle cx="564" cy="20" r="6" style="fill: var(--frio);"></circle><text x="580" y="24" style="fill: var(--tinta); font: 600 22px var(--font-sans); letter-spacing: -0.03em;">92</text><text x="580" y="41" style="fill: var(--tenue); font: 500 12px var(--font-sans);">2027</text></g><g><polyline points="0,141.43478260869563 112.8,135.04347826086956 225.6,122.26086956521739 338.4,120.13043478260869 451.2,105.21739130434783 564,98.82608695652173" style="fill: none; stroke: var(--gris); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round;"></polyline><circle cx="564" cy="98.82608695652173" r="3.5" style="fill: var(--gris);"></circle><text x="580" y="102.82608695652173" style="fill: var(--tenue); font: 400 15px var(--font-sans); letter-spacing: -0.03em;">55</text><text x="580" y="119.82608695652173" style="fill: var(--tenue); font: 500 12px var(--font-sans);">2026</text></g><text x="0" y="240" text-anchor="start" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Ene</text><text x="112.8" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Feb</text><text x="225.6" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Mar</text><text x="338.4" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Abr</text><text x="451.2" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">May</text><text x="564" y="240" text-anchor="middle" style="fill: var(--tenue); font: 500 12px var(--font-sans);">Jun</text></svg>
  </div>
</div>
```

### Puntos

Cuenta unidades una por una. Lleno es ocupado; aro es disponible.
Funciona hasta unas 200. Aclara qué vale cada punto.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px;">
  <div class="cenit-puntos" style="--_t: var(--frio);">
    <div class="cenit-puntos-n"><b>46</b><span class="cenit-nota">lugares reservados</span>
    </div>
    <div class="cenit-puntos-g" aria-hidden="true"><i></i><i></i><i></i><!-- uno por unidad -->
    </div>
  </div>
  <div class="cenit-puntos" style="--_t: var(--gris);">
    <div class="cenit-puntos-n"><b>18</b><span class="cenit-nota">lugares libres</span>
    </div>
    <div class="cenit-puntos-g" aria-hidden="true"><i class="aro"></i><i class="aro"></i><i class="aro"></i><!-- uno por unidad -->
    </div>
  </div>
</div>
```

### Progreso

Avance de una tarea con porcentaje.
Si no sabes cuánto falta, usa `Carga`.

```html
<div style="max-width: 420px;">
  <div class="cenit-progreso"><span class="cenit-medida">Subiendo fotos<b>64<small>%</small></b></span>
    <div role="progressbar" aria-label="Subiendo fotos" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100"><i style="width: 64%;"></i>
    </div>
  </div>
</div>
```

### Tabla

Filas para comparar.
Texto a la izquierda, números a la derecha. La primera columna identifica la fila.

```html
<table class="cenit-tabla"><caption class="cenit-oculto">Eventos de ejemplo</caption>
  <thead>
    <tr><th scope="col">Evento</th><th scope="col">Lugar</th><th scope="col" class="n">Reservas</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Cine al aire libre</td><td>Patio Norte</td><td class="n">46</td>
    </tr>
    <tr><td>Taller de café</td><td>Casa Barro</td><td class="n">12</td>
    </tr>
    <tr><td>Jazz en la azotea</td><td>Terraza Luz</td><td class="n">80</td>
    </tr>
  </tbody>
</table>
```

## Respuesta

### Estado

Dice qué hacer, no solo qué pasó.
La fase del disco indica el nivel: lleno (orden o atender), medio (revisar) y aro vacío (duda). **Duda** no asigna color y le pasa la decisión a una persona. El rótulo nunca se quita.

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;">
  <section class="cenit-estado">
    <div class="cenit-estado-c"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--rojo); stroke: var(--rojo); stroke-width: 1.2;"></circle></svg>Atender pronto</div>
    <h3>Tu evento <b>necesita un lugar</b></h3><p class="cenit-texto">Sin dirección no se puede publicar.</p>
    <button type="button" class="cenit-boton">Agregar dirección</button>
  </section>
  <section class="cenit-estado">
    <div class="cenit-estado-c"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: none; stroke: var(--tinta); stroke-width: 1.2;"></circle></svg>Lo revisa una persona</div>
    <h3>El asistente <b>no está seguro</b></h3><p class="cenit-texto">Encontró dos eventos con el mismo nombre. Elige tú cuál es.</p>
    <button type="button" class="cenit-boton cenit-boton-contorno">Ver los dos</button>
  </section>
</div>
```

### Aviso

Mensaje corto que se puede cerrar.
Una línea y la fase del disco, sin caja de color. Primero qué pasó y luego qué hacer.

```html
<div style="display: grid; border-top: 1px solid var(--tinta);">
  <div class="cenit-aviso" role="status"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--verde); stroke: var(--verde); stroke-width: 1.2;"></circle></svg>
    <div><b>Lugar reservado.</b>Te esperamos el sábado a las 20:00.</div>
    <button type="button" aria-label="Cerrar aviso"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
  <div class="cenit-aviso" role="status"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: none; stroke: var(--ambar); stroke-width: 1.2;"></circle><path d="M7 .6A6.4 6.4 0 0 1 7 13.4Z" style="fill: var(--ambar);"></path></svg>
    <div><b>Quedan 3 lugares.</b>Reserva pronto si van varios.</div>
    <button type="button" aria-label="Cerrar aviso"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
  <div class="cenit-aviso" role="alert"><svg class="cenit-fase" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6.4" style="fill: var(--rojo); stroke: var(--rojo); stroke-width: 1.2;"></circle></svg>
    <div><b>No se guardó.</b>Revisa tu conexión e intenta otra vez.</div>
    <button type="button" aria-label="Cerrar aviso"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
  </div>
</div>
```

### Dialogo

Interrumpe para confirmar algo que no se puede deshacer.
El cuarto de disco de la esquina es el botón de cerrar. Los botones dicen la acción completa.

```html
<dialog class="cenit-dialogo cenit-dialogo-fijo" open="" style="--_t: var(--calido); --_x: #16181b;">
  <h2>¿Cancelar <b>tu lugar?</b></h2><p class="cenit-texto">Se lo daremos a la siguiente persona de la lista.</p>
  <div class="cenit-fila">
    <button type="button" class="cenit-boton cenit-boton-peligro">Cancelar lugar</button>
    <button type="button" class="cenit-boton cenit-boton-texto">Conservarlo</button>
  </div>
  <button type="button" class="cenit-dialogo-x" aria-label="Cerrar"><svg class="cenit-icono " viewBox="0 0 24 24" aria-hidden="true" style="width: 24px; height: 24px;"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
</dialog>
```

### Carga

Espacio reservado mientras llega el contenido.
Mismo tamaño que lo que va a aparecer.

```html
<div style="max-width: 420px;">
  <div class="cenit-carga" role="status"><span class="cenit-oculto">Cargando</span><i style="width: 100%;"></i><i style="width: 92%;"></i><i style="width: 64%;"></i>
  </div>
</div>
```

### Vacio

Pantalla sin contenido todavía.
Explica qué va a haber ahí y ofrece el primer paso.

```html
<div class="cenit-vacio"><!-- figura o foto -->
  <div style="display: grid; gap: 12px; justify-items: start;">
    <h3>Aún no tienes <b>planes guardados</b></h3><p class="cenit-texto">Guarda un evento y aparecerá aquí.</p>
    <button type="button" class="cenit-boton cenit-boton-s">Ver la agenda</button>
  </div>
</div>
```

