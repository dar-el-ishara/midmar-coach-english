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

  /* ---------- عزل المقاطع الإنجليزية جوه نص عربي ----------
     جملة إنجليزية جوه فقرة عربية بتترسم RTL، فالنقطة والأقواس بتقفز لأول السطر والجملة بتتقري بالعكس.
     الحل: كل مقطع لاتيني بيتلف في bdi dir=ltr، والباقي عربي زي ما هو.
     بيتطبّق على نص متعمَّل esc بالفعل، فمفيش خطر حقن HTML. */
  MCE.isolateLatin = function (html) {
    /* لو النص جايّ من البناء وفيه bdi جاهز، بنسيب الأجزاء المعزولة زي ما هي وبنعزل الباقي بس */
    var raw = String(html == null ? "" : html);
    if (raw.indexOf('<bdi dir="ltr">') >= 0) {
      return raw.split(/(<bdi dir="ltr">[\s\S]*?<\/bdi>)/g).map(function (p, i) {
        return i % 2 ? p : isolateRun(p);
      }).join("");
    }
    return isolateRun(raw);
  };
  function isolateRun(s) {
    var OPEN = "(\\[{«\"'\u201C\u2018";
    var CLOSE = ")\\]}»\"'\u201D\u2019.,;:!?\u2026";
    var re = /[A-Za-z0-9][A-Za-z0-9'’\-\.\,\;\:\!\?\/\(\)\[\]\{«»"\u201C\u201D\u2018\u2019\u2026\+&%# ]*/g;
    var out = "", last = 0, m;
    while ((m = re.exec(s))) {
      var start = m.index, end = start + m[0].length;
      var s2 = start;
      while (s2 > last) {
        var ch = s.charAt(s2 - 1);
        if (OPEN.indexOf(ch) >= 0) { s2--; continue; }
        if (ch === " " && s2 - 1 > last && OPEN.indexOf(s.charAt(s2 - 2)) >= 0) { s2 -= 2; continue; }
        break;
      }
      var e2 = end;
      while (e2 < s.length) {
        var ch2 = s.charAt(e2);
        if (CLOSE.indexOf(ch2) >= 0) { e2++; continue; }
        if (ch2 === " " && CLOSE.indexOf(s.charAt(e2 + 1)) >= 0) { e2 += 2; continue; }
        break;
      }
      var core = s.slice(s2, e2);
      var tail = "";
      var mt = core.match(/ +$/);
      if (mt) { tail = mt[0]; core = core.slice(0, core.length - tail.length); }
      if (!/[A-Za-z]/.test(core) && !/[0-9]{2,}/.test(core)) { re.lastIndex = end; continue; }
      out += s.slice(last, s2) + '<bdi dir="ltr">' + core + '</bdi>' + tail;
      last = e2;
    }
    return out + s.slice(last);
  }
  MCE.escT = function (s) { return MCE.isolateLatin(MCE.esc(s)); };
  /* للحقول اللي البناء حط فيها bdi: بيعمل esc لكل حاجة، وبعدين يرجّع وسوم bdi بس.
     أي وسم تاني بيفضل متعمَّل esc، فمفيش خطر حقن HTML. */
  MCE.escBdi = function (s) {
    var x = MCE.esc(s).replace(/&lt;bdi dir=&quot;ltr&quot;&gt;/g, '<bdi dir="ltr">').replace(/&lt;\/bdi&gt;/g, "</bdi>");
    return MCE.isolateLatin(x);
  };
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
  /* ---------- الاستماع: نص مكتوب + صوت مولّد وقت البناء ---------- */
  MCE.listening = function (id) { return (window.LISTENING || {})[id] || null; };
  MCE.listeningRec = function (id) {
    var r = MCE.lessonRec(id);
    if (!r.listening) r.listening = { answers: {}, revealed: false, plays: 0 };
    r.listening.answers = r.listening.answers || {};
    return r.listening;
  };
  MCE.isDone = function (id) {
    var r = MCE.state.lessons[id];
    return !!(r && r.done);
  };
  /* أوزان الإتقان: التدريبات ٦٠٪ · الاختبار ١٥٪ · الإنتاج (كلام وكتابة) ٢٥٪ */
  MCE.WEIGHTS = { drills: 0.6, quiz: 0.15, produce: 0.25 };
  MCE.PASS = { dim: 0.8, quiz: 0.66, produce: 0.6 };
  MCE.isMastered = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return false;
    var dims = r.dims || {};
    var all = MCE.DIMS.every(function (d) { return (dims[d] || 0) >= MCE.PASS.dim; });
    var prod = r.produce && typeof r.produce.score === "number" ? r.produce.score : 0;
    return all && (r.quiz == null ? false : r.quiz >= MCE.PASS.quiz) && prod >= MCE.PASS.produce;
  };
  MCE.masteryScore = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return 0;
    var sum = 0, n = MCE.DIMS.length;
    MCE.DIMS.forEach(function (d) { sum += Math.min(1, (r.dims || {})[d] || 0); });
    var drills = sum / n;
    var quiz = typeof r.quiz === "number" ? Math.min(1, r.quiz) : 0;
    var prod = r.produce && typeof r.produce.score === "number" ? Math.min(1, r.produce.score) : 0;
    return drills * MCE.WEIGHTS.drills + quiz * MCE.WEIGHTS.quiz + prod * MCE.WEIGHTS.produce;
  };
  MCE.produceScore = function (id) {
    var r = MCE.state.lessons[id];
    return r && r.produce && typeof r.produce.score === "number" ? r.produce.score : 0;
  };
  MCE.recordProduction = function (id, score, detail) {
    var r = MCE.lessonRec(id);
    r.produce = r.produce || { score: 0, attempts: 0 };
    r.produce.attempts = (r.produce.attempts || 0) + 1;
    r.produce.score = Math.max(r.produce.score || 0, Math.min(1, score));
    r.produce.last = detail || null;
    r.produce.at = new Date().toISOString();
    MCE.save();
    return r.produce.score;
  };

  /* ---------- حساب نتيجة اختبار الخروج (دالة نقية عشان تتختبر) ---------- */
  MCE.scoreExitTest = function (test, answers, checks, writingScore) {
    var sections = {}, total = 0, n = 0, missing = [];
    (test.sections || []).forEach(function (sec) {
      var ratio = 0;
      if (sec.id === "writing") {
        ratio = typeof writingScore === "number" ? writingScore : 0;
        if (!writingScore) missing.push(sec.ar);
      } else if (sec.id === "speaking") {
        var tot = 0, done = 0;
        (sec.items || []).forEach(function (it, ii) {
          (it.checklist || []).forEach(function (c, k) { tot++; if (checks[ii + ":" + k]) done++; });
        });
        ratio = tot ? done / tot : 0;
        if (!done) missing.push(sec.ar);
      } else {
        var correct = 0;
        (sec.items || []).forEach(function (it, ii) {
          var a = answers[sec.id + ":" + ii];
          if (a === undefined) missing.push(sec.ar);
          if (a === it.answer) correct++;
        });
        ratio = sec.items.length ? correct / sec.items.length : 0;
      }
      sections[sec.id] = Math.round(ratio * 100) / 100;
      total += ratio; n++;
    });
    var overall = n ? total / n : 0;
    var allPass = Object.keys(sections).every(function (k) { return sections[k] >= test.pass.section; });
    return { sections: sections, total: Math.round(overall * 1000) / 1000, passed: allPass && overall >= test.pass.total, missing: missing };
  };

  /* ---------- تصحيح الكتابة بالمعايير (مش مطابقة حرفية) ---------- */
  var FOOTBALL_TERMS = ["ball", "pass", "press", "session", "drill", "team", "player", "coach", "match", "pitch", "formation", "warm-up", "training", "keeper", "striker", "midfield", "defense", "attack", "load", "injury", "report", "plan", "goal", "cone", "winger", "shape", "block", "transition", "possession"];
  MCE.assessWriting = function (opts) {
    var answer = String((opts && opts.answer) || "").trim();
    var model = String((opts && opts.model) || "").trim();
    var prompt = String((opts && opts.prompt) || "");
    var targetWords = (opts && opts.words) || [];
    var words = answer.split(/\s+/).filter(Boolean);
    var modelWords = model.split(/\s+/).filter(Boolean);
    var lower = answer.toLowerCase();
    var criteria = [];
    var needsHuman = false;

    /* ١ صحة اللغة الأساسية: حرف كبير في البداية، نقطة أو علامة في الآخر، مفيش تكرار كلمة ورا بعضها */
    var caps = /^[A-Z]/.test(answer);
    var endPunct = /[.!?]$/.test(answer);
    var doubled = /\b(\w+)\s+\1\b/i.test(answer);
    var acc = (caps ? 0.4 : 0) + (endPunct ? 0.4 : 0) + (doubled ? 0 : 0.2);
    if (!answer) acc = 0;
    criteria.push({ id: "accuracy", ar: "صحة اللغة الأساسية", score: acc, note: !answer ? "مفيش إجابة" : (!caps ? "ابدأ بحرف كبير" : (!endPunct ? "اقفل الجملة بنقطة" : (doubled ? "فيه كلمة مكررة" : "شكل الجملة سليم"))) });

    /* ٢ وضوح المعنى: كلمات من النموذج أو من كلمات الدرس ظهرت */
    var key = modelWords.map(function (w) { return w.toLowerCase().replace(/[^a-z'-]/g, ""); }).filter(function (w) { return w.length > 2; });
    var hits = 0;
    key.forEach(function (w) { if (lower.indexOf(w) >= 0) hits++; });
    var clarity = key.length ? Math.min(1, (hits / Math.max(4, Math.round(key.length * 0.4)))) : (words.length >= 3 ? 0.6 : 0.2);
    criteria.push({ id: "clarity", ar: "وضوح المعنى", score: clarity, note: key.length ? ("غطيت " + hits + " من الكلمات المفتاحية") : "مفيش نموذج للمقارنة" });

    /* ٣ طبيعية التعبير: طول معقول + مش كلمة واحدة + مفيش عربي جوه الإنجليزي */
    var arabicInside = /[\u0600-\u06FF]/.test(answer);
    var lengthRatio = modelWords.length ? Math.min(1, words.length / Math.max(3, modelWords.length * 0.6)) : Math.min(1, words.length / 6);
    var natural = lengthRatio * (arabicInside ? 0.5 : 1) * (words.length < 2 ? 0.4 : 1);
    criteria.push({ id: "natural", ar: "طبيعية التعبير", score: natural, note: arabicInside ? "شيل العربي من الجملة الإنجليزية" : (words.length < 2 ? "الجملة قصيرة جدًا" : "طول الجملة معقول") });

    /* ٤ ملاءمة المصطلح الكروي */
    var wanted = targetWords.concat(FOOTBALL_TERMS).map(function (w) { return String(w).toLowerCase(); });
    var found = wanted.filter(function (w) { return w && lower.indexOf(w) >= 0; });
    var terms = found.length ? Math.min(1, found.length / 2) : 0;
    criteria.push({ id: "terms", ar: "ملاءمة المصطلح الكروي", score: terms, note: found.length ? ("استخدمت: " + found.slice(0, 4).join(", ")) : "مفيش مصطلح كروي واضح" });

    /* ٥ القدرة على التواصل في موقف عملي: فيه فعل + فاعل تقديري (جملة كاملة) */
    var hasVerbish = /\b(is|are|was|were|am|have|has|had|will|can|must|should|want|need|play|plays|played|train|trains|trained|pass|passes|passed|press|presses|pressed|go|goes|went|make|makes|made|use|uses|used|do|does|did|say|says|said|think|know|like|need|give|gives|take|takes|keep|keeps)\b/i.test(answer);
    var comm = (hasVerbish ? 0.6 : 0) + (words.length >= 4 ? 0.4 : 0);
    criteria.push({ id: "communication", ar: "القدرة على التواصل", score: comm, note: hasVerbish ? "فيه جملة كاملة" : "الجملة ناقصة فعل" });

    var total = 0;
    criteria.forEach(function (c) { total += c.score; });
    var score = Math.round((total / criteria.length) * 100) / 100;

    /* إمتى محتاج تقييم بشري: إجابة طويلة/معقدة، أو الدرجة في النص، أو مفيش إجابة نقارن بيها */
    if (!answer) needsHuman = false;
    else if (score >= 0.45 && score <= 0.7) needsHuman = true;
    else if (words.length > 45) needsHuman = true;
    else if (!model) needsHuman = true;

    return { score: score, criteria: criteria, needsHuman: needsHuman, words: words.length, prompt: prompt };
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
