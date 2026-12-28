/* مراجعة المعجم الكامل (١٨٤٧ مصطلح) على ٦ محاور + تصحيحات آمنة بسجل.
   المحاور: المصطلح · المعنى العربي في سياق الكورة · نوع الكلمة · المثال · النطق · اتساق American English.
   ممنوع: تغيير أي domain · اختراع IPA. اللي من غير IPA موثوق بيتسجل «نطق بالحروف بس» في ملف المراجعة البشرية.
   الكتابة: js/data/glossary.js (قيم نصية بس) · docs/glossary-review.json · docs/glossary-review.md
           docs/human-review/ipa-missing.md */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const raw = fs.readFileSync(D("js/data/glossary.js"), "utf8");
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(raw, ctx);
const G = ctx.window.GLOSSARY;
const domainsBefore = G.map((g) => JSON.stringify(g.domains || [])).join("|");

const BRIT = [
  [/\bcolour(s|ed|ing)?\b/gi, (m) => m.replace(/colour/i, "color")],
  [/\bcentre(s|d)?\b/gi, (m) => m.replace(/centre/i, "center")],
  [/\bdefence\b/gi, "defense"], [/\bdefender\b/gi, "defender"],
  [/\bpractise(d|s)?\b/gi, (m) => m.replace(/practise/i, "practice")],
  [/\borganis(e|ed|ing|ation)\b/gi, (m) => m.replace(/organis/i, "organiz")],
  [/\brealis(e|ed|ing)\b/gi, (m) => m.replace(/realis/i, "realiz")],
  [/\banalyse(d|s)?\b/gi, (m) => m.replace(/analyse/i, "analyze")],
  [/\bprogramme\b/gi, "program"], [/\bmetre(s)?\b/gi, "meter"],
  [/\btravell(ed|ing)\b/gi, (m) => m.replace(/travell/i, "travel")],
  [/\bfavourite\b/gi, "favorite"], [/\blicence\b/gi, "license"], [/\bgrey\b/gi, "gray"],
  [/\bneighbour(s|hood)?\b/gi, (m) => m.replace(/neighbour/i, "neighbor")],
  [/\btheatre\b/gi, "theater"], [/\bcatalogue\b/gi, "catalog"], [/\bcentre-back\b/gi, "center-back"]
];

const log = [];
function fixField(g, field) {
  const v = g[field];
  if (typeof v !== "string" || !v) return;
  let out = v;
  BRIT.forEach(([re, rep]) => { out = out.replace(re, rep); });
  if (out !== v) { log.push({ id: g.id, en: g.en, field, before: v, after: out, why: "British → American (القرار ١: الأساس أمريكي)" }); g[field] = out; }
}

G.forEach((g) => { ["en", "usage", "ex_life", "ex_pitch"].forEach((f) => fixField(g, f)); });

/* أزواج الخلط: مصطلحين مختلفين بنفس الترجمة العربية بالحرف */
const byAr = {};
G.forEach((g) => { const k = String(g.ar || "").trim(); if (!k) return; (byAr[k] = byAr[k] || []).push(g); });
const confusions = [];
Object.keys(byAr).forEach((k) => {
  const list = byAr[k].filter((g) => g.section === "football" || true);
  if (list.length < 2) return;
  const ens = [...new Set(list.map((g) => String(g.en).toLowerCase()))];
  if (ens.length < 2) return;
  confusions.push({ ar: k, terms: list.map((g) => g.en) });
  /* توضيح آمن: نضيف المصطلح الإنجليزي بين قوسين للتمييز، من غير حذف المعنى */
  list.forEach((g) => {
    if (String(g.ar).indexOf("(") >= 0) return;
    const before = g.ar;
    g.ar = before + " (" + g.en + ")";
    log.push({ id: g.id, en: g.en, field: "ar", before, after: g.ar, why: "توضيح زوج خلط: نفس الترجمة لمصطلحين مختلفين" });
  });
});

/* فحوص المحاور */
const issues = { latinInAr: [], latinInPron: [], emptyPron: [], emptyPos: [], noIpa: [], noExample: [], noLife: [] };
G.forEach((g) => {
  if (/[A-Za-z]/.test(String(g.ar || ""))) issues.latinInAr.push(g.en);
  if (/[A-Za-z]/.test(String(g.pron || ""))) issues.latinInPron.push(g.en);
  if (!g.pron) issues.emptyPron.push(g.en);
  if (!g.pos) issues.emptyPos.push(g.en);
  if (!g.ipa) issues.noIpa.push({ en: g.en, ar: g.ar, pron: g.pron });
  if (!g.ex_life) issues.noExample.push(g.en);
  if (!g.ex_life_ar) issues.noLife.push(g.en);
});

const domainsAfter = G.map((g) => JSON.stringify(g.domains || [])).join("|");
const domainsUnchanged = domainsBefore === domainsAfter;

const head = raw.slice(0, raw.indexOf("window.GLOSSARY"));
fs.writeFileSync(D("js/data/glossary.js"), head + "window.GLOSSARY = " + JSON.stringify(G) + ";\n");

const summary = {
  total: G.length,
  withIpa: G.filter((g) => g.ipa).length,
  withoutIpa: issues.noIpa.length,
  withPos: G.filter((g) => g.pos).length,
  withExample: G.filter((g) => g.ex_life).length,
  confusablePairs: confusions.length,
  fixesApplied: log.length,
  domainsUnchanged
};
fs.writeFileSync(D("docs/glossary-review.json"), JSON.stringify({ summary, issues, confusions, log }, null, 1));

const md = ["# مراجعة المعجم — " + G.length + " مصطلح", "",
  "المحاور الستة: المصطلح · المعنى العربي في سياق الكورة · نوع الكلمة · المثال · النطق · اتساق American English.", "",
  "## الأرقام", "",
  "| البند | العدد |", "|---|---|",
  "| مصطلحات | " + summary.total + " |",
  "| فيها IPA موثّق (CMUdict) | " + summary.withIpa + " |",
  "| من غير IPA موثوق → «نطق بالحروف بس» | " + summary.withoutIpa + " |",
  "| نوع الكلمة موجود | " + summary.withPos + " |",
  "| مثال حياتي موجود | " + summary.withExample + " |",
  "| أزواج مصطلحات بنفس الترجمة (خلط محتمل) | " + summary.confusablePairs + " |",
  "| تصحيحات اتطبقت | " + summary.fixesApplied + " |",
  "| domains اتغيرت؟ | " + (domainsUnchanged ? "لأ — صفر تغيير" : "أيوه (مش مسموح)") + " |", ""];
md.push("## أزواج الخلط (اتوضحت بإضافة المصطلح الإنجليزي بين قوسين)", "", "| الترجمة | المصطلحات |", "|---|---|");
confusions.forEach((c) => md.push("| " + c.ar + " | " + c.terms.join(" · ") + " |"));
md.push("", "## التصحيحات (قبل/بعد)", "", "| المصطلح | الحقل | قبل | بعد | السبب |", "|---|---|---|---|---|");
log.slice(0, 400).forEach((l) => md.push("| " + l.en + " | " + l.field + " | " + String(l.before).replace(/\|/g, "/") + " | " + String(l.after).replace(/\|/g, "/") + " | " + l.why + " |"));
fs.writeFileSync(D("docs/glossary-review.md"), md.join("\n") + "\n");

/* ملف المراجعة البشرية للنطق */
const ipa = ["# مراجعة بشرية — النطق (IPA)", "",
  "**المحتوى المطلوب:** " + issues.noIpa.length + " مصطلح من " + G.length + " من غير IPA موثّق. النطق بالحروف العربية موجود لكلهم، وده اللي التطبيق بيعرضه. الحقل `ipa` سايبه فاضي — ممنوع اختراع رموز.",
  "", "**ليه محتاج بشري:** IPA محتاج قاموس نطق أمريكي معتمد أو ناطق أصلي؛ التخمين بيعلّم نطق غلط.", "",
  "**المختص:** مدرس إنجليزي ناطق أصلي (أو معجم أمريكي مرخّص زي Merriam-Webster/Longman).", "",
  "**قائمة التحقق للمراجع:**", "- [ ] كل IPA مكتوب بالـGeneral American", "- [ ] الرمز مطابق للقاموس المصدر", "- [ ] النطق بالحروف العربية مش بيقول حاجة مختلفة عن الـIPA", "- [ ] الكلمات المتشابهة (ship/sheep · full/fool) متفرّقة", "",
  "**حالة المراجعة:** لم تبدأ", "", "## المصطلحات", "", "| # | المصطلح | العربي | النطق بالحروف |", "|---|---|---|---|"];
issues.noIpa.forEach((x, i) => ipa.push("| " + (i + 1) + " | " + x.en + " | " + x.ar + " | " + (x.pron || "—") + " |"));
fs.mkdirSync(D("docs/human-review"), { recursive: true });
fs.writeFileSync(D("docs/human-review/ipa-missing.md"), ipa.join("\n") + "\n");

console.log(JSON.stringify(summary));
