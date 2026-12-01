window.Views = window.Views || {};

Views.ciseaux = function (main) {
  var S = window.CISEAUX;
  main.innerHTML =
    '<h1>Atelier ciseaux</h1>' +
    '<p class="lead">Une bonne tenue rend la coupe précise et protège vos mains pour toute votre carrière. La règle d’or : <strong>la lame fixe ne bouge jamais, seul le pouce travaille.</strong></p>' +
    '<div class="btn-row" style="margin-bottom:8px"><a class="btn" href="#/ciseaux?onglet=analyseur" data-goto="analyseur">Ouvrir l’analyseur caméra</a></div>' +
    '<div class="slot"></div>';

  var analyzerInstance = null;

  function theory(panel) {
    panel.innerHTML =
      '<h2 style="margin-top:0">Anatomie des ciseaux</h2>' +
      '<div class="figure" style="margin-bottom:16px"><div style="max-width:560px;margin:0 auto">' + Diagrams.scissorsDiagram() + '</div>' + '</div>' +
      '<div class="card"><dl class="kv">' + S.parties.map(function (p) { return '<dt>' + UI.esc(p[0]) + '</dt><dd>' + UI.esc(p[1]) + '</dd>'; }).join('') + '</dl></div>' +
      '<h2>La tenue correcte, étape par étape</h2>' +
      '<div class="grip-steps">' + S.grip.map(function (g) { return '<div class="card grip-step"><h4>' + UI.esc(g[0]) + '</h4><p>' + UI.esc(g[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="callout" style="margin-top:16px"><p><strong>Tenue en paume.</strong> ' + UI.esc(S.paume) + '</p></div>' +
      '<div class="grid grid-2" style="margin-top:16px">' +
      '<div class="card"><h3>Erreurs fréquentes</h3><ul class="mistakes">' + S.erreurs.map(function (e) { return '<li>' + UI.esc(e) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>Entretien et choix</h3><ul class="keys">' + S.entretien.map(function (e) { return '<li>' + UI.esc(e) + '</li>'; }).join('') + '</ul></div>' +
      '</div>';
  }

  function exercises(panel) {
    panel.innerHTML = '<p>À faire chaque jour quelques minutes, au début lentement. La vitesse vient d’elle-même quand le geste est juste.</p>' +
      '<ol class="steps">' + S.exercices.map(function (e) { return '<li><h4>' + UI.esc(e[0]) + '</h4><p>' + UI.esc(e[1]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="callout ok"><p><strong>Objectif :</strong> 3 séries consécutives à 90 % ou plus dans l’analyseur en mode « Normal », puis en mode « Exigeant ».</p></div>';
  }

  function analyzerTab(panel) {
    panel.innerHTML =
      '<div class="callout"><p><strong>Comment ça marche ?</strong> L’analyseur repère les 21 articulations de votre main et calcule le mouvement de chaque doigt <em>par rapport à la paume</em>. ' +
      'Vous pouvez donc bouger la main librement : seul compte le mouvement des doigts entre eux. Le pouce (en bleu) doit bouger ; les autres doigts doivent rester verts.</p></div>';
    analyzerInstance = Analyzer.mount(panel);
  }

  var slot = main.querySelector('.slot');
  var tabs = UI.tabs(slot, [
    { id: 'tenue', label: 'Tenue & anatomie', render: function (p) { stopAnalyzer(); theory(p); } },
    { id: 'exercices', label: 'Exercices', render: function (p) { stopAnalyzer(); exercises(p); } },
    { id: 'analyseur', label: 'Analyseur caméra', render: function (p) { stopAnalyzer(); analyzerTab(p); } }
  ], UI.queryParam('onglet'));

  main.querySelector('[data-goto]').addEventListener('click', function (e) {
    e.preventDefault();
    tabs.show('analyseur');
    slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function stopAnalyzer() {
    if (analyzerInstance) { analyzerInstance.destroy(); analyzerInstance = null; }
  }

  return { destroy: stopAnalyzer };
};
