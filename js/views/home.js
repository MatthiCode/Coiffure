window.Views = window.Views || {};

Views.home = function (main) {
  var ids = COUPES.map(function (c) { return c.id; });
  var done = Store.doneCount(ids);
  var quizzes = Store.allQuiz();
  var quizCount = Object.keys(quizzes).length;
  var grip = Store.grip();

  var rows = [
    { href: '#/coupes', name: 'Coupes', text: COUPES.length + ' modules : fondamentaux, carrés, dégradés, couches, franges, coupes homme, bouclés, effilage.', meta: done + ' / ' + ids.length + ' validés' },
    { href: '#/couleur', name: 'Couleur', text: 'Hauteurs de ton, reflets, étoile d’Oswald, fonds d’éclaircissement, oxydants et calculateur de formule.', meta: quizzes.couleur ? 'Quiz ' + quizzes.couleur.score + '/' + quizzes.couleur.total : 'Quiz à faire' },
    { href: '#/cheveux', name: 'Cheveux', text: 'Textures 1A à 4C, structure, porosité, densité, cycle de vie et outil de diagnostic.', meta: quizzes.cheveux ? 'Quiz ' + quizzes.cheveux.score + '/' + quizzes.cheveux.total : 'Quiz à faire' },
    { href: '#/ciseaux', name: 'Ciseaux', text: 'Anatomie, tenue correcte, exercices et analyseur caméra : seul le pouce doit bouger.', meta: grip.sessions ? grip.sessions + ' série(s)' : 'Analyseur caméra' }
  ];

  main.innerHTML =
    '<section class="hero">' +
    '  <div><h1 class="page-title">Apprendre le métier, <em>geste</em> après geste.</h1>' +
    '    <p class="lead">Des modules de coupe pas à pas, la colorimétrie expliquée simplement, les différents types de cheveux, et un analyseur caméra pour apprendre à tenir ses ciseaux comme un·e pro.</p>' +
    '    <div class="btn-row"><a class="btn" href="#/coupes/fondamentaux" data-magnetic>Commencer</a>' +
    '    <a class="btn ghost" href="#/ciseaux?onglet=analyseur">Tester ma tenue de ciseaux</a></div></div>' +
    '  <div class="hero-art">' + Diagrams.heroArt() + '</div>' +
    '</section>' +
    '<div class="stats">' +
    '  <div class="stat"><b>' + done + '/' + ids.length + '</b><span>modules de coupe validés</span></div>' +
    '  <div class="stat"><b>' + quizCount + '</b><span>quiz réalisés</span></div>' +
    '  <div class="stat"><b>' + (grip.best === null ? '—' : grip.best + ' %') + '</b><span>meilleur score ciseaux</span></div>' +
    '</div>' +
    '<h2 style="margin-top:0;margin-bottom:36px">Les espaces d’apprentissage</h2>' +
    '<div class="plist">' + rows.map(function (r) {
      return '<a class="prow" href="' + r.href + '"><span class="prow__name">' + r.name + '</span>' +
        '<span class="prow__desc">' + UI.esc(r.text) + '</span><span class="prow__meta">' + UI.esc(r.meta) + '</span>' +
        '<span class="prow__arrow" aria-hidden="true">' + Icons.svg('right') + '</span></a>';
    }).join('') + '</div>' +
    '<h2 style="margin-bottom:36px">Parcours conseillé</h2>' +
    '<ol class="path">' +
    '  <li><b>Tenue des ciseaux</b><span>La base de tout. Entraînez-vous avec l’analyseur jusqu’à 90 % de coupes propres.</span></li>' +
    '  <li><b>Les fondamentaux</b><span>Sections, élévation, guide, projection.</span></li>' +
    '  <li><b>Les types de cheveux</b><span>Savoir faire un diagnostic avant toute prestation.</span></li>' +
    '  <li><b>Les coupes</b><span>Du carré droit aux coupes courtes et aux cheveux bouclés.</span></li>' +
    '  <li><b>La colorimétrie</b><span>Hauteurs de ton, reflets, neutralisation, oxydants.</span></li>' +
    '</ol>' +
    '<p class="small muted" style="margin-top:56px">Votre progression est enregistrée uniquement sur cet appareil. ' +
    '<button class="link-btn" type="button" data-reset>Réinitialiser ma progression</button></p>';

  main.querySelector('[data-reset]').addEventListener('click', function () {
    if (window.confirm('Effacer toute votre progression sur cet appareil ?')) { Store.reset(); Views.home(main); }
  });
};
