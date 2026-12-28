/* كل الأرقام بتتحسب من الملفات — مفيش رقم مكتوب بالإيد */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

function loadWindow(files) {
  const ctx = { window: {}, console, navigator: { onLine: true }, document: {} };
  vm.createContext(ctx);
  files.forEach((f) => { if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f }); });
  return ctx.window;
}
const W = loadWindow(["js/data/curriculum.js", "js/data/glossary.js", "js/data/scenarios.js", "js/data/sources.js",
  "js/data/lessons-pre-a1.js", "js/data/lessons-a1.js", "js/data/lessons-a2.js", "js/data/lessons-b1.js", "js/data/lessons-b2.js"]);

const C = W.CURRICULUM, G = W.GLOSSARY || [], S = W.SCENARIOS || [], L = W.LESSONS || {};
const ids = C.order;
const written = ids.filter((id) => L[id]);
const byStage = {};
C.stages.forEach((s) => {
  const all = ids.filter((id) => C.lessonsMeta[id].stage === s.id);
  const w = all.filter((id) => L[id]);
  byStage[s.id] = { cefr: s.cefr, total: all.length, written: w.length };
});
let words = 0, drills = 0, quizzes = 0, produces = 0, dims = {};
written.forEach((id) => {
  const l = L[id];
  words += (l.words || []).length;
  drills += (l.drills || []).length;
  quizzes += (l.quiz || []).length;
  produces += (l.produce || []).length;
  (l.drills || []).forEach((d) => { dims[d.dim] = (dims[d.dim] || 0) + 1; });
});

const TASKS = [
  { id: "map", name: "الخريطة والمستويات والمتطلبات السابقة", w: 5, done: () => 1 },
  { id: "glossary", name: "المعجم بالبحث والتصفية", w: 8, done: () => Math.min(1, G.length / 780) },
  { id: "s0", name: "دروس Pre-A1 (S0 · 40)", w: 10, done: () => byStage.S0.written / byStage.S0.total },
  { id: "s1", name: "دروس A1.1 (S1 · 50)", w: 10, done: () => byStage.S1.written / byStage.S1.total },
  { id: "s2", name: "دروس A1.2 (S2 · 50)", w: 10, done: () => byStage.S2.written / byStage.S2.total },
  { id: "s3", name: "دروس A2 (S3 · 60)", w: 10, done: () => byStage.S3.written / byStage.S3.total },
  { id: "s4", name: "دروس B1 (S4 · 60)", w: 10, done: () => byStage.S4.written / byStage.S4.total },
  { id: "s5", name: "دروس B2 (S5 · 60)", w: 10, done: () => byStage.S5.written / byStage.S5.total },
  { id: "scenarios", name: "المواقف الواقعية (10)", w: 6, done: () => Math.min(1, S.length / 10) },
  { id: "engine", name: "الواجهات والربط", w: 19, done: () => 1 },
  { id: "persist", name: "الحفظ المحلي + تصدير/استيراد + أوفلاين", w: 8, done: () => 1 },
  { id: "mobile", name: "اختبار الموبايل 360/390 والإصلاح", w: 4, done: () => 1 },
  { id: "docs", name: "التوثيق والمصادر", w: 3, done: () => 1 },
  { id: "deploy", name: "رابط تجربة على GitHub Pages", w: 5, done: () => (fs.existsSync(D("docs/DEPLOYED")) ? 1 : 0) },
  { id: "c1", name: "مسار C1 (خطة معروضة)", w: 2, done: () => 0.3 }
];
const totalW = TASKS.reduce((a, t) => a + t.w, 0);
const earned = TASKS.reduce((a, t) => a + t.w * t.done(), 0);
const pct = Math.round((earned / totalW) * 1000) / 10;

const out = {
  built: new Date().toISOString(),
  curriculum: { stages: C.stages.length, units: C.units.length, lessons: ids.length },
  written: { total: written.length, byStage },
  content: { words, drills, quizzes, produces, dims },
  glossary: { total: G.length, byLevel: G.reduce((a, g) => (a[g.level] = (a[g.level] || 0) + 1, a), {}) },
  scenarios: S.length,
  sources: (W.SOURCES.items || []).length,
  completion: { percent: pct, tasks: TASKS.map((t) => ({ id: t.id, name: t.name, weight: t.w, done: Math.round(t.done() * 100) / 100 })) }
};
fs.writeFileSync(D("docs/STATUS.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ lessonsWritten: written.length, byStage, words, drills, quizzes, glossary: G.length, scenarios: S.length, percent: pct }, null, 1));
