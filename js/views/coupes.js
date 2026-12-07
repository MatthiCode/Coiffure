window.Views = window.Views || {};

/* Tutos YouTube d’un module : miniature cliquable, la vidéo ne se charge (depuis YouTube) qu’au clic. */
function videosSection(c) {
  var t = window.TUTOS && TUTOS[c.id];
  if (!t || !t.videos.length) return '';
  return '<h2>Tutos vidéo</h2>' +
    '<p class="small muted videos__intro">Des démonstrations trouvées sur YouTube pour voir le geste en vrai. La vidéo se charge depuis YouTube quand vous appuyez sur lecture.</p>' +
    '<div class="videos">' + t.videos.map(function (v) {
      var watch = 'https://www.youtube.com/watch?v=' + v.id;
      return '<article class="video" data-video="' + UI.esc(v.id) + '">' +
        '<button type="button" class="video__frame" aria-label="Lire la vidéo : ' + UI.esc(v.titre) + '">' +
        '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">' +
        '<span class="video__play">' + Icons.svg('play') + '</span></button>' +
        '<div class="video__meta"><h3 class="video__title">' + UI.esc(v.titre) + (v.lang === 'en' ? ' <span class="chip" title="Vidéo en anglais">EN</span>' : '') + '</h3>' +
        '<p class="video__channel">' + UI.esc(v.chaine) + ' · <a href="' + watch + '" target="_blank" rel="noopener">Ouvrir sur YouTube ' + Icons.svg('external') + '</a></p></div>' +
        '</article>';
    }).join('') + '</div>' +
    '<p class="small videos__more"><a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(t.recherche) + '" target="_blank" rel="noopener">' +
    Icons.svg('search') + 'Plus de tutos sur YouTube</a></p>';
}

function bindVideos(main) {
  main.querySelectorAll('.video').forEach(function (card) {
    var id = card.getAttribute('data-video');
    var img = card.querySelector('img');
    // Vidéo supprimée : YouTube renvoie une miniature grise de 120 px de large, ou rien du tout.
    function check() { if (img.naturalWidth && img.naturalWidth <= 120) card.remove(); }
    img.addEventListener('load', check);
    img.addEventListener('error', function () { if (navigator.onLine !== false) card.remove(); });
    if (img.complete) check();
    card.querySelector('.video__frame').addEventListener('click', function () {
      var title = card.querySelector('.video__title').textContent;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&hl=fr';
      iframe.title = title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      var holder = document.createElement('div');
      holder.className = 'video__frame is-playing';
      holder.appendChild(iframe);
      this.replaceWith(holder);
    });
  });
}

/* Puces niveau, durée et élévation d’un module, avec leurs icônes. */
function coupeChips(c, short) {
  return '<span class="chip">' + Icons.svg('level') + c.level + '</span><span class="chip">' + Icons.svg('clock') + c.duration + '</span>' +
    (c.elevation !== null ? '<span class="chip accent">' + Icons.svg('elevation') + (short ? '' : 'Élévation ') + c.elevation + '°</span>' : '');
}

Views.coupes = function (main) {
  var levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];
  main.innerHTML =
    '<h1>Les coupes</h1>' +
    '<p class="lead">Chaque module contient une fiche technique, les étapes pas à pas, les points clés, les erreurs fréquentes et un quiz. Validez un module quand vous l’avez pratiqué.</p>' +
    '<div class="tabs" role="tablist" aria-label="Filtrer par niveau"></div>' +
    '<div class="plist list"></div>';
  var bar = main.querySelector('.tabs');
  var list = main.querySelector('.list');
  var current = 'Tous';

  function render() {
    bar.innerHTML = '';
    levels.forEach(function (l) {
      var b = UI.el('<button type="button" role="tab" aria-selected="' + (l === current) + '">' + l + '</button>');
      b.addEventListener('click', function () { current = l; render(); });
      bar.appendChild(b);
    });
    list.innerHTML = '';
    COUPES.filter(function (c) { return current === 'Tous' || c.level === current; }).forEach(function (c) {
      var q = Store.quizBest('coupe-' + c.id);
      var meta = Store.isDone(c.id) ? '<span class="done-badge">' + Icons.svg('checkCircle') + 'Validé</span>' : 'À découvrir';
      if (q) meta += '<br>Quiz ' + q.score + '/' + q.total;
      list.appendChild(UI.el(
        '<a class="prow" href="#/coupes/' + c.id + '">' +
        '<span class="prow__name">' + UI.esc(c.title) +
        '<small class="chips" style="margin:10px 0 0">' + coupeChips(c, true) + '</small></span>' +
        '<span class="prow__desc">' + UI.esc(c.summary) + '</span>' +
        '<span class="prow__meta">' + meta + '</span>' +
        '<span class="prow__arrow" aria-hidden="true">' + Icons.svg('right') + '</span></a>'
      ));
    });
  }
  render();
};

Views.coupe = function (main, id) {
  var c = COUPES.filter(function (x) { return x.id === id; })[0];
  if (!c) { main.innerHTML = '<h1>Module introuvable</h1><p><a href="#/coupes">Retour aux coupes</a></p>'; return; }
  var idx = COUPES.indexOf(c);
  var prev = COUPES[idx - 1], next = COUPES[idx + 1];
  // Petits « i » : un par terme et par zone de la page (en-tête, fiche technique, étapes, points clés et erreurs).
  function zone() {
    var seen = {};
    return function (text) { return Glossary.annotate(UI.esc(text), seen, c.id); };
  }
  var head = zone(), tech = zone(), steps = zone(), notes = zone();

  main.innerHTML =
    '<nav class="breadcrumb"><a href="#/coupes">' + Icons.svg('left') + 'Toutes les coupes</a></nav>' +
    '<div class="lesson-head">' +
    '  <div><div class="chips">' + coupeChips(c, false) + '</div>' +
    '  <h1>' + UI.esc(c.title) + '</h1><p class="lead">' + head(c.intro) + '</p>' +
    (c.tools ? '<p class="small tools">' + Icons.svg('tools') + '<span><strong>Matériel :</strong> ' + c.tools.map(head).join(' · ') + '</span></p>' : '') +
    '  </div>' +
    '  <figure class="figure" style="margin:0">' + Diagrams.silhouette(c.silhouette, c.title) +
    (c.elevation !== null ? Diagrams.angleDiagram(c.elevation) : '') +
    '  <figcaption>Silhouette' + (c.elevation !== null ? ' et élévation de référence' : '') + '</figcaption></figure>' +
    '</div>' +
    '<div class="explorer"></div>' +
    '<h2>Fiche technique</h2>' +
    '<div class="card"><dl class="kv">' + c.tech.map(function (t) { return '<dt>' + tech(t[0]) + '</dt><dd>' + tech(t[1]) + '</dd>'; }).join('') + '</dl></div>' +
    '<h2>Étapes</h2>' +
    '<ol class="steps">' + c.steps.map(function (s) { return '<li><h4>' + UI.esc(s[0]) + '</h4><p>' + steps(s[1]) + '</p></li>'; }).join('') + '</ol>' +
    videosSection(c) +
    '<div class="grid grid-2">' +
    '  <div class="card"><h3 class="h-ico">' + Icons.svg('checkCircle') + 'Points clés</h3><ul class="keys">' + c.keys.map(function (k) { return '<li>' + notes(k) + '</li>'; }).join('') + '</ul></div>' +
    '  <div class="card"><h3 class="h-ico bad">' + Icons.svg('alert') + 'Erreurs fréquentes</h3><ul class="mistakes">' + c.mistakes.map(function (k) { return '<li>' + notes(k) + '</li>'; }).join('') + '</ul></div>' +
    '</div>' +
    '<div class="callout callout--ico" style="margin-top:40px">' + Icons.svg('bulb') + '<p><strong>Rappel tenue :</strong> pendant toute la coupe, seul le pouce actionne la lame mobile. ' +
    '<a href="#/ciseaux">Vérifiez votre geste avec l’analyseur caméra.</a></p></div>' +
    '<h2>Quiz</h2><div class="quiz-slot"></div>' +
    '<div class="done-bar">' +
    '  <label class="check"><input type="checkbox" data-done> J’ai pratiqué ce module</label>' +
    '  <div class="btn-row">' +
    (prev ? '<a class="btn ghost small" href="#/coupes/' + prev.id + '">' + Icons.svg('left') + UI.esc(prev.title) + '</a>' : '') +
    (next ? '<a class="btn small" href="#/coupes/' + next.id + '">' + UI.esc(next.title) + Icons.svg('right') + '</a>' : '') +
    '  </div></div>';

  if (c.id === 'fondamentaux') Diagrams.elevationExplorer(main.querySelector('.explorer'));
  UI.quiz(main.querySelector('.quiz-slot'), c.quiz, 'coupe-' + c.id);
  bindVideos(main);
  var cb = main.querySelector('[data-done]');
  cb.checked = Store.isDone(c.id);
  cb.addEventListener('change', function () { Store.setDone(c.id, cb.checked); });
};
