/* MIDMAR FOOTBALL COACH ENGLISH — الواجهات */
(function () {
  "use strict";
  var MCE = window.MCE, esc = MCE.esc, escT = MCE.escBdi, V = (window.VIEWS = {});

  function speakRole(text, lang, role) {
    if (role) return role;
    if ((lang || "en") === "ar") return "arabic";
    var w = String(text || "").trim().split(/\s+/).length;
    return w <= 2 ? "pron" : "coach";
  }
  /* نص الصوت للمصطلح: عقد صوت المعجم (word + example) لو موجود، وإلا الكلمة لوحدها */
  function gText(g) {
    var A = window.AUDIOMAP || {};
    var m = (A.gAudio || {})[g && g.id];
    return m || (g && g.en) || "";
  }
  function speakBtn(text, lang, cls, role) {
    return '<button type="button" class="speak ' + (cls || "") + '" data-speak="' + esc(text) + '" data-lang="' + (lang || "en") +
      '" data-role="' + esc(speakRole(text, lang, role)) + '" aria-label="اسمع">🔊</button>';
  }
  function exBlock(e, a, role) {
    return '<div class="ex"><div class="row between"><span class="e">' + escT(e) + '</span>' + speakBtn(e, "en", "", role) + '</div>' +
      '<div class="row between"><span class="a">' + escT(a) + '</span>' + speakBtn(a, "ar") + '</div></div>';
  }
  function sec(title, num, body, anchorId) {
    var anchor = anchorId || (/الكلمات/.test(title) ? "words" : (/تدريب/.test(title) ? "drills" : (/اختبار/.test(title) ? "quiz" : (/شرح/.test(title) ? "explain" : ""))));
    return '<section class="sec"' + (anchor ? ' data-anchor="' + anchor + '"' : "") + '><div class="sec-h"><span class="num">' + num + '</span><span>' + escT(title) + '</span></div><div class="sec-b">' + body + '</div></section>';
  }
  function pill(txt, cls) { return '<span class="pill ' + (cls || "") + '">' + escT(txt) + '</span>'; }
  function bar(pct) { return '<div class="bar"><i style="width:' + Math.round(pct * 100) + '%"></i></div>'; }

  /* ---------- الرئيسية ---------- */
  V.home = function () {
    var st = MCE.state, cs = MCE.contentStats(), rv = MCE.reviewStats();
    var last = st.settings.lastLesson;
    var nextId = last ? (MCE.recommendNext(last) || last) : MCE.writtenIds[0];
    var nextLes = MCE.lesson(nextId);
    var doneCount = MCE.writtenIds.filter(MCE.isDone).length;
    var mastered = MCE.writtenIds.filter(MCE.isMastered).length;
    var h = '<h1>أهلاً يا كابتن</h1>' +
      '<p class="muted">ده تطبيقك الشخصي لإنجليزي المدرب. من أول حرف لحد الاجتماع الفني بالإنجليزي.</p>';

    if (!MCE.storageOK) {
      h += '<div class="card" style="border-color:#E5B4AA;background:#FBEBE8"><b>الحفظ المحلي مش شغال في المتصفح ده.</b><div class="tiny">التقدم مش هيتحفظ بعد ما تقفل الصفحة. افتح التطبيق في كروم عادي (مش وضع التصفح المتخفي) وهيتحفظ.</div></div>';
    }
    h += '<div class="grid3">' +
      '<div class="stat"><b>' + doneCount + '</b><span>درس خلصته</span></div>' +
      '<div class="stat"><b>' + mastered + '</b><span>درس متقن</span></div>' +
      '<div class="stat"><b>' + MCE.streak() + '</b><span>يوم متتابع</span></div>' +
      '</div>';

    if (nextLes) {
      var m = MCE.meta(nextId);
      h += '<div class="card"><div class="row between"><div class="grow"><div class="tiny">الدرس الجاي</div>' +
        '<div style="font-weight:700;font-size:16px">' + escT(m.title_ar || nextLes.title) + '</div>' +
        '<div class="tiny ltr" style="text-align:right;direction:ltr">' + escT(m.focus_en || "") + '</div></div>' +
        pill(m.cefr || "", "gold") + '</div>' +
        '<a class="btn block" style="margin-top:10px" href="#/lesson/' + nextId + '">افتح الدرس</a></div>';
    }
    if (rv.due > 0) {
      h += '<div class="card"><b>عندك ' + rv.due + ' كارت مستحق للمراجعة</b><div class="tiny">المراجعة المتباعدة بتخلّي الكلمة تثبت في دماغك.</div>' +
        '<a class="btn ghost block" style="margin-top:8px" href="#/review">ابدأ المراجعة</a></div>';
    }
    h += '<h2>المسارات</h2><div class="grid2">' +
      '<a class="card tight" href="#/map" style="text-decoration:none;color:inherit"><b>المنهج</b><div class="tiny">' + cs.stages + ' مراحل · ' + cs.units + ' وحدة · ' + cs.lessonsTotal + ' درس</div></a>' +
      '<a class="card tight" href="#/dict" style="text-decoration:none;color:inherit"><b>المعجم</b><div class="tiny">' + cs.glossary + ' مصطلح بالبحث والتصفية</div></a>' +
      '<a class="card tight" href="#/scenarios" style="text-decoration:none;color:inherit"><b>المواقف</b><div class="tiny">' + cs.scenarios + ' موقف حقيقي من الأكاديمية</div></a>' +
      '<a class="card tight" href="#/review" style="text-decoration:none;color:inherit"><b>المراجعة</b><div class="tiny">' + rv.due + ' مستحق النهاردة</div></a>' +
      '<a class="card tight" href="#/progress" style="text-decoration:none;color:inherit"><b>تقدمي</b><div class="tiny">إتقانك في كل بُعد</div></a>' +
      '<a class="card tight" href="#/mistakes" style="text-decoration:none;color:inherit"><b>الأخطاء الشائعة</b><div class="tiny">٨ أنواع: ترتيب · أزمنة · حروف جر · أصوات</div></a>' +
      '<a class="card tight" href="#/pron" style="text-decoration:none;color:inherit"><b>النطق</b><div class="tiny">أخطاء العربي المتوقعة</div></a>' +
      '</div>';
    var AM0 = window.AUDIOMAP || { generated: 0 };
    h += '<h2>عن الصوت</h2><div class="card tight"><div class="tiny">الصوت <b>مولّد بالذكاء الاصطناعي</b> بخمسة أصوات (شرح المدرب · أوامر الملعب · لاعب صغير · نطق الكلمات · الشرح بالعربي) — <b>مش تسجيل بشري</b> ومش صوت مدرب حقيقي. ' +
      ((AM0.generated || 0) > 0 ? 'ملفات الصوت المتولّدة: ' + AM0.generated + '. ' : 'لسه الملفات ما اتولّدتش، فالأزرار بتستخدم صوت المتصفح (speechSynthesis) مؤقتًا. ') +
      (MCE.speech.supported ? '' : 'المتصفح ده مش بيدعم صوت المتصفح، فالأزرار هتشتغل لما ملفات الصوت تتولّد.') + '</div>' +
      '<a class="btn ghost small" href="#/audio" style="margin-top:8px">تفاصيل خط الصوت</a></div>';
    return h;
  };

  /* ---------- الخريطة ---------- */
  V.map = function () {
    var h = '<h1>خريطة المنهج</h1><p class="muted">مسار واحد متصل من Pre-A1 لحد B2. كل الدروس مفتوحة — البوابات بتدي شارة جاهزية وتوصية، مش قفل.</p>';
    MCE.C.stages.forEach(function (stage) {
      var units = MCE.unitsOfStage(stage.id);
      var ids = MCE.lessonIds.filter(function (id) { return MCE.meta(id).stage === stage.id; });
      var written = ids.filter(function (id) { return !!MCE.lesson(id); });
      var done = written.filter(MCE.isDone).length;
      h += '<div class="card"><div class="row between"><div><b>' + escT(stage.cefr + " · " + stage.ar) + '</b>' +
        '<div class="tiny">' + escT(stage.title || "") + '</div></div>' +
        '<div class="tiny">' + done + '/' + written.length + ' مكتمل</div></div>' +
        '<div style="margin:8px 0">' + bar(written.length ? done / written.length : 0) + '</div>' +
        '<div class="tiny">' + escT(stage.goal || "") + '</div></div>';
      units.forEach(function (u) {
        var lids = MCE.lessonsOfUnit(u.id);
        var lw = lids.filter(function (id) { return !!MCE.lesson(id); });
        var ld = lw.filter(MCE.isDone).length;
        h += '<div class="map-unit"><div class="u-h"><div><b>' + escT(u.title_ar) + '</b><div class="tiny">' + lids.length + ' درس · ' + ld + ' مكتمل</div></div>' + pill(u.id, "gray") + '</div>';
        lids.forEach(function (id, i) {
          var m = MCE.meta(id), les = MCE.lesson(id);
          var st = MCE.isMastered(id) ? "متقن" : (MCE.isDone(id) ? "خلصته" : "");
          var ready = (m.requires || []).every(MCE.isDone);
          if (les) {
            h += '<a class="lesson-row ' + (MCE.isDone(id) ? "done" : "") + '" href="#/lesson/' + id + '">' +
              '<span class="idx">' + (MCE.isDone(id) ? "✓" : (i + 1)) + '</span>' +
              '<span class="tt">' + escT(m.title_ar) + '<span class="sub">' + escT(m.focus_en) + '</span></span>' +
              (st ? pill(st, st === "متقن" ? "" : "gray") : (ready ? pill("جاهز", "gold") : pill("لسه", "gray"))) + '</a>';
          } else {
            h += '<div class="lesson-row locked"><span class="idx">' + (i + 1) + '</span>' +
              '<span class="tt">' + escT(m.title_ar) + '<span class="sub">' + escT(m.focus_en) + '</span></span>' + pill("قادم", "gray") + '</div>';
          }
        });
        h += '</div>';
      });
    });
    return h;
  };


  /* ---------- الاستماع (٣٠ درس): مشغّل الصوت + تدريبات + نص مقفول ---------- */
  function listenSec(id) {
    var L = MCE.listening ? MCE.listening(id) : null;
    if (!L) return "";
    var rec = MCE.listeningRec(id);
    var answered = Object.keys(rec.answers || {}).length;
    /* المدة المعروضة = المدة الحقيقية من الملف المجمّع لو موجود، وإلا تقدير الخطة */
    var realDur = ((window.AUDIOMAP || {}).listeningDur || {})[id];
    var durSec = realDur ? Math.round(realDur) : L.durationSec;
    var mm = Math.floor(durSec / 60), ss = durSec % 60;
    var dur = mm + ":" + (ss < 10 ? "0" + ss : ss);
    var dimAr = { gist: "المعنى الإجمالي", detail: "معلومة محددة", number: "رقم في النص", intent: "نية المتكلم" };
    var h = '<div class="card tight">' +
      '<div class="tiny">' + escT(L.level) + ' · إنجليزي أمريكي · صوت مولّد وقت البناء (مش تسجيل بشري) · ' + '<span data-lxdur="' + esc(id) + '">' + dur + '</span>' + ' · ' + L.wordCount + ' كلمة · ' + L.exercises.length + ' تدريب</div>' +
      '<div style="font-weight:700;margin-top:6px">هدف السماع</div><div class="tiny">' + escT(L.goalAr) + '</div>' +
      '<div class="tiny" style="margin-top:4px">المتكلمين: ' + escT((L.speakers || []).map(function (x) { return x.display; }).join(" · ")) + '</div>' +
      '<audio controls preload="none" data-lxaudio="' + esc(id) + '" src="' + esc(L.audioFile) + '" style="width:100%;margin-top:8px"></audio>' +
      '<div class="row wrap" style="margin-top:8px;gap:6px">' +
        '<button type="button" class="btn ghost small" data-lxreplay="' + esc(id) + '">اسمع من الأول</button>' +
        '<button type="button" class="btn ghost small" data-lxrate="0.75">٠٫٧٥×</button>' +
        '<button type="button" class="btn ghost small" data-lxrate="1">١×</button>' +
        '<button type="button" class="btn ghost small" data-lxrate="1.25">١٫٢٥×</button>' +
        '<button type="button" class="btn ghost small" data-lxnoaudio="' + esc(id) + '">وضع من غير صوت</button>' +
      '</div>' +
      '<div class="tiny" data-lxstatus="' + esc(id) + '" style="margin-top:8px">جاوبت ' + answered + ' من ' + L.exercises.length + ' · النص مقفول لحد ما تجاوب.</div>' +
      '</div>';

    h += '<div class="card tight" data-lxfallback="' + esc(id) + '" hidden style="background:#FBF2D6;border-color:#E8D79A">' +
      '<b>لو الصوت مشتغلش</b><div class="tiny">' + escT(L.offline.note) + '</div>' +
      '<ol class="tiny" style="margin:6px 18px 0 0;padding:0">' + L.offline.steps.map(function (x) { return '<li>' + escT(x) + '</li>'; }).join("") + '</ol></div>';

    h += L.exercises.map(function (e, i) {
      var box = '<div class="drill" data-lxe="' + i + '"><div class="tiny">' + escT(dimAr[e.dim] || e.dim) + '</div><div class="q">' + escT(e.q) + '</div>';
      if (e.type === "mcq" || e.type === "tf") {
        box += MCE.order(e.options.length, "lx:" + id + ":" + i).map(function (k) { return '<button type="button" class="opt" data-lxopt="' + i + ':' + k + '">' + escT(e.options[k]) + '</button>'; }).join("");
      } else if (e.type === "gap") {
        box += '<input class="search" data-lxgap="' + i + '" placeholder="اكتب الكلمة الناقصة" style="margin-top:6px" />' +
          '<button type="button" class="btn small" style="margin-top:8px" data-lxcheck="' + i + '">تحقق</button>';
      } else {
        box += '<div class="order-slots" data-lxslots="' + i + '"></div>' +
          '<div class="row wrap" style="margin-top:8px" data-lxpool="' + i + '">' +
          e.words.map(function (w, k) { return '<button type="button" class="tok" data-lxtok="' + i + ':' + k + '">' + escT(w) + '</button>'; }).join("") + '</div>' +
          '<div class="row" style="margin-top:8px"><button type="button" class="btn small" data-lxcheck="' + i + '">تحقق</button>' +
          '<button type="button" class="btn ghost small" data-lxreset="' + i + '">من الأول</button></div>';
      }
      return box + '<div class="feedback" data-lxfb="' + i + '" hidden></div></div>';
    }).join("");

    h += '<div class="card tight" data-lxtranscript="' + esc(id) + '" hidden></div>' +
      '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost" data-lxreveal="' + esc(id) + '"' + (rec.revealed ? '' : ' disabled') + '>ورّيني نص الاستماع</button></div>' +
      '<div class="tiny" style="margin-top:6px">النص بيتفتح بعد ما تجاوب كل التدريبات — عشان تسمع الأول، مش تقرا.</div>';
    return h;
  }

  /* ---------- الدرس ---------- */
  V.lesson = function (id) {
    var les = MCE.lesson(id);
    if (!les) return '<div class="empty">الدرس ده لسه مش مكتوب في النسخة دي.</div><a class="btn ghost block" href="#/map">ارجع للخريطة</a>';
    var m = MCE.meta(id), rec = MCE.state.lessons[id] || { dims: {} };
    var pre = MCE.prereqStatus(id);
    var h = '<div class="lesson-head"><div class="row between"><span class="tiny">' + escT(m.unit) + ' · ' + escT(m.cefr || "") + '</span>' + pill(m.domain_ar || "", "gray") + '</div>' +
      '<h1>' + escT(m.title_ar) + '</h1>' +
      '<div class="tiny ltr" style="text-align:left">' + escT(les.titleEn || m.focus_en || "") + '</div>' +
      '<div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">' +
      (les.minutes ? pill(les.minutes + " دقيقة", "gray") : "") +
      (MCE.isMastered(id) ? pill("متقن ✓") : (MCE.isDone(id) ? pill("خلصته", "gray") : "")) +
      '</div></div>';

    if (pre.missing.length) {
      h += '<div class="card tight" style="background:#FBF2D6;border-color:#E8D79A"><b>توصية:</b> الدرس ده مبني على ' +
        pre.missing.map(function (r) { return '<a href="#/lesson/' + r + '">' + escT(MCE.meta(r).title_ar || r) + '</a>'; }).join(" · ") +
        '. تقدر تكمّل عادي، بس لو حاسس إنه صعب ارجع ليهم الأول.</div>';
    }

    /* 1 الهدف */
    h += sec("الهدف من الدرس", 1, '<div>' + escT(les.goal) + '</div>');

    /* 2 الشرح المبسط */
    h += sec("شرح مبسط بالعربي", 2, (les.explain || []).map(function (p) { return '<p>' + escT(p) + '</p>'; }).join(""));

    /* 3 الكلمات الجديدة */
    var wHtml = (les.words || []).map(function (w, i) {
      return '<div class="word" data-w="' + i + '"><div class="row between"><div><span class="w-en">' + escT(w.en) + '</span>' +
        '<span class="w-tr">' + escT(w.pron || "") + '</span>' + (w.ipa ? ' <span class="tiny ltr">' + escT(w.ipa) + '</span>' : '') + '</div>' +
        speakBtn(w.en, "en") + '</div>' +
        '<div class="w-ar">' + escT(w.ar) + (w.pos ? ' · ' + escT(w.pos) : '') + '</div>' +
        (w.ex ? exBlock(w.ex.e, w.ex.a) : "") +
        (w.pitch ? '<div class="tiny">في الملعب: <span class="en">' + escT(w.pitch) + '</span></div>' : "") +
        '</div>';
    }).join("");
    h += sec("الكلمات الجديدة (" + (les.words || []).length + ")", 3, wHtml || '<div class="tiny">الدرس ده مفيش فيه كلمات جديدة، تركيزه على الصوت والقاعدة.</div>');

    /* 3ب مصطلحات المعجم اللي أول ظهورها في الدرس ده */
    var gTerms = (window.GLOSSARY || []).filter(function (g) { return g.first_lesson === id; });
    if (gTerms.length) {
      h += sec("مصطلحات المعجم في الدرس (" + gTerms.length + ")", 3,
        '<div class="chipline">' + gTerms.map(function (g) {
          return '<a class="chip" href="#/term/' + esc(g.id) + '">' + escT(g.en) + '</a>';
        }).join("") + '</div><div class="tiny" style="margin-top:6px">دوس على المصطلح تفتح شرحه ونطقه.</div>');
    }

    /* 3ج «مصطلحات الوحدة» — موضوع الوحدة + مستوى الدرس، بحد ٨ وبدون تكرار مع بلوك الدرس */
    var UNIT_TOPIC = {
      "U0-3": ["الملعب والأدوات"],
      "U1-2": ["الأوامر والتعليمات التدريبية"],
      "U1-4": ["مصطلحات كرة القدم العامة"],
      "U2-2": ["الملعب والأدوات"],
      "U2-3": ["المهارات الفنية", "التحركات بدون كرة"],
      "U2-4": ["تشريح الجسم والحركة"],
      "U3-2": ["مراكز اللاعبين والأدوار", "مراحل اللعب"],
      "U3-3": ["تصميم الوحدة التدريبية"],
      "U3-4": ["تحليل المباريات والأداء", "إدارة المباريات والتحكيم"],
      "U3-5": ["تدريب الأطفال والناشئين"],
      "U4-2": ["التكتيك والخطط", "مراحل اللعب"],
      "U4-3": ["اللياقة والإعداد البدني"],
      "U4-4": ["الإصابات والوقاية والتأهيل"],
      "U4-5": ["التواصل المهني للمدرب"],
      "U5-1": ["الجمل والتعبيرات الجاهزة", "أفعال وصفات المدرب"],
      "U5-2": ["تحليل المباريات والأداء"],
      "U5-3": ["تحليل المباريات والأداء"],
      "U5-4": ["مصطلحات كرة القدم العامة"],
      "U5-5": ["حراسة المرمى"]
    };
    window.__utv = "1630";
    var unitId = String(id).split("-").slice(0, 2).join("-");
    window.__utd = unitId + "|" + (UNIT_TOPIC[unitId] ? "y" : "n");
    var uTopics = UNIT_TOPIC[unitId];
    if (uTopics && uTopics.length) {
      var rank = { "Pre-A1": 0, "A1": 1, "A2": 2, "B1": 3, "B2": 4 };
      var lvRank = { "U0": 0, "U1": 1, "U2": 1, "U3": 2, "U4": 3, "U5": 4 };
      var lidRank = lvRank[String(id).split("-")[0]] || 0;
      var shown = {};
      (gTerms || []).forEach(function (g) { shown[g.id] = 1; });
      var pool = (window.GLOSSARY || []).filter(function (g) {
        return g.section === "football" && !g.first_lesson && g.topic === uTopic &&
          rank[g.level] <= lidRank && !shown[g.id];
      });
      if (!pool.length && lidRank === 0) {
        pool = (window.GLOSSARY || []).filter(function (g) {
          return g.section === "football" && !g.first_lesson && g.topic === uTopic &&
            rank[g.level] <= 1 && !shown[g.id];
        });
      }
      var unitLessons = (function () {
        var meta = (window.CURRICULUM && window.CURRICULUM.units) || [];
        for (var i = 0; i < meta.length; i++) { if (meta[i].id === unitId) return meta[i].lessons || []; }
        return [];
      })();
      var idxInUnit = Math.max(0, unitLessons.indexOf(id));
      var uTopic = uTopics[idxInUnit % uTopics.length];
      var startAt = (idxInUnit * 8) % Math.max(pool.length, 1);
      var uTerms = pool.slice(startAt, startAt + 8);
      if (uTerms.length < 8 && pool.length > 8) uTerms = uTerms.concat(pool.slice(0, 8 - uTerms.length));
      if (uTerms.length) {
        h += sec("مصطلحات الوحدة — " + uTopic + " (" + uTerms.length + ")", 3,
          '<div class="tiny" style="margin-bottom:6px">كلمات إضافية من نفس الموضوع مش موجودة في الدرس نفسه — للتوسيع مش للحفظ.</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px">' + uTerms.map(function (g) {
            return '<a class="chip" href="#/term/' + esc(g.id) + '">' + escT(g.en) + '</a>';
          }).join("") + '</div>');
      }
    }

    /* 4 النطق */
    var sHtml = "";
    if ((les.sounds || []).length) {
      sHtml += (les.sounds || []).map(function (s) {
        return '<div class="word"><div class="row between"><div><b class="ltr">' + escT(s.sym) + '</b> <span class="w-tr">' + escT(s.name_ar || "") + '</span>' +
          (s.ipa ? ' <span class="tiny ltr">' + escT(s.ipa) + '</span>' : "") + '</div>' + speakBtn(s.example ? s.example.en : s.sym, "en") + '</div>' +
          (s.example ? '<div class="tiny ltr" style="text-align:left">' + escT(s.example.en) + ' — ' + escT(s.example.ar) + '</div>' : "") +
          (s.tip ? '<div class="tiny">' + escT(s.tip) + '</div>' : "") + '</div>';
      }).join("");
    }
    if (les.pronNote) sHtml += '<p>' + escT(les.pronNote) + '</p>';
    sHtml += '<a class="btn ghost small" href="#/pron">قائمة أخطاء النطق المتوقعة للعربي</a>';
    h += sec("النطق", 4, sHtml);

    /* 5 القاعدة */
    if (les.rule) {
      h += sec("القاعدة", 5, '<b>' + escT(les.rule.title) + '</b><p>' + escT(les.rule.body) + '</p>' +
        (les.rule.examples || []).map(function (x) { return exBlock(x.e, x.a); }).join(""));
    } else {
      h += sec("القاعدة", 5, '<div class="tiny">الدرس ده مش محتاج قاعدة جديدة. اللي محتاجه هو الصوت والكلمات.</div>');
    }

    /* 6 تطبيق حياتي */
    if (les.life) {
      h += sec("تطبيق في الحياة", 6, '<b>' + escT(les.life.title) + '</b>' + (les.life.items || []).map(function (x) { return exBlock(x.e, x.a); }).join(""));
    }

    /* 7 تطبيق كروي */
    if (les.pitchUse) {
      h += sec("تطبيق في الملعب", 7, '<b>' + escT(les.pitchUse.title) + '</b>' + (les.pitchUse.items || []).map(function (x) { return exBlock(x.e, x.a, "pitch"); }).join(""));
    }

    /* 8 إنتاج (40%) */
    var prod = les.produce || [];
    var pHtml = prod.map(function (p, i) {
      var out = '<div class="word"><div class="tiny">' + (p.type === "write" ? "اكتب" : "قول بصوت عالي") + '</div><div style="font-weight:700">' + escT(p.prompt) + '</div>' +
        '<div class="tiny">النموذج مخفي لحد ما تحاول — المحاولة الأول، بعدها النموذج.</div>';
      if (p.type === "write") {
        out += '<textarea class="search" data-prod="' + i + '" rows="2" placeholder="اكتب إجابتك بالإنجليزي" style="margin-top:8px;width:100%;font-family:inherit"></textarea>' +
          '<div class="row" style="margin-top:8px"><button type="button" class="btn small" data-checkprod="' + i + '">قيّم كتابتي</button>' +
          '<button type="button" class="btn ghost small" data-revealprod="' + i + '" disabled>ورّيني النموذج</button></div>' +
          '<div class="feedback" data-prodfb="' + i + '" hidden></div>';
      } else {
        out += '<div class="row" style="margin-top:8px"><button type="button" class="btn small" data-saydid="' + i + '">قلتها بصوت عالي (تسجيل ذاتي)</button>' +
          '<button type="button" class="btn ghost small" data-revealprod="' + i + '" disabled>ورّيني النموذج</button></div>' +
          '<div class="feedback" data-prodfb="' + i + '" hidden></div>';
      }
      return out + '</div>';
    }).join("");
    if (prod.length) h += sec("إنتاج: اتكلم واكتب إنت (" + prod.length + ")", 8, pHtml);

    /* 9 الاستماع (لو الدرس فيه)، وبعده الأقسام بتترقم على طول */
    var lHtml = listenSec(id);
    var nBase = 8;
    if (lHtml) { h += sec("الاستماع", 9, lHtml, "listen"); nBase = 9; }

    /* تدريب تفاعلي */
    var dHtml = (les.drills || []).map(function (d, i) {
      var dimAr = (MCE.C.dims.filter(function (x) { return x.id === d.dim; })[0] || {}).ar || d.dim;
      var box = '<div class="drill" data-drill="' + i + '"><div class="tiny">' + escT(dimAr) + '</div><div class="q">' + escT(d.q) + '</div>';
      if (d.type === "order") {
        box += '<div class="order-slots" data-slots="' + i + '"></div>' +
          '<div class="row wrap" style="margin-top:8px" data-pool="' + i + '">' +
          d.words.map(function (w, k) { return '<button type="button" class="tok" data-tok="' + i + ':' + k + '">' + escT(w) + '</button>'; }).join("") + '</div>' +
          '<div class="row" style="margin-top:8px"><button type="button" class="btn small" data-checkorder="' + i + '">تحقق</button>' +
          '<button type="button" class="btn ghost small" data-resetorder="' + i + '">من الأول</button></div>';
      } else if (d.type === "type") {
        box += '<input class="search" data-typein="' + i + '" placeholder="اكتب الإجابة" style="margin-top:6px" />' +
          '<button type="button" class="btn small" style="margin-top:8px" data-checktype="' + i + '">تحقق</button>';
      } else {
        if (d.type === "listen") box += '<div class="row" style="margin-bottom:6px">' + speakBtn(d.word, "en") + '<span class="tiny">اسمع واختار</span></div>';
        box += MCE.order(d.options.length, "drill:" + id + ":" + i).map(function (k) {
          return '<button type="button" class="opt" data-opt="' + i + ':' + k + '">' + escT(d.options[k]) + '</button>';
        }).join("");
      }
      box += '<div class="feedback" data-fb="' + i + '" hidden></div></div>';
      return box;
    }).join("");
    h += sec("تدريب تفاعلي", nBase + 1, dHtml);

    /* 11 اختبار الفهم */
    var qHtml = (les.quiz || []).map(function (q, i) {
      return '<div class="drill" data-quiz="' + i + '"><div class="q">' + escT(q.q) + '</div>' +
        MCE.order(q.options.length, "quiz:" + id + ":" + i).map(function (k) { return '<button type="button" class="opt" data-qopt="' + i + ':' + k + '">' + escT(q.options[k]) + '</button>'; }).join("") +
        '<div class="feedback" data-qfb="' + i + '" hidden></div></div>';
    }).join("");
    h += sec("اختبار الفهم", nBase + 2, qHtml + '<div id="quizResult" class="tiny"></div>');

    /* 12 مراجعة مرتبطة */
    var rev = les.review || { cards: [], prev: [] };
    var rHtml = "";
    if ((rev.prev || []).length) {
      rHtml += '<div class="tiny">مرتبط بدروس سابقة:</div>' + rev.prev.map(function (r) {
        return '<a class="btn ghost small" style="margin:4px 4px 0 0" href="#/lesson/' + r + '">' + escT(MCE.meta(r).title_ar || r) + '</a>';
      }).join("");
    }
    if ((rev.cards || []).length) {
      rHtml += '<div class="tiny" style="margin-top:8px">كروت المراجعة (' + rev.cards.length + '):</div>' +
        rev.cards.map(function (c) { return '<div class="ex"><div class="en">' + escT(c.front) + '</div><div class="a">' + escT(c.back) + '</div></div>'; }).join("");
    }
    h += sec("مراجعة مرتبطة", nBase + 3, rHtml || '<div class="tiny">مفيش مراجعة مرتبطة في الدرس ده.</div>');

    /* إعادة شرح أبسط */
    if (les.simpler) {
      h += '<details><summary>الشرح مش واضح؟ إعادة شرح أبسط + أمثلة مختلفة</summary>' +
        '<p>' + escT(les.simpler.intro) + '</p>' +
        '<ul>' + (les.simpler.bullets || []).map(function (b) { return '<li>' + escT(b) + '</li>'; }).join("") + '</ul>' +
        (les.simpler.examples || []).map(function (x) { return exBlock(x.e, x.a); }).join("") + '</details>';
    }
    if ((les.altExamples || []).length) {
      h += '<details><summary>أمثلة مختلفة على نفس الدرس</summary>' +
        les.altExamples.map(function (x) { return exBlock(x.e, x.a); }).join("") + '</details>';
    }

    /* إنهاء */
    h += '<div class="card"><div class="row between"><div><b>إتقان الدرس</b><div class="tiny">إنهاء الدرس مش إتقان. الإتقان بيتقاس على 5 أبعاد.</div></div></div>' +
      '<div id="dimList" style="margin-top:8px">' + dimsHtml(id) + '</div>' +
      '<button type="button" class="btn block" id="finishLesson" style="margin-top:10px">خلّصت الدرس</button></div>';
    h += '<div id="nextBox"></div>';
    return h;
  };

  function dimsHtml(id) {
    var r = MCE.state.lessons[id] || { dims: {} };
    return MCE.C.dims.map(function (d) {
      var v = (r.dims || {})[d.id] || 0;
      return '<div style="margin:6px 0"><div class="row between"><span class="tiny">' + escT(d.ar) + '</span><span class="tiny">' + Math.round(v * 100) + '%</span></div>' +
        bar(v) + '</div>';
    }).join("");
  }
  V.dimsHtml = dimsHtml;
  V.speakBtn = speakBtn;
  V.gText = gText;
  V.exBlock = exBlock;
  V.sec = sec;
  V.pill = pill;
  V.bar = bar;
})();
(function () {
  "use strict";
  var MCE = window.MCE, esc = MCE.esc, escT = MCE.escBdi, V = window.VIEWS;
  var speakBtn = V.speakBtn, exBlock = V.exBlock, sec = V.sec, pill = V.pill, bar = V.bar;

  V._dictState = { q: "", level: "all", pos: "all", domain: "all", section: "all", limit: 60 };

  /* ---------- المعجم ---------- */
  V.dict = function () {
    var G = window.GLOSSARY || [], s = V._dictState;
    var levels = ["all"].concat(unique(G.map(function (g) { return g.level; })));
    var poss = ["all"].concat(unique(G.map(function (g) { return g.pos; })));
    var doms = ["all"].concat(unique(G.map(function (g) { return (g.domains || [])[0]; })));
    var sections = [{ id: "all", ar: "كل الأقسام" }, { id: "general", ar: "General Life English" }, { id: "football", ar: "إنجليزي كروي" }];
    var q = s.q.trim().toLowerCase();
    var list = G.filter(function (g) {
      if (s.level !== "all" && g.level !== s.level) return false;
      if (s.pos !== "all" && g.pos !== s.pos) return false;
      if (s.domain !== "all" && (g.domains || []).indexOf(s.domain) < 0) return false;
      if (s.section && s.section !== "all" && g.section !== s.section) return false;
      if (!q) return true;
      if ((g.en || "").toLowerCase().indexOf(q) >= 0 || (g.ar || "").indexOf(q) >= 0 || (g.pron || "").indexOf(q) >= 0) return true;
      return (g.alts || []).some(function (a) { return String(a.from || "").toLowerCase().indexOf(q) >= 0 || String(a.e || "").toLowerCase().indexOf(q) >= 0; });
    });
    var h = '<h1>المعجم</h1><div class="card tight"><div class="tiny">' + G.length + ' مصطلح · بحث وتصفية · يشتغل أوفلاين</div>' +
      '<input class="search" id="dictQ" placeholder="اكتب كلمة إنجليزي أو معناها بالعربي" value="' + esc(s.q) + '" style="margin-top:8px" />' +
      '<div class="chipline" id="dictLevels" style="margin-top:8px">' + levels.map(function (l) {
        return '<button type="button" class="chip" data-dl="' + esc(l) + '" aria-pressed="' + (s.level === l) + '">' + escT(l === "all" ? "كل المستويات" : l) + '</button>';
      }).join("") + '</div>' +
      '<div class="chipline" id="dictSections" style="margin-top:8px">' + sections.map(function (x) {
        return '<button type="button" class="chip" data-ds="' + esc(x.id) + '" aria-pressed="' + ((s.section || "all") === x.id) + '">' + escT(x.ar) + '</button>';
      }).join("") + '</div>' +
      '<div class="chipline" id="dictPos">' + poss.map(function (p) {
        return '<button type="button" class="chip" data-dp="' + esc(p) + '" aria-pressed="' + (s.pos === p) + '">' + escT(p === "all" ? "كل الأنواع" : p) + '</button>';
      }).join("") + '</div></div>';
    h += '<div class="tiny" style="margin:6px 2px">' + list.length + ' نتيجة</div>';
    if (!list.length) h += '<div class="empty">مفيش نتايج. جرّب كلمة تانية أو شيل الفلتر.</div>';
    h += '<div class="card" style="padding:4px 12px">' + list.slice(0, s.limit).map(function (g, i) {
      return '<div class="term" data-term="' + esc(g.id) + '"><div class="row between"><span><span class="t-en">' + escT(g.en) + '</span>' +
        (g.pron ? ' <span class="tiny">' + escT(g.pron) + '</span>' : "") + (g.ipa ? ' <span class="tiny ltr">' + escT(g.ipa) + '</span>' : "") + '</div>' + pill(g.level || "", "gray") + '</div>' +
        '<div class="t-ar">' + escT(g.ar) + (g.pos ? " · " + escT(g.pos) : "") + '</div></div>';
    }).join("") + '</div>';
    if (list.length > s.limit) h += '<button type="button" class="btn ghost block" id="dictMore">اعرض أكتر (' + (list.length - s.limit) + ')</button>';
    return h;
  };
  function unique(a) { var o = {}, r = []; a.forEach(function (x) { if (x && !o[x]) { o[x] = 1; r.push(x); } }); return r; }

  V.term = function (id) {
    var G = window.GLOSSARY || [], AL = window.GLOSSARY_ALIASES || {};
    if (AL[id]) id = AL[id];
    var g = G.filter(function (x) { return x.id === id; })[0];
    if (!g) return '<div class="empty">المصطلح مش موجود.</div>';
    var ipaSrc = g.ipa_source === "cmudict-0.7b" ? "قاموس CMU (أمريكي عام)" : (g.ipa_source ? "بيانات الحروف" : "");
    var h = '<div class="card"><div class="row between"><div><div class="w-en" style="font-size:22px">' + escT(g.en) + '</div>' +
      '<div class="tiny ltr" style="text-align:left">' + escT(g.ipa || "") + '</div></div>' + speakBtn(V.gText(g), "en", "", "pron") + '</div>' +
      '<div style="font-size:18px;font-weight:700;margin-top:6px">' + escT(g.ar) + '</div>' +
      '<div class="tiny">' + escT(g.pron || "") + (g.pos ? " · " + escT(g.pos) : "") + (g.level ? " · " + escT(g.level) : "") + '</div>' +
      (g.ipa_note ? '<div class="tiny">' + escT(g.ipa_note) + '</div>' : "") +
      (ipaSrc ? '<div class="tiny">الرموز الصوتية: ' + escT(ipaSrc) + '</div>' : "") +
      (g.ukus ? '<div class="tiny">بريطاني/أمريكي: ' + escT(g.ukus) + '</div>' : "") +
      '</div>';
    if (g.spelling_variant) {
      var alt = G.filter(function (x) { return x.id === g.spelling_variant; })[0];
      if (alt) h += '<div class="card tight" style="background:#F5F3EC"><span class="tiny">نفس الكلمة بكتابة تانية: </span>' +
        '<a class="link" href="#/term/' + esc(alt.id) + '">' + escT(alt.en) + '</a>' +
        '<span class="tiny"> · نفس النطق ونفس المعنى</span></div>';
    }
    if (g.usage) h += sec("الاستخدام", 1, escT(g.usage));
    if (g.ex_life) h += sec("مثال في الحياة", 2, exBlock(g.ex_life, g.ex_life_ar || ""));
    if (g.ex_pitch) h += sec("مثال في الملعب", 3, exBlock(g.ex_pitch, g.ex_pitch_ar || ""));
    if ((g.alts || []).length) h += sec("أمثلة من نفس الكلمة", 4, (g.alts || []).map(function (a) { return exBlock(a.e, a.a || ""); }).join(""));
    if (g.confusable) h += sec("الفرق بين المتشابهات", 5, escT(g.confusable));
    var mh = "";
    (g.mistake_items || []).forEach(function (m) {
      mh += '<div class="card tight" style="margin-bottom:8px"><div class="row between"><span style="color:#B4453A;font-weight:700">✗ ' + escT(m.wrong) + '</span>' +
        '<span style="color:#0E4B33;font-weight:700">✓ ' + escT(m.right) + '</span></div>' +
        '<div class="tiny" style="margin-top:6px">' + escT(m.why) + '</div>' +
        '<div style="margin-top:6px">' + speakBtn(m.right, "en") + '</div></div>';
    });
    if ((g.mistake_refs || []).length) {
      mh += '<div class="tiny" style="margin:6px 0">قواعد مرتبطة:</div><div class="chipline">' + (g.mistake_refs || []).map(function (r) {
        var tt = (V.mistakeTitle ? V.mistakeTitle(r) : r);
        return '<a class="chip" href="#/mistakes/' + esc(r) + '">' + escT(tt) + '</a>';
      }).join("") + '</div>';
    }
    if (mh) h += sec("أخطاء شائعة", 6, mh);
    if ((g.related || []).length) {
      h += sec("مصطلحات مرتبطة", 6, g.related.map(function (r) {
        var t = (window.GLOSSARY || []).filter(function (x) { return x.en === r; })[0];
        return t ? '<a class="btn ghost small" style="margin:3px" href="#/term/' + esc(t.id) + '">' + escT(r) + '</a>' : '<span class="pill gray" style="margin:3px">' + escT(r) + '</span>';
      }).join(""));
    }
    h += '<div class="tiny" style="margin-top:8px">' + (g.first_lesson ? 'أول ظهور: <a href="#/lesson/' + esc(g.first_lesson) + '">' + escT(MCE.meta(g.first_lesson).title_ar || g.first_lesson) + '</a>' : "") + '</div>';
    return h;
  };

  /* ---------- المراجعة ---------- */
  V.review = function () {
    var due = MCE.dueCards(30), st = MCE.reviewStats();
    var h = '<h1>المراجعة المتباعدة</h1><div class="grid3">' +
      '<div class="stat"><b>' + st.due + '</b><span>مستحق النهاردة</span></div>' +
      '<div class="stat"><b>' + st.learned + '</b><span>كارت اتراجع</span></div>' +
      '<div class="stat"><b>' + st.total + '</b><span>إجمالي الكروت</span></div></div>';
    if (!st.total) {
      h += '<div class="empty">لسه مفيش كروت. خلّص درس الأول وهتتضاف كروته هنا تلقائيًا.</div><a class="btn block" href="#/map">افتح المنهج</a>';
      return h;
    }
    if (!due.length) { h += '<div class="empty">مفيش حاجة مستحقة النهاردة. تمام كده 👌</div>'; return h; }
    h += '<div class="card" id="cardBox"></div>';
    V._queue = due; V._qi = 0;
    return h;
  };
  V.reviewCardHtml = function () {
    var q = V._queue || [], i = V._qi || 0;
    if (i >= q.length) return '<div class="empty">خلصت المراجعة النهاردة (' + q.length + ' كارت) 👌</div><a class="btn block" href="#/home">الرئيسية</a>';
    var c = q[i];
    return '<div class="tiny">كارت ' + (i + 1) + ' من ' + q.length + '</div>' +
      '<div class="row between" style="margin-top:6px"><div class="w-en" style="font-size:22px">' + escT(c.front) + '</div>' + speakBtn(c.front, "en") + '</div>' +
      '<div id="cardBack" hidden style="margin-top:10px"><div style="font-size:18px;font-weight:700">' + escT(c.back) + '</div>' +
      (c.pron ? '<div class="tiny">' + escT(c.pron) + '</div>' : "") + '</div>' +
      '<button type="button" class="btn block" id="showBack" style="margin-top:10px">ورّيني المعنى</button>' +
      '<div id="gradeRow" class="grid3" hidden style="margin-top:10px">' +
      '<button type="button" class="btn ghost" data-grade="again">مش فاكر</button>' +
      '<button type="button" class="btn" data-grade="good">فاكر</button>' +
      '<button type="button" class="btn gold" data-grade="easy">سهل</button></div>';
  };

  /* ---------- التقدم ---------- */
  /* ---------- خط الصوت ---------- */
  V.audio = function () {
    var AM = window.AUDIOMAP || { generated: 0, roles: {}, files: {} };
    var roles = AM.roles || {};
    var roleRows = Object.keys(roles).map(function (k) {
      var r = roles[k];
      return '<div class="word"><div class="row between"><b>' + escT(r.ar || k) + '</b><span class="tiny ltr">' + escT(r.lang || "") + '</span></div>' +
        '<div class="tiny">' + escT(r.note || "") + ' · سرعة ' + esc(String(r.rate || 1)) + ' · الصوت المعتمد: ' + (r.voice ? '<span class="ltr">' + escT(r.voice) + '</span>' : "لسه ما اتعينش") + '</div></div>';
    }).join("");
    return '<h1>خط الصوت</h1>' +
      '<div class="card"><b>الصوت: مولّد بالذكاء الاصطناعي (Gemini TTS) — <u>مش تسجيل بشري</u>.</b>' +
      '<div class="tiny">الأصوات الأربعة معتمدة من محمد (Charon · Leda · Erinome · Sadachbia) والشرح بالعربي بصوت Sadachbia. ' +
      (AM.generated ? 'الملفات المتولّدة بتشتغل من التطبيق مباشرة، ولو ملف مش موجود التطبيق بيرجع لصوت المتصفح (speechSynthesis) لحد ما يتولّد.' : 'لسه مفيش ملفات صوت متولّدة، فالتطبيق بيشغّل صوت المتصفح (speechSynthesis) مؤقتًا — برضه مش تسجيل بشري.') + '</div>' +
      '<div class="kv"><span>نصوص في المانيفست</span><b>' + (AM.texts || 0) + '</b></div>' +
      '<div class="kv"><span>ملفات متولّدة</span><b>' + (AM.generated || 0) + ' / ' + (AM.texts || 0) + '</b></div>' +
      '<div class="kv"><span>حالة التوليد</span><b>' + (!AM.generated ? 'لسه ما بدأش' : (AM.generated < (AM.texts || 0) ? 'توليد ناقص — الباقي بصوت المتصفح' : 'مكتمل')) + '</b></div>' +
      '<div class="kv"><span>مكان الملفات</span><b>' + (AM.base ? 'release assets' : 'لسه ما اتحطش') + '</b></div>' +
      '<div class="tiny" style="margin-top:6px">التطبيق بيشتغل صح لو جزء من الملفات بس موجود: أي ملف ناقص بيرجع لصوت المتصفح لوحده، من غير ما يوقف الدرس.</div></div>' +
      '<h2>الأدوار</h2><div class="card">' + roleRows + '</div>' +
      '<h2>الطبقات (تحميل تدريجي)</h2><div class="card">' +
      '<div class="tiny">١ · الحروف وكلمات الدروس (نطق) — أصغر طبقة وأول ما يتولّد</div>' +
      '<div class="tiny">٢ · جمل الدروس (شرح المدرب + أوامر الملعب + الشرح بالعربي)</div>' +
      '<div class="tiny">٣ · المعجم كامل</div>' +
      '<div class="tiny">٤ · المواقف العشرة</div>' +
      '<div class="tiny">التطبيق بيحمّل صوت الدرس المفتوح بس، والباقي عند الطلب — والأوفلاين بيشتغل بعد أول تشغيل للملف.</div></div>';
  };

  /* ---------- اختبارات الخروج ---------- */
  V.exittest = function (stage) {
    var list = window.EXITTESTS || [];
    var st = MCE.state.exams || {};
    if (!stage) {
      var rows = list.map(function (t) {
        var r = st[t.id];
        var badge = r ? (r.passed ? '<span class="pill ok">نجحت · ' + Math.round(r.total * 100) + '%</span>' : '<span class="pill warn">' + Math.round(r.total * 100) + '%</span>') : '<span class="pill gray">لسه</span>';
        return '<a class="card tight" href="#/exittest/' + t.id + '" style="text-decoration:none;color:inherit;display:block">' +
          '<div class="row between"><b>' + escT(t.cefr) + ' — ' + escT(t.title_ar) + '</b>' + badge + '</div>' +
          '<div class="tiny">استماع · كلام · قراءة · كتابة · إنجليزي عام · إنجليزي كروي · قواعد B2 (S4 وS5) · النجاح: ٦٠٪ لكل قسم و٦٥٪ إجمالي</div></a>';
      }).join("");
      return '<h1>اختبارات الخروج</h1>' +
        '<div class="card"><b>إكمال الدروس مش دليل إنك وصلت المستوى.</b><div class="tiny">الاختبارات دي هي اللي بتقيس. كل اختبار بيغطي الأقسام الستة الأساسية، وS4 وS5 فيهم قسم قواعد B2 زيادة. التقييم الآلي بيغطي الاستماع والقراءة والإنجليزي العام والكروي وقواعد B2، والكتابة بخمسة معايير. الكلام محتاج مدرس للحكم النهائي على النطق.</div></div>' +
        rows + '<div class="tiny">الصوت في قسم الاستماع صوت المتصفح (speechSynthesis) — مفيش تسجيلات بشرية في النسخة دي.</div>';
    }
    var T = list.filter(function (t) { return t.id === stage; })[0];
    if (!T) return '<div class="empty">الاختبار مش موجود.</div><a class="btn ghost block" href="#/exittest">كل الاختبارات</a>';
    var h = '<h1>' + escT(T.cefr) + ' — ' + escT(T.title_ar) + '</h1>' +
      '<div class="card"><b>معيار النجاح:</b> كل قسم ٦٠٪ على الأقل، والإجمالي ٦٥٪. ' +
      '<div class="tiny">' + escT(T.note) + '</div></div>';
    T.sections.forEach(function (sec, si) {
      var body = "";
      if (sec.passage) body += '<div class="card" style="background:#F5F3EC"><div class="en" style="line-height:1.7">' + escT(sec.passage) + '</div></div>';
      sec.items.forEach(function (it, ii) {
        var key = sec.id + ":" + ii;
        if (sec.id === "writing") {
          body += '<div class="word"><div class="tiny">مهمة كتابة</div><div style="font-weight:700">' + escT(it.prompt) + '</div>' +
            '<textarea class="search" data-exwrite="' + ii + '" rows="4" style="margin-top:8px;width:100%;font-family:inherit" placeholder="اكتب إجابتك بالإنجليزي"></textarea>' +
            '<div class="feedback" data-exwfb="' + ii + '" hidden></div></div>';
        } else if (sec.id === "speaking") {
          body += '<div class="word"><div class="tiny">مهمة كلام</div><div style="font-weight:700">' + escT(it.prompt) + '</div>' +
            '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" data-speak="' + esc(it.prompt) + '" data-lang="en">اسمع النموذج</button></div>' +
            (it.checklist || []).map(function (c, k) {
              return '<label class="row" style="gap:8px;margin-top:8px;align-items:flex-start"><input type="checkbox" data-excheck="' + ii + ':' + k + '" /><span class="tiny">' + escT(c) + '</span></label>';
            }).join("") + '</div>';
        } else {
          if (it.audio) body += '<div class="row" style="margin-bottom:6px"><button type="button" class="btn small" data-speak="' + esc(it.audio) + '" data-lang="en">اسمع</button><span class="tiny">صوت المتصفح</span></div>';
          body += '<div class="word"><div class="q">' + escT(it.q) + '</div>' +
            MCE.order(it.options.length, "ex:" + T.id + ":" + key).map(function (k) {
              return '<button type="button" class="opt" data-exopt="' + key + ':' + k + '">' + escT(it.options[k]) + '</button>';
            }).join("") + '<div class="feedback" data-exfb="' + key + '" hidden></div></div>';
        }
      });
      h += '<div class="card"><div class="row between"><b>' + (si + 1) + ' · ' + escT(sec.ar) + '</b><span class="tiny">' + sec.items.length + ' بند</span></div>' +
        (sec.hint ? '<div class="tiny">' + escT(sec.hint) + '</div>' : '') + body + '</div>';
    });
    h += '<button type="button" class="btn block" data-exfinish="' + T.id + '">خلّص الاختبار واحسب النتيجة</button>' +
      '<div id="exResult"></div><a class="btn ghost block" style="margin-top:8px" href="#/exittest">كل الاختبارات</a>';
    return h;
  };

  V.progress = function () {
    var cs = MCE.contentStats(), st = MCE.state.stats, rv = MCE.reviewStats();
    var done = MCE.writtenIds.filter(MCE.isDone).length, mast = MCE.writtenIds.filter(MCE.isMastered).length;
    var h = '<h1>تقدمي</h1><div class="grid3">' +
      '<div class="stat"><b>' + done + '</b><span>درس مكتمل</span></div>' +
      '<div class="stat"><b>' + mast + '</b><span>درس متقن</span></div>' +
      '<div class="stat"><b>' + (st.minutes || 0) + '</b><span>دقيقة تعلّم</span></div></div>';
    h += '<div class="card"><div class="row between"><b>إتقان المحتوى المكتوب</b><span class="tiny">' + mast + '/' + cs.lessonsWritten + '</span></div>' + bar(cs.lessonsWritten ? mast / cs.lessonsWritten : 0) +
      '<div class="tiny">الإتقان = التدريبات ٦٠٪ + الاختبار ١٥٪ + الكتابة المُقيَّمة ٢٥٪. الكلام بيتسجل كتدريب ذاتي ومش بيدخل في الدرجة (مفيش تسجيل صوتي ولا تصحيح نطق). فتح الدرس مش إتقان.</div></div>';
    h += '<a class="card tight" href="#/exittest" style="display:block;text-decoration:none;color:inherit"><b>اختبارات الخروج الستة</b><div class="tiny">استماع · كلام · قراءة · كتابة · إنجليزي عام · إنجليزي كروي — إكمال الدروس مش دليل وصول المستوى</div></a>';
    h += '<h2>الإتقان في كل مرحلة</h2>';
    MCE.C.stages.forEach(function (s) {
      var ids = MCE.writtenIds.filter(function (id) { return MCE.meta(id).stage === s.id; });
      var d = ids.filter(MCE.isDone).length, m = ids.filter(MCE.isMastered).length;
      h += '<div class="card tight"><div class="row between"><span><b>' + escT(s.cefr) + '</b> <span class="tiny">' + escT(s.ar) + '</span></span><span class="tiny">' + d + '/' + ids.length + '</span></div>' + bar(ids.length ? d / ids.length : 0) +
        '<div class="tiny">متقن: ' + m + '</div></div>';
    });
    h += '<h2>أبعاد الإتقان</h2><div class="card">';
    MCE.C.dims.forEach(function (d) {
      var vals = MCE.writtenIds.map(function (id) { var r = MCE.state.lessons[id]; return (r && r.dims[d.id]) || 0; }).filter(function (v) { return v > 0; });
      var avg = vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : 0;
      h += '<div style="margin:8px 0"><div class="row between"><span class="tiny">' + escT(d.ar) + '</span><span class="tiny">' + Math.round(avg * 100) + '%</span></div>' + bar(avg) + '</div>';
    });
    h += '</div>';
    h += '<h2>الأرقام</h2><div class="card">' +
      '<div class="kv"><span>دروس مكتوبة في النسخة دي</span><b>' + cs.lessonsWritten + ' من ' + cs.lessonsTotal + '</b></div>' +
      '<div class="kv"><span>كلمات في الدروس</span><b>' + cs.words + '</b></div>' +
      '<div class="kv"><span>تدريبات تفاعلية</span><b>' + cs.drills + '</b></div>' +
      '<div class="kv"><span>أسئلة فهم</span><b>' + cs.quizzes + '</b></div>' +
      '<div class="kv"><span>مصطلحات المعجم</span><b>' + cs.glossary + '</b></div>' +
      '<div class="kv"><span>كروت مراجعة</span><b>' + rv.total + '</b></div>' +
      '<div class="kv"><span>دقة التدريبات</span><b>' + (st.drills ? Math.round(100 * st.correct / st.drills) + '%' : "—") + '</b></div>' +
      '</div>';
    h += '<div class="row" style="margin-top:10px;gap:8px"><a class="btn ghost grow" href="#/settings">النسخ الاحتياطي</a><a class="btn ghost grow" href="#/sources">المصادر</a></div>';
    return h;
  };
})();
(function () {
  "use strict";
  var MCE = window.MCE, esc = MCE.esc, escT = MCE.escBdi, V = window.VIEWS;
  var speakBtn = V.speakBtn, exBlock = V.exBlock, sec = V.sec, pill = V.pill, bar = V.bar;

  /* ---------- المواقف ---------- */
  V.scenarios = function () {
    var S = window.SCENARIOS || [];
    var h = '<h1>المواقف الواقعية</h1><p class="muted">' + S.length + ' موقف من شغل المدرب في أكاديمية أجنبية. كل موقف فيه عبارات وحوار وتدريب على الرد.</p>';
    S.forEach(function (s, i) {
      h += '<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/scenario/' + esc(s.id) + '">' +
        '<div class="row between"><b>' + (i + 1) + '. ' + esc(s.title) + '</b>' + pill(s.level || "", "gray") + '</div>' +
        '<div class="tiny">' + escT(s.situation) + '</div></a>';
    });
    return h;
  };

  V.scenario = function (id) {
    var s = (window.SCENARIOS || []).filter(function (x) { return x.id === id; })[0];
    if (!s) return '<div class="empty">الموقف مش موجود.</div>';
    var h = '<div class="lesson-head"><h1>' + escT(s.title) + '</h1><div class="tiny">' + escT(s.situation) + '</div></div>';
    h += sec("عبارات مفتاحية", 1, (s.phrases || []).map(function (p) {
      return '<div class="word"><div class="row between"><span class="en" style="font-weight:700">' + escT(p.en) + '</span>' + speakBtn(p.en, "en") + '</div>' +
        '<div class="tiny">' + escT(p.pron || "") + ' — ' + escT(p.ar) + '</div>' + (p.note ? '<div class="tiny">' + escT(p.note) + '</div>' : "") + '</div>';
    }).join(""));
    h += sec("الحوار كامل", 2, (s.dialogue || []).map(function (l) {
      return '<div class="ex"><div class="row between"><span class="tiny">' + escT(l.who) + '</span>' + speakBtn(l.en, "en") + '</div>' +
        '<div class="e">' + escT(l.en) + '</div><div class="a">' + escT(l.ar) + '</div></div>';
    }).join(""));
    if ((s.practice || []).length) {
      h += sec("تدرّب: اختار الرد المناسب", 3, s.practice.map(function (p, i) {
        return '<div class="drill" data-sp="' + i + '"><div class="q">' + escT(p.q) + '</div>' +
          MCE.order(p.options.length, "sp:" + s.id + ":" + i).map(function (k) { return '<button type="button" class="opt" data-spopt="' + i + ':' + k + '">' + escT(p.options[k]) + '</button>'; }).join("") +
          '<div class="feedback" data-spfb="' + i + '" hidden>' + escT(p.why || "") + '</div></div>';
      }).join(""));
    }
    if ((s.checklist || []).length) h += sec("تشيك ليست قبل الموقف", 4, '<ul>' + s.checklist.map(function (c) { return '<li>' + escT(c) + '</li>'; }).join("") + '</ul>');
    return h;
  };

  /* ---------- النطق ---------- */
  V.pron = function () {
    var errs = (MCE.C.pronErrors || []);
    var h = '<h1>أخطاء النطق المتوقعة</h1><p class="muted">دي الأخطاء اللي بتحصل مع أي حد بيتكلم عربي وهو بيتعلم إنجليزي. مش عيب — دي خريطة تصلّحها مرة واحدة.</p>';
    errs.forEach(function (e, i) {
      h += '<div class="card"><b>' + (i + 1) + '. ' + esc(e.ar) + '</b>' +
        '<div class="tiny">مثال الغلط: ' + escT(e.example) + '</div>' +
        '<div style="margin-top:6px">' + escT(e.fix) + '</div>' +
        '<div class="tiny" style="margin-top:6px">تدريب: ' + escT(e.drill) + ' ' + speakBtn(e.drill.replace(/^[^:]*:\s*/, ""), "en") + '</div></div>';
    });
    return h;
  };

  /* ---------- الإعدادات والنسخ الاحتياطي ---------- */
  V.settings = function () {
    var st = MCE.state;
    var h = '<h1>الإعدادات والنسخ الاحتياطي</h1>';
    h += '<div class="card"><b>سرعة الصوت</b><div class="tiny">الصوت هو «صوت المتصفح». خليه بطيء في الأول.</div>' +
      '<div class="chipline" id="rateChips" style="margin-top:8px">' +
      [0.6, 0.8, 1, 1.2].map(function (r) {
        return '<button type="button" class="chip" data-rate="' + r + '" aria-pressed="' + (st.settings.rate === r) + '">' + r + '×</button>';
      }).join("") + '</div>' +
      '<button type="button" class="btn ghost small" id="testSpeak" style="margin-top:8px">جرّب الصوت</button></div>';
    h += '<div class="card"><b>نسخة احتياطية (تصدير)</b><div class="tiny">بتنزّل ملف JSON فيه تقدمك كله. احفظه في الدرايف أو واتساب لنفسك.</div>' +
      '<button type="button" class="btn block" id="exportBtn" style="margin-top:8px">نزّل ملف النسخة الاحتياطية</button>' +
      '<details style="margin-top:8px"><summary>أو انسخ النص</summary><textarea class="search" id="exportText" rows="6" style="margin-top:6px" readonly></textarea>' +
      '<button type="button" class="btn ghost small" id="fillExport" style="margin-top:6px">املأ النص</button></details></div>';
    h += '<div class="card"><b>استيراد نسخة احتياطية</b><div class="tiny">الصق نص النسخة أو اختار الملف.</div>' +
      '<textarea class="search" id="importText" rows="4" placeholder="الصق هنا محتوى ملف JSON" style="margin-top:8px"></textarea>' +
      '<input type="file" id="importFile" accept="application/json,.json" style="margin-top:8px" />' +
      '<button type="button" class="btn block" id="importBtn" style="margin-top:8px">استورد</button></div>';
    h += '<div class="card"><b>إعادة ضبط</b><div class="tiny">بيمسح كل التقدم من الجهاز. اعمل نسخة احتياطية الأول.</div>' +
      '<button type="button" class="btn ghost block" id="resetBtn" style="margin-top:8px">امسح كل التقدم</button></div>';
    h += '<div class="card"><b>حالة الحفظ</b><div class="tiny">' + (MCE.storageOK ? "الحفظ المحلي شغال على الجهاز ده." : "الحفظ المحلي مش شغال — التقدم مش هيتحفظ.") + '</div>' +
      '<div class="kv"><span>الصوت</span><b>' + (MCE.speech.supported ? "مدعوم" : "مش مدعوم") + '</b></div>' +
      '<div class="kv"><span>أوفلاين</span><b>' + (navigator.onLine ? "متصل" : "أوفلاين") + '</b></div></div>';
    h += '<div class="row" style="gap:8px"><a class="btn ghost grow" href="#/sources">المصادر</a><a class="btn ghost grow" href="#/about">عن التطبيق</a></div>';
    return h;
  };

  /* ---------- المصادر ---------- */
  V.sources = function () {
    var S = window.SOURCES || { items: [] };
    var h = '<h1>المصادر</h1><p class="muted">' + escT(S.note || "") + '</p><div class="tiny">تاريخ الوصول: ' + esc(S.accessed || "") + '</div>';
    (S.items || []).forEach(function (s) {
      h += '<div class="card"><b>' + escT(s.title) + '</b><div class="tiny">' + escT(s.org) + ' · ' + esc(s.accessed) + '</div>' +
        '<div class="tiny">استُخدم في: ' + esc(s.used) + '</div>' +
        '<a class="link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + escT(s.url) + '</a></div>';
    });
    return h;
  };

  /* ---------- عن التطبيق ---------- */
  V.about = function () {
    var cs = MCE.contentStats();
    return '<h1>عن التطبيق</h1>' +
      '<div class="card"><b>MIDMAR FOOTBALL COACH ENGLISH</b><div class="tiny">إنجليزي المدرب — نسخة أولية حقيقية</div>' +
      '<p>تطبيق مستقل لمدرب كرة قدم مصري بيتعلم إنجليزي من الصفر المطلق. مش تابع لمِضمار ومش بيعدّل فيه أي حاجة.</p></div>' +
      '<div class="card"><b>المحتوى في النسخة دي</b>' +
      '<div class="kv"><span>مراحل</span><b>' + cs.stages + '</b></div>' +
      '<div class="kv"><span>وحدات</span><b>' + cs.units + '</b></div>' +
      '<div class="kv"><span>دروس في الخريطة</span><b>' + cs.lessonsTotal + '</b></div>' +
      '<div class="kv"><span>دروس مكتوبة بالكامل</span><b>' + cs.lessonsWritten + '</b></div>' +
      '<div class="kv"><span>مصطلحات المعجم</span><b>' + cs.glossary + '</b></div>' +
      '<div class="kv"><span>مواقف</span><b>' + cs.scenarios + '</b></div></div>' +
      '<div class="card"><b>الصوت</b><p>الصوت المستخدم هو «صوت المتصفح» (speechSynthesis) — مجاني وبشتغل أوفلاين على أندرويد. النسخة دي مفيهاش صوت مسجّل، والبنية جاهزة لإضافة ملفات صوت بعدين.</p></div>' +
      '<div class="card"><b>الخصوصية</b><p>كل حاجة على تليفونك: التقدم في التخزين المحلي، ومفيش أي بيانات بتتبعت لأي سيرفر.</p></div>' +
      '<div class="card"><b>الحقوق</b><p>المحتوى مكتوب للتطبيق ده، والمصادر المجانية المذكورة في صفحة المصادر استُخدمت كمراجع. مفيش محتوى منسوخ من كتاب أو موقع بحقوق.</p></div>';
  };

  /* ---------- الاختبار الذاتي ---------- */
  V.selftest = function () {
    var out = [], pass = 0, fail = 0;
    function t(name, fn) {
      try { var r = fn(); if (r === true) { pass++; out.push("PASS " + name); } else { fail++; out.push("FAIL " + name + " :: " + r); } }
      catch (e) { fail++; out.push("FAIL " + name + " :: " + (e && e.message)); }
    }
    t("كل درس مكتوب له id مطابق لمفتاحه", function () {
      var bad = MCE.writtenIds.filter(function (id) { return !MCE.lesson(id) || MCE.lesson(id).id !== id; });
      return bad.length ? bad.join(",") : true;
    });
    t("كل درس مكتوب عنده 5 أبعاد تدريب", function () {
      var bad = MCE.writtenIds.filter(function (id) {
        var dims = {}; (MCE.lesson(id).drills || []).forEach(function (d) { dims[d.dim] = 1; });
        return MCE.DIMS.some(function (d) { return !dims[d]; });
      });
      return bad.length ? bad.slice(0, 5).join(",") : true;
    });
    t("كل سؤال اختيار عنده إجابة صحيحة داخل الخيارات", function () {
      var bad = [];
      MCE.writtenIds.forEach(function (id) {
        var les = MCE.lesson(id);
        (les.drills || []).concat(les.quiz || []).forEach(function (d) {
          if (d.type === "order" || d.type === "type") return;
          if (!d.options || typeof d.answer !== "number" || d.answer < 0 || d.answer >= d.options.length) bad.push(id);
        });
      });
      return bad.length ? bad.slice(0, 5).join(",") : true;
    });
    t("كل متطلب سابق موجود في الخريطة", function () {
      var bad = [];
      MCE.lessonIds.forEach(function (id) {
        (MCE.meta(id).requires || []).forEach(function (r) { if (MCE.lessonIds.indexOf(r) < 0) bad.push(id + "->" + r); });
      });
      return bad.length ? bad.slice(0, 5).join(",") : true;
    });
    t("أوزان الإتقان بتشمل الإنتاج", function () {
      var w = MCE.WEIGHTS || {};
      var sum = (w.drills || 0) + (w.quiz || 0) + (w.produce || 0);
      if (Math.abs(sum - 1) > 0.001) return "مجموع الأوزان " + sum;
      if (!(w.produce > 0)) return "وزن الإنتاج صفر";
      return true;
    });
    t("الإنتاج بيأثر على درجة الإتقان", function () {
      var id = (MCE.writtenIds || [])[0];
      if (!id) return "مفيش دروس";
      var before = MCE.masteryScore(id);
      var r = MCE.lessonRec(id), had = r.produce;
      r.produce = { written: 1, attempts: 1 };
      var after = MCE.masteryScore(id);
      r.produce = { say: true };
      var sayOnly = MCE.masteryScore(id);
      r.produce = had;
      if (!(after > before)) return "الدرجة ما اتغيرتش (" + before + " → " + after + ")";
      if (sayOnly > before) return "«قلتها بصوت عالي» بترفع الدرجة — المفروض تسجيل ذاتي بس";
      return true;
    });
    t("بُعد الجملة وبُعد المحادثة جملتين مختلفتين", function () {
      var bad = [];
      (MCE.writtenIds || []).forEach(function (id) {
        var d = (MCE.lesson(id).drills || []);
        var sen = d.filter(function (x) { return x.dim === "sentence"; })[0];
        var con = d.filter(function (x) { return x.dim === "conversation"; })[0];
        if (!sen || !con) return;
        var m = String(con.q || "").match(/«(.+)»/);
        if (m && m[1] === sen.answer) bad.push(id);
      });
      return bad.length ? bad.length + " درس: " + bad[0] : true;
    });
    t("خيارات المحادثة مش الإجابة الصح هي الطويلة الوحيدة", function () {
      var bad = 0;
      (MCE.writtenIds || []).forEach(function (id) {
        var con = (MCE.lesson(id).drills || []).filter(function (x) { return x.dim === "conversation"; })[0];
        if (!con || !con.options) return;
        var lens = con.options.map(function (o) { return String(o).length; });
        var ai = con.answer, max = Math.max.apply(null, lens);
        var others = lens.filter(function (_, i) { return i !== ai; });
        if (lens[ai] === max && lens.filter(function (x) { return x === max; }).length === 1 && max > 2 * Math.max.apply(null, others)) bad++;
      });
      return bad ? bad + " درس" : true;
    });
    t("توزيع مفاتيح إجابة الاختبارات مش موضع واحد", function () {
      var dist = {};
      (MCE.writtenIds || []).forEach(function (id) {
        (MCE.lesson(id).quiz || []).forEach(function (q) { dist[q.answer] = (dist[q.answer] || 0) + 1; });
      });
      var keys = Object.keys(dist);
      if (keys.length < 2) return "كل الإجابات في موضع واحد";
      var max = Math.max.apply(null, keys.map(function (k) { return dist[k]; }));
      var total = keys.reduce(function (a, k) { return a + dist[k]; }, 0);
      return (max / total) <= 0.5 ? true : "موضع واحد فيه " + Math.round(100 * max / total) + "%";
    });
    t("اختبارات الخروج الستة موجودة بأقسامها الستة الأساسية", function () {
      var T = window.EXITTESTS || [];
      if (T.length !== 6) return "عدد الاختبارات " + T.length;
      var NEED = ["listening", "speaking", "reading", "writing", "general", "football"];
      var bad = T.filter(function (t) {
        if (!t.pass || !t.pass.section || !t.pass.total) return true;
        var ids = (t.sections || []).map(function (s) { return s.id; });
        return NEED.some(function (x) { return ids.indexOf(x) < 0; });
      });
      if (bad.length) return "اختبار ناقص: " + bad[0].id;
      var empty = T.filter(function (t) { return t.sections.some(function (s) { return !s.items || !s.items.length; }); });
      return empty.length ? "قسم فاضي في " + empty[0].id : true;
    });
    t("خط الصوت: خمسة أدوار وخريطة سليمة", function () {
      var AM = window.AUDIOMAP || {};
      var roles = Object.keys(AM.roles || {});
      if (roles.length !== 5) return "عدد الأدوار " + roles.length;
      ["coach", "pitch", "player", "pron", "arabic"].forEach(function (k) { if (roles.indexOf(k) < 0) throw new Error("ناقص " + k); });
      if (typeof AM.generated !== "number") return "عدد الملفات مش رقم";
      if (!window.MCEAudio || typeof MCEAudio.play !== "function") return "محرك الصوت مش محمّل";
      if (MCEAudio.available() && AM.generated !== Object.keys(AM.files || {}).length) return "الخريطة مش متسقة";
      return true;
    });
    t("رابط الصوت بيتبني صح (release أو محلي)", function () {
      var AM = window.AUDIOMAP || {};
      var keys = Object.keys(AM.files || {});
      if (!keys.length) return true; /* لسه مفيش ملفات — مش فشل */
      var bad = keys.filter(function (k) {
        var f = AM.files[k];
        if (typeof f === "string") return !f;
        return !f.remote || (!AM.base && !/^https?:/i.test(f.remote));
      });
      if (bad.length) return bad.length + " ملف من غير رابط";
      var u = MCEAudio.fileFor(keys[0].split("|").slice(1).join("|"), keys[0].split("|")[0]);
      /* الرابط ممكن يكون مسار محلي جوّه الريبو (audio/...) أو رابط release كامل */
      if (!u || !/^(https?:|\/|audio\/)/.test(u)) return "الرابط مش سليم: " + u;
      return true;
    });
    t("التوليد الناقص مايبوّظش التطبيق", function () {
      var st = (window.MCEAudio && MCEAudio.status) ? MCEAudio.status() : null;
      if (!st) return "دالة الحالة مش موجودة";
      if (typeof st.total !== "number" || typeof st.generated !== "number") return "الحالة مش أرقام";
      if (st.generated > st.total) return "عدد المولّد أكبر من المانيفست";
      var miss = MCEAudio.fileFor("نص مش موجود خالص في المانيفست", "coach");
      if (miss) return "بيرجّع ملف لنص مش موجود";
      if (MCEAudio.play("نص مش موجود خالص في المانيفست", "coach") !== false) return "المحرك قال إنه لقى ملف";
      if (MCEAudio.status().partial !== (st.generated > 0 && st.generated < st.total)) return "علامة التوليد الناقص غلط";
      return true;
    });
    t("أول ضغطة على تدريب بتطلع feedback وتعطّل الخيارات", function () {
      var H = window.MCE_TEST;
      if (!H || !H.route) return "خطافات الاختبار مش موجودة";
      var id = (MCE.writtenIds || []).filter(function (x) {
        var d = (MCE.lesson(x).drills || [])[0];
        return d && d.options && d.type !== "order" && d.type !== "type";
      })[0];
      if (!id) return "مفيش درس فيه تدريب اختيار";
      var snap = JSON.stringify(MCE.state);
      /* replaceState مش بيطلق hashchange، فمفيش إعادة تحميل متكررة للصفحة */
      history.replaceState(null, "", "#/lesson/" + id);
      H.route();
      var b = document.querySelector('[data-opt="0:0"]');
      if (!b) { history.replaceState(null, "", "#/selftest"); return "مفيش أزرار تدريب في الصفحة"; }
      var threw = null;
      try { b.click(); } catch (e) { threw = e && e.message; }
      var node = document.querySelector('[data-fb="0"]');
      var txt = node ? String(node.textContent || "").trim() : "";
      var allOff = Array.prototype.every.call(document.querySelectorAll('[data-opt^="0:"]'), function (x) { return x.disabled; });
      var marked = Array.prototype.some.call(document.querySelectorAll('[data-opt^="0:"]'), function (x) { return x.classList.contains("correct") || x.classList.contains("wrong"); });
      var st = JSON.parse(snap); Object.keys(st).forEach(function (k) { MCE.state[k] = st[k]; }); MCE.save();
      history.replaceState(null, "", "#/selftest");
      if (threw) return "الضغطة رمت خطأ: " + threw;
      if (!txt) return "مفيش feedback بعد أول ضغطة";
      if (!allOff) return "الخيارات مش اتعطلت";
      if (!marked) return "مفيش علامة صح/غلط على الخيارات";
      return true;
    });
    t("أول ضغطة على سؤال فهم بتطلع feedback وتعطّل الخيارات", function () {
      var H = window.MCE_TEST;
      if (!H || !H.route) return "خطافات الاختبار مش موجودة";
      var id = (MCE.writtenIds || []).filter(function (x) {
        var q = (MCE.lesson(x).quiz || [])[0];
        return q && q.options && q.type !== "order" && q.type !== "type";
      })[0];
      if (!id) return "مفيش درس فيه سؤال فهم";
      var snap = JSON.stringify(MCE.state);
      history.replaceState(null, "", "#/lesson/" + id);
      H.route();
      var b = document.querySelector('[data-qopt="0:0"]');
      if (!b) { history.replaceState(null, "", "#/selftest"); return "مفيش أزرار فهم في الصفحة"; }
      var threw = null;
      try { b.click(); } catch (e) { threw = e && e.message; }
      var node = document.querySelector('[data-qfb="0"]');
      var txt = node ? String(node.textContent || "").trim() : "";
      var allOff = Array.prototype.every.call(document.querySelectorAll('[data-qopt^="0:"]'), function (x) { return x.disabled; });
      var st = JSON.parse(snap); Object.keys(st).forEach(function (k) { MCE.state[k] = st[k]; }); MCE.save();
      history.replaceState(null, "", "#/selftest");
      if (threw) return "الضغطة رمت خطأ: " + threw;
      if (!txt) return "مفيش feedback بعد أول ضغطة";
      if (!allOff) return "الخيارات مش اتعطلت";
      return true;
    });
    t("نموذج الإجابة مخفي قبل المحاولة", function () {
      var id = (MCE.writtenIds || []).filter(function (x) { return (MCE.lesson(x).produce || []).some(function (p) { return p.model; }); })[0];
      if (!id) return "مفيش درس فيه نموذج";
      var html = V.lesson(id);
      if (html.indexOf("نموذج:") >= 0) return "النموذج ظاهر قبل المحاولة";
      if (html.indexOf("ورّيني النموذج") < 0) return "زر النموذج مش موجود";
      return true;
    });
    t("حساب نتيجة اختبار الخروج بيشتغل", function () {
      var T = (window.EXITTESTS || [])[0];
      if (!T) return "مفيش اختبارات";
      var perfect = {}, wrong = {}, checks = {};
      T.sections.forEach(function (sec) {
        (sec.items || []).forEach(function (it, ii) {
          if (sec.id === "speaking") { (it.checklist || []).forEach(function (c, k) { checks[ii + ":" + k] = true; }); return; }
          if (sec.id === "writing") return;
          perfect[sec.id + ":" + ii] = it.answer;
          wrong[sec.id + ":" + ii] = (it.answer + 1) % (it.options || []).length;
        });
      });
      var ok = MCE.scoreExitTest(T, perfect, checks, 1);
      var no = MCE.scoreExitTest(T, wrong, {}, 0);
      if (!ok.passed) return "الإجابة الكاملة مش ناجحة (" + Math.round(ok.total * 100) + "%)";
      if (no.passed) return "الإجابة الغلط عدت";
      if (!(no.total < ok.total)) return "مفيش فرق بين الصح والغلط";
      return true;
    });
    t("تصحيح الكتابة بالمعايير بيشتغل", function () {
      var a = MCE.assessWriting({ answer: "We press high and win the ball.", model: "We press high and win the ball in six seconds.", prompt: "اشرح الضغط", words: ["press"] });
      var b = MCE.assessWriting({ answer: "", model: "x", prompt: "y", words: [] });
      if (!a || !a.criteria || a.criteria.length !== 5) return "المعايير مش ٥";
      if (a.score <= b.score) return "الإجابة الفاضية أخدت درجة أعلى";
      return true;
    });
    t("كل درس مكتوب عنده شرح وكلمات واختبار", function () {
      var bad = MCE.writtenIds.filter(function (id) {
        var l = MCE.lesson(id);
        return !(l.explain && l.explain.length) || !(l.words && l.words.length) || !(l.quiz && l.quiz.length);
      });
      return bad.length ? bad.slice(0, 5).join(",") : true;
    });
    t("تصدير واستيراد بيرجع نفس الحالة", function () {
      var before = JSON.stringify(MCE.state);
      var json = MCE.exportJSON();
      MCE.importJSON(json);
      var after = JSON.stringify(MCE.state);
      return before === after ? true : "الحالة اتغيرت بعد الاستيراد";
    });
    t("جدولة المراجعة بتدي كروت مستحقة بعد يوم", function () {
      var id = MCE.writtenIds[0];
      MCE.state.srs = {};
      MCE.scheduleLessonCards(id);
      var keys = Object.keys(MCE.state.srs);
      if (!keys.length) return "مفيش كروت اتجدولت";
      var due = MCE.state.srs[keys[0]].due;
      return due === MCE.addDays(MCE.todayKey(), 1) ? true : "تاريخ الاستحقاق غلط: " + due;
    });
    t("حساب الإتقان بيشتغل", function () {
      var id = MCE.writtenIds[0];
      var keep = MCE.state.lessons[id];
      MCE.state.lessons[id] = { dims: {}, quiz: 1, produce: { written: 1, attempts: 1 } };
      MCE.DIMS.forEach(function (d) { MCE.state.lessons[id].dims[d] = 1; });
      var ok = MCE.isMastered(id);
      MCE.DIMS.forEach(function (d) { MCE.state.lessons[id].dims[d] = 0.4; });
      var no = MCE.isMastered(id);
      /* الإنتاج لازم يفرق: تدريبات كاملة + اختبار كامل + إنتاج صفر = مش متقن */
      MCE.DIMS.forEach(function (d) { MCE.state.lessons[id].dims[d] = 1; });
      MCE.state.lessons[id].produce = { written: 0, attempts: 1 };
      var noProduce = MCE.isMastered(id);
      MCE.state.lessons[id].produce = { say: true };
      var sayOnly = MCE.isMastered(id);
      MCE.state.lessons[id] = keep;
      if (!ok) return "الحالة الكاملة مش متقنة";
      if (no) return "الحالة الناقصة عدت كمتقنة";
      if (noProduce) return "الإنتاج مش داخل في الإتقان";
      if (sayOnly) return "«قلتها بصوت عالي» لوحدها خلّت الدرس متقن";
      return true;
    });
    t("المعجم كله عنده 11 حقل أساسي", function () {
      var G = window.GLOSSARY || [];
      var bad = G.filter(function (g) { return !g.en || !g.ar || !g.pron || !g.pos || !g.usage || !g.ex_life || !g.ex_pitch || !g.level || !(g.domains || []).length; });
      return bad.length ? bad.length + " مصطلح ناقص مثال: " + (bad[0] || {}).en : true;
    });
    t("مفيش مصطلح مكرر في المعجم", function () {
      var seen = {}, dup = [];
      (window.GLOSSARY || []).forEach(function (g) { if (seen[g.en]) dup.push(g.en); seen[g.en] = 1; });
      return dup.length ? dup.slice(0, 5).join(",") : true;
    });
    t("كل المواقف عنده حوار وتدريب", function () {
      var bad = (window.SCENARIOS || []).filter(function (s) { return !(s.dialogue || []).length || !(s.practice || []).length; });
      return bad.length ? bad.map(function (b) { return b.id; }).join(",") : true;
    });
    t("كل مصدر عنده لينك وتاريخ وصول", function () {
      var bad = (window.SOURCES.items || []).filter(function (s) { return !/^https?:\/\//.test(s.url) || !s.accessed; });
      return bad.length ? bad.length + " مصدر ناقص" : true;
    });
    t("المعجم: مفيش نطق بحروف لاتينية أو فارسية", function () {
      var bad = (window.GLOSSARY || []).filter(function (g) { return /[a-zA-Z]/.test(g.pron || "") || /[یک]/.test(g.pron || ""); });
      return bad.length ? bad.length + " مثال: " + bad[0].en : true;
    });
    t("المعجم: كل IPA له مصدر موثّق أو مكتوب «نطق بالحروف بس»", function () {
      var bad = (window.GLOSSARY || []).filter(function (g) {
        if (g.ipa) return !g.ipa_source;
        return !g.ipa_note;
      });
      return bad.length ? bad.length + " مثال: " + bad[0].en : true;
    });
    t("المعجم: مفيش مثال افتراضي «This is X» غير جملة سليمة", function () {
      var bad = (window.GLOSSARY || []).filter(function (g) {
        return /^This is\b/.test(g.ex_life || "") && !/^This is (my|the|a ball)/.test(g.ex_life || "");
      });
      return bad.length ? bad.length + " مثال: " + bad[0].en : true;
    });
    t("المعجم: مفيش id مكرر", function () {
      var seen = {}, dup = [];
      (window.GLOSSARY || []).forEach(function (g) { if (seen[g.id]) dup.push(g.id); seen[g.id] = 1; });
      return dup.length ? dup.slice(0, 5).join(",") : true;
    });
    t("المعجم: كل خطأ خاص بالكلمة عنده غلط وتصحيح وسبب", function () {
      var bad = [];
      (window.GLOSSARY || []).forEach(function (g) {
        (g.mistake_items || []).forEach(function (m) { if (!m.wrong || !m.right || !m.why || m.wrong === m.right) bad.push(g.en); });
      });
      return bad.length ? bad.length + " مثال: " + bad[0] : true;
    });
    t("المعجم: مفيش معنى أو ترجمة فاضية", function () {
      var bad = (window.GLOSSARY || []).filter(function (g) { return !g.ar || !g.ex_life || !g.ex_life_ar; });
      return bad.length ? bad.length + " مثال: " + bad[0].en : true;
    });
    t("المعجم: القسم general أو football بس", function () {
      var bad = (window.GLOSSARY || []).filter(function (g) { return g.section !== "general" && g.section !== "football"; });
      return bad.length ? bad.length + " مثال: " + bad[0].en : true;
    });
    t("الأخطاء الشائعة: ٨ أنواع كلهم موجودين", function () {
      var want = ["word-order", "tenses", "prepositions", "p-b", "v-f", "th", "clusters", "endings"];
      var have = (window.MISTAKES.types || []).map(function (t) { return t.id; });
      var miss = want.filter(function (w) { return have.indexOf(w) < 0; });
      return miss.length ? "ناقص: " + miss.join(",") : true;
    });
    t("الأخطاء الشائعة: كل بند عنده غلط وتصحيح وسبب وتدريب", function () {
      var bad = [];
      (window.MISTAKES.types || []).forEach(function (t) {
        if (!t.items || t.items.length < 6) bad.push(t.id + ":" + (t.items || []).length);
        (t.items || []).forEach(function (it) {
          if (!it.wrong || !it.right || !it.why || !it.drill || it.wrong === it.right) bad.push(t.id);
        });
      });
      return bad.length ? bad.slice(0, 5).join(",") : true;
    });
    t("الأخطاء الشائعة: صفحات النوع بتفتح", function () {
      var bad = (window.MISTAKES.types || []).filter(function (t) { return V.mistakeType(t.id).indexOf("مش موجود") >= 0; });
      return bad.length ? bad.length + " نوع مش بيفتح" : true;
    });
    return '<h1>اختبار ذاتي</h1><div class="card"><div class="row between"><b>النتيجة</b><span>' + pass + ' ناجح / ' + fail + ' فاشل</span></div>' +
      '<div class="tiny" style="margin-top:8px;white-space:pre-wrap;direction:ltr;text-align:left">' + escT(out.join("\n")) + '</div></div>';
  };
})();
