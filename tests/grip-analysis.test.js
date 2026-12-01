/* Tests de l'analyse de tenue des ciseaux avec des mains synthétiques.
 * Lancer : node tests/grip-analysis.test.js
 */
'use strict';
const assert = require('assert');
const { GripAnalyzer, toPalmSpace, extent } = require('../js/grip-analysis.js');

// Main de référence (mètres, comme les worldLandmarks de MediaPipe).
const BASE = [
  [0, 0, 0],
  [-0.030, 0.020, 0.000], [-0.050, 0.045, 0.010], [-0.060, 0.068, 0.020], [-0.066, 0.088, 0.026],
  [-0.025, 0.090, 0], [-0.027, 0.130, 0], [-0.028, 0.155, 0], [-0.029, 0.175, 0],
  [0.000, 0.093, 0], [0.000, 0.137, 0], [0.000, 0.164, 0], [0.000, 0.186, 0],
  [0.022, 0.088, 0], [0.024, 0.128, 0], [0.025, 0.153, 0], [0.026, 0.172, 0],
  [0.042, 0.080, 0], [0.046, 0.110, 0], [0.048, 0.128, 0], [0.050, 0.143, 0]
].map(([x, y, z]) => ({ x, y, z }));

function rotZ(p, c, a) {
  const dx = p.x - c.x, dy = p.y - c.y;
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a), z: p.z };
}
function rotX(p, c, a) {
  const dy = p.y - c.y, dz = p.z - c.z;
  return { x: p.x, y: c.y + dy * Math.cos(a) - dz * Math.sin(a), z: c.z + dy * Math.sin(a) + dz * Math.cos(a) };
}
function rotate3(p, ax, ay, az) {
  let q = rotX(p, { x: 0, y: 0, z: 0 }, ax);
  // rotation Y
  q = { x: q.x * Math.cos(ay) + q.z * Math.sin(ay), y: q.y, z: -q.x * Math.sin(ay) + q.z * Math.cos(ay) };
  return rotZ(q, { x: 0, y: 0, z: 0 }, az);
}

// Petit générateur pseudo-aléatoire déterministe.
let seed = 42;
function rand() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
function noise(s) { return (rand() - 0.5) * 2 * s; }

/**
 * Génère une séquence : le pouce s'ouvre/se ferme ; optionnellement l'annulaire (et le reste de la
 * lame fixe) bouge aussi. La main entière tourne et se déplace pour vérifier l'invariance.
 */
function simulate({ ringAmp = 0, thumbAmp = 0.35, seconds = 8, fps = 30, hz = 1.2, jitter = 0.0015, sensitivity = 'normal' }) {
  const an = new GripAnalyzer({ sensitivity });
  let last;
  const statuses = {};
  for (let i = 0; i < seconds * fps; i++) {
    const t = i * 1000 / fps;
    const phase = Math.sin(2 * Math.PI * hz * t / 1000);
    let pts = BASE.map(p => ({ ...p }));
    // Pouce : rotation autour de sa base (CMC).
    for (const k of [2, 3, 4]) pts[k] = rotZ(pts[k], pts[1], thumbAmp * (phase + 1) / 2);
    // Annulaire / majeur : flexion autour de leur base (mouvement parasite).
    if (ringAmp) {
      for (const k of [14, 15, 16]) pts[k] = rotX(pts[k], pts[13], ringAmp * (phase + 1) / 2);
      for (const k of [10, 11, 12]) pts[k] = rotX(pts[k], pts[9], ringAmp * 0.5 * (phase + 1) / 2);
    }
    // Mouvement global de la main + bruit de détection.
    const ax = 0.4 * Math.sin(t / 1700), ay = 0.6 * Math.sin(t / 2300), az = 0.5 * Math.cos(t / 1900);
    const tr = { x: 0.1 * Math.sin(t / 900), y: 0.05 * Math.cos(t / 1300), z: 0.4 };
    pts = pts.map(p => {
      const q = rotate3(p, ax, ay, az);
      return { x: q.x + tr.x + noise(jitter), y: q.y + tr.y + noise(jitter), z: q.z + tr.z + noise(jitter) };
    });
    last = an.update(pts, t);
    statuses[last.status] = (statuses[last.status] || 0) + 1;
  }
  return { an, last, statuses, summary: an.summary() };
}

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('✓', name); } catch (e) { console.error('✗', name); console.error(e); process.exitCode = 1; }
}

test('le repère paume est invariant à la rotation/translation', () => {
  const a = toPalmSpace(BASE);
  const moved = BASE.map(p => { const q = rotate3(p, 0.7, -0.4, 1.2); return { x: q.x + 3, y: q.y - 1, z: q.z + 2 }; });
  const b = toPalmSpace(moved);
  a.forEach((p, i) => {
    assert.ok(Math.abs(p.x - b[i].x) < 1e-6 && Math.abs(p.y - b[i].y) < 1e-6 && Math.abs(p.z - b[i].z) < 1e-6, 'point ' + i);
  });
});

test('étendue robuste ignore une valeur aberrante isolée', () => {
  const pts = Array.from({ length: 30 }, () => ({ x: 0, y: 0, z: 0 }));
  pts[10] = { x: 50, y: 0, z: 0 };
  assert.ok(extent(pts) < 1e-9);
});

test('bonne tenue : seul le pouce bouge → statut « good » et coupes propres', () => {
  const r = simulate({ ringAmp: 0 });
  assert.strictEqual(r.last.status, 'good', JSON.stringify(r.last.motion));
  assert.ok(r.summary.cuts >= 7 && r.summary.cuts <= 11, 'coupes comptées : ' + r.summary.cuts);
  assert.ok(r.summary.percent >= 90, 'pourcentage propre : ' + r.summary.percent);
});

test('mauvaise tenue : l’annulaire bouge aussi → statut « bad », faute sur l’annulaire', () => {
  const r = simulate({ ringAmp: 0.6 });
  assert.strictEqual(r.last.status, 'bad', JSON.stringify(r.last));
  assert.strictEqual(r.last.worst, 'ring');
  assert.ok(r.summary.percent <= 10, 'pourcentage propre : ' + r.summary.percent);
  assert.strictEqual(r.summary.mainFault, 'ring');
});

test('légère instabilité → avertissement', () => {
  const r = simulate({ ringAmp: 0.17 });
  assert.ok(['warn', 'bad'].includes(r.last.status), r.last.status);
  assert.notStrictEqual(r.last.status, 'good');
});

test('pouce immobile, annulaire qui coupe → « bad »', () => {
  const r = simulate({ ringAmp: 0.6, thumbAmp: 0 });
  assert.strictEqual(r.last.status, 'bad');
  assert.strictEqual(r.summary.cuts, 0);
});

test('main immobile → statut « idle », aucune coupe', () => {
  const r = simulate({ thumbAmp: 0 });
  assert.strictEqual(r.last.status, 'idle');
  assert.strictEqual(r.summary.cuts, 0);
});

test('absence de main', () => {
  const an = new GripAnalyzer();
  const s = an.update(null, 0);
  assert.strictEqual(s.hasHand, false);
  assert.strictEqual(s.status, 'nohand');
});

test('index allongé détecté sur la main de référence', () => {
  const r = simulate({ seconds: 2 });
  assert.ok(r.last.posture.indexExtended, 'angle ' + r.last.posture.indexAngle);
});

console.log(`\n${passed} test(s) réussi(s)`);
