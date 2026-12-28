/* تصحيحات المعجم اللي طلعت من التدقيق (CONS-06 · CONS-08 · FACT-10 · FACT-06).
   بتشتغل بعد build-glossary + apply-glossary-fixes، وبتكتب قبل/بعد في docs/glossary-audit-fix-log.json.
   idempotent: البند اللي متطبق قبل كده بيتسجل already. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const FIXES = [
  { err: "CONS-06", en: "compactness", field: "ar", before: "التماسك", after: "التراص", why: "المعجم كان «التماسك» والدروس «التقارب» — وحّدنا على «التراص»." },
  { err: "CONS-06", en: "compactness", field: "ex_life_ar", before: "التماسك أساسنا الدفاعي.", after: "التراص أساسنا الدفاعي.", why: "نفس المصطلح في المثال." },
  { err: "FACT-10", en: "half-space", field: "ar", before: "نصف المساحة", after: "القناة النصفية (بين الوسط والجناح)", why: "«نصف المساحة» ترجمة حرفية مش مصطلح تكتيكي." },
  { err: "FACT-10", en: "half-space", field: "ex_life_ar", before: "استلم في نصف المساحة.", after: "استلم في القناة النصفية.", why: "نفس المصطلح في المثال." },
  { err: "CONS-08", en: "expected goals (xg)", field: "ex_life", before: "Our expected goals was two but we scored none.", after: "Our expected goals were two but we scored none.", why: "expected goals جمع — were مش was." },
  { err: "CONS-08", en: "expected goals", field: "ex_life", before: "Our expected goals was two but we scored none.", after: "Our expected goals were two but we scored none.", why: "نفس الخطأ لو المفتاح مكتوب من غير (xG)." },
  { err: "CONS-08", en: "xg", field: "ex_life", before: "Our expected goals was two but we scored none.", after: "Our expected goals were two but we scored none.", why: "نفس الخطأ لو المفتاح xG." }
];

const raw = fs.readFileSync(D("js/data/glossary.js"), "utf8");
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(raw, ctx);
const G = ctx.window.GLOSSARY;
const log = [];

FIXES.forEach((f) => {
  const g = G.find((x) => String(x.en).toLowerCase() === f.en);
  if (!g) { log.push({ ...f, status: "no-term" }); return; }
  if (g[f.field] === f.after) { log.push({ ...f, status: "already" }); return; }
  if (g[f.field] !== f.before) { log.push({ ...f, before: g[f.field], status: "value-differs" }); return; }
  g[f.field] = f.after;
  log.push({ ...f, status: "applied" });
});

const head = raw.slice(0, raw.indexOf("window.GLOSSARY"));
fs.writeFileSync(D("js/data/glossary.js"), head + "window.GLOSSARY = " + JSON.stringify(G) + ";\n");
fs.writeFileSync(D("docs/glossary-audit-fix-log.json"), JSON.stringify({ total: log.length, entries: log }, null, 1));
const summary = {};
log.forEach((l) => { summary[l.status] = (summary[l.status] || 0) + 1; });
console.log(JSON.stringify(summary));
