window.Views = window.Views || {};

(function () {
  var H = window.CHEVEUX;

  function texturesTab(panel) {
    panel.innerHTML = '<p>La classification la plus utilisée en salon décrit la <strong>forme naturelle</strong> du cheveu en 4 types (raides, ondulés, bouclés, crépus), ' +
      'chacun divisé en A, B, C selon la taille de l’ondulation. Une même tête mélange souvent plusieurs types (nuque plus bouclée, dessus plus ouvert…).</p>';
    H.textures.forEach(function (t) {
      var sec = UI.el('<section style="margin-bottom:28px"><h2 style="margin-top:8px">' + UI.esc(t.name) + '</h2><div class="texture-grid"></div>' +
        '<div class="callout" style="margin-top:12px"><p><strong>En coupe et en soin :</strong> ' + UI.esc(t.conseils) + '</p></div></section>');
      var grid = sec.querySelector('.texture-grid');
      t.variants.forEach(function (v) {
        grid.appendChild(UI.el('<div class="card texture">' + Diagrams.textureSvg(v.wave, 'Texture ' + v.code) +
          '<h4>' + v.code + '</h4><p>' + UI.esc(v.desc) + '</p></div>'));
      });
      panel.appendChild(sec);
    });
  }

  function structureTab(panel) {
    panel.innerHTML =
      '<div class="hair-anatomy"><div class="figure">' + Diagrams.hairStructure() + '<figcaption>Coupe transversale d’un cheveu</figcaption></div><div class="list"></div></div>' +
      '<h2>Le cycle de vie du cheveu</h2><div class="grid grid-3 cycle"></div>' +
      '<div class="callout" style="margin-top:16px"><p><strong>Composition :</strong> le cheveu est constitué à environ 95 % de kératine, une protéine riche en soufre. ' +
      'Les ponts disulfures entre les chaînes de kératine lui donnent sa forme : la permanente et le lissage chimique agissent en les cassant puis en les reformant. ' +
      'Les liaisons hydrogène, elles, se cassent avec l’eau et se reforment en séchant : c’est pourquoi un brushing tient jusqu’au prochain contact avec l’humidité.</p></div>' +
      '<div class="callout"><p><strong>pH :</strong> le cheveu et le cuir chevelu sont légèrement acides (pH ≈ 4,5 à 5,5). Les produits alcalins (colorations, décolorations, permanentes) ouvrent la cuticule ; ' +
      'les soins acides (après-shampooing, soins post-couleur) la referment et rendent la brillance.</p></div>';
    var list = panel.querySelector('.list');
    H.structure.forEach(function (s) {
      list.appendChild(UI.el('<div style="margin-bottom:12px"><h3 style="margin-bottom:4px">' + UI.esc(s.name) + '</h3><p class="muted" style="margin:0">' + UI.esc(s.desc) + '</p></div>'));
    });
    var cyc = panel.querySelector('.cycle');
    H.cycle.forEach(function (c, i) {
      cyc.appendChild(UI.el('<div class="card"><span class="chip accent">Phase ' + (i + 1) + '</span><h3 style="margin-top:8px">' + UI.esc(c.name) + '</h3><p class="muted small" style="margin:0">' + UI.esc(c.desc) + '</p></div>'));
    });
  }

  function proprietesTab(panel) {
    panel.innerHTML = '<p>Au-delà de la forme, quatre propriétés guident le choix de la coupe, des produits et des techniques chimiques. On les évalue lors du diagnostic, avant toute prestation.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Propriété</th><th>Comment l’évaluer</th><th>Résultats possibles</th></tr></thead><tbody>' +
      H.proprietes.map(function (p) {
        return '<tr><td><strong>' + UI.esc(p.name) + '</strong></td><td>' + UI.esc(p.how) + '</td><td>' + UI.esc(p.values) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="callout warn" style="margin-top:16px"><p><strong>Diamètre ≠ densité.</strong> Une personne peut avoir des cheveux fins (diamètre) mais très nombreux (densité forte), ou épais mais peu nombreux. ' +
      'Le diamètre guide la technique (effilage, élévation), la densité guide la quantité de masse à retirer.</p></div>' +
      '<h2>Implantation : épis, tourbillons, lignes</h2><ul class="keys">' + H.implantation.map(function (i) { return '<li>' + UI.esc(i) + '</li>'; }).join('') + '</ul>';
  }

  function advice(a) {
    var cut = [], care = [], chem = [];
    var forme = {
      raides: 'Les lignes nettes et graphiques (carré, frange droite) ressortent parfaitement. Chaque erreur de ligne se voit : soignez la précision.',
      ondules: 'Les couches libèrent l’ondulation. Évitez une masse trop lourde en bas (effet triangle). Coupez avec une tension légère.',
      boucles: 'Coupe à sec, boucle par boucle, sans tension. Pas d’effilage ni de rasoir. Prévoir 30 à 50 % de rétrécissement.',
      crepus: 'Coupe à sec ou sur cheveux étirés selon la forme. Démêlage doux sur cheveux nourris. Prévoir un fort rétrécissement.'
    };
    if (a.forme) cut.push(forme[a.forme]);
    if (a.diametre === 'fin') cut.push('Cheveux fins : privilégiez les lignes pleines et peu de dégradé ; texturisez très légèrement (pointcut) plutôt qu’avec des sculpteurs.');
    if (a.diametre === 'epais') cut.push('Cheveux épais : désépaississez à l’intérieur de la masse (sculpteurs à mi-longueur, couches internes), jamais à la racine.');
    if (a.densite === 'faible') cut.push('Densité faible : gardez du poids sur la ligne de contour, évitez de trop alléger.');
    if (a.densite === 'forte') cut.push('Densité forte : retirez de la masse pour que la coupe garde sa forme et sèche plus vite.');
    if (a.porosite === 'forte') {
      care.push('Porosité forte : soins réparateurs et protéinés, protection thermique systématique.');
      chem.push('La couleur prend vite et fort puis dégorge : oxydant faible sur les longueurs, temps de pose réduit, pré-pigmentation pour foncer.');
    }
    if (a.porosite === 'faible') {
      care.push('Porosité faible : produits légers, utiliser une source de chaleur douce pour faire pénétrer les soins.');
      chem.push('La couleur pénètre plus lentement : respecter le temps de pose complet ; la couverture des cheveux blancs peut être plus difficile.');
    }
    if (a.porosite === 'moyenne') care.push('Porosité moyenne : cheveu équilibré, soins classiques.');
    if (a.cuir === 'gras') care.push('Cuir chevelu gras : shampooing doux (fréquence adaptée), pas de soin gras sur les racines, massage léger.');
    if (a.cuir === 'sec') care.push('Cuir chevelu sec : shampooing doux hydratant, eau tiède, éviter les produits décapants.');
    if (a.cuir === 'sensible') chem.push('Cuir chevelu sensible ou irrité : aucune technique chimique. Orienter vers un médecin en cas de lésions, rougeurs importantes ou chute anormale.');
    if (a.forme === 'boucles' || a.forme === 'crepus') care.push('Cheveux naturellement plus secs : hydratation (après-shampooing, masques, leave-in) et coiffage sans brosser à sec.');
    return { cut: cut, care: care, chem: chem };
  }

  function diagnosticTab(panel) {
    var answers = {};
    panel.innerHTML = '<p>Faites le diagnostic d’un·e modèle ou d’un·e client·e (ou le vôtre). L’outil propose une synthèse des points d’attention pour la coupe, les soins et les techniques chimiques.</p>' +
      '<div class="grid grid-2"><div class="card steps-box"></div><div class="result-box" aria-live="polite"></div></div>';
    var box = panel.querySelector('.steps-box');
    var out = panel.querySelector('.result-box');
    H.diagnostic.forEach(function (d) {
      var step = UI.el('<div class="diag-step"><p>' + UI.esc(d.q) + '</p><div class="choice-row"></div></div>');
      var row = step.querySelector('.choice-row');
      d.options.forEach(function (o) {
        var b = UI.el('<button type="button" aria-pressed="false">' + UI.esc(o[1]) + '</button>');
        b.addEventListener('click', function () {
          answers[d.id] = o[0];
          row.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          render();
        });
        row.appendChild(b);
      });
      box.appendChild(step);
    });
    function list(title, items) {
      return items.length ? '<h3>' + title + '</h3><ul>' + items.map(function (i) { return '<li>' + UI.esc(i) + '</li>'; }).join('') + '</ul>' : '';
    }
    function render() {
      var n = Object.keys(answers).length;
      if (!n) { out.innerHTML = '<h3>Fiche diagnostic</h3><p class="muted" style="margin:0">Répondez aux questions : la synthèse s’affiche ici au fur et à mesure.</p>'; return; }
      var a = advice(answers);
      var labels = H.diagnostic.map(function (d) {
        var o = d.options.filter(function (x) { return x[0] === answers[d.id]; })[0];
        return o ? '<span class="chip accent">' + UI.esc(o[1].split(' — ')[0]) + '</span>' : '';
      }).join('');
      out.innerHTML = '<h3>Fiche diagnostic</h3><div class="chips">' + labels + '</div>' +
        list('Coupe', a.cut) + list('Soins', a.care) + list('Coloration & techniques chimiques', a.chem) +
        (n < H.diagnostic.length ? '<p class="small muted" style="margin:0">' + (H.diagnostic.length - n) + ' question(s) restante(s).</p>' : '');
    }
    render();
  }

  Views.cheveux = function (main) {
    main.innerHTML = '<h1>Les types de cheveux</h1><p class="lead">Savoir lire un cheveu avant de le couper, le colorer ou le soigner : c’est la base du diagnostic.</p><div class="slot"></div>';
    UI.tabs(main.querySelector('.slot'), [
      { id: 'textures', label: 'Textures 1A → 4C', render: texturesTab },
      { id: 'structure', label: 'Structure & cycle', render: structureTab },
      { id: 'proprietes', label: 'Propriétés & implantation', render: proprietesTab },
      { id: 'diagnostic', label: 'Outil de diagnostic', render: diagnosticTab },
      { id: 'quiz', label: 'Quiz', render: function (p) { UI.quiz(p, H.quiz, 'cheveux'); } }
    ], UI.queryParam('onglet'));
  };
})();
