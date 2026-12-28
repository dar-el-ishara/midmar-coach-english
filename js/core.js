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
  /* أوزان الإتقان: التدريبات ٦٠٪ · الاختبار ١٥٪ · الكتابة المُقيَّمة ٢٥٪
     الكلام (قول بصوت عالي) بيتسجل كتدريب ذاتي — مش بيدخل في الدرجة، لأن مفيش تسجيل صوتي ولا تصحيح نطق. */
  MCE.WEIGHTS = { drills: 0.6, quiz: 0.15, produce: 0.25 };
  MCE.PASS = { dim: 0.8, quiz: 0.66, produce: 0.6 };
  MCE.isMastered = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return false;
    var dims = r.dims || {};
    var all = MCE.DIMS.every(function (d) { return (dims[d] || 0) >= MCE.PASS.dim; });
    var prod = MCE.produceScore(id);
    return all && (r.quiz == null ? false : r.quiz >= MCE.PASS.quiz) && prod >= MCE.PASS.produce;
  };
  MCE.masteryScore = function (id) {
    var r = MCE.state.lessons[id];
    if (!r) return 0;
    var sum = 0, n = MCE.DIMS.length;
    MCE.DIMS.forEach(function (d) { sum += Math.min(1, (r.dims || {})[d] || 0); });
    var drills = sum / n;
    var quiz = typeof r.quiz === "number" ? Math.min(1, r.quiz) : 0;
    var prod = MCE.produceScore(id);
    return drills * MCE.WEIGHTS.drills + quiz * MCE.WEIGHTS.quiz + prod * MCE.WEIGHTS.produce;
  };
  /* درجة الإنتاج = الكتابة المُقيَّمة بس. الكلام بيتسجل كـ«اتعمل» مش كدرجة. */
  MCE.produceScore = function (id) {
    var r = MCE.state.lessons[id];
    var p = r && r.produce;
    if (!p) return 0;
    if (typeof p.written === "number") return Math.min(1, p.written);
    /* توافق مع نسخ قديمة: p.score القديم كان بيتسجل من الكلام كمان، فمش بنثق فيه */
    return 0;
  };
  MCE.produceInfo = function (id) {
    var r = MCE.state.lessons[id];
    var p = (r && r.produce) || {};
    return {
      written: MCE.produceScore(id),
      writtenDone: typeof p.written === "number",
      spokenDone: !!p.say,
      attempts: p.attempts || 0,
      needsHuman: !!(p.last && p.last.needsHuman)
    };
  };
  MCE.masteryBreakdown = function (id) {
    var r = MCE.state.lessons[id] || { dims: {} };
    var sum = 0, n = MCE.DIMS.length;
    MCE.DIMS.forEach(function (d) { sum += Math.min(1, (r.dims || {})[d] || 0); });
    var info = MCE.produceInfo(id);
    return {
      drills: sum / n,
      quiz: typeof r.quiz === "number" ? Math.min(1, r.quiz) : 0,
      written: info.written,
      spokenDone: info.spokenDone,
      writtenDone: info.writtenDone,
      needsHuman: info.needsHuman,
      score: MCE.masteryScore(id),
      mastered: MCE.isMastered(id)
    };
  };
  /* detail.say = تسجيل ذاتي للكلام: بيتسجل إنه حصل، ومش بيرفع درجة الإنتاج */
  MCE.recordProduction = function (id, score, detail) {
    var r = MCE.lessonRec(id);
    r.produce = r.produce || { written: 0, attempts: 0 };
    if (detail && detail.say) {
      r.produce.say = true;
      r.produce.sayAt = new Date().toISOString();
      MCE.save();
      return MCE.produceScore(id);
    }
    r.produce.attempts = (r.produce.attempts || 0) + 1;
    var s = Math.min(1, Math.max(0, score || 0));
    r.produce.written = Math.max(typeof r.produce.written === "number" ? r.produce.written : 0, s);
    r.produce.last = detail || null;
    r.produce.at = new Date().toISOString();
    MCE.save();
    return r.produce.written;
  };
  /* ترتيب حتمي للخيارات: بيخلط ترتيب التأليف (عشان الإجابة متبقاش أول زر دايمًا)
     ونفس البند بيرجع بنفس الترتيب في كل مرة — الاختيار مبني على محتوى البند مش على الصدفة. */
  MCE.hash = function (s) {
    var h = 2166136261, str = String(s == null ? "" : s);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  };
  MCE.order = function (n, seed) {
    var a = [], i, t;
    for (i = 0; i < n; i++) a.push(i);
    /* مولّد أرقام بسيط (mulberry32) من هاش المفتاح: ترتيب حتمي لكل بند، ومن غير تحيّز للمكان */
    var x = MCE.hash(seed) >>> 0;
    function rnd() {
      x = (x + 0x6D2B79F5) >>> 0;
      var z = x;
      z = Math.imul(z ^ (z >>> 15), z | 1) >>> 0;
      z = (z + Math.imul(z ^ (z >>> 7), z | 61)) >>> 0;
      return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
    }
    for (i = n - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      if (j > i) j = i;
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  /* ---------- حساب نتيجة اختبار الخروج (دالة نقية عشان تتختبر) ---------- */
  MCE.scoreExitTest = function (test, answers, checks, writingScore, writingFlags, writingNeedsHuman) {
    var sections = {}, total = 0, n = 0, missing = [], needsHuman = [];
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
    /* الكلام تقييم ذاتي دايمًا؛ والكتابة بتروح لبشري لو التصحيح الآلي مش قادر يحكم */
    needsHuman.push("الكلام (تقييم ذاتي)");
    var wf = writingFlags || [];
    if (writingNeedsHuman || wf.indexOf("paraphrase") >= 0 || wf.indexOf("off-task") >= 0 || wf.indexOf("arabic") >= 0 || wf.indexOf("repetition") >= 0 || wf.indexOf("salad") >= 0) needsHuman.push("الكتابة (مراجعة نص)");
    return { sections: sections, total: Math.round(overall * 1000) / 1000, passed: allPass && overall >= test.pass.total, missing: missing, needsHuman: needsHuman };
  };

  /* ---------- تصحيح الكتابة بالمعايير الخمسة (مش مطابقة حرفية) ----------
     المعايير: صحة اللغة · وضوح المعنى · طبيعية التعبير · ملاءمة المصطلح · القدرة على التواصل.
     التصحيح آلي بالمعايير — مش حكم مدرس، وبيعلّم الحالة «محتاجة بشري» لما ميقدرش يحكم. */
  var FOOTBALL_TERMS = ["ball", "pass", "press", "session", "drill", "team", "player", "coach", "match", "pitch", "formation", "warm-up", "training", "keeper", "striker", "midfield", "defense", "attack", "load", "injury", "report", "plan", "goal", "cone", "winger", "shape", "block", "transition", "possession"];
  var VERBISH = /\b(is|are|was|were|am|be|been|have|has|had|will|would|can|could|must|should|may|might|do|does|did|want|wants|need|needs|play|plays|played|playing|train|trains|trained|training|pass|passes|passed|passing|press|presses|pressed|pressing|go|goes|went|going|come|comes|came|make|makes|made|use|uses|used|say|says|said|think|thinks|know|knows|like|likes|give|gives|gave|take|takes|took|keep|keeps|kept|get|gets|got|put|puts|run|runs|ran|work|works|worked|start|starts|started|finish|finishes|finished|improve|improves|improved|follow|follows|followed|move|moves|moved|mark|marks|marked|cover|covers|covered|score|scores|scored|win|wins|won|lose|loses|lost|draw|draws|drew|taper|tapers|tapered|change|changes|changed|end|ends|ended|need|feel|feels|felt|see|sees|saw|look|looks|looked|listen|listens|listened|help|helps|helped|show|shows|showed|explain|explains|explained|add|adds|added|check|checks|checked|call|calls|called|ask|asks|asked|answer|answers|answered|speak|speaks|spoke|talk|talks|talked|meet|meets|met|bring|brings|brought|send|sends|sent|write|writes|wrote|read|reads|reads|read|learn|learns|learnt|teach|teaches|taught|build|builds|built|create|creates|created|avoid|avoids|avoided|prevent|prevents|prevented|protect|protects|protected|improve|improves|improved)\b/i;
  var FUNCTION_WORDS = /\b(the|a|an|to|of|in|on|at|for|with|and|but|or|we|i|he|she|they|it|you|my|our|his|her|their|your|this|that|these|those|is|are|was|were|be|been|has|have|had|will|would|can|could|must|should|do|does|did|not|no|yes|there|here|from|by|as|so|if|then|than|about|after|before|between|into|over|under|up|down|out|all|some|any|more|most|very|too|also)\b/i;
  MCE.assessWriting = function (opts) {
    var answer = String((opts && opts.answer) || "").trim();
    var model = String((opts && opts.model) || "").trim();
    var prompt = String((opts && opts.prompt) || "");
    var targetWords = (opts && opts.words) || [];
    var words = answer.split(/\s+/).filter(Boolean);
    var modelWords = model.split(/\s+/).filter(Boolean);
    var lower = answer.toLowerCase();
    var criteria = [];
    var flags = [];
    var arabicInside = /[\u0600-\u06FF]/.test(answer);
    var sentences = answer.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
    var hasVerbish = VERBISH.test(answer);
    var hasFunction = FUNCTION_WORDS.test(answer);
    var uniq = {};
    words.forEach(function (w) { uniq[w.toLowerCase().replace(/[^a-z'-]/g, "")] = 1; });
    var uniqueRatio = words.length ? Object.keys(uniq).length / words.length : 0;
    var sentenceVerbs = sentences.filter(function (s) { return VERBISH.test(s); }).length;
    var normTxt = function (x) { return String(x).toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim(); };

    if (!answer) {
      ["accuracy", "clarity", "natural", "terms", "communication"].forEach(function (id) {
        criteria.push({ id: id, ar: ({ accuracy: "صحة اللغة الأساسية", clarity: "وضوح المعنى", natural: "طبيعية التعبير", terms: "ملاءمة المصطلح الكروي", communication: "القدرة على التواصل" })[id], score: 0, note: "مفيش إجابة" });
      });
      return { score: 0, criteria: criteria, needsHuman: false, flags: ["empty"], words: 0, prompt: prompt };
    }

    /* إجابة مطابقة للنموذج: درجة كاملة — النموذج نفسه هو المعيار */
    if (model && normTxt(answer) === normTxt(model)) {
      criteria.push({ id: "accuracy", ar: "صحة اللغة الأساسية", score: 1, note: "مطابق للنموذج" });
      criteria.push({ id: "clarity", ar: "وضوح المعنى", score: 1, note: "مطابق للنموذج" });
      criteria.push({ id: "natural", ar: "طبيعية التعبير", score: 1, note: "مطابق للنموذج" });
      criteria.push({ id: "terms", ar: "ملاءمة المصطلح الكروي", score: 1, note: "مطابق للنموذج" });
      criteria.push({ id: "communication", ar: "القدرة على التواصل", score: 1, note: "مطابق للنموذج" });
      return { score: 1, criteria: criteria, needsHuman: false, flags: ["model-match"], words: words.length, prompt: prompt };
    }

    /* ١ صحة اللغة الأساسية: حرف كبير + علامة نهاية + مفيش كلمة مكررة ورا بعضها + كل جملة فيها فعل + مفيش عربي */
    var caps = /^[A-Z]/.test(answer);
    var endPunct = /[.!?]$/.test(answer);
    var doubled = /\b(\w+)\s+\1\b/i.test(answer);
    var sentenceSeen = {}, sentenceRepeat = false;
    sentences.forEach(function (s) { var k = normTxt(s); if (k && sentenceSeen[k]) sentenceRepeat = true; sentenceSeen[k] = 1; });
    var allHaveVerbs = sentences.length > 0 && sentenceVerbs === sentences.length;
    var acc = (caps ? 0.2 : 0) + (endPunct ? 0.2 : 0) + (doubled ? 0 : 0.2) + (allHaveVerbs ? 0.2 : 0) + (arabicInside ? 0 : 0.2);
    if (arabicInside) flags.push("arabic");
    if (!allHaveVerbs) flags.push("missing-verb");
    criteria.push({
      id: "accuracy", ar: "صحة اللغة الأساسية", score: acc,
      note: !caps ? "ابدأ بحرف كبير" : (!endPunct ? "اقفل الجملة بنقطة" : (doubled ? "فيه كلمة مكررة ورا بعضها" : (arabicInside ? "شيل العربي من الجملة الإنجليزية" : (!allHaveVerbs ? "جملة من غير فعل" : "شكل الجملة سليم"))))
    });

    /* ٢ وضوح المعنى: تغطية كلمات النموذج المفتاحية — لو الصياغة مختلفة تمامًا، الحالة بتروح لبشري */
    var key = modelWords.map(function (w) { return w.toLowerCase().replace(/[^a-z'-]/g, ""); }).filter(function (w) { return w.length > 2; });
    var hits = 0;
    key.forEach(function (w) { if (w && lower.indexOf(w) >= 0) hits++; });
    var coverage = key.length ? hits / key.length : 0;
    var clarity = key.length ? Math.min(1, (hits / Math.max(4, Math.round(key.length * 0.4)))) : (words.length >= 3 ? 0.6 : 0.2);
    var paraphrase = key.length > 0 && coverage < 0.25 && words.length >= 5 && hasVerbish;
    if (paraphrase) { clarity = Math.min(clarity, 0.5); flags.push("paraphrase"); }
    criteria.push({ id: "clarity", ar: "وضوح المعنى", score: clarity, note: key.length ? ("غطيت " + hits + " من الكلمات المفتاحية") : "مفيش نموذج للمقارنة" });

    /* ٣ طبيعية التعبير: طول معقول + مفيش تكرار ميكانيكي + فيها أدوات ربط + مفيش عربي */
    var lengthRatio = modelWords.length ? Math.min(1, words.length / Math.max(3, modelWords.length * 0.6)) : Math.min(1, words.length / 6);
    var natural = lengthRatio * (arabicInside ? 0.5 : 1) * (words.length < 2 ? 0.4 : 1);
    if (words.length >= 4 && uniqueRatio < 0.6) { natural *= 0.4; flags.push("repetition"); }
    if (sentenceRepeat) { natural *= 0.4; flags.push("repetition"); }
    if (words.length >= 3 && !hasFunction) { natural *= 0.5; flags.push("salad"); }
    criteria.push({
      id: "natural", ar: "طبيعية التعبير", score: Math.min(1, natural),
      note: arabicInside ? "شيل العربي من الجملة الإنجليزية" : (words.length < 2 ? "الجملة قصيرة جدًا" : (flags.indexOf("repetition") >= 0 ? "فيه تكرار ميكانيكي لنفس الكلمة" : (flags.indexOf("salad") >= 0 ? "كلمات متلزقة من غير أدوات ربط" : "طول الجملة معقول")))
    });

    /* ٤ ملاءمة المصطلح: كلمات المهمة نفسها لو موجودة، وإلا مصطلحات الكورة العامة */
    var targets = targetWords.map(function (w) { return String(w || "").toLowerCase().trim(); }).filter(function (w) { return w.length > 1; });
    var wanted = targets.length ? targets : FOOTBALL_TERMS;
    var found = wanted.filter(function (w) { return w && lower.indexOf(w) >= 0; });
    var need = Math.min(2, Math.max(1, Math.round(wanted.length * 0.3)));
    var terms = found.length ? Math.min(1, found.length / need) : 0;
    criteria.push({
      id: "terms", ar: "ملاءمة المصطلح الكروي", score: terms,
      note: found.length ? ("استخدمت: " + found.slice(0, 4).join(", ")) : (targets.length ? "مفيش ولا كلمة من كلمات المهمة" : "مفيش مصطلح كروي واضح")
    });

    /* ٥ القدرة على التواصل: فعل في الجملة + طول كافٍ + جمل بعدد قريب من النموذج */
    var comm = 0;
    if (hasVerbish) comm += 0.4;
    if (words.length >= 4) comm += 0.2;
    if (sentences.length >= 2 || modelWords.length < 8) comm += 0.2;
    if (modelWords.length ? words.length >= modelWords.length * 0.5 : words.length >= 6) comm += 0.2;
    criteria.push({ id: "communication", ar: "القدرة على التواصل", score: Math.min(1, comm), note: hasVerbish ? "فيه جملة كاملة" : "الجملة ناقصة فعل" });

    var total = 0;
    criteria.forEach(function (c) { total += c.score; });
    var score = Math.round((total / criteria.length) * 100) / 100;

    /* كلام مبعثر أو تكرار ميكانيكي: مينفعش يعدي كإنتاج حتى لو الكلمات «صح» */
    if (flags.indexOf("salad") >= 0 || flags.indexOf("repetition") >= 0) score = Math.min(score, 0.45);
    /* برا الموضوع: مفيش كلمات من المهمة ولا مصطلح كروي — مينفعش ياخد درجة إنتاج */
    if (key.length && coverage < 0.15 && terms === 0) { score = Math.min(score, 0.4); flags.push("off-task"); }

    /* إمتى محتاج تقييم بشري: صياغة مختلفة، عربي، إجابة طويلة، مفيش نموذج، أو الدرجة في النص */
    var needsHuman = false;
    if (flags.indexOf("paraphrase") >= 0 || flags.indexOf("off-task") >= 0 || arabicInside || words.length > 45 || !model) needsHuman = true;
    else if (score >= 0.45 && score <= 0.7) needsHuman = true;

    return { score: score, criteria: criteria, needsHuman: needsHuman, flags: flags, words: words.length, prompt: prompt };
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
