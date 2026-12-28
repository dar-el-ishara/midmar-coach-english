/* مراجعة المعجم على ٦ محاور لكل مصطلح على حدة (الجولة ٣).
   المحاور: الكتابة · المعنى العربي · السياق الكروي · النطق (IPA) · American · الأخطاء الشائعة.
   بيقرأ js/data/glossary.js + content/datasets/common-mistakes.json ويكتب docs/glossary-review-axes.md/json.
   القاعدة: مفيش IPA مخترع — اللي من غير IPA موثّق مكتوب جنبه «مفيش IPA موثوق». */
const fs = require("fs"), path = require("path");
const D = require("./lib/load-data.js")();
const G = D.GLOSSARY || [];
const CM = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "content", "datasets", "common-mistakes.json"), "utf8"));
const refs = CM.glossary_refs || {};
const cmTypes = (CM.types || []).map((t) => t.id || t.code || t.name);

const rows = G.map((g) => {
  const ipa = String(g.ipa || "").trim();
  const ar = String(g.ar || "").trim();
  const ex = String(g.ex_pitch || g.ex_life || "").trim();
  const am = /british|brit\b|UK English/i.test(String(g.note || "") + " " + String(g.ipa_note || "")) ? "مراجعة" : "أمريكي";
  const mis = Array.isArray(g.mistake_items) ? g.mistake_items.length : 0;
  const linked = Array.isArray(refs[g.id]) ? refs[g.id].length : (Array.isArray(refs[g.en]) ? refs[g.en].length : 0);
  const axes = [
    /[A-Za-z]/.test(String(g.en || "")) ? "ok" : "ناقص",
    ar.length >= 2 ? "ok" : "ناقص",
    ex.length >= 8 ? "ok" : "ناقص",
    ipa ? "IPA موثّق" : "مفيش IPA موثوق",
    am,
    (mis || linked) ? "مغطى (" + Math.max(mis, linked) + ")" : "مش مغطى"
  ];
  return { id: g.id, en: g.en, ar: g.ar, pos: g.pos, ipa: ipa || "مفيش IPA موثوق", say: (typeof g.say === "string" ? g.say : (g.say && g.say.text) || g.pron || ""), ex, axes, mistakes: Math.max(mis, linked) };
});

const count = (i, v) => rows.filter((r) => r.axes[i] === v).length;
const summary = {
  total: rows.length,
  writingOk: count(0, "ok"),
  meaningOk: count(1, "ok"),
  contextOk: count(2, "ok"),
  ipaOk: rows.filter((r) => r.axes[3] === "IPA موثّق").length,
  ipaMissing: rows.filter((r) => r.axes[3] === "مفيش IPA موثوق").length,
  americanOk: count(4, "أمريكي"),
  mistakesCovered: rows.filter((r) => r.axes[5] !== "مش مغطى").length,
  mistakesTypes: cmTypes.length
};

const md = ["# مراجعة المعجم — ١٨٤٧ مصطلح × ٦ محاور", "",
  "المحاور: الكتابة · المعنى العربي في سياق الكورة · المثال الكروي · النطق (IPA) · American English · الأخطاء الشائعة.", "",
  "| المحور | مغطى | من إجمالي |", "|---|---|---|",
  "| الكتابة | " + summary.writingOk + " | " + summary.total + " |",
  "| المعنى العربي | " + summary.meaningOk + " | " + summary.total + " |",
  "| المثال الكروي | " + summary.contextOk + " | " + summary.total + " |",
  "| IPA موثّق | " + summary.ipaOk + " | " + summary.total + " |",
  "| «مفيش IPA موثوق» (مش مخترع) | " + summary.ipaMissing + " | " + summary.total + " |",
  "| American English | " + summary.americanOk + " | " + summary.total + " |",
  "| الأخطاء الشائعة | " + summary.mistakesCovered + " | " + summary.total + " |",
  "",
  "أنواع الأخطاء الشائعة في content/datasets/common-mistakes.json: " + summary.mistakesTypes + " نوع.",
  "",
  "## جدول المصطلحات", "",
  "| المصطلح | العربي | النوع | النطق | American | الأخطاء |", "|---|---|---|---|---|---|",
  ...rows.map((r) => "| " + r.en + " | " + r.ar + " | " + (r.pos || "—") + " | " + r.ipa + " | " + r.axes[4] + " | " + r.axes[5] + " |")];

fs.writeFileSync(path.join(__dirname, "..", "docs", "glossary-review-axes.md"), md.join("\n") + "\n");
fs.writeFileSync(path.join(__dirname, "..", "docs", "glossary-review-axes.json"), JSON.stringify({ summary, rows: rows.map((r) => ({ id: r.id, en: r.en, axes: r.axes, mistakes: r.mistakes })) }, null, 1));
console.log(JSON.stringify(summary));
