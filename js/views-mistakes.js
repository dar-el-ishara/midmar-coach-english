/* الأخطاء الشائعة — ٨ أنواع: صفحة القايمة + صفحة النوع + تدريب تفاعلي.
   الملف ده مستقل عن views.js عشان يقلل التعارض، وبيحمّل بعده. */
(function () {
  "use strict";
  var MCE = window.MCE, esc = MCE.esc, escT = MCE.escBdi, V = (window.VIEWS = window.VIEWS || {});

  function data() { return window.MISTAKES || { types: [] }; }
  function typeById(id) { return (data().types || []).filter(function (t) { return t.id === id; })[0]; }
  function mistakeTitle(id) { var t = typeById(id); return t ? t.ar : id; }
  V.mistakeTitle = mistakeTitle;

  function speak(text, lang) {
    return '<button type="button" class="speak" data-speak="' + esc(text) + '" data-lang="' + (lang || "en") + '" aria-label="اسمع">🔊</button>';
  }

  /* ---------- قايمة الأنواع ---------- */
  V.mistakes = function () {
    var ts = data().types || [];
    var items = ts.reduce(function (a, t) { return a + (t.items || []).length; }, 0);
    var h = '<h1>الأخطاء الشائعة</h1><p class="muted">تمانين نوع خطأ بيعمله المصري وهو بيتعلم إنجليزي. كل نوع فيه أمثلة غلط وتصحيحها وسبب الغلط وتدريب قصير.</p>' +
      '<div class="card tight"><div class="tiny">' + ts.length + ' أنواع · ' + items + ' مثال مصحح · مكتوب واحد واحد، مش قالب متكرر</div></div>';
    ts.forEach(function (t) {
      h += '<a class="card tight" href="#/mistakes/' + esc(t.id) + '" style="text-decoration:none;color:inherit;display:block">' +
        '<div class="row between"><b>' + escT(t.ar) + '</b><span class="pill gray">' + (t.items || []).length + ' مثال</span></div>' +
        '<div class="tiny ltr" style="text-align:right;direction:ltr;opacity:.7">' + escT(t.en || "") + '</div></a>';
    });
    return h;
  };

  /* ---------- نوع واحد ---------- */
  V.mistakeType = function (id) {
    var t = typeById(id);
    if (!t) return '<div class="empty">النوع ده مش موجود.</div><a class="btn block" href="#/mistakes">كل الأنواع</a>';
    var h = '<h1>' + escT(t.ar) + '</h1>';
    if (t.why) h += '<div class="card"><div class="tiny">ليه بنغلط؟</div><div>' + escT(t.why) + '</div></div>';
    (t.items || []).forEach(function (it, i) {
      var rightFirst = i % 2 === 1;
      var a = rightFirst ? it.right : it.wrong, b = rightFirst ? it.wrong : it.right;
      var aOk = rightFirst ? 1 : 0, bOk = rightFirst ? 0 : 1;
      h += '<div class="card" data-mxcard="' + esc(t.id) + ':' + i + '">' +
        '<div class="tiny">اختار الجملة الصح (' + (i + 1) + ')</div>' +
        '<div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">' +
        '<button type="button" class="btn ghost block" style="white-space:normal;text-align:right" data-mx="' + esc(t.id) + ':' + i + ':' + aOk + '">' + escT(a) + '</button>' +
        '<button type="button" class="btn ghost block" style="white-space:normal;text-align:right" data-mx="' + esc(t.id) + ':' + i + ':' + bOk + '">' + escT(b) + '</button>' +
        '</div><div class="feedback" data-mxfb="' + esc(t.id) + ':' + i + '" hidden></div></div>';
    });
    h += '<div class="row" style="gap:8px;margin-top:8px"><a class="btn ghost grow" href="#/mistakes">كل الأنواع</a><a class="btn ghost grow" href="#/pron">النطق</a></div>';
    return h;
  };

  /* ---------- التدريب ---------- */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-mx]") : null;
    if (!el) return;
    var p = el.getAttribute("data-mx").split(":");
    var typeId = p[0], idx = parseInt(p[1], 10), chosen = parseInt(p[2], 10);
    var t = typeById(typeId);
    if (!t) return;
    var it = (t.items || [])[idx];
    if (!it) return;
    var card = document.querySelector('[data-mxcard="' + typeId + ":" + idx + '"]');
    var fb = document.querySelector('[data-mxfb="' + typeId + ":" + idx + '"]');
    if (!card || !fb || fb.getAttribute("data-done") === "1") return;
    var ok = chosen === 1;
    fb.hidden = false;
    fb.className = "feedback " + (ok ? "ok" : "no");
    fb.setAttribute("data-done", "1");
    fb.innerHTML = '<b>' + (ok ? "صح" : "لأ، الصح: " + esc(it.right)) + '</b>' +
      '<div style="margin-top:4px">' + escT(it.why) + '</div>' +
      '<div class="tiny" style="margin-top:6px">تدريب: ' + escT(it.drill) + ' ' + speak(it.right, "en") + '</div>';
    Array.prototype.forEach.call(card.querySelectorAll("[data-mx]"), function (b) { b.setAttribute("disabled", "disabled"); });
  });
})();
