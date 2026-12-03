/* Illustrations SVG générées en code (aucune image externe). */
(function (root) {
  var HAIR = '#5b3a29';
  var HAIR_LIGHT = '#7a5139';
  var SKIN = '#e8c3a4';
  var SKIN_SHADE = '#d9ad8b';
  var CLOTH = '#fcb1ff';
  var ACCENT = '#b13bb8';
  var INK = '#0a0a0a';
  var uid = 0;

  function face(extra) {
    return '<rect x="86" y="132" width="28" height="48" rx="10" fill="' + SKIN_SHADE + '"/>' +
      '<ellipse cx="62" cy="108" rx="6" ry="10" fill="' + SKIN_SHADE + '"/>' +
      '<ellipse cx="138" cy="108" rx="6" ry="10" fill="' + SKIN_SHADE + '"/>' +
      '<ellipse cx="100" cy="104" rx="36" ry="46" fill="' + SKIN + '"/>' +
      '<g fill="#3a2a22"><ellipse cx="86" cy="104" rx="3" ry="3.6"/><ellipse cx="114" cy="104" rx="3" ry="3.6"/></g>' +
      '<path d="M88 96 q-3 -3 -8 -1 M112 96 q3 -3 8 -1" stroke="#5b3a29" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M100 108 q-3 9 0 12" stroke="' + SKIN_SHADE + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M90 131 q10 6 20 0" stroke="#b5636b" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      (extra || '');
  }

  var shoulders = '<path d="M22 222 Q30 184 84 174 L116 174 Q170 184 178 222 Z" fill="' + CLOTH + '"/>';

  var HAIRS = {
    base: {
      back: '',
      front: '<path d="M63 96 Q60 50 100 48 Q140 50 137 96 Q132 72 100 68 Q68 72 63 96Z" fill="' + HAIR + '"/>' +
        '<path d="M100 48 L100 68" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/>' +
        '<path d="M66 80 Q100 60 134 80" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>'
    },
    carre: {
      back: '<path d="M54 158 L54 96 Q54 40 100 40 Q146 40 146 96 L146 158 Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 100 Q62 56 100 52 Q138 56 136 100 Q128 70 104 64 Q78 64 64 100Z" fill="' + HAIR + '"/>'
    },
    plongeant: {
      back: '<path d="M56 132 L56 96 Q56 40 100 40 Q144 40 144 96 L144 132 L128 172 L72 172 Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 100 Q62 56 100 52 Q138 56 136 100 Q128 70 104 64 Q78 64 64 100Z" fill="' + HAIR + '"/>'
    },
    gradue: {
      back: '<path d="M58 150 Q46 118 52 90 Q58 36 100 36 Q142 36 148 90 Q154 118 142 150 Q100 162 58 150Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 100 Q60 54 100 50 Q140 54 136 100 Q128 68 104 62 Q78 62 64 100Z" fill="' + HAIR + '"/>'
    },
    uniforme: {
      back: '<path d="M50 132 Q40 56 100 32 Q160 56 150 132 Q148 152 136 156 Q124 150 120 158 L80 158 Q76 150 64 156 Q52 152 50 132Z" fill="' + HAIR + '"/>',
      front: '<path d="M62 104 Q56 50 100 44 Q144 50 138 104 Q132 78 118 70 Q110 82 100 74 Q90 82 82 70 Q68 78 62 104Z" fill="' + HAIR + '"/>'
    },
    longues: {
      back: '<path d="M52 214 L48 140 Q44 58 100 38 Q156 58 152 140 L148 214 L136 198 L126 214 L74 214 L64 198 Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 102 Q60 52 100 48 Q140 52 136 102 Q130 72 104 64 Q78 64 64 102Z" fill="' + HAIR + '"/>' +
        '<path d="M64 102 Q60 140 72 170 M136 102 Q140 140 128 170" stroke="' + HAIR_LIGHT + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
    },
    frange: {
      back: '<path d="M54 162 L54 96 Q54 40 100 40 Q146 40 146 96 L146 162 Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 92 Q62 54 100 50 Q138 54 136 92 L64 92Z" fill="' + HAIR + '"/>' +
        '<path d="M70 92 L72 86 M80 92 L81 86 M90 92 L90 86 M100 92 L100 86 M110 92 L110 86 M120 92 L119 86 M130 92 L128 86" stroke="' + HAIR_LIGHT + '" stroke-width="1.5"/>'
    },
    pixie: {
      back: '<path d="M60 112 Q52 46 100 40 Q148 46 140 112 L134 96 Q100 76 66 96Z" fill="' + HAIR + '"/>',
      front: '<path d="M66 96 Q74 52 138 62 Q124 72 112 80 Q96 92 78 96 Q72 100 66 96Z" fill="' + HAIR_LIGHT + '"/>'
    },
    fade: {
      back: '',
      front: '<defs><linearGradient id="fadeG__ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + HAIR + '"/><stop offset="1" stop-color="' + HAIR + '" stop-opacity="0.05"/></linearGradient></defs>' +
        '<path d="M64 84 L64 118 L70 118 L70 84Z M136 84 L136 118 L130 118 L130 84Z" fill="url(#fadeG__ID)"/>' +
        '<path d="M64 86 Q60 32 100 30 Q140 32 136 86 Q130 66 104 60 Q80 60 64 86Z" fill="' + HAIR + '"/>'
    },
    homme: {
      back: '',
      front: '<path d="M63 98 Q58 40 100 38 Q142 40 137 98 L133 86 Q128 62 100 58 Q72 62 67 86Z" fill="' + HAIR + '"/>' +
        '<path d="M82 40 Q80 50 82 60" stroke="' + SKIN_SHADE + '" stroke-width="1.6" fill="none"/>'
    },
    taper: {
      back: '',
      front: '<defs><linearGradient id="taperG__ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + HAIR + '"/><stop offset=".55" stop-color="' + HAIR + '"/><stop offset="1" stop-color="' + HAIR + '" stop-opacity="0.08"/></linearGradient></defs>' +
        '<path d="M63 84 L62 122 L69 122 L70 84Z M137 84 L138 122 L131 122 L130 84Z" fill="url(#taperG__ID)"/>' +
        '<path d="M62 96 Q56 34 100 32 Q144 34 138 96 Q132 70 112 62 Q92 56 76 64 Q66 74 62 96Z" fill="' + HAIR + '"/>'
    },
    middlepart: {
      back: '<path d="M60 116 Q52 42 100 36 Q148 42 140 116 L134 100 Q100 80 66 100Z" fill="' + HAIR + '"/>',
      front: '<path d="M100 40 Q70 42 62 92 Q62 108 68 116 Q70 86 82 70 Q92 56 100 50Z" fill="' + HAIR + '"/>' +
        '<path d="M100 40 Q130 42 138 92 Q138 108 132 116 Q130 86 118 70 Q108 56 100 50Z" fill="' + HAIR + '"/>' +
        '<path d="M86 52 Q74 70 70 104 M114 52 Q126 70 130 104" stroke="' + HAIR_LIGHT + '" stroke-width="2" fill="none" stroke-linecap="round"/>'
    },
    shortfringe: {
      back: '',
      front: '<defs><linearGradient id="sfG__ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + HAIR + '"/><stop offset="1" stop-color="' + HAIR + '" stop-opacity="0.05"/></linearGradient></defs>' +
        '<path d="M64 80 L64 118 L70 118 L70 80Z M136 80 L136 118 L130 118 L130 80Z" fill="url(#sfG__ID)"/>' +
        '<path d="M64 84 Q60 34 100 32 Q140 34 136 84 L130 76 L126 72 L120 75 L114 71 L108 75 L100 71 L92 75 L86 71 L80 75 L74 72 L69 77Z" fill="' + HAIR + '"/>'
    },
    longfringe: {
      back: '<path d="M60 112 Q52 42 100 36 Q148 42 140 112 L134 98 Q100 80 66 98Z" fill="' + HAIR + '"/>',
      front: '<path d="M62 104 Q58 40 100 36 Q142 40 138 104 L132 96 L127 104 L120 95 L114 101 L108 93 L100 99 L92 93 L86 101 L80 95 L73 104 L68 96Z" fill="' + HAIR + '"/>' +
        '<path d="M80 50 Q78 72 82 92 M100 46 Q99 70 100 94 M120 50 Q122 72 118 92" stroke="' + HAIR_LIGHT + '" stroke-width="2" fill="none" stroke-linecap="round"/>'
    },
    boucles: { back: '__CURLS__', front: '__CURLS_FRONT__' },
    effilage: {
      back: '<path d="M54 150 L54 96 Q54 40 100 40 Q146 40 146 96 L146 150 L140 158 L136 148 L130 160 L124 150 L76 150 L70 160 L64 148 L60 158 Z" fill="' + HAIR + '"/>',
      front: '<path d="M64 100 Q62 56 100 52 Q138 56 136 100 Q128 70 104 64 Q78 64 64 100Z" fill="' + HAIR + '"/>'
    }
  };

  function curls(front) {
    var out = '';
    var pts = front ? 9 : 22;
    for (var i = 0; i < pts; i++) {
      var a, cx, cy, r;
      if (front) {
        a = Math.PI + (i / (pts - 1)) * Math.PI;
        cx = 100 + Math.cos(a) * 34; cy = 82 + Math.sin(a) * 26; r = 9;
      } else {
        a = Math.PI * 0.82 + (i / (pts - 1)) * Math.PI * 1.36;
        cx = 100 + Math.cos(a) * 54; cy = 98 + Math.sin(a) * 60; r = 15 + (i % 3) * 2;
      }
      out += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r + '" fill="' + (i % 2 ? HAIR : HAIR_LIGHT) + '"/>';
    }
    if (!front) out = '<ellipse cx="100" cy="98" rx="56" ry="60" fill="' + HAIR + '"/>' + out;
    return out;
  }

  function silhouette(type, label) {
    var h = HAIRS[type] || HAIRS.base;
    var id = 's' + (++uid);
    var back = h.back === '__CURLS__' ? curls(false) : h.back;
    var front = h.front === '__CURLS_FRONT__' ? curls(true) : h.front;
    front = front.replace(/__ID/g, id);
    return '<svg viewBox="0 0 200 222" role="img" aria-label="' + (label || 'Silhouette de coupe') + '">' +
      shoulders + back + face() + front + '</svg>';
  }

  /* Schéma d'élévation : 0° = cheveux tombés, 90° = perpendiculaire, 180° = vers le haut. */
  function angleDiagram(deg, opts) {
    opts = opts || {};
    var cx = 70, cy = 110, r = 58;
    var px = cx + r, py = cy;
    var rad = deg * Math.PI / 180;
    var len = 78;
    var ex = px + Math.sin(rad) * len, ey = py + Math.cos(rad) * len;
    var refs = [0, 45, 90, 180].map(function (d) {
      var rr = d * Math.PI / 180;
      var x = px + Math.sin(rr) * (len + 6), y = py + Math.cos(rr) * (len + 6);
      var tx = px + Math.sin(rr) * (len + 20), ty = py + Math.cos(rr) * (len + 20);
      return '<line x1="' + px + '" y1="' + py + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="4 4"/>' +
        '<text x="' + tx.toFixed(1) + '" y="' + (ty + 4).toFixed(1) + '" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity=".6">' + d + '°</text>';
    }).join('');
    var arcR = 26;
    var large = deg > 180 ? 1 : 0;
    var ax = px + Math.sin(rad) * arcR, ay = py + Math.cos(rad) * arcR;
    var arc = deg > 0 ? '<path d="M' + px + ' ' + (py + arcR) + ' A' + arcR + ' ' + arcR + ' 0 ' + large + ' 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="' + ACCENT + '" stroke-width="2.5"/>' : '';
    // ciseaux schématiques au bout de la mèche
    var sx = px + Math.sin(rad) * (len - 14), sy = py + Math.cos(rad) * (len - 14);
    var perp = rad + Math.PI / 2;
    var c1x = sx + Math.sin(perp) * 14, c1y = sy + Math.cos(perp) * 14;
    var c2x = sx - Math.sin(perp) * 14, c2y = sy - Math.cos(perp) * 14;
    return '<svg viewBox="0 0 250 230" role="img" aria-label="Élévation ' + deg + ' degrés" style="color:inherit">' +
      '<path d="M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx - r) + ' ' + cy + 'Z" fill="' + SKIN + '"/>' +
      '<path d="M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" fill="none" stroke="' + HAIR + '" stroke-width="7"/>' +
      refs +
      '<line x1="' + px + '" y1="' + py + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="' + HAIR + '" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="' + c1x.toFixed(1) + '" y1="' + c1y.toFixed(1) + '" x2="' + c2x.toFixed(1) + '" y2="' + c2y.toFixed(1) + '" stroke="' + ACCENT + '" stroke-width="3" stroke-linecap="round"/>' +
      arc +
      '<circle cx="' + px + '" cy="' + py + '" r="4" fill="' + ACCENT + '"/>' +
      (opts.noLabel ? '' : '<text x="12" y="26" font-size="20" font-weight="500" fill="' + INK + '">' + deg + '°</text>') +
      '</svg>';
  }

  function elevationInfo(deg) {
    if (deg < 20) return { title: 'Ligne pleine (0°)', silhouette: 'carre', text: 'Les cheveux tombent tous sur la même ligne : poids maximal sur le bas, aspect plein et net. Base du carré droit et du carré plongeant.' };
    if (deg < 65) return { title: 'Graduation (≈ 45°)', silhouette: 'gradue', text: 'Les longueurs s’empilent : on crée du volume arrondi et une nuque plus courte tout en gardant du poids. Base du carré gradué.' };
    if (deg < 125) return { title: 'Couches uniformes (90°)', silhouette: 'uniforme', text: 'Perpendiculaire à la tête avec guide mobile : toutes les mèches ont la même longueur. Forme ronde, légère, qui suit le crâne.' };
    return { title: 'Couches progressives (180°)', silhouette: 'longues', text: 'Les mèches sont ramenées vers le haut vers un guide fixe : couches courtes en haut, longueur conservée en bas. Base des couches longues.' };
  }

  function elevationExplorer(container) {
    var box = UI.el(
      '<div class="card"><h3>Explorer l’élévation</h3>' +
      '<p class="muted small">Faites glisser le curseur pour voir comment l’angle de la mèche change la forme de la coupe.</p>' +
      '<div class="grid grid-2" style="align-items:center">' +
      '<div class="ang"></div><div class="sil" style="max-width:200px;margin:0 auto"></div></div>' +
      '<label class="field" style="margin-top:12px"><span>Élévation : <output>0</output>°</span>' +
      '<input type="range" min="0" max="180" step="5" value="0" aria-label="Élévation en degrés"></label>' +
      '<div class="result-box"><h3 class="t"></h3><p class="x" style="margin:0"></p></div></div>'
    );
    var input = box.querySelector('input');
    function update() {
      var d = +input.value;
      box.querySelector('output').textContent = d;
      box.querySelector('.ang').innerHTML = angleDiagram(d);
      var info = elevationInfo(d);
      box.querySelector('.sil').innerHTML = silhouette(info.silhouette, info.title);
      box.querySelector('.t').textContent = info.title;
      box.querySelector('.x').textContent = info.text;
    }
    input.addEventListener('input', update);
    update();
    container.appendChild(box);
  }

  /* Mèche de cheveu selon la texture */
  function strand(w, color) {
    var pts = [];
    var N = 160, L = 94, top = 8;
    var cx = 50;
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var phi = t * Math.PI * 2 * (w.freq || 0);
      var x = cx, y = top + t * L;
      if (w.zigzag) {
        var tri = 2 * Math.abs(2 * ((t * w.freq) % 1) - 1) - 1;
        x = cx + w.amp * 1.4 * tri;
      } else {
        x = cx + (w.amp || 0) * Math.sin(phi);
        if (w.coil) y += w.amp * 0.85 * Math.cos(phi);
      }
      pts.push(x.toFixed(1) + ' ' + y.toFixed(1));
    }
    return '<path d="M' + pts.join(' L') + '" fill="none" stroke="' + (color || HAIR) + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function textureSvg(w, label) {
    var g = '';
    var gap = Math.max(16, (w.amp || 0) * (w.zigzag ? 1.4 : 1) * 2 + 8);
    [-gap, 0, gap].forEach(function (dx, k) {
      g += '<g transform="translate(' + (dx + 20) + ',' + (k === 1 ? 0 : 4) + ')">' + strand(w, k === 1 ? HAIR : HAIR_LIGHT) + '</g>';
    });
    return '<svg viewBox="0 0 140 112" role="img" aria-label="' + (label || 'Texture') + '">' + g + '</svg>';
  }

  function hairStructure() {
    var ticks = '';
    for (var i = 0; i < 36; i++) {
      var a = i / 36 * Math.PI * 2;
      var x1 = 120 + Math.cos(a) * 80, y1 = 120 + Math.sin(a) * 80;
      var x2 = 120 + Math.cos(a + 0.12) * 92, y2 = 120 + Math.sin(a + 0.12) * 92;
      ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c8a27a" stroke-width="2"/>';
    }
    var fibers = '';
    for (var j = 0; j < 70; j++) {
      var rr = 30 + ((j * 37) % 45), aa = j * 2.4;
      fibers += '<circle cx="' + (120 + Math.cos(aa) * rr).toFixed(1) + '" cy="' + (120 + Math.sin(aa) * rr).toFixed(1) + '" r="2.4" fill="#6b4630" fill-opacity=".7"/>';
    }
    return '<svg viewBox="0 0 330 240" role="img" aria-label="Coupe transversale d’un cheveu">' +
      '<circle cx="120" cy="120" r="94" fill="#e7cfb2"/>' + ticks +
      '<circle cx="120" cy="120" r="80" fill="#a77a55"/>' + fibers +
      '<circle cx="120" cy="120" r="20" fill="#f2e4d0"/>' +
      '<g font-size="13" fill="currentColor" font-weight="500">' +
      '<line x1="205" y1="70" x2="250" y2="50" stroke="currentColor"/><text x="254" y="54">Cuticule</text>' +
      '<line x1="170" y1="130" x2="250" y2="120" stroke="currentColor"/><text x="254" y="124">Cortex</text>' +
      '<line x1="132" y1="128" x2="250" y2="190" stroke="currentColor"/><text x="254" y="194">Médulla</text>' +
      '</g></svg>';
  }

  function scissorsDiagram() {
    var steel = '#9aa3ad', steelDark = '#6b737c';
    return '<svg viewBox="0 0 400 210" role="img" aria-label="Anatomie des ciseaux">' +
      // lame mobile (haut)
      '<path d="M150 98 L330 70 Q336 70 334 74 L152 108 Z" fill="' + steel + '"/>' +
      // lame fixe (bas)
      '<path d="M150 104 L332 116 Q338 118 332 121 L150 116 Z" fill="' + steelDark + '"/>' +
      // branches
      '<path d="M152 104 L92 74" stroke="' + steel + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M152 108 L96 134" stroke="' + steelDark + '" stroke-width="9" stroke-linecap="round"/>' +
      // anneaux
      '<circle cx="76" cy="64" r="20" fill="none" stroke="' + steel + '" stroke-width="8"/>' +
      '<circle cx="78" cy="146" r="22" fill="none" stroke="' + steelDark + '" stroke-width="8"/>' +
      // ergot
      '<path d="M66 166 Q58 190 40 192" stroke="' + steelDark + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      // vis
      '<circle cx="152" cy="106" r="7" fill="#d9c08a" stroke="#8a6f3a" stroke-width="2"/>' +
      '<g font-size="12.5" fill="currentColor" font-weight="500">' +
      '<line x1="330" y1="72" x2="350" y2="40" stroke="currentColor"/><text x="300" y="34">Pointe</text>' +
      '<line x1="250" y1="85" x2="250" y2="40" stroke="currentColor"/><text x="200" y="34">Lame mobile</text>' +
      '<line x1="250" y1="118" x2="250" y2="160" stroke="currentColor"/><text x="215" y="174">Lame fixe</text>' +
      '<line x1="152" y1="112" x2="160" y2="160" stroke="currentColor"/><text x="125" y="174">Vis / pivot</text>' +
      '<line x1="60" y1="50" x2="40" y2="22" stroke="currentColor"/><text x="6" y="16">Anneau du pouce</text>' +
      '<line x1="100" y1="160" x2="130" y2="196" stroke="currentColor"/><text x="104" y="206">Anneau de l’annulaire</text>' +
      '<line x1="40" y1="192" x2="22" y2="176" stroke="currentColor"/><text x="2" y="170">Ergot</text>' +
      '</g></svg>';
  }

  function heroArt() {
    var levels = (window.COULEUR && COULEUR.levels) || [];
    var fan = levels.map(function (l, i) {
      var a = -60 + i * 13;
      return '<g transform="rotate(' + a + ' 160 210)"><rect x="148" y="40" width="24" height="150" rx="12" fill="' + l.hex + '"/></g>';
    }).join('');
    return '<svg viewBox="0 0 320 240" role="img" aria-label="Nuancier de hauteurs de ton en éventail">' + fan +
      '<circle cx="160" cy="210" r="16" fill="' + INK + '"/><circle cx="160" cy="210" r="6" fill="' + CLOTH + '"/></svg>';
  }

  root.Diagrams = {
    silhouette: silhouette,
    angleDiagram: angleDiagram,
    elevationExplorer: elevationExplorer,
    elevationInfo: elevationInfo,
    textureSvg: textureSvg,
    hairStructure: hairStructure,
    scissorsDiagram: scissorsDiagram,
    heroArt: heroArt
  };
})(window);
