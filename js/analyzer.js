/*
 * Analyseur caméra de la tenue des ciseaux.
 * Détection de la main : MediaPipe Hand Landmarker (chargé à la demande, exécuté localement dans le
 * navigateur : aucune image n'est envoyée sur un serveur).
 */
(function (root) {
  var CONFIG = Object.assign({
    visionUrl: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs',
    wasmUrl: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm',
    modelUrl: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'
  }, root.COIFFURE_CONFIG || {});

  var SERIES = 10;
  var CONNECTIONS = {
    palm: [[0, 1], [0, 5], [5, 9], [9, 13], [13, 17], [0, 17]],
    thumb: [[1, 2], [2, 3], [3, 4]],
    index: [[5, 6], [6, 7], [7, 8]],
    middle: [[9, 10], [10, 11], [11, 12]],
    ring: [[13, 14], [14, 15], [15, 16]],
    pinky: [[17, 18], [18, 19], [19, 20]]
  };
  var COLORS = { good: '#3ccf8e', warn: '#f0a640', bad: '#f0706f', thumb: '#fcb1ff', neutral: '#ffffff' };

  var landmarkerPromise = null;
  function loadLandmarker(onStatus) {
    if (landmarkerPromise) return landmarkerPromise;
    landmarkerPromise = (async function () {
      onStatus('Chargement du module de détection de la main…');
      var vision = await import(CONFIG.visionUrl);
      var fileset = await vision.FilesetResolver.forVisionTasks(CONFIG.wasmUrl);
      var opts = {
        baseOptions: { modelAssetPath: CONFIG.modelUrl, delegate: 'GPU' },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.5,
        minHandPresenceConfidence: 0.5,
        minTrackingConfidence: 0.5
      };
      try {
        return await vision.HandLandmarker.createFromOptions(fileset, opts);
      } catch (e) {
        opts.baseOptions.delegate = 'CPU';
        return await vision.HandLandmarker.createFromOptions(fileset, opts);
      }
    })();
    landmarkerPromise.catch(function () { landmarkerPromise = null; });
    return landmarkerPromise;
  }

  function mount(container) {
    var N = GripAnalysis.NAMES;
    var analyzer = new GripAnalysis.GripAnalyzer({ sensitivity: 'normal' });
    var stream = null, raf = null, landmarker = null, lastVideoTime = -1;
    var facing = 'user';
    var dominant = 'right';
    var swapHands = false;
    var seriesDone = false;
    var destroyed = false;

    var box = UI.el(
      '<section class="card" id="analyseur">' +
      '<h2 style="margin-top:0">Analyseur de tenue par caméra</h2>' +
      '<p class="muted">Tenez vos ciseaux (ou mimez le geste) face à la caméra, la main entière visible, paume de profil ou de face. ' +
      'L’analyseur suit les 21 articulations de la main et vérifie que <strong>seul le pouce bouge</strong> quand vous ouvrez et fermez.</p>' +
      '<div class="analyzer">' +
      '  <div>' +
      '    <div class="stage mirror">' +
      '      <video playsinline muted></video><canvas></canvas>' +
      '      <div class="placeholder"><img src="icons/logo-pink.svg" alt="" width="40" height="46" style="margin:0 auto 14px;display:block">' +
      '        <p>La vidéo est analysée directement sur votre appareil. Aucune image n’est enregistrée ni envoyée.</p>' +
      '        <button class="btn" type="button" data-start>Activer la caméra</button></div>' +
      '      <div class="live-banner" hidden></div>' +
      '      <div class="cut-counter" hidden></div>' +
      '    </div>' +
      '    <div class="btn-row" style="margin-top:12px">' +
      '      <button class="btn ghost small" type="button" data-stop hidden>Arrêter la caméra</button>' +
      '      <button class="btn ghost small" type="button" data-flip hidden>Changer de caméra</button>' +
      '      <button class="btn ghost small" type="button" data-swap hidden>Ce n’est pas la bonne main</button>' +
      '    </div>' +
      '    <div class="grid grid-2" style="margin-top:12px;gap:10px">' +
      '      <label class="field" style="margin:0"><span>Main qui coupe</span><select data-dominant>' +
      '        <option value="right">Droite (droitier·ère)</option><option value="left">Gauche (gaucher·ère)</option></select></label>' +
      '      <label class="field" style="margin:0"><span>Exigence</span><select data-sens>' +
      '        <option value="indulgent">Débutant (indulgent)</option><option value="normal" selected>Normal</option><option value="exigeant">Exigeant</option></select></label>' +
      '    </div>' +
      '  </div>' +
      '  <div class="stack">' +
      '    <div class="card" style="box-shadow:none"><h3>Mouvement des doigts</h3>' +
      '      <p class="muted small" style="margin-top:-4px">Le pouce doit bouger, les autres doigts rester (presque) immobiles.</p>' +
      '      <div class="meters"></div></div>' +
      '    <div class="card" style="box-shadow:none"><h3>Contrôles</h3><ul class="checks"></ul></div>' +
      '    <div class="card" style="box-shadow:none"><h3>Série de ' + SERIES + ' coupes</h3>' +
      '      <div class="series"></div>' +
      '      <div class="btn-row" style="margin-top:10px"><button class="btn ghost small" type="button" data-reset>Nouvelle série</button></div></div>' +
      '  </div>' +
      '</div>' +
      '<details style="margin-top:16px"><summary><strong>Conseils pour une bonne détection</strong></summary>' +
      '<ul class="small muted" style="margin-top:8px">' +
      '<li>Bonne lumière, de face, fond uni si possible.</li>' +
      '<li>Toute la main doit être dans le cadre, à 30–60 cm de la caméra.</li>' +
      '<li>Si les ciseaux cachent trop les doigts, tournez légèrement la main pour que le pouce et l’annulaire restent visibles.</li>' +
      '<li>Faites des ouvertures-fermetures franches et régulières (environ une par seconde).</li>' +
      '<li>L’analyse est une aide : la validation finale reste celle de votre formateur·rice.</li>' +
      '</ul></details>' +
      '</section>'
    );
    container.appendChild(box);

    var video = box.querySelector('video');
    var canvas = box.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var stage = box.querySelector('.stage');
    var placeholder = box.querySelector('.placeholder');
    var banner = box.querySelector('.live-banner');
    var counter = box.querySelector('.cut-counter');
    var meters = box.querySelector('.meters');
    var checks = box.querySelector('.checks');
    var series = box.querySelector('.series');
    var btnStart = box.querySelector('[data-start]');
    var btnStop = box.querySelector('[data-stop]');
    var btnFlip = box.querySelector('[data-flip]');
    var btnSwap = box.querySelector('[data-swap]');

    // ---------- Jauges ----------
    var meterEls = {};
    GripAnalysis.FINGERS.forEach(function (f) {
      var row = UI.el('<div class="meter-row"><span>' + N[f].label + (f === 'thumb' ? ' ✂' : '') + '</span>' +
        '<div class="bar"><span></span></div><span class="val">—</span></div>');
      meters.appendChild(row);
      meterEls[f] = { bar: row.querySelector('.bar > span'), val: row.querySelector('.val') };
    });

    function renderChecks(state) {
      var items;
      if (!state || !state.hasHand) {
        items = [['', 'Main détectée', 'En attente…']];
      } else {
        var r = state.ratio;
        var moveStatus = state.status === 'good' ? 'good' : state.status === 'warn' ? 'warn' : state.status === 'bad' ? 'bad' : '';
        items = [
          ['good', 'Main détectée', 'Les 21 points de la main sont suivis.'],
          [moveStatus, 'Seul le pouce bouge', r === null ? (state.status === 'bad' ? state.message : 'Ouvrez/fermez pour lancer l’analyse.') :
            'Mouvement parasite : ' + Math.round(r * 100) + ' % du mouvement du pouce (objectif < ' + Math.round(state.thresholds.good * 100) + ' %).'],
          [state.posture.indexExtended ? 'good' : 'warn', 'Index allongé le long de la branche',
            state.posture.indexExtended ? 'L’index soutient bien la lame fixe.' : 'Allongez l’index sur la branche pour guider le ciseau.'],
          [state.motion.ring < 0.8 ? 'good' : state.motion.ring < 1.4 ? 'warn' : 'bad', 'Annulaire stable (lame fixe)',
            state.motion.ring < 0.8 ? 'L’annulaire reste en place.' : 'L’annulaire bouge : il doit seulement tenir l’anneau.']
        ];
      }
      checks.innerHTML = items.map(function (it) {
        return '<li><span class="dot ' + it[0] + '"></span><div><strong>' + UI.esc(it[1]) + '</strong><br><span class="muted small">' + UI.esc(it[2]) + '</span></div></li>';
      }).join('');
    }

    function renderSeries() {
      var s = analyzer.summary();
      var hist = analyzer.cuts.slice(0, SERIES).map(function (c) {
        return '<span class="' + (c.clean ? 'clean' : 'dirty') + '" title="' + (c.clean ? 'Coupe propre' : N[c.worst].The + ' a bougé') + '"></span>';
      }).join('');
      var empty = '';
      for (var i = analyzer.cuts.length; i < SERIES; i++) empty += '<span style="background:var(--surface-2)"></span>';
      var html = '<div class="cut-history" aria-label="Historique des coupes">' + hist + empty + '</div>';
      if (seriesDone) {
        var best = Store.grip().best;
        var tip = s.percent >= 90 ? 'Excellent contrôle de la lame fixe. Passez en mode « Exigeant » pour progresser encore.' :
          s.mainFaultName ? 'Point à travailler : ' + s.mainFaultName.the + ' a souvent bougé. Refaites l’exercice lentement en le gardant collé à la branche.' :
          'Continuez à vous entraîner lentement.';
        html += '<p style="margin:12px 0 4px"><span class="score-big">' + s.percent + ' %</span> <span class="muted">de coupes propres</span></p>' +
          '<p class="small">' + UI.esc(tip) + '</p>' +
          (best !== null ? '<p class="small muted">Meilleur score : ' + best + ' %</p>' : '');
      } else {
        html += '<p class="small muted" style="margin:10px 0 0">' + s.cuts + ' / ' + SERIES + ' coupes · ' + s.clean + ' propre' + (s.clean > 1 ? 's' : '') + '</p>';
      }
      series.innerHTML = html;
    }

    function setBanner(status, text) {
      banner.hidden = false;
      banner.className = 'live-banner ' + (status || '');
      banner.textContent = text;
    }

    function colorFor(f, state) {
      if (!state || !state.motion) return COLORS.neutral;
      if (f === 'thumb') return COLORS.thumb;
      var m = state.motion;
      if (m.thumb >= GripAnalysis.ACTIVE_THUMB) {
        var r = m[f] / m.thumb;
        return r < state.thresholds.good ? COLORS.good : r < state.thresholds.warn ? COLORS.warn : COLORS.bad;
      }
      return m[f] < 0.7 ? COLORS.good : m[f] < 1.4 ? COLORS.warn : COLORS.bad;
    }

    function updateMeters(state) {
      GripAnalysis.FINGERS.forEach(function (f) {
        var el = meterEls[f];
        if (!state || !state.motion) { el.bar.style.width = '0'; el.val.textContent = '—'; return; }
        var val = state.motion[f];
        el.bar.style.width = Math.min(100, val / 4 * 100) + '%';
        el.bar.style.background = colorFor(f, state);
        el.val.textContent = val.toFixed(1);
      });
    }

    function draw(lm, state) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!lm) return;
      var W = canvas.width, H = canvas.height;
      ctx.lineCap = 'round';
      Object.keys(CONNECTIONS).forEach(function (group) {
        var color = group === 'palm' ? 'rgba(255,255,255,.75)' : colorFor(group, state);
        ctx.strokeStyle = color;
        ctx.lineWidth = group === 'thumb' ? Math.max(4, W / 140) : Math.max(3, W / 180);
        CONNECTIONS[group].forEach(function (c) {
          ctx.beginPath();
          ctx.moveTo(lm[c[0]].x * W, lm[c[0]].y * H);
          ctx.lineTo(lm[c[1]].x * W, lm[c[1]].y * H);
          ctx.stroke();
        });
      });
      lm.forEach(function (p, i) {
        ctx.beginPath();
        ctx.fillStyle = i === 4 ? COLORS.thumb : '#ffffff';
        ctx.arc(p.x * W, p.y * H, i === 4 ? Math.max(6, W / 90) : Math.max(3, W / 200), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    /* MediaPipe suppose une image en miroir (selfie) : sur le flux brut, l'étiquette est inversée. */
    function pickHand(res) {
      var n = res.landmarks ? res.landmarks.length : 0;
      if (!n) return -1;
      if (n === 1) return 0;
      var handed = res.handedness || res.handednesses || [];
      var wantLabel = dominant === 'right' ? 'Left' : 'Right';
      if (swapHands) wantLabel = wantLabel === 'Left' ? 'Right' : 'Left';
      for (var i = 0; i < n; i++) {
        var cat = handed[i] && handed[i][0];
        if (cat && cat.categoryName === wantLabel) return i;
      }
      return 0;
    }

    function toAnalysisPoints(res, i) {
      if (res.worldLandmarks && res.worldLandmarks[i] && res.worldLandmarks[i].length === 21) return res.worldLandmarks[i];
      var W = video.videoWidth || 1, H = video.videoHeight || 1;
      return res.landmarks[i].map(function (p) { return { x: p.x * W, y: p.y * H, z: p.z * W }; });
    }

    function loop() {
      if (destroyed || !stream) return;
      raf = requestAnimationFrame(loop);
      if (!landmarker || video.readyState < 2) return;
      if (video.currentTime === lastVideoTime) return;
      lastVideoTime = video.currentTime;
      if (canvas.width !== video.videoWidth) { canvas.width = video.videoWidth; canvas.height = video.videoHeight; }
      var now = performance.now();
      var res;
      try { res = landmarker.detectForVideo(video, now); } catch (e) { return; }
      var i = pickHand(res);
      var state;
      if (i < 0) {
        state = analyzer.update(null, now);
        draw(null);
        setBanner('', state.message);
        btnSwap.hidden = true;
      } else {
        btnSwap.hidden = res.landmarks.length < 2;
        state = analyzer.update(toAnalysisPoints(res, i), now);
        draw(res.landmarks[i], state);
        setBanner(state.status, state.message);
      }
      updateMeters(state);
      renderChecks(state);
      if (state.newCut && !seriesDone) {
        if (analyzer.cuts.length >= SERIES) {
          seriesDone = true;
          var s = analyzer.summary();
          Store.saveGrip(s.percent);
        }
        renderSeries();
      }
      counter.hidden = false;
      counter.textContent = '✂ ' + Math.min(analyzer.cuts.length, SERIES) + ' / ' + SERIES;
    }

    async function start() {
      if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        placeholder.innerHTML = '<p>La caméra n’est accessible que sur une page sécurisée (https) ou en local. Ouvrez l’application depuis son adresse https.</p>';
        return;
      }
      btnStart.disabled = true;
      btnStart.textContent = 'Démarrage…';
      try {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facing, width: { ideal: 960 }, height: { ideal: 720 } }, audio: false
          });
        } catch (first) {
          if (first && (first.name === 'NotAllowedError' || first.name === 'SecurityError')) throw first;
          // Certaines caméras refusent les contraintes : on réessaie sans préférence.
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
      } catch (e) {
        btnStart.disabled = false;
        btnStart.textContent = 'Réessayer';
        var reason = e && e.name === 'NotAllowedError' ? 'L’accès à la caméra a été refusé. Autorisez-le dans les réglages du navigateur puis réessayez.' :
          e && e.name === 'NotFoundError' ? 'Aucune caméra trouvée sur cet appareil.' : 'Impossible d’ouvrir la caméra (' + (e && e.name || 'erreur') + ').';
        placeholder.querySelector('p').textContent = reason;
        return;
      }
      if (destroyed) { stopStream(); return; }
      video.srcObject = stream;
      stage.classList.toggle('mirror', facing === 'user');
      try { await video.play(); } catch (e) { /* lecture auto bloquée : l'utilisateur a cliqué, ça repartira */ }
      placeholder.hidden = true;
      btnStop.hidden = false;
      btnFlip.hidden = false;
      setBanner('', 'Chargement du module de détection de la main…');
      try {
        landmarker = await loadLandmarker(function (msg) { setBanner('', msg); });
      } catch (e) {
        setBanner('bad', 'Le module de détection n’a pas pu être chargé. Vérifiez votre connexion internet (nécessaire la première fois).');
        return;
      }
      if (destroyed) return;
      setBanner('', 'Montrez la main qui tient les ciseaux à la caméra');
      lastVideoTime = -1;
      loop();
    }

    function stopStream() {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      stream = null;
      video.srcObject = null;
    }

    function stop() {
      stopStream();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      placeholder.hidden = false;
      placeholder.innerHTML = '<img src="icons/logo-pink.svg" alt="" width="40" height="46" style="margin:0 auto 14px;display:block"><p>Caméra arrêtée.</p><button class="btn" type="button" data-start>Réactiver la caméra</button>';
      btnStart = placeholder.querySelector('[data-start]');
      btnStart.addEventListener('click', start);
      banner.hidden = true;
      counter.hidden = true;
      btnStop.hidden = true;
      btnFlip.hidden = true;
      btnSwap.hidden = true;
      updateMeters(null);
      renderChecks(null);
    }

    function resetSeries() {
      analyzer.reset();
      seriesDone = false;
      renderSeries();
    }

    btnStart.addEventListener('click', start);
    btnStop.addEventListener('click', stop);
    btnFlip.addEventListener('click', function () {
      facing = facing === 'user' ? 'environment' : 'user';
      stopStream();
      analyzer.reset();
      start();
    });
    btnSwap.addEventListener('click', function () { swapHands = !swapHands; analyzer.reset(); seriesDone = false; renderSeries(); });
    box.querySelector('[data-dominant]').addEventListener('change', function (e) { dominant = e.target.value; swapHands = false; resetSeries(); });
    box.querySelector('[data-sens]').addEventListener('change', function (e) { analyzer.setSensitivity(e.target.value); resetSeries(); });
    box.querySelector('[data-reset]').addEventListener('click', resetSeries);

    renderChecks(null);
    renderSeries();

    return {
      destroy: function () { destroyed = true; stopStream(); }
    };
  }

  root.Analyzer = { mount: mount, CONFIG: CONFIG };
})(window);
