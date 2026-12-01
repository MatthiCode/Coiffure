window.Views = window.Views || {};

(function () {
  var C = window.COULEUR;

  function neutraliserFond(n) {
    if (n <= 4) return { color: 'Vert', reflet: '.7 (vert / mat)', hex: '#4f9a52' };
    if (n === 5) return { color: 'Bleu-vert', reflet: '.1 associé à un mat (.7)', hex: '#3f8a8a' };
    if (n <= 7) return { color: 'Bleu', reflet: '.1 (cendré)', hex: '#3d6fb6' };
    if (n === 8) return { color: 'Bleu-violet', reflet: '.12 ou .21 (cendré irisé)', hex: '#5a5fae' };
    return { color: 'Violet', reflet: '.2 (irisé)', hex: '#7d4ea0' };
  }

  function levelsTab(panel) {
    panel.innerHTML =
      '<p>La <strong>hauteur de ton</strong> indique si un cheveu est clair ou foncé, de 1 (noir) à 10 (blond très très clair). ' +
      'C’est le premier chiffre d’une nuance. Cliquez sur une hauteur pour voir son fond d’éclaircissement.</p>' +
      '<div class="levels" role="group" aria-label="Hauteurs de ton"></div>' +
      '<div class="result-box" style="margin-top:16px" aria-live="polite"></div>' +
      '<h3 style="margin-top:24px">Qu’est-ce que le fond d’éclaircissement ?</h3>' +
      '<p>Quand on éclaircit un cheveu, on détruit d’abord les pigments foncés (eumélanine). Il reste des pigments chauds (phéomélanine) : ' +
      'rouge sur les bruns, orange sur les châtains et blonds foncés, jaune sur les blonds clairs. Ce pigment résiduel est le <strong>fond d’éclaircissement</strong>. ' +
      'Il s’ajoute toujours à la couleur appliquée : il faut le neutraliser pour obtenir un résultat froid, ou s’en servir pour un résultat chaud.</p>';
    var wrap = panel.querySelector('.levels');
    var out = panel.querySelector('.result-box');
    function show(l) {
      wrap.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.n === l.n ? 'true' : 'false'); });
      var neu = neutraliserFond(l.n);
      out.innerHTML = '<h3>' + l.n + ' — ' + l.name + '</h3>' +
        '<p><span class="swatch-dot" style="background:' + l.hex + '"></span>Couleur naturelle de référence</p>' +
        '<p><span class="swatch-dot" style="background:' + l.fondHex + '"></span>Fond d’éclaircissement : <strong>' + l.fond + '</strong></p>' +
        '<p style="margin:0"><span class="swatch-dot" style="background:' + neu.hex + '"></span>Pour le neutraliser : <strong>' + neu.color + '</strong> → reflet ' + neu.reflet + '</p>';
    }
    C.levels.forEach(function (l) {
      var b = UI.el('<button type="button" class="level-swatch' + (l.n >= 8 ? ' light' : '') + '" data-n="' + l.n + '" style="background:' + l.hex + '" aria-pressed="false">' +
        '<span>' + l.n + '</span></button>');
      b.setAttribute('aria-label', l.n + ' — ' + l.name);
      b.addEventListener('click', function () { show(l); });
      wrap.appendChild(b);
    });
    show(C.levels[5]);
  }

  function decode(str) {
    var m = String(str).trim().replace(',', '.').replace('/', '.').match(/^(\d{1,2})(?:\.(\d)(\d)?)?$/);
    if (!m) return null;
    var n = +m[1];
    if (n < 1 || n > 12) return null;
    var lvl = n <= 10 ? C.levels[n - 1].name : 'Super éclaircissant (série spéciale, éclaircit fortement)';
    var refletName = function (d) {
      var r = C.reflets.filter(function (x) { return x.n === '.' + d; })[0];
      return r ? r.name.toLowerCase() : (d === '8' || d === '9' ? 'selon le nuancier de la marque' : 'inconnu');
    };
    var parts = ['<strong>' + n + '</strong> = hauteur de ton : ' + lvl + '.'];
    if (m[2] !== undefined) {
      var x = m[2], y = m[3];
      if (x === '0' && !y) parts.push('<strong>.0</strong> = naturel (pas de reflet) : couvre bien les cheveux blancs.');
      else if (x === '0' && y === '0') parts.push('<strong>.00</strong> = naturel intense : couverture renforcée des cheveux blancs.');
      else if (x === '0') parts.push('<strong>.0' + y + '</strong> = base naturelle dominante avec un léger reflet ' + refletName(y) + '.');
      else {
        parts.push('<strong>.' + x + '</strong> = reflet principal ' + refletName(x) + '.');
        if (y && y === x) parts.push('<strong>' + y + '</strong> (répété) = reflet ' + refletName(x) + ' intensifié.');
        else if (y && y === '0') parts.push('<strong>0</strong> en second = reflet adouci par une base naturelle.');
        else if (y) parts.push('<strong>' + y + '</strong> = reflet secondaire ' + refletName(y) + ', plus discret.');
      }
    } else {
      parts.push('Pas de reflet indiqué : nuance naturelle.');
    }
    return parts;
  }

  function refletsTab(panel) {
    panel.innerHTML =
      '<p>Le <strong>reflet</strong> est le ou les chiffres après le point (ou la barre). Le premier est le reflet principal, le second le reflet secondaire.</p>' +
      '<div class="reflet-grid"></div>' +
      '<p class="small muted" style="margin-top:8px">La numérotation .1 à .7 est la plus répandue en France ; les reflets .8 et .9 varient selon les marques. Vérifiez toujours le nuancier.</p>' +
      '<h3 style="margin-top:24px">Lire une nuance</h3>' +
      '<label class="field" style="max-width:320px"><span>Tapez une nuance (ex. 7.43, 9.1, 5.66, 6.0)</span><input type="text" inputmode="decimal" value="7.43" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:500 1rem var(--font)"></label>' +
      '<div class="result-box" aria-live="polite"></div>';
    var grid = panel.querySelector('.reflet-grid');
    C.reflets.forEach(function (r) {
      grid.appendChild(UI.el('<div class="reflet"><span class="num" style="background:' + r.color + '">' + r.n.split(' ')[0] + '</span>' +
        '<div><b>' + UI.esc(r.name) + '</b><span>' + UI.esc(r.desc) + '</span></div></div>'));
    });
    var input = panel.querySelector('input');
    var out = panel.querySelector('.result-box');
    function run() {
      var parts = decode(input.value);
      out.innerHTML = parts ? '<ul style="margin:0">' + parts.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' :
        '<p style="margin:0" class="muted">Format attendu : un chiffre de 1 à 12, puis éventuellement un point et un ou deux chiffres (ex. 6.34).</p>';
    }
    input.addEventListener('input', run);
    run();
  }

  function wheelTab(panel) {
    var cx = 160, cy = 160, R = 140, r = 58;
    var segs = C.wheel.map(function (w, i) {
      var a0 = (i * 60 - 90 - 30) * Math.PI / 180, a1 = (i * 60 - 90 + 30) * Math.PI / 180;
      var p = function (rad, a) { return (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1); };
      var mid = (i * 60 - 90) * Math.PI / 180;
      return '<g class="seg" data-id="' + w.id + '" tabindex="0" role="button" aria-label="' + w.name + '">' +
        '<path d="M' + p(r, a0) + ' L' + p(R, a0) + ' A' + R + ' ' + R + ' 0 0 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A' + r + ' ' + r + ' 0 0 0 ' + p(r, a0) + 'Z" fill="' + w.hex + '" stroke="var(--surface)" stroke-width="3"/>' +
        '<text x="' + (cx + 100 * Math.cos(mid)).toFixed(1) + '" y="' + (cy + 100 * Math.sin(mid) + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" style="pointer-events:none">' + w.name + '</text></g>';
    }).join('');
    panel.innerHTML =
      '<p>L’<strong>étoile d’Oswald</strong> (cercle chromatique) place face à face les couleurs <strong>complémentaires</strong>. ' +
      'Mélangées, deux complémentaires se neutralisent et donnent un ton neutre (brun/gris). C’est le principe de la neutralisation d’un reflet indésirable.</p>' +
      '<div class="wheel-wrap"><svg viewBox="0 0 320 320" role="group" aria-label="Étoile d’Oswald">' + segs +
      '<line class="axis" x1="160" y1="160" x2="160" y2="160" stroke="var(--text)" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<circle cx="160" cy="160" r="52" fill="var(--surface)"/><text class="center" x="160" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Cliquez</text></svg>' +
      '<div class="result-box" aria-live="polite"><h3>Choisissez le reflet à neutraliser</h3><p class="muted" style="margin:0">Cliquez sur une couleur : sa complémentaire s’affiche, avec le reflet à utiliser.</p></div></div>' +
      '<div class="callout" style="margin-top:20px"><p><strong>Couleurs primaires</strong> : jaune, rouge, bleu. <strong>Secondaires</strong> : orange (jaune + rouge), violet (rouge + bleu), vert (bleu + jaune). ' +
      'Les trois primaires mélangées donnent du brun : c’est ainsi qu’est construite une couleur naturelle.</p></div>' +
      '<h3>Exemples concrets en salon</h3><ul>' +
      '<li>Blond trop jaune après décoloration → patine violine (.2).</li>' +
      '<li>Châtain qui « tire sur l’orange » après éclaircissement → reflet cendré (.1).</li>' +
      '<li>Brun trop rouge → reflet mat/vert (.7).</li>' +
      '<li>À l’inverse, un blond « verdâtre » (cheveux décolorés + cendré trop fort, ou chlore) se corrige avec du rouge/cuivré.</li></ul>';
    var out = panel.querySelector('.result-box');
    var axis = panel.querySelector('.axis');
    function pick(id) {
      var w = C.wheel.filter(function (x) { return x.id === id; })[0];
      var o = C.wheel.filter(function (x) { return x.id === w.opposite; })[0];
      var i1 = C.wheel.indexOf(w), i2 = C.wheel.indexOf(o);
      var a1 = (i1 * 60 - 90) * Math.PI / 180, a2 = (i2 * 60 - 90) * Math.PI / 180;
      axis.setAttribute('x1', (160 + 120 * Math.cos(a1)).toFixed(1)); axis.setAttribute('y1', (160 + 120 * Math.sin(a1)).toFixed(1));
      axis.setAttribute('x2', (160 + 120 * Math.cos(a2)).toFixed(1)); axis.setAttribute('y2', (160 + 120 * Math.sin(a2)).toFixed(1));
      panel.querySelectorAll('.seg').forEach(function (g) { g.style.opacity = (g.dataset.id === w.id || g.dataset.id === o.id) ? 1 : 0.35; });
      panel.querySelector('.center').textContent = 'neutralise';
      out.innerHTML = '<h3><span class="swatch-dot" style="background:' + w.hex + '"></span>' + w.name + ' indésirable</h3>' +
        '<p>Couleur complémentaire : <span class="swatch-dot" style="background:' + o.hex + '"></span><strong>' + o.name + '</strong></p>' +
        '<p style="margin:0">Reflet à utiliser pour neutraliser : <strong>' + w.refletNeutre + '</strong></p>';
    }
    panel.querySelectorAll('.seg').forEach(function (g) {
      g.addEventListener('click', function () { pick(g.dataset.id); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.dataset.id); } });
    });
  }

  function oxyTab(panel) {
    panel.innerHTML =
      '<p>L’<strong>oxydant</strong> (eau oxygénée stabilisée) développe les pigments de la coloration et éclaircit le pigment naturel. ' +
      'Plus son volume est élevé, plus il éclaircit. Il se mélange généralement à parts égales (1 + 1) avec la crème colorante, ' +
      'parfois 1 + 1,5 ou 1 + 2 pour les super éclaircissants : suivez la fiche technique.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Volume</th><th>Concentration</th><th>Utilisation</th></tr></thead><tbody>' +
      C.oxydants.map(function (o) { return '<tr><td><strong>' + o.vol + '</strong></td><td>' + o.pct + '</td><td>' + UI.esc(o.use) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<h3 style="margin-top:24px">Les familles de coloration</h3>' +
      '<div class="grid grid-2">' + C.techniques.map(function (t) {
        return '<div class="card" style="box-shadow:none"><h3 style="font-size:1.02rem">' + UI.esc(t.name) + '</h3><p class="small muted" style="margin:0">' + UI.esc(t.desc) + '</p></div>';
      }).join('') + '</div>' +
      '<h3 style="margin-top:24px">Règles d’or</h3><ul class="keys">' + C.regles.map(function (r) { return '<li>' + UI.esc(r) + '</li>'; }).join('') + '</ul>' +
      '<div class="callout warn"><p><strong>Sécurité :</strong> gants obligatoires, pièce ventilée, test d’allergie 48 h avant une coloration d’oxydation, ' +
      'pas de coloration sur un cuir chevelu irrité ou lésé, ni sur des cheveux traités au henné ou aux sels métalliques sans test préalable sur mèche.</p></div>';
  }

  function calcTab(panel) {
    var opts = function (from, to, sel) {
      var s = '';
      for (var i = from; i <= to; i++) s += '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + i + ' — ' + C.levels[i - 1].name + '</option>';
      return s;
    };
    panel.innerHTML =
      '<p>Cet outil vous aide à raisonner une formule. Il donne une <strong>démarche</strong>, pas une recette : la fiche technique du fabricant et votre formateur·rice ont toujours le dernier mot.</p>' +
      '<div class="grid grid-2"><div class="card">' +
      '<label class="field"><span>Hauteur de ton actuelle (racines / base)</span><select data-k="base">' + opts(1, 10, 5) + '</select></label>' +
      '<label class="field"><span>État des longueurs</span><select data-k="etat">' +
      '<option value="naturel">Naturelles (jamais colorées)</option><option value="colore">Déjà colorées (coloration d’oxydation)</option><option value="decolore">Décolorées / très poreuses</option></select></label>' +
      '<label class="field"><span>Cheveux blancs</span><select data-k="blancs">' +
      '<option value="0">Aucun</option><option value="25">Moins de 30 %</option><option value="40">30 à 50 %</option><option value="60">50 à 70 %</option><option value="85">Plus de 70 %</option></select></label>' +
      '<label class="field"><span>Hauteur de ton souhaitée</span><select data-k="cible">' + opts(1, 10, 7) + '</select></label>' +
      '<label class="field" style="margin:0"><span>Reflet souhaité</span><select data-k="reflet">' +
      C.reflets.slice(0, 8).map(function (r) { return '<option value="' + r.n + '">' + r.n + ' ' + r.name + '</option>'; }).join('') + '</select></label>' +
      '</div><div class="result-box" aria-live="polite"></div></div>';
    var out = panel.querySelector('.result-box');
    function val(k) { return panel.querySelector('[data-k="' + k + '"]').value; }

    function compute() {
      var base = +val('base'), cible = +val('cible'), etat = val('etat'), blancs = +val('blancs'), reflet = val('reflet');
      var diff = cible - base;
      var steps = [], warn = [], tech, oxy;
      var fondCible = C.levels[cible - 1];
      var froid = reflet === '.1' || reflet === '.2' || reflet === '.7';
      var chaud = reflet === '.3' || reflet === '.4' || reflet === '.5' || reflet === '.6';

      if (diff > 0 && etat === 'colore') {
        tech = 'Décapage ou décoloration des longueurs, puis coloration';
        steps.push('Une coloration n’éclaircit pas une coloration : les longueurs doivent être décapées ou décolorées jusqu’à la hauteur ' + cible + '.');
        steps.push('Sur la repousse naturelle (hauteur ' + base + '), appliquer la démarche d’éclaircissement adaptée (voir volume ci-dessous).');
        steps.push('Terminer par une coloration ou une patine ' + cible + reflet + ' sur l’ensemble.');
        oxy = diff <= 1 ? '20 vol. sur la repousse' : diff === 2 ? '30 vol. sur la repousse' : 'Décoloration sur la repousse si plus de 3 tons';
      } else if (diff > 0) {
        if (diff >= 5 || (diff >= 4 && base < 6)) {
          tech = 'Décoloration puis patine';
          oxy = 'Poudre décolorante + oxydant 20 à 30 vol. (éviter le 40 vol. sur le cuir chevelu)';
          steps.push('Écart de ' + diff + ' tons : au-delà des capacités d’une coloration d’oxydation.');
          steps.push('Décolorer jusqu’au fond ' + fondCible.fond.toLowerCase() + ' (hauteur ' + cible + '), en surveillant régulièrement.');
          steps.push('Rincer, shampooing doux, puis patiner en ' + cible + reflet + ' avec un oxydant faible (10 vol. ou selon la marque).');
        } else {
          tech = 'Coloration d’oxydation éclaircissante';
          oxy = diff === 1 ? '20 vol. (6 %)' : diff === 2 ? '30 vol. (9 %)' : diff === 3 ? '30 à 40 vol. (selon la série)' : '40 vol. (12 %) avec une série super éclaircissante';
          steps.push('Éclaircir de ' + diff + ' ton' + (diff > 1 ? 's' : '') + ' : nuance ' + cible + reflet + '.');
          if (etat === 'decolore') warn.push('Longueurs décolorées/poreuses : ne pas réappliquer un oxydant fort sur les longueurs ; appliquer d’abord sur les racines, émulsionner ou patiner les longueurs en fin de pose.');
          else steps.push('Application : longueurs et pointes d’abord (à 2 cm des racines), puis racines en fin de pose (la chaleur du cuir chevelu accélère la réaction).');
        }
      } else if (diff === 0) {
        tech = blancs > 0 ? 'Coloration d’oxydation (couverture)' : 'Ton sur ton ou coloration d’oxydation';
        oxy = blancs > 0 ? '20 vol. (6 %)' : '10 vol. (3 %) ou oxydant ton sur ton';
        steps.push('Même hauteur : on change ou on ravive le reflet avec ' + cible + reflet + '.');
      } else {
        var d = -diff;
        tech = 'Coloration pour foncer';
        oxy = blancs > 0 ? '20 vol. (6 %) pour couvrir les cheveux blancs' : '10 vol. (3 %)';
        if (etat === 'decolore' || d >= 3) {
          steps.push('Foncer de ' + d + ' tons' + (etat === 'decolore' ? ' sur cheveux décolorés' : '') + ' : pré-pigmenter d’abord.');
          steps.push('Pré-pigmentation : remettre le fond manquant de la hauteur ' + cible + ' (' + fondCible.fond.toLowerCase() + ') avec une nuance cuivrée/dorée, sans rincer ou selon la marque.');
          steps.push('Puis appliquer la coloration ' + cible + reflet + '.');
          warn.push('Sans pré-pigmentation, le résultat risque d’être terne, verdâtre ou de dégorger très vite.');
        } else {
          steps.push('Foncer de ' + d + ' ton' + (d > 1 ? 's' : '') + ' avec ' + cible + reflet + '.');
        }
      }

      if (blancs > 0) {
        var mix = blancs < 30 ? 'La nuance seule suffit en général.' :
          blancs < 50 ? 'Mélanger environ 1/3 de base naturelle (' + cible + '.0) avec 2/3 de la nuance.' :
          blancs < 70 ? 'Mélanger environ 1/2 de base naturelle (' + cible + '.0) avec 1/2 de la nuance.' :
          'Base naturelle majoritaire (' + cible + '.0 ou ' + cible + '.00), un peu de nuance pour le reflet.';
        steps.push('Cheveux blancs (' + (blancs < 30 ? '< 30 %' : blancs > 70 ? '> 70 %' : '≈ ' + blancs + ' %') + ') : ' + mix);
        if (diff > 1) warn.push('Plus on éclaircit, moins la couverture des cheveux blancs est bonne.');
      }

      if (diff > 0) {
        var neu = neutraliserFond(cible);
        if (froid) steps.push('Fond exposé à la hauteur ' + cible + ' : ' + fondCible.fond.toLowerCase() + '. Pour un résultat froid, il faut le neutraliser avec du ' + neu.color.toLowerCase() + ' (' + neu.reflet + ').');
        else if (chaud) steps.push('Fond exposé : ' + fondCible.fond.toLowerCase() + '. Il « travaille avec vous » pour un reflet chaud.');
        else steps.push('Fond exposé : ' + fondCible.fond.toLowerCase() + '. Un .0 seul peut paraître chaud : ajouter un peu de reflet ' + neu.reflet + ' si on veut un naturel neutre.');
      }

      out.innerHTML = '<h3>' + UI.esc(tech) + '</h3>' +
        '<p><strong>Écart :</strong> ' + (diff > 0 ? '+' + diff + ' (éclaircir)' : diff < 0 ? diff + ' (foncer)' : '0 (même hauteur)') +
        ' · <strong>Oxydant :</strong> ' + UI.esc(oxy) + '</p>' +
        '<ol>' + steps.map(function (s) { return '<li>' + UI.esc(s) + '</li>'; }).join('') + '</ol>' +
        warn.map(function (w) { return '<div class="callout warn"><p>' + UI.esc(w) + '</p></div>'; }).join('') +
        '<p class="small muted" style="margin:0">Toujours : touche d’essai 48 h avant, test sur mèche en cas de doute, temps de pose et dosage du fabricant.</p>';
    }
    panel.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', compute); });
    compute();
  }

  Views.couleur = function (main) {
    main.innerHTML = '<h1>Colorimétrie</h1><p class="lead">Comprendre les hauteurs de ton, les reflets et la neutralisation pour construire une formule juste.</p><div class="slot"></div>';
    UI.tabs(main.querySelector('.slot'), [
      { id: 'hauteurs', label: 'Hauteurs de ton', render: levelsTab },
      { id: 'reflets', label: 'Reflets & nuances', render: refletsTab },
      { id: 'etoile', label: 'Étoile d’Oswald', render: wheelTab },
      { id: 'oxydants', label: 'Oxydants & techniques', render: oxyTab },
      { id: 'calcul', label: 'Calculateur', render: calcTab },
      { id: 'quiz', label: 'Quiz', render: function (p) { UI.quiz(p, C.quiz, 'couleur'); } }
    ], UI.queryParam('onglet'));
  };

  Views._couleurDecode = decode;
})();
