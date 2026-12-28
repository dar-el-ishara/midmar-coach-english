/* محرك الصوت: بيشغّل ملف الصوت المتولّد لو موجود، وإلا يرجع لصوت المتصفح.
   - التحميل تدريجي: ملف الدرس اللي بيتفتح بس (prefetch محدود)، والباقي عند الطلب.
   - أوفلاين: الملفات بتتخزن في كاش الـService Worker أول ما تتشغّل.
   - مفيش أي تسجيل بشري — إما ملفات مولّدة (بعد الاعتماد) أو صوت المتصفح. */
(function () {
  var MAP = window.AUDIOMAP || { files: {}, roles: {} };
  var cache = {};
  var current = null;

  var MCEAudio = {
    available: function () { return Object.keys(MAP.files || {}).length > 0; },
    count: function () { return Object.keys(MAP.files || {}).length; },
    roles: function () { return MAP.roles || {}; },
    /* نص → ملف. الخريطة مبنية على النص نفسه (text) لكل دور. */
    fileFor: function (text, role) {
      var f = (MAP.files || {})[(role || "coach") + "|" + String(text || "").trim()];
      return f || null;
    },
    play: function (text, role) {
      var t = String(text || "").trim();
      if (!t) return false;
      var file = MCEAudio.fileFor(t, role);
      if (file) {
        try {
          if (current) { current.pause(); current = null; }
          var a = new Audio(file);
          a.preload = "auto";
          current = a;
          var p = a.play();
          if (p && p.catch) p.catch(function () { MCE.speak(t, role === "arabic" ? "ar" : "en"); });
          return true;
        } catch (e) { /* fallthrough */ }
      }
      MCE.speak(t, role === "arabic" ? "ar" : "en");
      return false;
    },
    stop: function () { if (current) { try { current.pause(); } catch (e) {} current = null; } try { MCE.stopSpeak(); } catch (e) {} },
    /* تحميل تدريجي: بنجهّز ملفات الدرس اللي اتفتح بس (بحد أقصى ١٢ ملف) */
    prefetch: function (texts, role, limit) {
      if (!MCEAudio.available()) return 0;
      var n = 0, max = limit || 12;
      (texts || []).forEach(function (t) {
        if (n >= max) return;
        var f = MCEAudio.fileFor(t, role);
        if (!f) return;
        try { var a = new Audio(); a.preload = "metadata"; a.src = f; n++; } catch (e) {}
      });
      return n;
    }
  };
  window.MCEAudio = MCEAudio;
})();
