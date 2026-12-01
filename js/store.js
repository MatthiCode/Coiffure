/* Sauvegarde locale de la progression (reste sur l'appareil de l'élève). */
(function (root) {
  var KEY = 'coiffure-academie-v1';
  var memory = { done: {}, quiz: {}, grip: { best: null, sessions: 0 } };

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        memory.done = data.done || {};
        memory.quiz = data.quiz || {};
        memory.grip = data.grip || memory.grip;
      }
    } catch (e) { /* stockage indisponible : on garde la mémoire vive */ }
  }

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* ignore */ }
  }

  load();

  root.Store = {
    isDone: function (id) { return !!memory.done[id]; },
    setDone: function (id, value) {
      if (value) memory.done[id] = Date.now(); else delete memory.done[id];
      save();
    },
    doneCount: function (ids) {
      return ids.filter(function (id) { return memory.done[id]; }).length;
    },
    quizBest: function (id) { return memory.quiz[id] || null; },
    saveQuiz: function (id, score, total) {
      var prev = memory.quiz[id];
      if (!prev || score / total > prev.score / prev.total) memory.quiz[id] = { score: score, total: total };
      save();
    },
    allQuiz: function () { return memory.quiz; },
    grip: function () { return memory.grip; },
    saveGrip: function (percent) {
      memory.grip.sessions = (memory.grip.sessions || 0) + 1;
      if (memory.grip.best === null || percent > memory.grip.best) memory.grip.best = percent;
      save();
    },
    reset: function () {
      memory = { done: {}, quiz: {}, grip: { best: null, sessions: 0 } };
      save();
    }
  };
})(window);
