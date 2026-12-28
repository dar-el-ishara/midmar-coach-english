#!/usr/bin/env node
/* ١) تصنيف أوامر الملعب حسب الموقف التدريبي (من بيانات الدرس الحقيقية — مش تخمين)
   ٢) مانيفست واحد للباقي كله: id · text · instructions · category · priority
   المخرج: audio/pitch-taxonomy.json · audio/manifest-remaining.jsonl · docs/pitch-taxonomy.md
   node tools/build-taxonomy.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const ctx = { window: {}, console };
vm.createContext(ctx);
["js/data/curriculum.js", "js/data/listening.js"].forEach((f) => {
  if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f });
});
const CURR = ctx.window.CURRICULUM || {};
const META = CURR.lessonsMeta || {};
const DOMAINS = CURR.domains || {};

/* الموقف التدريبي من مجال الدرس (بيانات المنهج نفسها) */
const DOMAIN_TO_SITUATION = {
  D01: "تأسيس اللغة في الحصة (حروف وأصوات)",
  D02: "شرح القواعد والمفردات في الحصة",
  D03: "الاستماع والتحدث داخل الحصة",
  D04: "المحادثات اليومية في الأكاديمية",
  D05: "أوامر وتعليمات الحصة",
  D06: "تجهيز الملعب والأدوات",
  D07: "تدريب المهارات الفنية",
  D08: "تكتيك ومراكز اللعب",
  D09: "تخطيط الحصص",
  D10: "الإعداد البدني",
  D11: "تحليل المباريات والأداء",
  D12: "تدريب حراس المرمى",
  D13: "الإصابات والوقاية والتأهيل",
  D14: "علم النفس والقيادة",
  D15: "تقييم اللاعبين والتقارير",
  D16: "الاجتماعات ومقابلات العمل",
  D17: "التواصل مع أولياء الأمور",
  D18: "مصطلحات الأكاديميات والاتحادات"
};

const man = JSON.parse(fs.readFileSync(D("audio/manifest.json"), "utf8"));
const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
const roles = man.roles || {};

function situationFor(e) {
  const where = String(e.where || "");
  const lid = where.replace(/^listen:/, "");
  const meta = META[lid];
  if (meta && DOMAIN_TO_SITUATION[meta.domain]) return DOMAIN_TO_SITUATION[meta.domain];
  if (where.startsWith("sc-")) return "مواقف مهنية وحوارات الأكاديمية";
  if (where === "glossary") return "مصطلحات المعجم";
  return null;
}

/* الفئة العامة (للمانيفست الباقي) */
function categoryFor(e) {
  if (e.tier === 3) return "مصطلحات المعجم";
  if (e.tier === 4) return "مواقف مهنية وحوارات";
  if (e.tier === 6) return "استماع (حوارات الملعب)";
  if (e.role === "pitch") return "أوامر الملعب";
  if (e.role === "pron") return "نطق الكلمات";
  if (e.role === "arabic") return "الشرح بالعربي";
  if (e.role === "coach") return "شرح التمارين";
  if (e.role === "player") return "التواصل مع اللاعبين";
  return e.role;
}

/* أولوية التوليد (قرار محمد ٢٨/١٢) */
const PRIORITY = {
  "أوامر الملعب": 1,
  "استماع (حوارات الملعب)": 2,
  "مصطلحات المعجم": 3,
  "التواصل مع اللاعبين": 4,
  "شرح التمارين": 5,
  "الشرح بالعربي": 7,
  "نطق الكلمات": 6,
  "مواقف مهنية وحوارات": 8
};

/* ١) تصنيف أوامر الملعب */
const pitch = man.entries.filter((e) => e.role === "pitch");
const tax = { built: new Date().toISOString(), total: pitch.length, by_situation: {}, unclassified: [], items: [] };
pitch.forEach((e) => {
  const sit = situationFor(e);
  const gen_ = !!gen.files[e.id];
  const row = { id: e.id, text: e.text, where: e.where, situation: sit, generated: gen_ };
  tax.items.push(row);
  if (!sit) { tax.unclassified.push(row); return; }
  tax.by_situation[sit] = tax.by_situation[sit] || { total: 0, generated: 0 };
  tax.by_situation[sit].total++;
  if (gen_) tax.by_situation[sit].generated++;
});
fs.writeFileSync(D("audio/pitch-taxonomy.json"), JSON.stringify(tax, null, 1));

const lines = ["# تصنيف أوامر الملعب حسب الموقف التدريبي", "",
  "المصدر: `audio/pitch-taxonomy.json` · التصنيف من مجال الدرس في المنهج (`js/data/curriculum.js` → `lessonsMeta.domain`)، مفيش تخمين.",
  "", "| الموقف التدريبي | الإجمالي | متولّد |", "|---|---|---|"];
Object.keys(tax.by_situation).sort((a, b) => tax.by_situation[b].total - tax.by_situation[a].total)
  .forEach((k) => lines.push("| " + k + " | " + tax.by_situation[k].total + " | " + tax.by_situation[k].generated + " |"));
lines.push("", "**غير مصنّف (محتاج مراجعة محتوى): " + tax.unclassified.length + "**");
tax.unclassified.slice(0, 40).forEach((r) => lines.push("- `" + r.id + "` · " + r.text + " · " + r.where));
fs.writeFileSync(D("docs/pitch-taxonomy.md"), lines.join("\n") + "\n");

/* ٢) مانيفست الباقي */
const remaining = man.entries.filter((e) => !gen.files[e.id]).map((e) => ({
  id: e.id,
  text: e.text,
  instructions: (roles[e.role] || {}).instructions || "",
  voice: (roles[e.role] || {}).voice || "",
  role: e.role,
  category: categoryFor(e),
  situation: situationFor(e),
  priority: PRIORITY[categoryFor(e)] || 9,
  where: e.where
}));
remaining.sort((a, b) => (a.priority - b.priority) || a.category.localeCompare(b.category) || (a.where || "").localeCompare(b.where || ""));
fs.writeFileSync(D("audio/manifest-remaining.jsonl"), remaining.map((r) => JSON.stringify(r)).join("\n") + "\n");

const byCat = {};
remaining.forEach((r) => { byCat[r.category] = (byCat[r.category] || 0) + 1; });
console.log("أوامر الملعب: " + pitch.length + " · مواقف: " + Object.keys(tax.by_situation).length + " · غير مصنّف: " + tax.unclassified.length);
console.log("مانيفست الباقي: " + remaining.length + " نص");
Object.keys(byCat).sort((a, b) => (PRIORITY[a] || 9) - (PRIORITY[b] || 9)).forEach((k) => console.log("  أولوية " + (PRIORITY[k] || 9) + " · " + k + ": " + byCat[k]));
