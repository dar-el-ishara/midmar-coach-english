/* MIDMAR FOOTBALL COACH ENGLISH — النواة: تخزين، صوت، فهرس المحتوى، إتقان، مراجعة متباعدة */
(function () {
  "use strict";
  var MCE = (window.MCE = window.MCE || {});

  /* ---------- أدوات عامة ---------- */
  MCE.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  MCE.el = function (sel) { return document.querySelector(sel); };
  MCE.todayKey = function (d) {
    d = d || new Date();
    var m = ("0" + (d.getMonth() + 1)).slice(-2), day = ("0" + d.getDate()).slice(-2);
    return d.getFullYear() + "-" + m + "-" + day;
  };
  MCE.daysBetween = function (a, b) {
    var d1 = new Date(a + "T00:00:00"), d2 = new Date(b + "T00:00:00");
    return Math.round((d2 - d1) / 86400000);
  };
  MCE.addDays = function (key, n) {
    var d = new Date(key + "T00:00:00");
    d.setDate(d.getDate() + n);
    return MCE.todayKey(d);
  };
  MCE.toast = function (msg) {
    var t = MCE.el("#toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(MCE._toastT);
    MCE._toastT = setTimeout(function () { t.hidden = true; }, 2600);
  };

  /* ---------- التخزين المحلي ---------- */
  var KEY = "mce_v1";
  MCE.storageOK = (function () {
    try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return true; } catch (e) { return false; }
  })();
  var memoryState = null;

  function freshState() {
    return {
      v: 1,
      created: new Date().toISOString(),
      settings: { rate: 0.8, showArabic: true, lastLesson: null },
      lessons: {},
      srs: {},
      stats: { sessions: 0, minutes: 0, days: {}, drills: 0, correct: 0 },
      seenTerms: {},
      notes: {}
    };
  }
  MCE.load = function () {
    if (!MCE.storageOK) return (memoryState = memoryState || freshState());
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return freshState();
      var s = JSON.parse(raw);
      if (!s || s.v !== 1) return freshState();
      s.settings = s.settings || { rate: 0.8 };
      s.lessons = s.lessons || {};
      s.srs = s.srs || {};
      s.stats = s.stats || { sessions: 0, minutes: 0, days: {}, drills: 0, correct: 0 };
      s.seenTerms = s.seenTerms || {};
      return s;
    } catch (e) { return freshState(); }
  };
  MCE.state = MCE.load();
  MCE.save = function () {
    if (!MCE.storageOK) { memoryState = MCE.state; return true; }
    try { localStorage.setItem(KEY, JSON.stringify(MCE.state)); return true; }
    catch (e) { MCE.toast("مش قادر أحفظ على الجهاز"); return false; }
  };
  MCE.exportJSON = function () {
    return JSON.stringify({ app: "MIDMAR FOOTBALL COACH ENGLISH", schema: 1, exported: new Date().toISOString(), state: MCE.state }, null, 2);
  };
  MCE.importJSON = function (text) {
    var obj = JSON.parse(text);
    var s = obj && obj.state ? obj.state : obj;
    if (!s || typeof s !== "object" || !s.lessons) throw new Error("الملف مش نسخة احتياطية صحيحة");
    MCE.state = s;
    MCE.state.v = 1;
    MCE.save();
    return true;
  };
  MCE.reset = function () {
    MCE.state = freshState();
    MCE.save();
  };

  /* ---------- الصوت: صوت المتصفح ---------- */
  var Speech = (MCE.speech = {
    supported: !!(window.speechSynthesis && window.SpeechSynthesisUtterance),
    voices: [],
    ready: false
  });
  function loadVoices() {
    if (!Speech.supported) return;
    try {
      Speech.voices = window.speechSynthesis.getVoices() || [];
      Speech.ready = Speech.voices.length > 0;
    } catch (e) { Speech.voices = []; }
  }
  if (Speech.supported) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }
  Speech.englishVoice = function () {
    if (!Speech.voices.length) loadVoices();
    var en = Speech.voices.filter(function (v) { return /^en(-|_|$)/i.test(v.lang); });
    if (!en.length) return null;
    var pref = en.filter(function (v) { return /en[-_]US/i.test(v.lang); });
    return (pref[0] || en[0]);
  };
  Speech.arabicVoice = function () {
    if (!Speech.voices.length) loadVoices();
    var ar = Speech.voices.filter(function (v) { return /^ar/i.test(v.lang); });
    return ar[0] || null;
  };
  Speech.speak = function (text, opts) {
    opts = opts || {};
    if (!Speech.supported) { MCE.toast("صوت المتصفح مش متاح على الجهاز ده"); return false; }
    if (!text) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      var rate = opts.rate || MCE.state.settings.rate || 0.8;
      u.rate = Math.max(0.5, Math.min(1.4, rate));
      u.pitch = 1;
      if (opts.lang === "ar") {
        var av = Speech.arabicVoice();
        u.lang = av ? av.lang : "ar-EG";
        if (av) u.voice = av;
      } else {
        var ev = Speech.englishVoice();
        u.lang = ev ? ev.lang : "en-US";
        if (ev) u.voice = ev;
      }
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  };
  Speech.stop = function () { try { window.speechSynthesis.cancel(); } catch (e) {} };

  /* ---------- فهرس المحتوى ---------- */
  var C = window.CURRICULUM || { stages: [], units: [], lessonsMeta: {}, order: [] };
  var L = window.LESSONS || {};
  MCE.C = C;
  MCE.lessons = L;
  MCE.lessonIds = C.order && C.order.length ? C.order.slice() : Object.keys(L);
  MCE.writtenIds = MCE.lessonIds.filter(function (id) { return !!L[id]; });
  MCE.meta = function (id) { return (C.lessonsMeta && C.lessonsMeta[id]) || {}; };
  MCE.lesson = function (id) { return L[id] || null; };
  MCE.stage = function (id) {
    var m = MCE.meta(id);
    return (C.stages || []).filter(function (s) { return s.id === m.stage; })[0] || null;
  };
  MCE.unit = function (uid) {
    return (C.units || []).filter(function (u) { return u.id === uid; })[0] || null;
  };
  MCE.unitsOfStage = function (stageId) {
    return (C.units || []).filter(function (u) { return u.stage === stageId; });
  };
  MCE.lessonsOfUnit = function (uid) {
    return MCE.lessonIds.filter(function (id) { return MCE.meta(id).unit === uid; });
  };
  MCE.levelIndex = function (id) {
    var order = MCE.lessonIds;
    return order.indexOf(id);
  };
  MCE.nextLesson = function (id) {
    var i = MCE.lessonIds.indexOf(id);
    for (var k = i + 1; k < MCE.lessonIds.length; k++) {
      if (L[MCE.lessonIds[k]]) return MCE.lessonIds[k];
    }
    return null;
  };
  /* توصية (مش قفل): الدرس اللي بعده في نفس الوحدة لو متاح */
  MCE.recommendNext = function (id) {
    var nx = MCE.nextLesson(id);
    return nx;
  };
  MCE.prereqStatus = function (id) {
    var m = MCE.meta(id), req = (m.requires || []);
    var missing = req.filter(function (r) { return !MCE.isDone(r); });
    return { total: req.length, missing: missing };
  };

  /* ---------- تقدم وإتقان ---------- */
  MCE.DIMS = (C.dims || []).map(function (d) { return d.id; });
  MCE.lessonRec = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) r = MCE.state.lessons[id] = { dims: {}, quiz: null, started: false, done: false, at: null, minutes: 0 };
    r.dims = r.dims || {};
    return r;
  };
  MCE.isDone = function (id) {
    var r = MCE.state.lessons[id];
    return !!(r && r.done);
  };
  MCE.isMastered = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return false;
    var dims = r.dims || {};
    var all = MCE.DIMS.every(function (d) { return (dims[d] || 0) >= 0.8; });
    return all && (r.quiz == null ? false : r.quiz >= 0.66);
  };
  MCE.masteryScore = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return 0;
    var sum = 0, n = MCE.DIMS.length;
    MCE.DIMS.forEach(function (d) { sum += Math.min(1, (r.dims || {})[d] || 0); });
    return sum / n;
  };
  MCE.recordDrill = function (id, dim, correct) {
    var r = MCE.lessonRec(id);
    r.started = true;
    var prev = r.dims[dim] || 0;
    var val = correct ? 1 : 0.4;
    r.dims[dim] = Math.max(prev, val);
    MCE.state.stats.drills = (MCE.state.stats.drills || 0) + 1;
    if (correct) MCE.state.stats.correct = (MCE.state.stats.correct || 0) + 1;
    MCE.save();
    return r.dims[dim];
  };
  MCE.recordQuiz = function (id, ratio) {
    var r = MCE.lessonRec(id);
    r.quiz = Math.max(r.quiz == null ? 0 : r.quiz, ratio);
    MCE.save();
  };
  MCE.finishLesson = function (id, minutes) {
    var r = MCE.lessonRec(id);
    var first = !r.done;
    r.done = true;
    r.at = new Date().toISOString();
    r.minutes = r.minutes || minutes || 0;
    if (first) {
      var t = MCE.todayKey();
      MCE.state.stats.sessions = (MCE.state.stats.sessions || 0) + 1;
      MCE.state.stats.minutes = (MCE.state.stats.minutes || 0) + (r.minutes || 0);
      MCE.state.stats.days[t] = (MCE.state.stats.days[t] || 0) + 1;
      MCE.state.settings.lastLesson = id;
      /* جدولة المراجعة للكروت الجديدة */
      MCE.scheduleLessonCards(id);
    }
    MCE.save();
    return first;
  };
  MCE.streak = function () {
    var days = MCE.state.stats.days || {};
    var t = MCE.todayKey(), n = 0, cur = t;
    if (!days[t]) cur = MCE.addDays(t, -1);
    while (days[cur]) { n++; cur = MCE.addDays(cur, -1); }
    return n;
  };

  /* ---------- المراجعة المتباعدة ---------- */
  var IVLS = [1, 3, 7, 16, 35, 60, 100];
  MCE.cardKey = function (lessonId, front) { return lessonId + "|" + front; };
  MCE.lessonCards = function (id) {
    var les = L[id];
    if (!les) return [];
    var cards = [];
    (les.words || []).forEach(function (w) {
      cards.push({ key: MCE.cardKey(id, w.en), front: w.en, back: w.ar, pron: w.pron || "", lesson: id, kind: "word" });
    });
    ((les.review && les.review.cards) || []).forEach(function (c) {
      cards.push({ key: MCE.cardKey(id, c.front), front: c.front, back: c.back, pron: c.pron || "", lesson: id, kind: "review" });
    });
    return cards;
  };
  MCE.scheduleLessonCards = function (id) {
    var t = MCE.todayKey();
    MCE.lessonCards(id).forEach(function (c) {
      if (!MCE.state.srs[c.key]) {
        MCE.state.srs[c.key] = { due: MCE.addDays(t, 1), ivl: 0, reps: 0, ef: 2.5 };
      }
    });
    MCE.save();
  };
  MCE.dueCards = function (limit) {
    var t = MCE.todayKey();
    var out = [];
    Object.keys(MCE.state.srs).forEach(function (k) {
      var r = MCE.state.srs[k];
      if (r.due <= t) {
        var parts = k.split("|");
        var les = L[parts[0]];
        if (!les) return;
        var card = MCE.lessonCards(parts[0]).filter(function (c) { return c.key === k; })[0];
        if (card) out.push(card);
      }
    });
    out.sort(function (a, b) { return (MCE.state.srs[a.key].due < MCE.state.srs[b.key].due) ? -1 : 1; });
    return limit ? out.slice(0, limit) : out;
  };
  MCE.gradeCard = function (key, grade) {
    var r = MCE.state.srs[key];
    if (!r) return;
    var t = MCE.todayKey();
    if (grade === "again") { r.ivl = 0; r.reps = 0; r.due = t; }
    else if (grade === "good") {
      r.reps = (r.reps || 0) + 1;
      r.ivl = IVLS[Math.min(r.reps, IVLS.length - 1)];
      r.due = MCE.addDays(t, r.ivl);
    } else {
      r.reps = (r.reps || 0) + 1;
      r.ivl = IVLS[Math.min(r.reps + 1, IVLS.length - 1)];
      r.due = MCE.addDays(t, r.ivl);
    }
    MCE.save();
  };
  MCE.reviewStats = function () {
    var t = MCE.todayKey(), due = 0, total = 0, learned = 0;
    Object.keys(MCE.state.srs).forEach(function (k) {
      total++;
      var r = MCE.state.srs[k];
      if (r.due <= t) due++;
      if ((r.reps || 0) > 0) learned++;
    });
    return { due: due, total: total, learned: learned };
  };

  /* ---------- إحصاءات المحتوى ---------- */
  MCE.contentStats = function () {
    var words = 0, drills = 0, quizzes = 0, scenarios = (window.SCENARIOS || []).length;
    MCE.writtenIds.forEach(function (id) {
      var les = L[id];
      words += (les.words || []).length;
      drills += (les.drills || []).length;
      quizzes += (les.quiz || []).length;
    });
    return {
      lessonsTotal: MCE.lessonIds.length,
      lessonsWritten: MCE.writtenIds.length,
      words: words,
      drills: drills,
      quizzes: quizzes,
      scenarios: scenarios,
      glossary: (window.GLOSSARY || []).length,
      stages: (C.stages || []).length,
      units: (C.units || []).length
    };
  };
})();
