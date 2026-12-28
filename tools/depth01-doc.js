/* توثيق تنفيذ DEPTH-01 (٨ دروس قواعد B2) بأرقام محسوبة من الملفات. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const D = require("./lib/load-data.js")();
const byId = {}; D.LESSONS.forEach((l) => { byId[l.id] = l; });
const ids = ["U4-7-L01", "U4-7-L02", "U4-7-L03", "U4-7-L04", "U5-7-L01", "U5-7-L02", "U5-7-L03", "U5-7-L04"];
const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;

const c2 = { window: {}, console: { log() {} } };
vm.createContext(c2);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "data", "exittests.js"), "utf8"), c2);
const EX = c2.window.EXITTESTS || [];
const gram = {};
EX.forEach((t) => { const s = (t.sections || []).filter((x) => x.id === "grammar")[0]; gram[t.id] = s ? s.items.length : 0; });
const totItems = EX.reduce((a, t) => a + (t.sections || []).reduce((b, s) => b + (s.items || []).length, 0), 0);

const rows = ids.map((id) => {
  const l = byId[id] || {};
  const w = (l.produce || []).filter((p) => p.type === "write")[0] || {};
  return {
    id, title: l.titleEn, words: (l.words || []).length,
    explain: (l.explain || []).join(" ").length,
    pitch: ((l.pitchUse && l.pitchUse.items) || []).length,
    quiz: (l.quiz || []).length,
    modelWords: wc(w.model),
    prompt: w.prompt || ""
  };
});

const md = ["# DEPTH-01: تنفيذ ٨ دروس قواعد B2 (اتوافق عليه من المستخدم)", "",
  "## أرقام الخريطة (من js/data/curriculum.js بعد البناء)",
  "| البند | قبل | بعد |", "|---|---|---|",
  "| دروس | 320 | " + D.CURRICULUM.order.length + " |",
  "| وحدات | 32 | " + D.CURRICULUM.units.length + " |",
  "| دروس S4 | 60 | " + D.CURRICULUM.stages[4].lessons + " |",
  "| دروس S5 | 60 | " + D.CURRICULUM.stages[5].lessons + " |",
  "| بنود اختبارات الخروج | 102 | " + totItems + " |",
  "| بنود قواعد B2 في الاختبارات | 0 | " + (gram.S4 + gram.S5) + " (S4 " + gram.S4 + " · S5 " + gram.S5 + ") |",
  "",
  "## الدروس الثمانية", "",
  "| الدرس | العنوان | كلمات | طول الشرح (حرف) | أمثلة ملعب | أسئلة | نموذج الإنتاج (كلمة) |",
  "|---|---|---|---|---|---|---|",
  ...rows.map((r) => "| " + r.id + " | " + r.title + " | " + r.words + " | " + r.explain + " | " + r.pitch + " | " + r.quiz + " | " + r.modelWords + " |"),
  "",
  "## مكانها في المنهج",
  "- U4-7 «قواعد B2 داخل التقارير»: بعد U4-6-L10 (آخر وحدة في S4).",
  "- U5-7 «قواعد B2 للتحليل والعرض»: بعد U5-6-L10 (آخر وحدة في S5).",
  "- الترتيب في prerequisites.csv، وكل درس `requires` اللي قبله، و`mastery_check` زي باقي الدروس.",
  "",
  "## اختبارات المرحلة",
  "- كل بنية ليها سؤال في اختبار مرحلتها (قسم جديد اسمه «قواعد B2»).",
  "- بنود النسخة القديمة كلها موجودة: التوليد الجديد بيقارن نفسه بالنسخة السابقة ويرجّع أي بند مش موجود لنفس القسم (tools/build-exittests.js).",
  "- عدد البنود زاد من 102 لـ" + totItems + "، ومفيش بند اتشال.",
  "",
  "## اللي لسه محتاج بشر",
  "- الجمل الإنجليزية في الدروس دي مكتوبة بمعرفة نحوية مش من مرجع خارجي؛ مدرّس B2 لازم يقراها (مسجلة في docs/human-review/writing-needs-teacher.md).",
  "- الصوت: دروس القواعد بتستخدم صوت المتصفح زي باقي الدروس، ومفيش ملفات صوت جديدة اترفعت."
].join("\n") + "\n";

fs.writeFileSync(path.join(__dirname, "..", "docs", "depth01-implementation.md"), md);
console.log(rows.map((r) => r.id + " w" + r.words + " ex" + r.explain + " p" + r.pitch + " q" + r.quiz + " m" + r.modelWords).join("\n"));
console.log("exit items:", totItems, "grammar:", gram.S4 + gram.S5);
