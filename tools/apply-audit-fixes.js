/* تطبيق بنود إصلاح التدقيق على مصادر المحتوى + سجل قبل/بعد لكل بند.
   قراءة: content/fixes/audit-fixes-2026-12-28.json
   كتابة: ملفات المصدر نفسها + docs/audit-fix-log.json + docs/audit-fix-log.md
   البند بيتطبق بس لو نصه موجود مرة واحدة بالظبط. صفر مرات = إما «متحقق: متصلح قبل كده» (لو نص الإصلاح موجود)
   أو notfound (محتاج مراجعة يدوية). أكتر من مرة = ambiguous (مش بيتطبق).
   السكربت idempotent: تشغيله تاني مش بيغيّر حاجة. */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

/* بيقرا كل ملفات content/fixes/audit-fixes-*.json بالترتيب الأبجدي ويدمج بنودها. */
const fixFiles = fs.readdirSync(D("content/fixes")).filter((f) => /^audit-fixes-.*\.json$/.test(f)).sort();
const entries = [];
fixFiles.forEach((f) => {
  const spec = JSON.parse(fs.readFileSync(D("content/fixes/" + f), "utf8"));
  (spec.entries || []).forEach((e) => { e._src = f; entries.push(e); });
});

const results = [];
const cache = new Map();
function read(f) {
  if (!cache.has(f)) cache.set(f, fs.readFileSync(D(f), "utf8"));
  return cache.get(f);
}
function lineOf(text, idx) { return text.slice(0, idx).split("\n").length; }

entries.forEach((e) => {
  const row = { err: e.err, lesson: e.lesson || "", file: e.file, why: e.why || "", status: "", line: 0, find: e.find, replace: e.replace };
  let text;
  try { text = read(e.file); } catch (err) { row.status = "missing-file"; results.push(row); return; }
  if (text.indexOf(e.replace) >= 0) { row.status = "already"; results.push(row); return; }
  const n = text.split(e.find).length - 1;
  if (e.all && n >= 1) {
    const idx = text.indexOf(e.find);
    row.line = lineOf(text, idx);
    cache.set(e.file, text.split(e.find).join(e.replace));
    row.status = "applied-all(" + n + ")";
    results.push(row);
    return;
  }
  if (n === 1) {
    const idx = text.indexOf(e.find);
    row.line = lineOf(text, idx);
    const next = text.slice(0, idx) + e.replace + text.slice(idx + e.find.length);
    cache.set(e.file, next);
    row.status = "applied";
  } else if (n === 0) {
    row.status = text.indexOf(e.replace) >= 0 ? "already" : "notfound";
  } else {
    row.status = "ambiguous(" + n + ")";
  }
  results.push(row);
});

const touched = new Set(results.filter((r) => r.status === "applied").map((r) => r.file));
touched.forEach((f) => fs.writeFileSync(D(f), cache.get(f)));

const summary = {};
results.forEach((r) => { summary[r.status] = (summary[r.status] || 0) + 1; });

const out = { appliedAt: new Date().toISOString(), total: results.length, summary, files: [...touched], entries: results };
fs.writeFileSync(D("docs/audit-fix-log.json"), JSON.stringify(out, null, 1));

const esc = (s) => String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\n/g, " ⏎ ");
const md = ["# سجل تعديلات التدقيق — ٢٨ ديسمبر ٢٠٢٦", "",
  "كل صف: رقم الخطأ في تقرير التدقيق · الدرس · الملف · السطر · قبل · بعد · سبب الإصلاح · الحالة.", "",
  "الحالة: **applied** = اتغيّر فعلًا في الملف · **already** = النص القديم مش موجود ونص الإصلاح موجود (متحقق: متصلح قبل كده) · **notfound** = محتاج مراجعة يدوية · **ambiguous** = النص متكرر أكتر من مرة فمش بيتطبق آليًا.", "",
  "## ملخص", ""];
Object.keys(summary).forEach((k) => md.push("- " + k + ": " + summary[k]));
md.push("", "## البنود", "", "| # | الخطأ | الدرس | الملف | السطر | قبل | بعد | السبب | الحالة |", "|---|---|---|---|---|---|---|---|---|");
results.forEach((r, i) => md.push("| " + (i + 1) + " | " + esc(r.err) + " | " + esc(r.lesson) + " | " + esc(r.file) + " | " + (r.line || "") + " | " + esc(r.find) + " | " + esc(r.replace) + " | " + esc(r.why) + " | " + esc(r.status) + " |"));
fs.writeFileSync(D("docs/audit-fix-log.md"), md.join("\n") + "\n");

console.log(JSON.stringify(summary));
results.filter((r) => r.status !== "applied" && r.status !== "already").forEach((r) => console.log(r.status, r.err, r.file, "::", String(r.find).slice(0, 70)));
console.log("files touched:", touched.size);
