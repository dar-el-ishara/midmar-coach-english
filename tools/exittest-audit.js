/* فحص محتوى اختبارات الخروج: (١) مصطلح أعلى من مستوى الاختبار · (٢) قايمة كلمات الكتابة
   مش من نفس بند المهمة · (٣) كلمة مكررة بين اختبارين. بيقرا js/data/exittests.js + المعجم.
   الاستخدام: node tools/exittest-audit.js [before|after] */
const fs = require("fs"), path = require("path"), vm = require("vm");
const D = require("./lib/load-data.js")();
const label = process.argv[2] || "current";

const c = { window: {}, console: { log() {} } };
vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "data", "exittests.js"), "utf8"), c);
const TESTS = c.window.EXITTESTS || [];
const G = D.GLOSSARY || [];
const byEn = {};
G.forEach((g) => { byEn[String(g.en || "").toLowerCase()] = g; });

const RANK = { "pre-a1": 0, "a1": 1, "a1.1": 1, "a1.2": 1, "a2": 2, "b1": 3, "b2": 4 };
const STAGE_LEVEL = { S0: 0, S1: 1, S2: 1, S3: 2, S4: 3, S5: 4 };
const rank = (l) => (RANK[String(l || "").toLowerCase()] !== undefined ? RANK[String(l || "").toLowerCase()] : 4);

/* (١) بنود المعجم اللي مستواها أعلى من مستوى الاختبار */
const aboveLevel = [];
TESTS.forEach((t) => {
  const max = STAGE_LEVEL[t.id];
  (t.sections || []).forEach((s) => {
    if (s.id !== "general" && s.id !== "football") return;
    (s.items || []).forEach((it) => {
      const m = String(it.q).match(/«([^»]+)»/);
      if (!m) return;
      const g = byEn[m[1].toLowerCase()];
      if (!g) return;
      if (rank(g.level) > max) aboveLevel.push({ test: t.id, section: s.id, term: g.en, level: g.level, stageMax: t.cefr });
    });
  });
});

/* (٢) قايمة كلمات مهمة الكتابة: لازم كل كلمة فيها تكون موجودة في نص المهمة أو النموذج */
const writingMismatch = [];
TESTS.forEach((t) => {
  const sec = (t.sections || []).filter((s) => s.id === "writing")[0];
  if (!sec) return;
  (sec.items || []).forEach((it) => {
    const hay = (String(it.prompt || "") + " " + String(it.model || "")).toLowerCase();
    const words = it.words || [];
    const missing = words.filter((w) => hay.indexOf(String(w).toLowerCase()) < 0);
    if (missing.length) writingMismatch.push({ test: t.id, words: words.length, missing: missing.slice(0, 6), missingCount: missing.length });
  });
});

/* (٣) كلمة مكررة بين اختبارين (في بنود المعجم) */
const seen = {};
const duplicates = [];
TESTS.forEach((t) => {
  (t.sections || []).forEach((s) => {
    if (s.id !== "general" && s.id !== "football") return;
    (s.items || []).forEach((it) => {
      const m = String(it.q).match(/«([^»]+)»/);
      if (!m) return;
      const k = m[1].toLowerCase();
      if (seen[k] && seen[k] !== t.id) duplicates.push({ term: m[1], first: seen[k], second: t.id });
      else if (!seen[k]) seen[k] = t.id;
    });
  });
});

const out = {
  label,
  tests: TESTS.length,
  items: TESTS.reduce((a, t) => a + (t.sections || []).reduce((b, s) => b + (s.items || []).length, 0), 0),
  aboveLevel: aboveLevel.length,
  aboveLevelByStage: aboveLevel.reduce((a, x) => { const k = x.test + "/" + x.section; a[k] = (a[k] || 0) + 1; return a; }, {}),
  aboveLevelSample: aboveLevel.slice(0, 8),
  writingItems: TESTS.length,
  writingMismatch: writingMismatch.length,
  writingSample: writingMismatch.slice(0, 4),
  duplicates: duplicates.length,
  duplicateSample: duplicates.slice(0, 5)
};
fs.writeFileSync(path.join(__dirname, "..", "docs", "exittest-audit-" + label + ".json"), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
