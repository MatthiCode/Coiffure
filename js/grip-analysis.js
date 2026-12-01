/*
 * Analyse de la tenue des ciseaux à partir des 21 points de la main (modèle MediaPipe Hands).
 *
 * Principe : on exprime chaque point dans un repère lié à la paume (poignet + bases des doigts).
 * Dans ce repère, les mouvements de la main entière ou de la caméra disparaissent : il ne reste
 * que le mouvement des doigts par rapport à la paume. Une bonne coupe = le pouce bouge, les
 * autres doigts (qui tiennent la lame fixe) restent immobiles.
 *
 * Indices MediaPipe : 0 poignet ; pouce 1-4 ; index 5-8 ; majeur 9-12 ; annulaire 13-16 ; auriculaire 17-20.
 * Module sans dépendance, utilisable dans le navigateur (window.GripAnalysis) et sous Node (tests).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GripAnalysis = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FINGERS = ['thumb', 'index', 'middle', 'ring', 'pinky'];
  var TIPS = { thumb: 4, index: 8, middle: 12, ring: 16, pinky: 20 };
  var CHAINS = {
    thumb: [1, 2, 3, 4], index: [5, 6, 7, 8], middle: [9, 10, 11, 12], ring: [13, 14, 15, 16], pinky: [17, 18, 19, 20]
  };
  var NAMES = {
    thumb: { label: 'Pouce', the: 'le pouce', The: 'Le pouce' },
    index: { label: 'Index', the: 'l’index', The: 'L’index' },
    middle: { label: 'Majeur', the: 'le majeur', The: 'Le majeur' },
    ring: { label: 'Annulaire', the: 'l’annulaire', The: 'L’annulaire' },
    pinky: { label: 'Auriculaire', the: 'l’auriculaire', The: 'L’auriculaire' }
  };

  /* Seuils exprimés en « cm équivalents » (la paume poignet→base du majeur est ramenée à 9 cm). */
  var PALM_CM = 9;
  var SENSITIVITY = {
    indulgent: { good: 0.42, warn: 0.7 },
    normal: { good: 0.33, warn: 0.55 },
    exigeant: { good: 0.24, warn: 0.42 }
  };
  var ACTIVE_THUMB = 1.1;    // amplitude minimale du pouce pour considérer qu'il coupe
  var OTHER_IDLE_MOVE = 1.4; // autres doigts qui bougent alors que le pouce est immobile
  var WINDOW_MS = 1100;      // fenêtre d'analyse en direct
  var CYCLE_WINDOW_MS = 3000;

  // ---------- Vecteurs ----------
  function v(p) { return { x: +p.x, y: +p.y, z: +(p.z || 0) }; }
  function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
  function add(a, b) { return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }; }
  function mul(a, k) { return { x: a.x * k, y: a.y * k, z: a.z * k }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function cross(a, b) { return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function norm(a) { var l = len(a) || 1; return mul(a, 1 / l); }

  function angleAt(a, b, c) {
    var u = norm(sub(a, b)), w = norm(sub(c, b));
    var d = Math.max(-1, Math.min(1, dot(u, w)));
    return Math.acos(d) * 180 / Math.PI;
  }

  /** Repère de la paume : origine au centre de la paume, axes orthonormés, échelle = taille de la paume. */
  function palmFrame(lm) {
    var P = lm.map(v);
    var o = mul(add(add(add(add(P[0], P[5]), P[9]), P[13]), P[17]), 1 / 5);
    var x = norm(sub(P[5], P[17]));
    var yRaw = sub(P[9], P[0]);
    var y = norm(sub(yRaw, mul(x, dot(yRaw, x))));
    var z = cross(x, y);
    var size = len(sub(P[9], P[0])) || 1;
    return { o: o, x: x, y: y, z: z, size: size, P: P };
  }

  /** Convertit les 21 points dans le repère de la paume, en cm équivalents. */
  function toPalmSpace(lm) {
    var f = palmFrame(lm);
    var k = PALM_CM / f.size;
    return f.P.map(function (p) {
      var d = sub(p, f.o);
      return { x: dot(d, f.x) * k, y: dot(d, f.y) * k, z: dot(d, f.z) * k };
    });
  }

  /** Étendue robuste d'un nuage de points (écart entre 10e et 90e percentiles sur chaque axe). */
  function extent(points) {
    if (points.length < 3) return 0;
    function range(axis) {
      var vals = points.map(function (p) { return p[axis]; }).sort(function (a, b) { return a - b; });
      var lo = vals[Math.floor(vals.length * 0.1)];
      var hi = vals[Math.ceil(vals.length * 0.9) - 1];
      return hi - lo;
    }
    var rx = range('x'), ry = range('y'), rz = range('z');
    return Math.sqrt(rx * rx + ry * ry + rz * rz);
  }

  function GripAnalyzer(options) {
    options = options || {};
    this.setSensitivity(options.sensitivity || 'normal');
    this.reset();
  }

  GripAnalyzer.prototype.setSensitivity = function (name) {
    this.sensitivityName = SENSITIVITY[name] ? name : 'normal';
    this.th = SENSITIVITY[this.sensitivityName];
  };

  GripAnalyzer.prototype.reset = function () {
    this.smooth = null;
    this.samples = [];       // { t, tips: {finger: point}, s }
    this.axis = null;        // axe principal du mouvement du pouce
    this.phase = 'low';
    this.cycleStart = null;
    this.armed = false;      // le premier cycle sert d'amorce (position de départ inconnue)
    this.cuts = [];          // { clean, ratio, worst, thumb, others }
    this.lastSeen = null;
    this.indexAngles = [];
  };

  /**
   * Ajoute une image analysée.
   * @param {Array<{x,y,z}>} landmarks 21 points 3D (repère quelconque, unités homogènes)
   * @param {number} t horodatage en ms
   * @returns état courant (voir evaluate)
   */
  GripAnalyzer.prototype.update = function (landmarks, t) {
    if (!landmarks || landmarks.length < 21) return this.noHand(t);
    var pts = toPalmSpace(landmarks);

    // Lissage exponentiel pour limiter le tremblement de la détection.
    var a = 0.5;
    if (!this.smooth || (this.lastSeen !== null && t - this.lastSeen > 400)) {
      this.smooth = pts;
      this.samples = [];
      this.phase = 'low';
      this.cycleStart = null;
      this.armed = false;
    } else {
      var prev = this.smooth;
      this.smooth = pts.map(function (p, i) {
        return { x: prev[i].x + (p.x - prev[i].x) * a, y: prev[i].y + (p.y - prev[i].y) * a, z: prev[i].z + (p.z - prev[i].z) * a };
      });
    }
    this.lastSeen = t;
    var S = this.smooth;

    var tips = {};
    FINGERS.forEach(function (f) { tips[f] = S[TIPS[f]]; });
    this.samples.push({ t: t, tips: tips });
    var cutoff = t - CYCLE_WINDOW_MS;
    while (this.samples.length && this.samples[0].t < cutoff) this.samples.shift();

    var idxAngle = Math.min(angleAt(S[5], S[6], S[7]), angleAt(S[6], S[7], S[8]) + 10);
    this.indexAngles.push(idxAngle);
    if (this.indexAngles.length > 20) this.indexAngles.shift();

    var cut = this.trackCycle(t);
    var state = this.evaluate(t);
    state.newCut = cut;
    state.landmarksPalm = S;
    return state;
  };

  GripAnalyzer.prototype.noHand = function (t) {
    return {
      hasHand: false, status: 'nohand',
      message: 'Montrez la main qui tient les ciseaux à la caméra',
      motion: null, ratio: null, cuts: this.cuts.length, cleanCuts: this.cleanCount(), newCut: null, posture: null
    };
  };

  GripAnalyzer.prototype.windowSamples = function (t, ms) {
    var from = t - ms;
    return this.samples.filter(function (s) { return s.t >= from; });
  };

  GripAnalyzer.prototype.motionOf = function (samples) {
    var m = {};
    FINGERS.forEach(function (f) {
      m[f] = extent(samples.map(function (s) { return s.tips[f]; }));
    });
    return m;
  };

  function worstOther(m) {
    var worst = 'ring', max = -1;
    ['index', 'middle', 'ring', 'pinky'].forEach(function (f) {
      if (m[f] > max) { max = m[f]; worst = f; }
    });
    return { finger: worst, value: max };
  }

  GripAnalyzer.prototype.evaluate = function (t) {
    var win = this.windowSamples(t, WINDOW_MS);
    var m = this.motionOf(win);
    var w = worstOther(m);
    var status, message, ratio = null;

    if (win.length < 5) {
      status = 'idle';
      message = 'Analyse en cours…';
    } else if (m.thumb < ACTIVE_THUMB) {
      if (w.value > OTHER_IDLE_MOVE) {
        status = 'bad';
        message = NAMES[w.finger].The + ' bouge mais pas le pouce : c’est le pouce qui doit ouvrir et fermer le ciseau.';
      } else {
        status = 'idle';
        message = 'Prêt·e : ouvrez et fermez le ciseau en bougeant seulement le pouce.';
      }
    } else {
      ratio = w.value / m.thumb;
      if (ratio < this.th.good) {
        status = 'good';
        message = 'Parfait : seul le pouce travaille, la lame fixe reste immobile.';
      } else if (ratio < this.th.warn) {
        status = 'warn';
        message = 'Presque : ' + NAMES[w.finger].the + ' bouge un peu. Gardez-le immobile.';
      } else {
        status = 'bad';
        message = NAMES[w.finger].The + ' bouge trop : la lame fixe se déplace et la ligne de coupe sera irrégulière.';
      }
    }

    var avgIdx = this.indexAngles.reduce(function (s, x) { return s + x; }, 0) / (this.indexAngles.length || 1);
    var posture = {
      indexAngle: avgIdx,
      indexExtended: avgIdx > 145,
      thumbActive: m.thumb >= ACTIVE_THUMB
    };

    return {
      hasHand: true,
      status: status,
      message: message,
      motion: m,
      ratio: ratio,
      worst: w.finger,
      thresholds: this.th,
      posture: posture,
      cuts: this.cuts.length,
      cleanCuts: this.cleanCount()
    };
  };

  /** Détection des cycles ouverture/fermeture le long de l'axe principal du mouvement du pouce. */
  GripAnalyzer.prototype.trackCycle = function (t) {
    var samples = this.samples;
    if (samples.length < 8) return null;

    // Axe principal du déplacement du pouce (itération de la puissance sur la covariance).
    var mean = { x: 0, y: 0, z: 0 };
    samples.forEach(function (s) { mean = add(mean, s.tips.thumb); });
    mean = mul(mean, 1 / samples.length);
    var C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    samples.forEach(function (s) {
      var d = sub(s.tips.thumb, mean), arr = [d.x, d.y, d.z];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) C[i][j] += arr[i] * arr[j];
    });
    var axis = this.axis || { x: 1, y: 0.3, z: 0.1 };
    for (var k = 0; k < 6; k++) {
      var arr2 = [axis.x, axis.y, axis.z];
      var r = [0, 1, 2].map(function (i) { return C[i][0] * arr2[0] + C[i][1] * arr2[1] + C[i][2] * arr2[2]; });
      var nv = norm({ x: r[0], y: r[1], z: r[2] });
      if (len({ x: r[0], y: r[1], z: r[2] }) === 0) break;
      axis = nv;
    }
    if (this.axis && dot(axis, this.axis) < 0) axis = mul(axis, -1);
    this.axis = axis;

    var proj = samples.map(function (s) { return dot(sub(s.tips.thumb, mean), axis); });
    var sMin = Math.min.apply(null, proj), sMax = Math.max.apply(null, proj);
    var range = sMax - sMin;
    var s = proj[proj.length - 1];
    if (range < ACTIVE_THUMB) {
      this.phase = 'low';
      if (this.cycleStart === null) this.cycleStart = t;
      return null;
    }
    var hi = sMin + 0.68 * range, lo = sMin + 0.32 * range;
    if (this.cycleStart === null) this.cycleStart = t;

    if (this.phase === 'low' && s > hi) {
      this.phase = 'high';
    } else if (this.phase === 'high' && s < lo) {
      this.phase = 'low';
      var start = this.cycleStart;
      this.cycleStart = t;
      if (!this.armed) { this.armed = true; return null; }
      var dur = t - start;
      if (dur < 180 || dur > 4000) return null;
      var cycleSamples = this.samples.filter(function (x) { return x.t >= start - 30; });
      var m = this.motionOf(cycleSamples);
      if (m.thumb < ACTIVE_THUMB) return null;
      var w = worstOther(m);
      var ratio = w.value / m.thumb;
      var cut = { clean: ratio < this.th.good, ratio: ratio, worst: w.finger, thumb: m.thumb, motion: m, duration: dur };
      this.cuts.push(cut);
      return cut;
    }
    return null;
  };

  GripAnalyzer.prototype.cleanCount = function () {
    return this.cuts.filter(function (c) { return c.clean; }).length;
  };

  GripAnalyzer.prototype.summary = function () {
    var n = this.cuts.length;
    var clean = this.cleanCount();
    var blame = {};
    this.cuts.forEach(function (c) { if (!c.clean) blame[c.worst] = (blame[c.worst] || 0) + 1; });
    var mainFault = null, maxB = 0;
    Object.keys(blame).forEach(function (f) { if (blame[f] > maxB) { maxB = blame[f]; mainFault = f; } });
    return {
      cuts: n,
      clean: clean,
      percent: n ? Math.round(clean / n * 100) : 0,
      mainFault: mainFault,
      mainFaultName: mainFault ? NAMES[mainFault] : null,
      avgRatio: n ? this.cuts.reduce(function (s, c) { return s + c.ratio; }, 0) / n : null
    };
  };

  return {
    GripAnalyzer: GripAnalyzer,
    toPalmSpace: toPalmSpace,
    extent: extent,
    angleAt: angleAt,
    FINGERS: FINGERS,
    CHAINS: CHAINS,
    TIPS: TIPS,
    NAMES: NAMES,
    SENSITIVITY: SENSITIVITY,
    ACTIVE_THUMB: ACTIVE_THUMB
  };
});
