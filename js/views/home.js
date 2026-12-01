window.Views = window.Views || {};

Views.home = function (main) {
  var ids = COUPES.map(function (c) { return c.id; });
  var done = Store.doneCount(ids);
  var quizzes = Store.allQuiz();
  var quizCount = Object.keys(quizzes).length;
  var grip = Store.grip();

  main.innerHTML =
    '<section class="hero">' +
    '  <div><span class="chip accent">Formation coiffure</span>' +
    '    <h1>Apprenez le métier, geste après geste.</h1>' +
    '    <p class="lead">Des modules de coupe pas à pas, la colorimétrie expliquée simplement, les différents types de cheveux, et un analyseur caméra pour apprendre à tenir vos ciseaux comme un·e pro.</p>' +
    '    <div class="btn-row"><a class="btn" href="#/coupes/fondamentaux">Commencer par les fondamentaux</a>' +
    '    <a class="btn ghost" href="#/ciseaux">Tester ma tenue de ciseaux</a></div></div>' +
    '  <div class="hero-art">' + Diagrams.heroArt() + '</div>' +
    '</section>' +
    '<div class="stats">' +
    '  <div class="stat"><b>' + done + ' / ' + ids.length + '</b><span>modules de coupe validés</span></div>' +
    '  <div class="stat"><b>' + quizCount + '</b><span>quiz réalisés</span></div>' +
    '  <div class="stat"><b>' + (grip.best === null ? '—' : grip.best + ' %') + '</b><span>meilleur score ciseaux</span></div>' +
    '</div>' +
    '<h2>Les espaces d’apprentissage</h2>' +
    '<div class="grid grid-2 home-cards"></div>' +
    '<h2>Parcours conseillé</h2>' +
    '<ol class="muted">' +
    '  <li><strong>Tenue des ciseaux</strong> : la base de tout. Entraînez-vous avec l’analyseur jusqu’à 90 % de coupes propres.</li>' +
    '  <li><strong>Les fondamentaux</strong> : sections, élévation, guide, projection.</li>' +
    '  <li><strong>Les types de cheveux</strong> : savoir faire un diagnostic avant toute prestation.</li>' +
    '  <li><strong>Les coupes</strong> : du carré droit aux coupes courtes et aux cheveux bouclés.</li>' +
    '  <li><strong>La colorimétrie</strong> : hauteurs de ton, reflets, neutralisation, oxydants.</li>' +
    '</ol>' +
    '<p class="small muted" style="margin-top:24px">Votre progression est enregistrée uniquement sur cet appareil. ' +
    '<button class="btn ghost small" type="button" data-reset>Réinitialiser ma progression</button></p>';

  var cards = [
    { href: '#/coupes', icon: '✂', title: 'Les coupes', text: COUPES.length + ' modules : fondamentaux, carrés, dégradés, couches, franges, coupes homme, bouclés, effilage.', meta: done + ' / ' + ids.length + ' validés', pct: done / ids.length },
    { href: '#/couleur', icon: '◐', title: 'Colorimétrie', text: 'Hauteurs de ton, reflets, étoile d’Oswald, fonds d’éclaircissement, oxydants et calculateur de formule.', meta: quizzes.couleur ? 'Quiz : ' + quizzes.couleur.score + '/' + quizzes.couleur.total : 'Quiz à faire' },
    { href: '#/cheveux', icon: '〰', title: 'Types de cheveux', text: 'Textures 1A à 4C, structure, porosité, densité, cycle de vie et outil de diagnostic.', meta: quizzes.cheveux ? 'Quiz : ' + quizzes.cheveux.score + '/' + quizzes.cheveux.total : 'Quiz à faire' },
    { href: '#/ciseaux', icon: '◎', title: 'Atelier ciseaux', text: 'Anatomie des ciseaux, tenue correcte, exercices et analyseur caméra : seul le pouce doit bouger.', meta: grip.sessions ? grip.sessions + ' série(s) réalisée(s)' : 'Analyseur caméra' }
  ];
  var wrap = main.querySelector('.home-cards');
  cards.forEach(function (c) {
    wrap.appendChild(UI.el(
      '<a class="card module-card" href="' + c.href + '"><span class="icon" aria-hidden="true">' + c.icon + '</span>' +
      '<h3>' + c.title + '</h3><p>' + UI.esc(c.text) + '</p>' +
      (c.pct !== undefined ? '<div class="progress" aria-hidden="true"><span style="width:' + Math.round(c.pct * 100) + '%"></span></div>' : '') +
      '<div class="meta"><span>' + UI.esc(c.meta) + '</span><span aria-hidden="true">→</span></div></a>'
    ));
  });

  main.querySelector('[data-reset]').addEventListener('click', function () {
    if (window.confirm('Effacer toute votre progression sur cet appareil ?')) { Store.reset(); Views.home(main); }
  });
};
