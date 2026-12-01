/* Routeur minimal basé sur le hash (#/coupes/carre-droit). Fonctionne aussi en ouvrant index.html directement. */
(function () {
  var main = document.getElementById('app');
  var current = null;

  var routes = [
    { re: /^\/?$/, nav: 'home', title: 'Accueil', view: function () { return Views.home(main); } },
    { re: /^\/coupes\/?$/, nav: 'coupes', title: 'Les coupes', view: function () { return Views.coupes(main); } },
    { re: /^\/coupes\/([\w-]+)$/, nav: 'coupes', title: null, view: function (m) { return Views.coupe(main, m[1]); } },
    { re: /^\/couleur\/?$/, nav: 'couleur', title: 'Colorimétrie', view: function () { return Views.couleur(main); } },
    { re: /^\/cheveux\/?$/, nav: 'cheveux', title: 'Types de cheveux', view: function () { return Views.cheveux(main); } },
    { re: /^\/ciseaux\/?$/, nav: 'ciseaux', title: 'Atelier ciseaux', view: function () { return Views.ciseaux(main); } }
  ];

  function render() {
    var path = (location.hash || '#/').slice(1).split('?')[0];
    if (current && current.destroy) current.destroy();
    current = null;
    var match = null, route = null;
    for (var i = 0; i < routes.length; i++) {
      match = path.match(routes[i].re);
      if (match) { route = routes[i]; break; }
    }
    main.innerHTML = '';
    if (!route) {
      main.innerHTML = '<h1>Page introuvable</h1><p><a href="#/">Retour à l’accueil</a></p>';
    } else {
      current = route.view(match) || null;
    }
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', !!route && a.dataset.nav === route.nav);
      if (route && a.dataset.nav === route.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var h1 = main.querySelector('h1');
    var title = route && route.title ? route.title : (h1 ? h1.textContent : '');
    document.title = (title && title !== 'Accueil' ? title + ' · ' : '') + 'Coiffure Académie';
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', render);
  render();

  // Mode hors ligne (uniquement servi en http/https).
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* facultatif */ });
    });
  }
})();
