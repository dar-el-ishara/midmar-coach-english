#!/usr/bin/env node
/* فحص للقراءة فقط — مبيكتبش أي ملف ومبيعدّلش أي محتوى.
   الاستخدام:  node tools/audit-readonly.js
   بيطبع JSON فيه عدادات وحالات ناقصة تساعد المدقق. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const ctx = { window: {}, console };
vm.createContext(ctx);
["js/data/curriculum.js", "js/data/glossary.js", "js/data/scenarios.js", "js/data/sources.js",
 "js/data/lessons-pre-a1.js", "js/data/lessons-a1.js", "js/data/lessons-a2.js", "js/data/lessons-b1.js", "js/data/lessons-b2.js"]
  .forEach((f) => { if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f }); });
const W = ctx.window, C = W.CURRICULUM, G = W.GLOSSARY || [], S = W.SCENARIOS || [], L = W.LESSONS || {};
const ids = C.order;
const missing = ids.filter((id) => !L[id]);
const perStage = {};
ids.forEach((id) => {
  const s = C.lessonsMeta[id].stage;
  perStage[s] = perStage[s] || { total: 0, written: 0 };
  perStage[s].total++;
  if (L[id]) perStage[s].written++;
});
const out = {
  curriculum: { stages: C.stages.length, units: C.units.length, lessons: ids.length },
  written: { total: ids.length - missing.length, missing: missing.length, byStage: perStage },
  lessons: { words: 0, drills: 0, quizzes: 0, produces: 0, dimsPerLesson: {}, noRule: 0, explainUnder2: 0, produceUnder2: 0 },
  words: { total: 0, emptyPron: 0, emptyPitchExample: 0, fallbackExample: 0, emptyIpa: 0 },
  drills: { badAnswerIndex: 0, missingDims: [] },
  quiz: { total: 0, answerDistribution: {}, optionCounts: {} },
  glossary: { total: G.length, withIpa: 0, withMistakes: 0, missingCoreFields: 0, missingByField: {}, duplicateIds: [] },
  scenarios: S.length,
  sources: (W.SOURCES && W.SOURCES.items || []).length
};
const CORE = ["id", "en", "ar", "pron", "ipa", "pos", "level", "domains", "ex_life", "ex_pitch", "topic"];
const seen = new Set();
ids.forEach((id) => {
  const l = L[id];
  if (!l) return;
  out.lessons.words += (l.words || []).length;
  out.lessons.drills += (l.drills || []).length;
  out.lessons.quizzes += (l.quiz || []).length;
  out.lessons.produces += (l.produce || []).length;
  if (!l.rule) out.lessons.noRule++;
  if ((l.explain || []).length < 2) out.lessons.explainUnder2++;
  if ((l.produce || []).length < 2) out.lessons.produceUnder2++;
  const dims = new Set((l.drills || []).map((d) => d.dim));
  out.lessons.dimsPerLesson[dims.size] = (out.lessons.dimsPerLesson[dims.size] || 0) + 1;
  if (dims.size < 5) out.drills.missingDims.push(id);
  (l.drills || []).forEach((d) => { if (d.options && Array.isArray(d.options) && d.options.length && !(typeof d.answer === "number" && d.answer >= 0 && d.answer < d.options.length)) out.drills.badAnswerIndex++; });
  (l.quiz || []).forEach((q) => {
    out.quiz.total++;
    out.quiz.answerDistribution[q.answer] = (out.quiz.answerDistribution[q.answer] || 0) + 1;
    const n = (q.options || []).length;
    out.quiz.optionCounts[n] = (out.quiz.optionCounts[n] || 0) + 1;
    if (!(typeof q.answer === "number" && q.answer >= 0 && q.answer < n)) out.drills.badAnswerIndex++;
  });
  (l.words || []).forEach((w) => {
    out.words.total++;
    if (!w.pron) out.words.emptyPron++;
    if (!w.pitch) out.words.emptyPitchExample++;
    if (/^This is /.test((w.ex && w.ex.e) || "")) out.words.fallbackExample++;
    if (!w.ipa) out.words.emptyIpa++;
  });
});
G.forEach((g) => {
  if (g.ipa && String(g.ipa).trim()) out.glossary.withIpa++;
  if (g.mistakes && String(g.mistakes).trim()) out.glossary.withMistakes++;
  const miss = CORE.filter((k) => g[k] === undefined || g[k] === null || (Array.isArray(g[k]) ? g[k].length === 0 : String(g[k]) === ""));
  if (miss.length) { out.glossary.missingCoreFields++; miss.forEach((k) => { out.glossary.missingByField[k] = (out.glossary.missingByField[k] || 0) + 1; }); }
  if (seen.has(g.id)) out.glossary.duplicateIds.push(g.id);
  seen.add(g.id);
});
out.drills.missingDims = out.drills.missingDims.slice(0, 20);
out.glossary.duplicateIds = out.glossary.duplicateIds.slice(0, 20);
console.log(JSON.stringify(out, null, 1));
