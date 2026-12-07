/*
 * Petits « i » du lexique.
 *  - Glossary.annotate(texteÉchappé, dejaVu, moduleId) : ajoute un « i » après le premier emploi de chaque terme
 *    (un seul par zone de la page grâce à dejaVu) ;
 *  - une seule bulle de définition, partagée : survol à la souris, clic ou toucher pour l’épingler,
 *    Échap ou clic ailleurs pour la fermer.
 */
window.Glossary = (function () {
  'use strict';
  var TERMS = window.GLOSSAIRE || [];
  var byId = {};
  TERMS.forEach(function (t) { byId[t.id] = t; });

  // Une seule expression : toutes les formes, des plus longues aux plus courtes (« guide fixe » avant « guide »).
  var forms = [];
  TERMS.forEach(function (t) { t.mots.forEach(function (m) { forms.push({ id: t.id, src: m }); }); });
  forms.sort(function (a, b) { return b.src.length - a.src.length; });
  var RE = new RegExp('(^|[^\\p{L}\\p{N}\\-])(?:' + forms.map(function (f) { return '(' + f.src + ')'; }).join('|') + ')(?![\\p{L}\\p{N}])', 'giu');

  function annotate(html, seen, moduleId) {
    return html.replace(RE, function (all, before) {
      var i = 0;
      while (i < forms.length && arguments[i + 2] === undefined) i++;
      var f = forms[i], word = arguments[i + 2], t = byId[f.id];
      if (!t || seen[t.id] || (moduleId && t.module === moduleId)) return all;
      seen[t.id] = true;
      return before + '<span class="term">' + word +
        '<button type="button" class="term__i" data-term="' + t.id + '" aria-expanded="false" aria-controls="tip" aria-label="Définition : ' + t.terme + '">' +
        Icons.svg('info') + '</button></span>';
    });
  }

  // ---------- Bulle ----------
  var tip = null, anchor = null, pinned = false, hideTimer = null, showTimer = null;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function build() {
    tip = document.createElement('div');
    tip.className = 'tip';
    tip.id = 'tip';
    tip.setAttribute('role', 'dialog');
    tip.hidden = true;
    document.body.appendChild(tip);
    tip.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
    tip.addEventListener('mouseleave', function () { if (!pinned) hideSoon(); });
  }

  function place() {
    if (!anchor || !tip) return;
    var r = anchor.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) { close(); return; }
    var vw = document.documentElement.clientWidth, gap = 10, margin = 16;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(margin, r.left + r.width / 2 - w / 2), vw - margin - w);
    var below = r.bottom + gap + h <= window.innerHeight - margin || r.top - gap - h < margin;
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(below ? r.bottom + gap : r.top - gap - h) + 'px';
    tip.classList.toggle('is-above', !below);
  }

  function open(btn, pin) {
    var t = byId[btn.getAttribute('data-term')];
    if (!t) return;
    if (!tip) build();
    clearTimeout(hideTimer);
    if (anchor && anchor !== btn) anchor.setAttribute('aria-expanded', 'false');
    anchor = btn;
    pinned = !!pin;
    var here = (location.hash || '').split('?')[0];
    var link = t.module && here !== '#/coupes/' + t.module
      ? '<a class="tip__link" href="#/coupes/' + t.module + '">Voir le module ' + Icons.svg('right') + '</a>' : '';
    tip.setAttribute('aria-label', t.terme);
    tip.innerHTML =
      '<div class="tip__head"><span class="tip__title">' + Icons.svg('info') + UI.esc(t.terme) + '</span>' +
      '<button type="button" class="tip__close" aria-label="Fermer">' + Icons.svg('close') + '</button></div>' +
      '<p>' + UI.esc(t.def) + '</p>' + link;
    tip.querySelector('.tip__close').addEventListener('click', function () { close(true); });
    tip.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    place();
    // force le reflow pour que l’animation d’entrée se joue
    void tip.offsetWidth;
    tip.classList.add('is-open');
  }

  function close(focusBack) {
    clearTimeout(hideTimer); clearTimeout(showTimer);
    if (!tip || tip.hidden) return;
    tip.classList.remove('is-open');
    tip.hidden = true;
    if (anchor) {
      anchor.setAttribute('aria-expanded', 'false');
      if (focusBack) anchor.focus();
    }
    anchor = null;
    pinned = false;
  }

  function hideSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { close(false); }, 180);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.term__i');
    if (btn) {
      e.preventDefault();
      if (anchor === btn && pinned) close(false); else open(btn, true);
      return;
    }
    if (tip && !tip.hidden && !e.target.closest('.tip')) close(false);
    else if (e.target.closest('.tip__link')) close(false);
  });

  if (finePointer) {
    document.addEventListener('mouseover', function (e) {
      var btn = e.target.closest && e.target.closest('.term__i');
      if (!btn || pinned) return;
      clearTimeout(hideTimer); clearTimeout(showTimer);
      showTimer = setTimeout(function () { open(btn, false); }, 90);
    });
    document.addEventListener('mouseout', function (e) {
      var btn = e.target.closest && e.target.closest('.term__i');
      if (!btn || pinned) return;
      clearTimeout(showTimer);
      hideSoon();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && tip && !tip.hidden) { e.stopPropagation(); close(true); }
  }, true);
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('resize', place);
  window.addEventListener('hashchange', function () { close(false); });

  return { annotate: annotate, close: close, terms: TERMS };
})();
