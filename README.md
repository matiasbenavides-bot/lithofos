# Lithofos — Fragmentos minerales chilenos en caja

Landing estática de **Lithofos**: venta de fragmentos minerales chilenos, cada uno en su caja
individual. Blanco y negro, animaciones sin librerías, sin build step.

**Sitio:** https://matiasbenavides-bot.github.io/lithofos/

---

## Estructura

```
index.html              Estructura semántica, meta, JSON-LD
css/tokens.css          Variables: escala neutra + oro restringido al mineral
css/base.css            Reset, tipografía, red de seguridad del reveal
css/componentes.css     Cabecera, marca, nav, botones, ficha, pie
css/secciones.css       Hero, qué es, ficha de pieza, cómo comprar
js/app.js               Reveal, halo cursor, cabecera compacta, menú móvil
BITACORA.md             Decisiones, correcciones y mediciones
```

Cero dependencias. Cero build. Se abre con doble clic o se sirve tal cual.

---

## Paleta

Negro puro `#000000`, blanco y grises neutros. **El amarillo-dorado no es color de marca**:
vive únicamente dentro del mineral dibujado en SVG (caras del cubo y destellos animados).

Contraste verificado sobre negro: blanco 21:1 · texto secundario 8.83:1 · texto pequeño 7.01:1.

---

## Contenido del catálogo

Pirita de la Región de Antofagasta — **12 fragmentos distintos**.

La ficha **no declara** forma, tamaño ni superficie fijos, porque varían en cada pieza.
Se describe el rango («varía en cada pieza»), nunca el valor.

Precio: desde $3.000 CLP. El valor exacto de cada pieza se consulta.

---

## Contacto

WhatsApp **+56 9 3507 8422** → `wa.me/56935078422`

Cinco puntos de contacto en la página (hero, ficha, cierre, pie y botón flotante).

---

## Animaciones

Todo con `transform` y `opacity`, sin librerías:

retícula que se dibuja · halo que sigue el cursor · línea de horizonte que barre ·
reveals escalonados por `IntersectionObserver` (uno solo, con `unobserve`) ·
subrayado del nav · espaciado de la marca al hover · destellos del cubo ·
flotación de la pieza · cabecera que se compacta con blur.

`prefers-reduced-motion` deja el contenido **visible**, nunca oculto.

---

## Estado

Publicado. Sin dominio propio. Sin analítica.

Ver `BITACORA.md` para decisiones (DEC-001 a DEC-010), correcciones del dueño y mediciones.
