/* تصحيحات القبول النهائية:
   ١) دمج Organisation/organisation في مدخل واحد + alias للمعرّف التاني.
   ٢) ترجمة فيها لاتيني كتير → عربي كامل.
   ٣) تصحيح ٣ جمل إنجليزية كانت فيها غلط (one reps · zero reps · cats بلا مثال).
   المخرجات: docs/final-content-fixes.json + تحديث js/data/glossary.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const gfile = path.join(ROOT, "js", "data", "glossary.js");

const raw = fs.readFileSync(gfile, "utf8");
const i = raw.indexOf("[");
let header = raw.slice(0, i);
let data = JSON.parse(raw.slice(i).replace(/;\s*$/, ""));
const log = { merged: null, aliases: {}, translation: [], sentences: [] };

/* ١) الدمج: المعرّف المستخدم أكتر هو organisation (17 إشارة) والتاني organization (2) */
const brit = data.filter((g) => g.id === "organisation")[0];
const amer = data.filter((g) => g.id === "organization")[0];
if (brit && amer) {
  const canonical = brit; // الأكثر استخدامًا في الدروس والاختبارات
  const aliasId = amer.id;
  canonical.en = "Organization";          // الكتابة أمريكية زي باقي التطبيق
  canonical.alts = (canonical.alts || []).concat([{ from: "organisation", e: canonical.ex_life || "", a: canonical.ex_life_ar || "" }]).filter((x, k, arr) => arr.findIndex((y) => y.from === x.from) === k);
  if (!canonical.mistake_items || !canonical.mistake_items.length) canonical.mistake_items = amer.mistake_items || [];
  log.merged = { kept: canonical.id, removed: aliasId, en: canonical.en, ar: canonical.ar };
  log.aliases[aliasId] = canonical.id;
  data = data.filter((g) => g.id !== aliasId);
}

/* ٢) ترجمة فيها أرقام/لاتيني → عربي كامل */
data.forEach((g) => {
  if (g.id === "one-hundred" && /[0-9]/.test(String(g.ar || ""))) {
    log.translation.push({ id: g.id, before: g.ar, after: "مية" });
    g.ar = "مية";
  }
});

/* ٣) تصحيح الجمل الإنجليزية الغلط */
const FIX = {
  cats: { en: "A cat ran across the pitch.", ar: "قطة جرت في الملعب." },
  one: { en: "Do one rep.", ar: "اعمل تكرار واحد." },
  zero: { en: "Zero reps today, it is a rest day.", ar: "النهاردة صفر تكرارات، يوم راحة." }
};
data.forEach((g) => {
  const f = FIX[g.id];
  if (!f) return;
  log.sentences.push({ id: g.id, before: g.ex_pitch, after: f.en, ar: f.ar });
  g.ex_pitch = f.en;
  g.ex_pitch_ar = f.ar;
  delete g.pitch_ar_review;
});

/* ٤) كتابة الملف + الـaliases */
fs.writeFileSync(gfile, header + JSON.stringify(data) + ";\nwindow.GLOSSARY_ALIASES = " + JSON.stringify(log.aliases) + ";\n");

/* ٥) التأكد إن مفيش إشارة مكسورة: أي id متشال لازم يكون في الـaliases */
const ids = new Set(data.map((g) => g.id));
const broken = [];
const files = fs.readdirSync(path.join(ROOT, "js", "data")).filter((f) => f.endsWith(".js"));
files.forEach((f) => {
  const txt = fs.readFileSync(path.join(ROOT, "js", "data", f), "utf8");
  (txt.match(/"term\/([a-z0-9-]+)"/g) || []).forEach((m) => {
    const id = m.slice(7, -1);
    if (!ids.has(id) && !log.aliases[id]) broken.push({ file: f, id });
  });
});
log.brokenRefs = broken.length;
log.brokenSample = broken.slice(0, 5);
fs.writeFileSync(path.join(ROOT, "docs", "final-content-fixes.json"), JSON.stringify(log, null, 1));
console.log(JSON.stringify({ merged: log.merged, translation: log.translation, sentences: log.sentences.length, brokenRefs: log.brokenRefs, total: data.length }, null, 1));
