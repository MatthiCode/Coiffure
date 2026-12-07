/*
 * Animations et transitions — reprises du site Quemen'Hair (GSAP + ScrollTrigger + SplitText + Lenis),
 * adaptées à une application à une seule page (navigation par #/…).
 *  - préchargeur à la première visite (logo + barre rose) ;
 *  - rideau rose entre les pages ;
 *  - titres révélés ligne par ligne, blocs qui montent en douceur ;
 *  - scroll fluide, en-tête qui se cache en descendant, curseur rose, bouton magnétique.
 * Sans GSAP ou avec « mouvement réduit », tout fonctionne sans animation.
 */
window.Motion = (function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var enabled = !reduce && !!(window.gsap && window.ScrollTrigger && window.SplitText && window.Lenis);

  var loader = $('.loader');
  var curtain = $('.curtain');
  var header = $('[data-header]');
  var cursor = $('.cursor');
  var firstVisit = root.classList.contains('first-visit');
  try { sessionStorage.setItem('qa', '1'); } catch (e) { /* stockage indisponible */ }

  // ---------- Version sans animation ----------
  if (!enabled) {
    if (loader) loader.remove();
    if (curtain) curtain.remove();
    if (cursor) cursor.remove();
    return {
      enabled: false,
      enter: function () { window.scrollTo(0, 0); },
      leave: function () {},
      panel: function () {},
      lock: function () {},
      scrollTo: function (el) { el.scrollIntoView({ block: 'start' }); }
    };
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);

  // ---------- Lenis : scroll fluide synchronisé avec GSAP ----------
  var lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);

  function scrollTo(el) {
    lenis.scrollTo(el, { offset: -(header.offsetHeight + 24), duration: 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
  }

  // ---------- En-tête : se cache en descendant, réapparaît en remontant ----------
  var headerHidden = false, locked = false;
  lenis.on('scroll', function (e) {
    if (locked) return;
    if (e.direction === 1 && e.scroll > 220 && !headerHidden) {
      headerHidden = true;
      gsap.to(header, { yPercent: -110, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    } else if ((e.direction === -1 || e.scroll <= 220) && headerHidden) {
      headerHidden = false;
      gsap.to(header, { yPercent: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    }
  });
  function showHeader() {
    headerHidden = false;
    gsap.to(header, { yPercent: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
  }

  // ---------- Intro : préchargeur (1re visite) ----------
  var fontsReady = (document.fonts && document.fonts.ready) || Promise.resolve();
  var ready;
  gsap.set(header, { yPercent: -110 });

  if (firstVisit && loader) {
    lenis.stop();
    gsap.set('.loader__logo span', { yPercent: 105 });
    gsap.timeline()
      .to('.loader__logo span', { yPercent: 0, duration: 1.1, ease: 'power4.out' }, 0.1)
      .to('.loader__bar i', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.1);
    var minTime = new Promise(function (r) { setTimeout(r, 1500); });
    ready = Promise.all([minTime, fontsReady]).then(function () {
      return new Promise(function (resolve) {
        gsap.timeline({ onComplete: function () { loader.remove(); lenis.start(); } })
          .to('.loader__logo span', { yPercent: -105, duration: 0.7, ease: 'power3.in' })
          .to('.loader__bar', { opacity: 0, duration: 0.3 }, '<')
          .to(loader, { yPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '-=0.1')
          .add(resolve, '-=0.85');
      });
    });
  } else {
    if (loader) loader.remove();
    ready = Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1200); })]);
  }

  ready.then(function () {
    gsap.to(header, { yPercent: 0, duration: 1, ease: 'power3.out' });
    gsap.from('.logo, .nav__link, .burger', { y: -16, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 });
    gsap.from('.footer__col', {
      y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', stagger: 0.12,
      scrollTrigger: { trigger: '.footer__inner', start: 'top 90%' }
    });
  });

  // ---------- Rideau rose entre les pages ----------
  var leaving = false, curtainUp = false;
  function pathOf(hash) { return (hash || '#/').replace(/^#/, '').split('?')[0].replace(/\/$/, '') || '/'; }

  function lowerCurtain() {
    curtainUp = false;
    gsap.to(curtain, {
      yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.05, overwrite: true,
      onComplete: function () { gsap.set(curtain, { display: 'none' }); lenis.start(); }
    });
  }

  function go(href) {
    if (leaving) return;
    leaving = true;
    lenis.stop();
    gsap.set(curtain, { display: 'grid' });
    gsap.fromTo(curtain, { yPercent: 100 }, {
      yPercent: 0, duration: 0.85, ease: 'power4.inOut', overwrite: true,
      onComplete: function () {
        curtainUp = true;
        leaving = false;
        var token = pageToken;
        if (location.hash === href) window.dispatchEvent(new HashChangeEvent('hashchange'));
        else location.hash = href;
        // Filet de sécurité : si la page n’a pas été affichée (erreur, ancienne version en cache…),
        // on relève quand même le rideau au lieu de rester bloqué dessus.
        setTimeout(function () { if (curtainUp && token === pageToken) lowerCurtain(); }, 1200);
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href^="#"]');
    if (!a || (a.target && a.target !== '_self')) return;
    var href = a.getAttribute('href');
    if (pathOf(href) === pathOf(location.hash)) {
      if (href.indexOf('?') === -1) { e.preventDefault(); lenis.scrollTo(0, { duration: 1.2 }); }
      return;
    }
    e.preventDefault();
    go(href);
  });

  // ---------- Révélations dans une page ----------
  var ctx = null, panelCtxs = [], pageToken = 0;
  var FADE = '.prow, .stat, .path li, .card, .steps li, .texture, .grip-step, .reflet, .figure, .result-box, .quiz, ' +
    '.table-wrap, .levels, .wheel-wrap, .hero-art, .callout, .done-bar, .kv, .video';

  function reveal(scope, delay) {
    var vh = window.innerHeight;
    $$('h1, .lead, h2', scope).forEach(function (el) {
      if (el.closest('.quiz, .stage')) return;
      var above = el.getBoundingClientRect().top < vh;
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: function (self) {
          return gsap.from(self.lines, {
            yPercent: 115, duration: 1.2, ease: 'power4.out', stagger: 0.09,
            delay: above ? delay : 0,
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
          });
        }
      });
    });

    var fades = $$(FADE, scope).filter(function (el) {
      var p = el.parentElement;
      while (p && p !== scope) { if (p.matches(FADE)) return false; p = p.parentElement; }
      return true;
    });
    if (fades.length) {
      gsap.set(fades, { opacity: 0, y: 50 });
      ScrollTrigger.batch(fades, {
        start: 'top 94%', once: true,
        onEnter: function (batch) {
          var d = batch[0].getBoundingClientRect().top < vh ? delay + 0.15 : 0;
          gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08, delay: d, overwrite: true });
        }
      });
    }

    if (finePointer) {
      $$('[data-magnetic]', scope).forEach(function (el) {
        var ease = 'elastic.out(1, 0.5)';
        var xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: ease });
        var yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: ease });
        el.addEventListener('mousemove', function (e) {
          var r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        });
        el.addEventListener('mouseleave', function () { xTo(0); yTo(0); });
      });
    }
  }

  function leave() {
    panelCtxs.forEach(function (c) { c.revert(); });
    panelCtxs = [];
    if (ctx) { ctx.revert(); ctx = null; }
  }

  function enter(main) {
    var token = ++pageToken;
    lenis.scrollTo(0, { immediate: true, force: true });
    showHeader();
    ctx = gsap.context(function () {}, main);
    var delay = 0.1;
    if (curtainUp) {
      delay = 0.45;
      lowerCurtain();
    }
    ready.then(function () {
      if (token !== pageToken || !ctx) return;
      ctx.add(function () { reveal(main, delay); });
      ScrollTrigger.refresh();
    });
  }

  /* Contenu d'un onglet qui vient d'être affiché */
  function panel(el) {
    if (!ctx) return;
    var c = gsap.context(function () { reveal(el, 0); }, el);
    panelCtxs.push(c);
    ScrollTrigger.refresh();
  }

  function lock(on) {
    locked = on;
    if (on) { lenis.stop(); showHeader(); } else lenis.start();
  }

  // ---------- Curseur rose ----------
  if (finePointer && cursor) {
    var label = $('.cursor__label');
    var cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    var cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
    gsap.set(cursor, { x: -100, y: -100 });
    window.addEventListener('mousemove', function (e) { cx(e.clientX); cy(e.clientY); }, { passive: true });
    document.addEventListener('mouseleave', function () { gsap.to(cursor, { scale: 0, duration: 0.3 }); });
    document.addEventListener('mouseenter', function () { gsap.to(cursor, { scale: 1, duration: 0.3 }); });
    var hot = null;
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-cursor], a, button, select, label, .seg');
      if (t === hot) return;
      hot = t;
      var text = t && t.getAttribute('data-cursor');
      if (text) {
        label.textContent = text;
        cursor.style.mixBlendMode = 'normal';
        gsap.to(cursor, { width: 96, height: 96, marginTop: -48, marginLeft: -48, scale: 1, duration: 0.5, ease: 'power3.out' });
        gsap.to(label, { opacity: 1, duration: 0.3 });
      } else {
        cursor.style.mixBlendMode = 'multiply';
        gsap.to(label, { opacity: 0, duration: 0.3 });
        gsap.to(cursor, { width: 14, height: 14, marginTop: -7, marginLeft: -7, scale: t ? 2.4 : 1, duration: 0.4, ease: 'power3.out' });
      }
    });
  } else if (cursor) {
    cursor.remove();
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  return { enabled: true, enter: enter, leave: leave, panel: panel, lock: lock, scrollTo: scrollTo };
})();
