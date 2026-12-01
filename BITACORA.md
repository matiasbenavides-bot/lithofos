# LITHOFOS — Bitácora del proyecto

Tienda de fragmentos minerales chilenos, cada uno en su caja.
Landing estática, sin frameworks, sin build step.

**Ruta:** `/mnt/c/dev/lithofos`
**Estado:** landing terminada y medida. Sin publicar.

---

## Decisiones cerradas

| ID | Decisión | Motivo |
|---|---|---|
| DEC-001 | WhatsApp `+56 9 3507 8422` → `wa.me/56935078422` | Dictado por el dueño. Verificado: resuelve a `api.whatsapp.com/send/?phone=56935078422` (HTTP 200) |
| DEC-002 | **Cero fotos de minerales** | Una foto de *una* pirita afirma que *todas* son así. El brillo se representa con luz animada, no con imagen |
| DEC-003 | Paleta monocroma: negro `#000`, blanco, grises neutros | Dirección del dueño: blanco y negro elegante |
| DEC-004 | El **amarillo-dorado no es color de marca** | Vive sólo dentro del mineral: caras del SVG, destellos, aro y velo de la sección «El brillo». En el resto del sitio no existe |
| DEC-005 | Precio: **«Desde $3.000 · se consulta por pieza»** | El dueño dio el rango ($3.000 hacia arriba); el valor exacto por pieza no existe todavía |
| DEC-006 | Ningún claim de autoridad | Sin «certificado», sin «procedencia verificada», sin «curaduría». El origen es el que el dueño declaró (Antofagasta) y nada más |
| DEC-007 | **El dibujo es un CUBO con destellos** | Decisión del dueño. Se descartó el fragmento irregular |
| DEC-008 | **Se eliminó la sección «El brillo» completa** | El dueño: «es sección innecesaria, ya que cada mineral va a variar». Tenía 3 tarjetas + bajada + aviso, todas generalizando sobre fragmentos distintos |
| DEC-009 | **Son 12 piezas distintas, no una** | Corrección del dueño. La ficha ya no declara forma/tamaño/superficie fijos: dice `Piezas: 12 fragmentos distintos` y `Tamaño: varía en cada pieza` |
| DEC-010 | El dorado vive **sólo en el cubo del SVG** | Al quitar la sección de brillo desapareció el velo dorado, los aros y el `.eyebrow--oro`. Sin uso, se borraron |

---

## 🔴 Correcciones del dueño (2026-12-01)

### 1. «son fragmentos minerales no tan bien formados, no digas cosas que no son»
### 2. «noooo mejor deja el cubo»
### 3. «es sección innecesaria, ya que cada mineral va a variar»
### 4. «esta sección lo mismo, si son 12 piezas diferentes»

Las cuatro apuntan al **mismo defecto de raíz**: el agente escribía descripciones de producto en
singular y con datos fijos, cuando el catálogo son **12 fragmentos distintos** que varían entre sí.

| Lo que se afirmó | Dónde | Estado |
|---|---|---|
| «Cubos de superficie metálica que se reflejan como oro» | intro ficha | reescrito: cada pieza tiene otra forma y tamaño |
| «caras planas», «Los cubos naturales» | sección brillo | **sección eliminada** |
| «Es más pesada de lo que parece» | sección brillo | **sección eliminada** |
| «Forma: fragmento irregular» (dato fijo) | ficha | quitado: varia en cada pieza |
| «Superficie: zonas brillantes junto a fracturas» (dato fijo) | ficha | quitado: varia en cada pieza |
| «Disponibilidad: se confirma por WhatsApp» | ficha | quitado: era ruido, el botón ya lo dice |
| «Lo que ves en la ficha es lo que llega» | tarjeta 01 | reescrito: «Cada fragmento va en su caja individual» |
| `AggregateOffer` con `price: 3000` exacto | JSON-LD | cambiado a `lowPrice` + `offerCount: 12` |

**Y 4 líneas sobrantes en el cubo**: al restaurarlo quedaron una línea vertical que atravesaba la
cara frontal, una horizontal que partía la cara superior, y dos aristas duplicadas que los polígonos
ya dibujaban. Eliminadas. Medido después: `svg_lineas: 0`.

**Regla que queda para el proyecto:**
> Si el producto tiene **más de una unidad**, ningún dato de ficha puede declararse fijo.
> Se describe el **rango** («varía en cada pieza»), no el valor.

Y la segunda, que se cobró dos veces en esta sesión:
> Antes de escribir una sección explicativa sobre el material, preguntar si **aplica a todas las
> piezas**. Si varía, sobra.

## Titular del hero

Dictado por el dueño tras 2 intentos del agente:

> **«Un fragmento de Chile en tu hogar»**

El primer intento del agente fue «Un fragmento de cerro, en caja», que el dueño corrigió.

---

## Estructura

```
lithofos/
├── index.html              (16 KB)
├── css/
│   ├── tokens.css          (2.1 KB)  variables + escala neutra + oro restringido
│   ├── base.css            (3.5 KB)  reset, tipografía, red de seguridad del reveal
│   ├── componentes.css     (9.8 KB)  cabecera, marca, nav, botones, ficha, pie
│   └── secciones.css       (13.5 KB) hero, qué es, pieza, brillo, cómo comprar
└── js/
    └── app.js              (5.1 KB)  reveal, halo cursor, cabecera, menú móvil
```

Secciones: hero → qué es Lithofos → ficha pirita → el brillo → cómo comprar (+ CTA final) → pie.

---

## Animaciones (11, sin librerías)

1. Retícula del hero que se dibuja al cargar (`scale` + `opacity` + máscara radial)
2. Halo que **sigue el cursor** (`translate3d`, un solo `requestAnimationFrame` con flag)
3. Línea de horizonte que barre el ancho (`scaleX`)
4. Título y párrafos que suben escalonados (`translateY` + `opacity`, 0→350 ms de retardo)
5. Subrayado que se extiende en el nav (`::after` + `scaleX`)
6. Marca que abre el espaciado entre letras al hover
7. Destellos de la pirita, 3 en ciclos desfasados (`opacity` + `scale`)
8. Pirita que flota suavemente
9. Velo dorado que se desplaza en la sección de brillo
10. Aros dorados con pulso
11. Cabecera que se compacta con blur al hacer scroll

Todas animan **sólo `transform` y `opacity`**. `prefers-reduced-motion` deja todo **visible**, no oculto.

---

## Mediciones reales (no declaraciones)

| Qué | Resultado | Cómo se midió |
|---|---|---|
| Reveals al recorrer la página | **32/32 visibles**, 0 en `opacity:0` | `getComputedStyle` tras barrido de scroll |
| Monocromo del hero | **0.09 %** de píxeles con tinte (1440 px) | Histograma decodificado del PNG real |
| Negro dominante | `(0,0,0)` — 126.161 px de 144.000 muestreados | Decodificador PNG propio |
| Desborde horizontal | **0** a 1440, 768 y 375 px | `scrollWidth > clientWidth` |
| Contraste `--ink-faint` | **7.01:1** sobre negro (corregido desde 4.62:1) | Cálculo WCAG con luminancia relativa |
| Contraste títulos | **21:1** | idem |
| Enlaces WhatsApp | **5/5** con `56935078422` correcto | `grep` + `curl` del enlace real |
| Wordmark | `Lithofos` literal en el DOM, 0 espejados | `textContent` |
| Errores de consola | **0** | consola del navegador |
| CSS huérfano | 1 clase muerta detectada y eliminada (`hero__tachado`) | script de clases CSS |

---

## Corrección de defectos durante la construcción

1. **H1 sin sentido** — «Un fragmento de cerro caja», detectado leyendo el `textContent` renderizado, no el HTML. Corregido, luego redictado por el dueño.
2. **Contraste insuficiente** — `--ink-faint` era `#767676` (4.62:1) usado en texto de 11–13 px. Subido a `#959595` (7.01:1).
3. **CSS muerto tras cambiar el titular** — `.hero__tachado` quedó sin uso. Eliminado y **remedida la página completa** después (32/32 visibles).

---

## Pendientes / riesgos abiertos

- **No publicado.** No hay dominio ni repositorio remoto.
- **Stock no verificado.** La página no afirma «disponible»; dice «se confirma por WhatsApp». Correcto mientras no haya inventario cargado.
- **Sin más piezas.** Sólo pirita. Si el dueño quiere catálogo, la estructura de la ficha (`dl.ficha`) se reutiliza por mineral.
- **El número de WhatsApp no está probado con un mensaje real.** Se verificó que el enlace resuelve al chat correcto; que el dueño reciba los mensajes depende de su teléfono.
- **Cero analítica.** No se sabe si la página recibe visitas.

## Próximos pasos posibles

1. Publicar (GitHub Pages u otro) y verificar la URL viva.
2. Agregar más minerales cuando existan piezas reales.
3. Sustituir el SVG por fotos **sólo si** el dueño decide que una foto no generaliza.

## Prerrequisito técnico de cada extra:

- **Servidor local:** `cd /mnt/c/dev/lithofos && python3 -m http.server 8477`
- **Captura:** Chrome de Windows headless con `--window-size=W,900`
