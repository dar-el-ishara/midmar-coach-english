/* MIDMAR FOOTBALL COACH ENGLISH — الراوتر والأحداث */
(function () {
  "use strict";
  var MCE = window.MCE, V = window.VIEWS, esc = MCE.esc, escT = MCE.escBdi;
  var view = document.getElementById("view");
  var backBtn = document.getElementById("backBtn");
  var tabbar = document.getElementById("tabbar");
  var cur = {}; /* حالة الجلسة الحالية */

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[.,!?;:"'’]/g, "").replace(/\s+/g, " ").trim();
  }
  function go(hash) { location.hash = hash; }
  var exState = { answers: {}, checks: {}, writing: null };

  function route() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/");
    var name = parts[0] || "home";
    var arg = parts.slice(1).join("/");
    cur = { lesson: null, drills: {}, quiz: {}, order: {}, prod: {}, lxOrder: {} };
    var html;
    if (name === "lesson") {
      cur.lesson = arg; html = V.lesson(arg);
      /* تحميل تدريجي: بنجهّز صوت الدرس اللي اتفتح بس */
      try {
        var les0 = MCE.lesson(arg);
        if (les0 && window.MCEAudio) {
          MCEAudio.prefetch((les0.words || []).map(function (w) { return w.en; }), "pron", 8);
          MCEAudio.prefetch(((les0.pitchUse && les0.pitchUse.items) || []).map(function (x) { return x.e; }), "pitch", 4);
        }
      } catch (e) {}
    }
    else if (name === "term") html = V.term(arg);
    else if (name === "mistakes" && arg) html = V.mistakeType(arg);
    else if (name === "scenario") html = V.scenario(arg);
    else if (name === "exittest") { exState = { answers: {}, checks: {}, writing: null }; html = V.exittest(arg); }
    else if (V[name]) html = V[name]();
    else html = V.home();
    view.innerHTML = html;
    if (name === "lesson") {
      var au = document.querySelector("[data-lxaudio]");
      if (au) {
        au.addEventListener("error", function () {
          var fb = document.querySelector('[data-lxfallback="' + cur.lesson + '"]');
          if (fb) fb.hidden = false;
          var btn = document.querySelector('[data-lxreveal="' + cur.lesson + '"]');
          if (btn) btn.disabled = false;
          var st = document.querySelector('[data-lxstatus="' + cur.lesson + '"]');
          if (st) st.textContent = "ملف الصوت مش متاح للدرس ده (ممكن لسه ما اتولّدش أو مش محمّل) — استخدم «وضع من غير صوت» تحت، والنص بيتفتح بعد ما تجاوب.";
        });
        au.addEventListener("loadedmetadata", function () {
          if (!isFinite(au.duration) || au.duration <= 0) return;
          var lbl = document.querySelector('[data-lxdur="' + cur.lesson + '"]');
          if (!lbl) return;
          var m = Math.floor(au.duration / 60), sec = Math.round(au.duration % 60);
          if (sec === 60) { m += 1; sec = 0; }
          lbl.textContent = m + ":" + (sec < 10 ? "0" + sec : sec);
        });
        au.addEventListener("play", function () {
          var r = MCE.listeningRec(cur.lesson); r.plays = (r.plays || 0) + 1; MCE.save();
        });
      }
    }
    if (name === "review") { renderCard(); }
    var tabs = ["home", "map", "dict", "review", "progress"];
    Array.prototype.forEach.call(tabbar.querySelectorAll("a"), function (a) {
      var t = a.getAttribute("data-tab");
      a.classList.toggle("active", t === name);
    });
    backBtn.hidden = tabs.indexOf(name) >= 0;
    var to = (location.search.match(/[?&]to=([a-z]+)/) || [])[1];
    if (to) {
      var target = document.querySelector('[data-anchor="' + to + '"]');
      if (target) { target.scrollIntoView({ block: "start" }); return; }
    }
    window.scrollTo(0, 0);
    document.title = "إنجليزي المدرب" + (name === "lesson" && MCE.meta(arg).title_ar ? " — " + MCE.meta(arg).title_ar : "");
  }
  document.addEventListener("change", function (ev) {
    var cb = ev.target;
    if (cb && cb.dataset && cb.dataset.excheck) { exState.checks[cb.dataset.excheck] = cb.checked; }
  });
  window.addEventListener("hashchange", route);

  /* ---------- المراجعة ---------- */
  function renderCard() {
    var box = document.getElementById("cardBox");
    if (!box) return;
    box.innerHTML = V.reviewCardHtml();
    var sb = document.getElementById("showBack");
    if (sb) sb.addEventListener("click", function () {
      document.getElementById("cardBack").hidden = false;
      document.getElementById("gradeRow").hidden = false;
      sb.hidden = true;
    });
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-speak],[data-term],[data-dl],[data-dp],[data-rate],[data-grade],[data-opt],[data-qopt],[data-spopt],[data-tok],[data-checkorder],[data-resetorder],[data-checktype],[data-checkprod],[data-revealprod],[data-saydid],[data-exopt],[data-exfinish],[data-ds],[data-lxopt],[data-lxcheck],[data-lxtok],[data-lxreset],[data-lxreplay],[data-lxrate],[data-lxnoaudio],[data-lxreveal]");
    if (t) {
      var el = t;
      if (el.dataset.speak) {
        var role = el.dataset.role || (el.dataset.lang === "ar" ? "arabic" : "coach");
        if (window.MCEAudio) { MCEAudio.play(el.dataset.speak, role); }
        else { MCE.speech.speak(el.dataset.speak, { lang: el.dataset.lang }); }
        return;
      }
      if (el.dataset.lxopt) { lxAnswer(el.dataset.lxopt); return; }
      if (el.dataset.lxcheck != null) { lxCheck(parseInt(el.dataset.lxcheck, 10)); return; }
      if (el.dataset.lxtok) { lxPick(el.dataset.lxtok); return; }
      if (el.dataset.lxreset != null) { lxReset(parseInt(el.dataset.lxreset, 10)); return; }
      if (el.dataset.lxreplay) { lxReplay(); return; }
      if (el.dataset.lxrate) { lxRate(parseFloat(el.dataset.lxrate)); return; }
      if (el.dataset.lxnoaudio) { lxNoAudio(el.dataset.lxnoaudio); return; }
      if (el.dataset.lxreveal) { lxReveal(el.dataset.lxreveal); return; }
      if (el.dataset.term) { go("#/term/" + el.dataset.term); return; }
      if (el.dataset.dl) { V._dictState.level = el.dataset.dl; route(); return; }
      if (el.dataset.dp) { V._dictState.pos = el.dataset.dp; route(); return; }
      if (el.dataset.ds) { V._dictState.section = el.dataset.ds; route(); return; }
      if (el.dataset.rate) { MCE.state.settings.rate = parseFloat(el.dataset.rate); MCE.save(); route(); return; }
      if (el.dataset.grade) {
        var card = (V._queue || [])[V._qi || 0];
        if (card) MCE.gradeCard(card.key, el.dataset.grade);
        V._qi = (V._qi || 0) + 1;
        renderCard();
        return;
      }
      if (el.dataset.opt) { answerDrill(el.dataset.opt); return; }
      if (el.dataset.qopt) { answerQuiz(el.dataset.qopt); return; }
      if (el.dataset.spopt) { answerScenario(el.dataset.spopt); return; }
      if (el.dataset.tok) { pickToken(el.dataset.tok); return; }
      if (el.dataset.checkorder != null) { checkOrder(parseInt(el.dataset.checkorder, 10)); return; }
      if (el.dataset.resetorder != null) { resetOrder(parseInt(el.dataset.resetorder, 10)); return; }
      if (el.dataset.checktype != null) { checkType(parseInt(el.dataset.checktype, 10)); return; }
      if (el.dataset.checkprod != null) { checkProd(parseInt(el.dataset.checkprod, 10)); return; }
      if (el.dataset.revealprod != null) { revealProd(parseInt(el.dataset.revealprod, 10)); return; }
      if (el.dataset.saydid != null) { sayDid(parseInt(el.dataset.saydid, 10)); return; }
      if (el.dataset.exopt) { exAnswer(el.dataset.exopt); return; }
      if (el.dataset.exfinish) { exFinish(el.dataset.exfinish); return; }
    }
    var id = ev.target.id;
    if (id === "finishLesson") { finish(); }
    else if (id === "dictMore") { V._dictState.limit += 60; route(); }
    else if (id === "exportBtn") { doExport(); }
    else if (id === "fillExport") { var ta = document.getElementById("exportText"); if (ta) ta.value = MCE.exportJSON(); }
    else if (id === "importBtn") { doImport(); }
    else if (id === "resetBtn") { doReset(); }
    else if (id === "testSpeak") { MCE.speech.speak("Pass the ball to the winger.", { lang: "en" }); }
  });

  document.addEventListener("input", function (ev) {
    if (ev.target.id === "dictQ") {
      V._dictState.q = ev.target.value;
      V._dictState.limit = 60;
      var pos = ev.target.selectionStart;
      route();
      var q = document.getElementById("dictQ");
      if (q) { q.focus(); q.setSelectionRange(pos, pos); }
    }
  });
  document.addEventListener("change", function (ev) {
    if (ev.target.id === "importFile") {
      var f = ev.target.files && ev.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { MCE.importJSON(String(r.result)); MCE.toast("تم الاستيراد"); route(); }
        catch (e) { MCE.toast("الملف مش صحيح: " + e.message); }
      };
      r.readAsText(f);
    }
  });

  /* ---------- الدرس: تدريبات ---------- */
  /* كلاس اختياري: classList.add("") بيرمي SyntaxError ويوقف الهاندلر كله */
  function mark(b, cls) { if (cls) b.classList.add(cls); }
  function lesson() { return MCE.lesson(cur.lesson); }
  function fb(i) { return document.querySelector('[data-fb="' + i + '"]'); }
  function showFb(node, ok, text) {
    node.hidden = false;
    node.className = "feedback " + (ok ? "ok" : "no");
    node.innerHTML = text;
  }
  /* فهرس الخيار الأصلي من زر معروض بترتيب مخلوط (العرض مش بالضرورة ترتيب التأليف) */
  function optIndex(b, attr) {
    var v = (b && b.dataset) ? (b.dataset[attr] || "") : "";
    var parts = String(v).split(":");
    return parseInt(parts[parts.length - 1], 10);
  }
  function answerDrill(pair) {
    var p = pair.split(":"), i = +p[0], k = +p[1];
    var les = lesson(); if (!les) return;
    var d = les.drills[i]; if (!d) return;
    if (cur.drills[i]) return;
    var ok = (k === d.answer);
    cur.drills[i] = true;
    MCE.recordDrill(cur.lesson, d.dim, ok);
    var opts = document.querySelectorAll('[data-opt^="' + i + ':"]');
    Array.prototype.forEach.call(opts, function (b) {
      var oi = optIndex(b, "opt");
      mark(b, oi === d.answer ? "correct" : (oi === k && !ok ? "wrong" : ""));
      b.disabled = true;
    });
    var node = fb(i);
    if (ok) showFb(node, true, "صح ✓ " + escT(d.why || ""));
    else showFb(node, false, "مش صح. الصح: <b>" + esc(d.options[d.answer]) + "</b>. " + escT(d.why || "") +
      '<div style="margin-top:8px"><button type="button" class="btn ghost small" data-speak="' + esc(d.options[d.answer]) + '" data-lang="en">اسمع الصح</button></div>' +
      '<div class="tiny" style="margin-top:6px">محتاج شرح أبسط؟ افتح «إعادة شرح أبسط» تحت.</div>');
    refreshDims();
  }
  function refreshDims() {
    var box = document.getElementById("dimList");
    if (box && cur.lesson) box.innerHTML = V.dimsHtml(cur.lesson);
  }
  function pickToken(pair) {
    var p = pair.split(":"), i = +p[0], k = +p[1];
    cur.order[i] = cur.order[i] || [];
    if (cur.order[i].indexOf(k) >= 0) return;
    cur.order[i].push(k);
    paintOrder(i);
  }
  function paintOrder(i) {
    var les = lesson(), d = les.drills[i];
    var slots = document.querySelector('[data-slots="' + i + '"]');
    var pool = document.querySelector('[data-pool="' + i + '"]');
    if (!slots) return;
    var chosen = cur.order[i] || [];
    slots.innerHTML = chosen.map(function (k, pos) {
      return '<button type="button" class="tok" data-unpick="' + i + ':' + k + '">' + escT(d.words[k]) + '</button>';
    }).join("") || '<span class="tiny">اضغط الكلمات بالترتيب</span>';
    Array.prototype.forEach.call(pool.querySelectorAll(".tok"), function (b) {
      var k = +b.dataset.tok.split(":")[1];
      b.classList.toggle("used", chosen.indexOf(k) >= 0);
    });
    slots.onclick = function (ev) {
      var b = ev.target.closest("[data-unpick]");
      if (!b) return;
      var k = +b.dataset.unpick.split(":")[1];
      cur.order[i] = chosen.filter(function (x) { return x !== k; });
      paintOrder(i);
    };
  }
  function checkOrder(i) {
    var les = lesson(), d = les.drills[i];
    var chosen = cur.order[i] || [];
    var made = chosen.map(function (k) { return d.words[k]; }).join(" ");
    var ok = norm(made) === norm(d.answer);
    var node = fb(i);
    if (!chosen.length) { showFb(node, false, "رتّب الكلمات الأول."); return; }
    if (ok) {
      cur.drills[i] = true; MCE.recordDrill(cur.lesson, d.dim, true);
      showFb(node, true, "صح ✓ " + escT(d.ar || ""));
    } else {
      MCE.recordDrill(cur.lesson, d.dim, false);
      showFb(node, false, "الترتيب مش مظبوط. الصح: <b class=\"en\">" + esc(d.answer) + "</b> — " + escT(d.ar || "") +
        '<div style="margin-top:8px"><button type="button" class="btn ghost small" data-speak="' + esc(d.answer) + '" data-lang="en">اسمع الجملة</button></div>');
    }
    refreshDims();
  }
  function resetOrder(i) { cur.order[i] = []; paintOrder(i); var n = fb(i); if (n) n.hidden = true; }
  function checkType(i) {
    var les = lesson(), d = les.drills[i];
    var inp = document.querySelector('[data-typein="' + i + '"]');
    var val = inp ? inp.value : "";
    var ok = norm(val) === norm(d.answer);
    var node = fb(i);
    if (!norm(val)) { showFb(node, false, "اكتب الإجابة الأول."); return; }
    cur.drills[i] = true;
    MCE.recordDrill(cur.lesson, d.dim, ok);
    if (ok) showFb(node, true, "صح ✓ " + escT(d.ar || ""));
    else showFb(node, false, "الصح: <b class=\"en\">" + esc(d.answer) + "</b> — " + escT(d.ar || ""));
    refreshDims();
  }
  function answerQuiz(pair) {
    var p = pair.split(":"), i = +p[0], k = +p[1];
    var les = lesson(); if (!les) return;
    var q = les.quiz[i];
    if (cur.quiz[i]) return;
    cur.quiz[i] = (k === q.answer);
    var opts = document.querySelectorAll('[data-qopt^="' + i + ':"]');
    Array.prototype.forEach.call(opts, function (b) {
      var oi = optIndex(b, "qopt");
      mark(b, oi === q.answer ? "correct" : (oi === k ? "wrong" : ""));
      b.disabled = true;
    });
    var node = document.querySelector('[data-qfb="' + i + '"]');
    showFb(node, k === q.answer, (k === q.answer ? "صح ✓ " : "مش صح. ") + escT(q.why || ""));
    var answered = Object.keys(cur.quiz).length;
    if (answered === les.quiz.length) {
      var right = Object.keys(cur.quiz).filter(function (x) { return cur.quiz[x]; }).length;
      var ratio = right / les.quiz.length;
      MCE.recordQuiz(cur.lesson, ratio);
      var box = document.getElementById("quizResult");
      if (box) box.innerHTML = "نتيجة الاختبار: <b>" + right + "/" + les.quiz.length + "</b>" + (ratio >= 0.66 ? " ✓" : " — راجع الشرح وحاول تاني");
      refreshDims();
    }
  }
  /* ---------- الاستماع ---------- */
  function lxData(id) { return (window.LISTENING || {})[id] || null; }
  function lxRec(id) { return MCE.listeningRec(id); }
  function lxEl(sel) { return document.querySelector(sel); }
  function lxAudio() { return lxEl("[data-lxaudio]"); }
  function lxStatus(id) {
    var L = lxData(id), r = lxRec(id);
    if (!L) return;
    var n = Object.keys(r.answers || {}).length;
    var el = lxEl('[data-lxstatus="' + id + '"]');
    if (el) el.textContent = "جاوبت " + n + " من " + L.exercises.length + " · " + (n === L.exercises.length ? "تقدر تفتح النص دلوقتي." : "النص مقفول لحد ما تجاوب.");
    var btn = lxEl('[data-lxreveal="' + id + '"]');
    if (btn && n === L.exercises.length) btn.disabled = false;
  }
  function lxRate(rate) {
    var au = lxAudio();
    if (!au) return;
    au.playbackRate = rate;
    MCE.toast("سرعة الصوت " + rate + "×");
  }
  function lxReplay() {
    var au = lxAudio();
    if (!au) return;
    try { au.currentTime = 0; au.play(); } catch (e) {}
  }
  function lxReveal(id, force) {
    var L = lxData(id); if (!L) return;
    var r = lxRec(id);
    if (!force && Object.keys(r.answers || {}).length < L.exercises.length) { MCE.toast("جاوب كل التدريبات الأول"); return; }
    var box = lxEl('[data-lxtranscript="' + id + '"]');
    if (!box) return;
    if (!box.getAttribute("data-filled")) {
      box.innerHTML = '<b>نص الاستماع الكامل</b><div class="tiny" style="margin-top:4px">' + escT(L.gistAr) + '</div>' +
        L.lines.map(function (l) {
          return '<div class="tiny ltr" style="text-align:left;margin-top:6px"><b>' + escT(l.spName) + ':</b> ' + esc(l.t) + '</div>';
        }).join("") +
        '<div class="tiny" style="margin-top:8px">النص مكتوب للتطبيق واتولّد منه الصوت آليًا — مش تسجيل بشري.</div>';
      box.setAttribute("data-filled", "1");
    }
    box.hidden = false;
    r.revealed = true; MCE.save();
  }
  function lxNoAudio(id) {
    var fb = lxEl('[data-lxfallback="' + id + '"]');
    if (fb) fb.hidden = false;
    lxReveal(id, true);
  }
  function lxAnswer(key) {
    var p = key.split(":"), i = +p[0], k = +p[1];
    var id = cur.lesson, L = lxData(id); if (!L) return;
    var e = L.exercises[i]; if (!e) return;
    var r = lxRec(id);
    if (r.answers[i] != null) return;
    var ok = (k === e.answer);
    r.answers[i] = ok; MCE.save();
    var opts = document.querySelectorAll('[data-lxopt^="' + i + ':"]');
    Array.prototype.forEach.call(opts, function (b) {
      var oi = optIndex(b, "lxopt");
      if (oi === e.answer) b.classList.add("correct");
      else if (oi === k && !ok) b.classList.add("wrong");
      b.disabled = true;
    });
    showFb(lxEl('[data-lxfb="' + i + '"]'), ok, (ok ? "صح ✓ " : "مش صح. الصح: <b>" + esc(e.options[e.answer]) + "</b>. ") + escT(e.why || ""));
    lxStatus(id);
  }
  function lxPick(key) {
    var p = key.split(":"), i = +p[0], k = +p[1];
    cur.lxOrder[i] = cur.lxOrder[i] || [];
    if (cur.lxOrder[i].indexOf(k) >= 0) return;
    cur.lxOrder[i].push(k);
    lxPaint(i);
  }
  function lxPaint(i) {
    var L = lxData(cur.lesson); if (!L) return;
    var e = L.exercises[i]; if (!e) return;
    var slots = lxEl('[data-lxslots="' + i + '"]');
    var pool = lxEl('[data-lxpool="' + i + '"]');
    if (!slots || !pool) return;
    var chosen = cur.lxOrder[i] || [];
    slots.innerHTML = chosen.map(function (k) {
      return '<button type="button" class="tok" data-lxunpick="' + i + ':' + k + '">' + escT(e.words[k]) + '</button>';
    }).join("") || '<span class="tiny">اضغط الكلمات بالترتيب</span>';
    Array.prototype.forEach.call(pool.querySelectorAll(".tok"), function (b) {
      var k = +b.dataset.lxtok.split(":")[1];
      b.classList.toggle("used", chosen.indexOf(k) >= 0);
    });
    slots.onclick = function (ev) {
      var b = ev.target.closest("[data-lxunpick]");
      if (!b) return;
      var k = +b.dataset.lxunpick.split(":")[1];
      cur.lxOrder[i] = chosen.filter(function (x) { return x !== k; });
      lxPaint(i);
    };
  }
  function lxReset(i) {
    cur.lxOrder[i] = [];
    lxPaint(i);
    var n = lxEl('[data-lxfb="' + i + '"]'); if (n) n.hidden = true;
  }
  function lxCheck(i) {
    var id = cur.lesson, L = lxData(id); if (!L) return;
    var e = L.exercises[i]; if (!e) return;
    var r = lxRec(id);
    if (r.answers[i] != null) return;
    var made = "";
    if (e.type === "gap") {
      var inp = lxEl('[data-lxgap="' + i + '"]');
      made = inp ? inp.value : "";
      if (!norm(made)) { showFb(lxEl('[data-lxfb="' + i + '"]'), false, "اكتب الإجابة الأول."); return; }
    } else {
      var chosen = cur.lxOrder[i] || [];
      if (!chosen.length) { showFb(lxEl('[data-lxfb="' + i + '"]'), false, "رتّب الكلمات الأول."); return; }
      made = chosen.map(function (k) { return e.words[k]; }).join(" ");
    }
    var ok = norm(made) === norm(e.answerText || "");
    r.answers[i] = ok; MCE.save();
    var node = lxEl('[data-lxfb="' + i + '"]');
    if (ok) showFb(node, true, "صح ✓ " + escT(e.ar || e.why || ""));
    else showFb(node, false, "الصح: <b class=" + '"en"' + ">" + esc(e.answerText || "") + "</b> " + escT(e.ar || "") + " " + escT(e.why || ""));
    lxStatus(id);
  }
  function answerScenario(pair) {
    var p = pair.split(":"), i = +p[0], k = +p[1];
    var S = window.SCENARIOS || [];
    var sid = (location.hash.split("/")[2] || "");
    var s = S.filter(function (x) { return x.id === sid; })[0];
    if (!s || !s.practice[i]) return;
    var pr = s.practice[i];
    var opts = document.querySelectorAll('[data-spopt^="' + i + ':"]');
    Array.prototype.forEach.call(opts, function (b) {
      var oi = optIndex(b, "spopt");
      mark(b, oi === pr.answer ? "correct" : (oi === k ? "wrong" : ""));
      b.disabled = true;
    });
    var node = document.querySelector('[data-spfb="' + i + '"]');
    node.hidden = false;
    node.className = "feedback " + (k === pr.answer ? "ok" : "no");
    node.innerHTML = (k === pr.answer ? "تمام ✓ " : "الأفضل: <b>" + esc(pr.options[pr.answer]) + "</b>. ") + escT(pr.why || "");
  }
  function enableReveal(i) {
    var b = document.querySelector('[data-revealprod="' + i + '"]');
    if (b) b.disabled = false;
  }
  function checkProd(i) {
    var les = lesson(); var p = (les.produce || [])[i];
    var inp = document.querySelector('[data-prod="' + i + '"]');
    var node = document.querySelector('[data-prodfb="' + i + '"]');
    var val = inp ? inp.value : "";
    if (!String(val).trim()) { node.hidden = false; node.className = "feedback no"; node.innerHTML = "اكتب إجابتك الأول، بعدها أقدر أقيّمها."; return; }
    var words = (les.words || []).map(function (w) { return w.en; });
    var r = MCE.assessWriting({ answer: val, model: p.model || "", prompt: p.prompt || "", words: words });
    MCE.recordProduction(cur.lesson, r.score, { score: r.score, needsHuman: r.needsHuman });
    enableReveal(i);
    var rows = r.criteria.map(function (c) {
      var pct = Math.round(c.score * 100);
      return '<div class="row between" style="gap:8px;align-items:center"><span class="tiny">' + escT(c.ar) + '</span>' +
        '<span class="tiny ltr"><b>' + pct + '%</b></span></div>' +
        '<div class="bar" style="margin-bottom:6px"><i style="width:' + pct + '%"></i></div>' +
        '<div class="tiny" style="margin-bottom:8px">' + escT(c.note) + '</div>';
    }).join("");
    node.hidden = false;
    node.className = "feedback " + (r.score >= 0.6 ? "ok" : "no");
    node.innerHTML = '<div style="font-weight:700;margin-bottom:6px">درجة الإنتاج: ' + Math.round(r.score * 100) + '% من 5 معايير</div>' + rows +
      (r.needsHuman ? '<div class="tiny">الحالة دي محتاجة تقييم بشري (مدرس): الإجابة في النص أو طويلة/معقدة. التصحيح الآلي هنا معايير مش حكم نهائي.</div>' : '') +
      '<div class="tiny">المعايير: صحة اللغة · وضوح المعنى · طبيعية التعبير · ملاءمة المصطلح · القدرة على التواصل.</div>';
    refreshDims();
  }
  function revealProd(i) {
    var les = lesson(); var p = (les.produce || [])[i];
    var btn = document.querySelector('[data-revealprod="' + i + '"]');
    if (btn && btn.disabled) return;
    var node = document.querySelector('[data-prodfb="' + i + '"]');
    node.hidden = false;
    node.className = "feedback ok";
    node.innerHTML = "النموذج: <b class=\"en\">" + esc(p.model) + "</b> <button type=\"button\" class=\"btn ghost small\" data-speak=\"" + esc(p.model) + "\" data-lang=\"en\">اسمع</button>";
  }
  function sayDid(i) {
    var les = lesson(); var p = (les.produce || [])[i];
    /* تسجيل ذاتي: بيتسجل إنه حصل، ومش بيرفع درجة الإنتاج (مفيش تسجيل صوتي ولا تصحيح نطق) */
    MCE.recordProduction(cur.lesson, 0, { say: true });
    enableReveal(i);
    var node = document.querySelector('[data-prodfb="' + i + '"]');
    node.hidden = false; node.className = "feedback ok";
    node.innerHTML = "اتسجل إنك قلتها ✓ — ده <b>تسجيل ذاتي</b>، مش قياس: مفيش تسجيل صوتي ولا تصحيح نطق في النسخة دي. درجة الإنتاج بتيجي من الكتابة المُقيَّمة، والنطق النهائي محتاج مدرس.";
    refreshDims();
  }
  /* ---------- اختبارات الخروج ---------- */
  function exAnswer(key) {
    var parts = key.split(":");
    var secId = parts[0], ii = parseInt(parts[1], 10), k = parseInt(parts[2], 10);
    var T = (window.EXITTESTS || []).filter(function (t) { return t.id === (cur.examId || ""); })[0] || (window.EXITTESTS || []).filter(function (t) { return t.id === (location.hash.split("/")[2] || ""); })[0];
    if (!T) return;
    var sec = T.sections.filter(function (x) { return x.id === secId; })[0];
    if (!sec) return;
    var it = sec.items[ii];
    exState.answers[secId + ":" + ii] = k;
    var btns = document.querySelectorAll('[data-exopt^="' + secId + ":" + ii + ':"]');
    Array.prototype.forEach.call(btns, function (b) {
      var oi = optIndex(b, "exopt");
      b.classList.remove("correct", "wrong");
      mark(b, oi === it.answer ? "correct" : (oi === k ? "wrong" : ""));
    });
    var fb = document.querySelector('[data-exfb="' + secId + ":" + ii + '"]');
    if (fb) { fb.hidden = false; fb.className = "feedback " + (k === it.answer ? "ok" : "no"); fb.innerHTML = (k === it.answer ? "صح ✓ " : "الغلط. ") + escT(it.why || ""); }
  }
  function exFinish(stage) {
    var T = (window.EXITTESTS || []).filter(function (t) { return t.id === stage; })[0];
    if (!T) return;
    var writingScore = 0, writingHtml = "", wr = null;
    var ta = document.querySelector('[data-exwrite="0"]');
    var wIt = (T.sections.filter(function (x) { return x.id === "writing"; })[0] || {}).items[0] || {};
    if (ta && String(ta.value).trim()) {
      wr = MCE.assessWriting({ answer: ta.value, model: wIt.model || "", prompt: wIt.prompt || "", words: wIt.words || [] });
      writingScore = wr.score;
      writingHtml = '<b>' + Math.round(wr.score * 100) + '%</b> · ' + wr.criteria.map(function (c) { return esc(c.ar) + ": " + Math.round(c.score * 100) + "%"; }).join(" · ") +
        (wr.needsHuman ? '<div class="tiny">الحالة محتاجة تقييم بشري (مدرس).</div>' : '');
      var wfb = document.querySelector('[data-exwfb="0"]');
      if (wfb) { wfb.hidden = false; wfb.className = "feedback " + (wr.score >= 0.6 ? "ok" : "no"); wfb.innerHTML = writingHtml; }
    }
    var r = MCE.scoreExitTest(T, exState.answers, exState.checks, writingScore, (wr ? wr.flags : null), (wr ? wr.needsHuman : false));
    MCE.state.exams = MCE.state.exams || {};
    MCE.state.exams[stage] = { sections: r.sections, total: r.total, passed: r.passed, at: new Date().toISOString() };
    MCE.save();
    var box = document.getElementById("exResult");
    if (box) {
      var rows = T.sections.map(function (sec) {
        var v = r.sections[sec.id] || 0;
        return '<div class="row between"><span class="tiny">' + escT(sec.ar) + '</span><span class="tiny ltr"><b>' + Math.round(v * 100) + '%</b></span></div>' +
          '<div class="bar" style="margin-bottom:6px"><i style="width:' + Math.round(v * 100) + '%"></i></div>';
      }).join("");
      box.innerHTML = '<div class="card"><div class="row between"><b>النتيجة: ' + Math.round(r.total * 100) + '%</b>' +
        '<span class="pill ' + (r.passed ? 'ok' : 'warn') + '">' + (r.passed ? "نجحت" : "لسه") + '</span></div>' + rows +
        '<div class="tiny">المعيار: كل قسم ٦٠٪ + الإجمالي ٦٥٪.</div>' +
        (r.missing.length ? '<div class="tiny">أقسام فيها بنود من غير إجابة: ' + esc(r.missing.join(" · ")) + '</div>' : '') +
        '<div class="tiny">الكلام تقييم ذاتي (تشيك ليست) — النطق النهائي محتاج مدرس. الكتابة تقييم بخمسة معايير.</div>' +
        ((r.needsHuman && r.needsHuman.length) ? '<div class="tiny" style="color:#8a5a00">محتاج تأكيد مدرس بشري في: ' + esc(r.needsHuman.join(" · ")) + ' — النتيجة الآلية مش اعتماد نهائي.</div>' : '') + '</div>';
      box.scrollIntoView({ block: "center" });
    }
  }
  function finish() {
    var id = cur.lesson;
    var les = lesson(); if (!les) return;
    var first = MCE.finishLesson(id, les.minutes || 10);
    MCE.toast(first ? "تم تسجيل الدرس ✓" : "الدرس مسجّل قبل كده ✓");
    var nx = MCE.recommendNext(id);
    var box = document.getElementById("nextBox");
    if (box) {
      box.innerHTML = '<div class="card"><b>الدرس ده اتسجل.</b>' +
        (MCE.isMastered(id) ? '<div class="tiny">متقن ✓ كل الأبعاد فوق 80%.</div>' : '<div class="tiny">لسه مش متقن. كمّل التدريبات لحد ما كل بُعد يوصل 80%، والاختبار 66%.</div>') +
        (nx ? '<a class="btn block" style="margin-top:8px" href="#/lesson/' + nx + '">الدرس الجاي: ' + esc(MCE.meta(nx).title_ar) + '</a>' : "") +
        '<a class="btn ghost block" style="margin-top:8px" href="#/review">راجع كروت الدرس</a></div>';
    }
    refreshDims();
  }

  /* ---------- النسخ الاحتياطي ---------- */
  function doExport() {
    var json = MCE.exportJSON();
    try {
      var blob = new Blob([json], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "midmar-coach-english-backup-" + MCE.todayKey() + ".json";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      MCE.toast("الملف اتنزّل");
    } catch (e) {
      var ta = document.getElementById("exportText");
      if (ta) { ta.value = json; ta.scrollIntoView(); }
      MCE.toast("التنزيل مش متاح — انسخ النص");
    }
  }
  function doImport() {
    var ta = document.getElementById("importText");
    var txt = ta ? ta.value.trim() : "";
    if (!txt) { MCE.toast("الصق نص النسخة الأول"); return; }
    try { MCE.importJSON(txt); MCE.toast("تم الاستيراد ✓"); route(); }
    catch (e) { MCE.toast("الملف مش صحيح: " + e.message); }
  }
  function doReset() {
    if (confirm("هتمسح كل التقدم من الجهاز. متأكد؟")) { MCE.reset(); MCE.toast("اتمسح"); route(); }
  }

  /* ---------- عرض الأخطاء للمستخدم بدل ما تختفي ---------- */
  window.addEventListener("error", function (e) {
    var v = document.getElementById("view");
    if (!v) return;
    var d = document.createElement("div");
    d.className = "card";
    d.style.borderColor = "#E5B4AA";
    d.style.background = "#FBEBE8";
    d.innerHTML = "<b>في مشكلة في الصفحة:</b><div class=\"tiny\">" + (e.message || "خطأ غير معروف") + "</div>";
    v.insertBefore(d, v.firstChild);
  });

  /* ---------- الخدمة الأوفلاين ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        reg.update && reg.update();
      }).catch(function () {});
      /* لو في نسخة جديدة من التطبيق، حدّث الصفحة مرة واحدة */
      var reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (reloaded) return;
        reloaded = true;
        location.reload();
      });
    });
  }
  backBtn.addEventListener("click", function () { history.back(); });
  document.getElementById("speakBtn").addEventListener("click", function () {
    MCE.speech.speak("Listen to me. Pass the ball.", { lang: "en" });
  });

  /* خطافات للاختبار الذاتي فقط — عشان الفحص يضغط زرار حقيقي ويتأكد إن الـfeedback ظهر */
  window.MCE_TEST = {
    route: route,
    answerDrill: answerDrill,
    answerQuiz: answerQuiz,
    answerScenario: answerScenario,
    exAnswer: exAnswer
  };
  route();
})();
