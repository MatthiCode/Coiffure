/* Routeur minimal basé sur le hash (#/coupes/carre-droit) et menu mobile. Les animations sont dans motion.js. */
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

  // ---------- Menu mobile ----------
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    Motion.lock(open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

  function render() {
    var path = (location.hash || '#/').slice(1).split('?')[0];
    if (current && current.destroy) current.destroy();
    current = null;
    if (menu.classList.contains('is-open')) setMenu(false);
    Motion.leave();
    var match = null, route = null;
    for (var i = 0; i < routes.length; i++) {
      match = path.match(routes[i].re);
      if (match) { route = routes[i]; break; }
    }
    main.innerHTML = '';
    if (!route) {
      main.innerHTML = '<h1>Page introuvable</h1><p><a href="#/">Retour à l’accueil</a></p>';
    } else {
      try {
        current = route.view(match) || null;
      } catch (err) {
        // Une erreur dans un écran ne doit jamais laisser l’application bloquée sur le rideau.
        console.error(err);
        main.innerHTML = '<h1>Oups</h1><p>Cette page n’a pas pu s’afficher. Rechargez la page ; si le problème continue, videz le cache du navigateur.</p><p><a href="#/">Retour à l’accueil</a></p>';
      }
    }
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (route && a.dataset.nav === route.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var h1 = main.querySelector('h1');
    var title = route && route.title ? route.title : (h1 ? h1.textContent : '');
    document.title = (title && title !== 'Accueil' ? title + ' · ' : '') + 'Quemen’Hair Académie';
    main.focus({ preventScroll: true });
    Motion.enter(main);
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
