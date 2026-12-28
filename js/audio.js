/* محرك الصوت: بيشغّل ملف الصوت المتولّد لو موجود، وإلا يرجع لصوت المتصفح.
   - الملفات موجودة في الريبو (audio/<role>/<id>.mp3) وبتتشحن مع GitHub Pages،
     ونفس الملفات على release assets كخطة بديلة. الترتيب: محلي → release → صوت المتصفح.
   - التحميل تدريجي: ملف الدرس اللي بيتفتح بس (prefetch محدود)، والباقي عند الطلب.
   - أوفلاين: الملفات بتتخزن في كاش الـService Worker أول ما تتشغّل.
   - مفيش أي تسجيل بشري — إما ملفات مولّدة بالذكاء الاصطناعي أو صوت المتصفح. */
(function () {
  var MAP = window.AUDIOMAP || { files: {}, roles: {} };
  var current = null;

  var MCEAudio = {
    available: function () { return Object.keys(MAP.files || {}).length > 0; },
    count: function () { return Object.keys(MAP.files || {}).length; },
    roles: function () { return MAP.roles || {}; },
    /* رابط الملف: محلي (جوه الريبو) أو من release assets */
    urlFor: function (f, preferRemote) {
      if (!f) return null;
      if (typeof f === "string") return f;
      if (!preferRemote && f.local) return f.local;
      var remote = f.remote || null;
      if (!remote) return f.local || null;
      if (/^https?:/i.test(remote)) return remote;
      /* لو الملف على release: التاج بيتحدد من الخريطة (ممكن يكون أكتر من tag) */
      if (f.tag) return "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/" + f.tag + "/" + remote;
      var base = MAP.base || "";
      if (!base) return f.local || null;
      return base.replace(/\/+$/, "") + "/" + remote;
    },
    /* نص → ملف. الخريطة مبنية على النص نفسه (text) لكل دور. */
    fileFor: function (text, role) {
      var f = (MAP.files || {})[(role || "coach") + "|" + String(text || "").trim()];
      return MCEAudio.urlFor(f, false);
    },
    hasFile: function (text, role) {
      return !!(MAP.files || {})[(role || "coach") + "|" + String(text || "").trim()];
    },
    /* التوليد الناقص: التطبيق بيشتغل عادي لو بعض الملفات بس موجودة */
    status: function () {
      var total = MAP.texts || 0;
      var gen = Object.keys(MAP.files || {}).length;
      return { total: total, generated: gen, partial: gen > 0 && gen < total };
    },
    play: function (text, role) {
      var t = String(text || "").trim();
      if (!t) return false;
      var f = (MAP.files || {})[(role || "coach") + "|" + t];
      if (!f) { MCEAudio.fallback(t, role); return false; }
      var tried = {};
      function attempt(url, next) {
        if (!url || tried[url]) { if (next) next(); return false; }
        tried[url] = 1;
        var done = false;
        function fail() { if (done) return; done = true; if (next) next(); }
        try {
          if (current) { try { current.pause(); } catch (e) {} current = null; }
          var a = new Audio(url);
          a.preload = "auto";
          current = a;
          a.addEventListener("error", fail);
          var p = a.play();
          if (p && p.catch) p.catch(fail);
          return true;
        } catch (e) { fail(); return false; }
      }
      return attempt(MCEAudio.urlFor(f, false), function () {
        attempt(MCEAudio.urlFor(f, true), function () { MCEAudio.fallback(t, role); });
      });
    },
    /* صوت المتصفح — خطة أخيرة، مش تسجيل بشري */
    fallback: function (text, role) {
      try {
        var r = (MAP.roles || {})[role || "coach"] || {};
        MCE.speech.speak(text, { lang: (role === "arabic" || r.lang === "ar-EG") ? "ar" : "en", rate: r.rate || 0.8 });
      } catch (e) {}
    },
    stop: function () { if (current) { try { current.pause(); } catch (e) {} current = null; } try { MCE.speech.stop(); } catch (e) {} },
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
