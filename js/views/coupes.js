window.Views = window.Views || {};

Views.coupes = function (main) {
  var levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];
  main.innerHTML =
    '<h1>Les coupes</h1>' +
    '<p class="lead">Chaque module contient une fiche technique, les étapes pas à pas, les points clés, les erreurs fréquentes et un quiz. Validez un module quand vous l’avez pratiqué.</p>' +
    '<div class="tabs" role="tablist" aria-label="Filtrer par niveau"></div>' +
    '<div class="grid grid-3 list"></div>';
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
      list.appendChild(UI.el(
        '<a class="card module-card" href="#/coupes/' + c.id + '">' +
        '<div style="display:flex;gap:12px;align-items:center"><span class="icon" aria-hidden="true">' + c.icon + '</span>' +
        '<div class="chips" style="margin:0"><span class="chip">' + c.level + '</span><span class="chip">' + c.duration + '</span>' +
        (c.elevation !== null ? '<span class="chip accent">' + c.elevation + '°</span>' : '') + '</div></div>' +
        '<h3>' + UI.esc(c.title) + '</h3><p>' + UI.esc(c.summary) + '</p>' +
        '<div class="meta"><span>' + (Store.isDone(c.id) ? '<span class="done-badge">✓ Validé</span>' : 'À découvrir') + '</span>' +
        '<span>' + (q ? 'Quiz ' + q.score + '/' + q.total : '') + '</span></div></a>'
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

  main.innerHTML =
    '<nav class="breadcrumb"><a href="#/coupes">← Toutes les coupes</a></nav>' +
    '<div class="lesson-head">' +
    '  <div><div class="chips"><span class="chip">' + c.level + '</span><span class="chip">' + c.duration + '</span>' +
    (c.elevation !== null ? '<span class="chip accent">Élévation ' + c.elevation + '°</span>' : '') + '</div>' +
    '  <h1>' + UI.esc(c.title) + '</h1><p class="lead">' + UI.esc(c.intro) + '</p>' +
    (c.tools ? '<p class="small"><strong>Matériel :</strong> ' + c.tools.map(UI.esc).join(' · ') + '</p>' : '') +
    '  </div>' +
    '  <figure class="figure" style="margin:0">' + Diagrams.silhouette(c.silhouette, c.title) +
    (c.elevation !== null ? Diagrams.angleDiagram(c.elevation) : '') +
    '  <figcaption>Silhouette' + (c.elevation !== null ? ' et élévation de référence' : '') + '</figcaption></figure>' +
    '</div>' +
    '<div class="explorer"></div>' +
    '<h2>Fiche technique</h2>' +
    '<div class="card"><dl class="kv">' + c.tech.map(function (t) { return '<dt>' + UI.esc(t[0]) + '</dt><dd>' + UI.esc(t[1]) + '</dd>'; }).join('') + '</dl></div>' +
    '<h2>Étapes</h2>' +
    '<ol class="steps">' + c.steps.map(function (s) { return '<li><h4>' + UI.esc(s[0]) + '</h4><p>' + UI.esc(s[1]) + '</p></li>'; }).join('') + '</ol>' +
    '<div class="grid grid-2">' +
    '  <div class="card"><h3>Points clés</h3><ul class="keys">' + c.keys.map(function (k) { return '<li>' + UI.esc(k) + '</li>'; }).join('') + '</ul></div>' +
    '  <div class="card"><h3>Erreurs fréquentes</h3><ul class="mistakes">' + c.mistakes.map(function (k) { return '<li>' + UI.esc(k) + '</li>'; }).join('') + '</ul></div>' +
    '</div>' +
    '<div class="callout" style="margin-top:20px"><p><strong>Rappel tenue :</strong> pendant toute la coupe, seul le pouce actionne la lame mobile. ' +
    '<a href="#/ciseaux">Vérifiez votre geste avec l’analyseur caméra.</a></p></div>' +
    '<h2>Quiz</h2><div class="quiz-slot"></div>' +
    '<div class="card" style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">' +
    '  <label style="display:flex;gap:10px;align-items:center;font-weight:600;cursor:pointer"><input type="checkbox" data-done style="width:20px;height:20px;accent-color:var(--accent)"> J’ai pratiqué ce module</label>' +
    '  <div class="btn-row">' +
    (prev ? '<a class="btn ghost small" href="#/coupes/' + prev.id + '">← ' + UI.esc(prev.title) + '</a>' : '') +
    (next ? '<a class="btn small" href="#/coupes/' + next.id + '">' + UI.esc(next.title) + ' →</a>' : '') +
    '  </div></div>';

  if (c.id === 'fondamentaux') Diagrams.elevationExplorer(main.querySelector('.explorer'));
  UI.quiz(main.querySelector('.quiz-slot'), c.quiz, 'coupe-' + c.id);
  var cb = main.querySelector('[data-done]');
  cb.checked = Store.isDone(c.id);
  cb.addEventListener('change', function () { Store.setDone(c.id, cb.checked); });
};
