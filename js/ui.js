/* Petites aides d'interface partagées : création d'éléments, quiz, onglets. */
(function (root) {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /**
   * Quiz à choix multiple, une question à la fois.
   * questions : [{ q, options: [..], answer: index, explain }]
   */
  function quiz(container, questions, quizId, opts) {
    opts = opts || {};
    var order = shuffle(questions);
    var i = 0, score = 0;
    var box = el('<section class="card quiz" aria-live="polite"></section>');
    container.appendChild(box);

    function renderQuestion() {
      var item = order[i];
      var options = item.options.map(function (text, idx) { return { text: text, idx: idx }; });
      options = shuffle(options);
      box.innerHTML =
        '<div class="quiz-top"><span>Question ' + (i + 1) + ' / ' + order.length + '</span>' +
        '<div class="progress" aria-hidden="true"><span style="width:' + Math.round(i / order.length * 100) + '%"></span></div>' +
        '<span>' + score + ' pt' + (score > 1 ? 's' : '') + '</span></div>' +
        '<p class="quiz-q">' + esc(item.q) + '</p>' +
        '<div class="quiz-options"></div><div class="quiz-feedback"></div>';
      var list = box.querySelector('.quiz-options');
      options.forEach(function (o) {
        var b = el('<button type="button">' + esc(o.text) + '</button>');
        b.addEventListener('click', function () { answer(o.idx, b); });
        list.appendChild(b);
      });
    }

    function answer(idx, button) {
      var item = order[i];
      var ok = idx === item.answer;
      if (ok) score++;
      box.querySelectorAll('.quiz-options button').forEach(function (b) {
        b.disabled = true;
        if (b.textContent === item.options[item.answer]) b.classList.add('correct');
      });
      if (!ok) button.classList.add('wrong');
      var fb = box.querySelector('.quiz-feedback');
      fb.innerHTML =
        '<div class="callout ' + (ok ? 'ok' : 'bad') + '"><p><strong>' + (ok ? 'Bonne réponse !' : 'Pas tout à fait.') + '</strong> ' +
        esc(item.explain || '') + '</p></div>';
      var next = el('<button class="btn" type="button">' + (i + 1 < order.length ? 'Question suivante' + Icons.svg('right') : 'Voir mon résultat') + '</button>');
      next.addEventListener('click', function () {
        i++;
        if (i < order.length) renderQuestion(); else renderEnd();
      });
      fb.appendChild(next);
      next.focus();
    }

    function renderEnd() {
      Store.saveQuiz(quizId, score, order.length);
      var pct = Math.round(score / order.length * 100);
      var msg = pct === 100 ? 'Parfait, c’est maîtrisé !' : pct >= 70 ? 'Très bien, encore un petit effort.' : 'Relisez le module puis retentez votre chance.';
      box.innerHTML =
        '<p class="quiz-q">Résultat : ' + score + ' / ' + order.length + ' (' + pct + ' %)</p>' +
        '<p class="muted">' + msg + '</p>' +
        '<div class="btn-row"><button class="btn ghost" type="button" data-retry>Recommencer le quiz</button></div>';
      box.querySelector('[data-retry]').addEventListener('click', function () {
        order = shuffle(questions); i = 0; score = 0; renderQuestion();
      });
      if (opts.onFinish) opts.onFinish(score, order.length);
    }

    renderQuestion();
    return box;
  }

  /** Onglets simples : tabs = [{ id, label, render(container) }] */
  function tabs(container, items, initial) {
    var bar = el('<div class="tabs" role="tablist"></div>');
    var panel = el('<div role="tabpanel"></div>');
    container.appendChild(bar);
    container.appendChild(panel);
    function show(id) {
      bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.id === id ? 'true' : 'false'); });
      panel.innerHTML = '';
      var item = items.filter(function (t) { return t.id === id; })[0] || items[0];
      item.render(panel);
      if (window.Motion) Motion.panel(panel);
      try { history.replaceState(null, '', location.hash.split('?')[0] + '?onglet=' + item.id); } catch (e) { /* ignore */ }
    }
    items.forEach(function (t) {
      var b = el('<button type="button" role="tab" data-id="' + t.id + '">' + esc(t.label) + '</button>');
      b.addEventListener('click', function () { show(t.id); });
      bar.appendChild(b);
    });
    show(initial || items[0].id);
    return { show: show };
  }

  function queryParam(name) {
    var q = location.hash.split('?')[1] || '';
    var m = q.match(new RegExp('(?:^|&)' + name + '=([^&]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  }

  root.UI = { esc: esc, el: el, quiz: quiz, tabs: tabs, shuffle: shuffle, queryParam: queryParam };
})(window);
