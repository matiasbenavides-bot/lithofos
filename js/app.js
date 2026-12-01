/* ═══════════════════════════════════════════════════
   LITHOFOS — app.js
   Reveal por IntersectionObserver (uno solo),
   halo que sigue el cursor, cabecera compacta,
   menú móvil. Degradación segura: si algo falla,
   la clase .js ya no se pone y todo queda visible.
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  var raiz = document.documentElement;

  // Si el script corre, activamos la animación de entrada.
  raiz.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─────────── 1. REVEAL ─────────── */
  var revelables = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduce || !('IntersectionObserver' in window)) {
    // Sin observer o con movimiento reducido: mostrar todo de inmediato.
    revelables.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        var el = entrada.target;
        // retardo escalonado entre hermanos visibles a la vez
        var indice = parseInt(el.dataset.orden || '0', 10);
        el.style.transitionDelay = Math.min(indice * 70, 350) + 'ms';
        el.classList.add('visible');
        observador.unobserve(el); // nunca re-observar: evita el parpadeo
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

    revelables.forEach(function (el) { observador.observe(el); });
  }

  /* ─────────── 2. CABECERA COMPACTA ─────────── */
  var cabecera = document.getElementById('cabecera');
  var ultimo = 0;
  var tickeando = false;

  function alScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (cabecera) {
      if (y > 40) cabecera.classList.add('compacta');
      else cabecera.classList.remove('compacta');
    }
    ultimo = y;
    tickeando = false;
  }

  window.addEventListener('scroll', function () {
    if (tickeando) return;
    tickeando = true;
    window.requestAnimationFrame(alScroll);
  }, { passive: true });

  alScroll();

  /* ─────────── 3. HALO QUE SIGUE EL CURSOR ─────────── */
  var halo = document.getElementById('halo');
  var hero = document.getElementById('inicio');

  if (halo && hero && !reduce && window.matchMedia('(hover: hover)').matches) {
    var pendiente = false;
    var x = 0, y = 0;

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (pendiente) return;
      pendiente = true;

      window.requestAnimationFrame(function () {
        halo.style.left = x + 'px';
        halo.style.top = y + 'px';
        halo.style.margin = '-230px 0 0 -230px';
        halo.style.animation = 'none';
        pendiente = false;
      });
    }, { passive: true });

    hero.addEventListener('pointerleave', function () {
      halo.style.animation = '';
      halo.style.left = '50%';
      halo.style.top = '45%';
    });
  }

  /* ─────────── 4. MENÚ MÓVIL ─────────── */
  var boton = document.getElementById('menuBoton');
  var nav = document.getElementById('navPrincipal');

  if (boton && nav) {
    var cerrar = function () {
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir menú');
      nav.classList.remove('abierto');
    };

    boton.addEventListener('click', function () {
      var abierto = boton.getAttribute('aria-expanded') === 'true';
      if (abierto) {
        cerrar();
      } else {
        boton.setAttribute('aria-expanded', 'true');
        boton.setAttribute('aria-label', 'Cerrar menú');
        nav.classList.add('abierto');
      }
    });

    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', cerrar);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrar();
    });
  }

  /* ─────────── 5. DESPLAZAMIENTO SUAVE CON OFFSET ─────────── */
  /* La cabecera es fija: sin esto, los anclajes quedan debajo de ella. */
  var altoCabecera = 72;

  document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      var id = enlace.getAttribute('href');
      if (!id || id === '#') return;
      var destino = document.querySelector(id);
      if (!destino) return;

      e.preventDefault();

      var arriba = destino.getBoundingClientRect().top + window.scrollY - altoCabecera;
      window.scrollTo({
        top: Math.max(0, arriba),
        behavior: reduce ? 'auto' : 'smooth'
      });
    });
  });

})();
