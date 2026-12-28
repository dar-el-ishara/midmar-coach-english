/* ترجمة أمثلة الملعب العربية (٢٢٨ مصطلح كانت بلا ترجمة).
   المصدر: content/datasets/pitch-ar-translations.json (مكتوبة بمراجعة كل جملة).
   - المصطلحات اللي ex_pitch بتاعها «apple — تفاحة» (حروف الأبجدية) بتتقسم: الإنجليزي في ex_pitch والعربي في ex_pitch_ar.
   - اللي مش متأكد منه بيتعلّم بـ pitch_ar_review: true عشان يتشاف بعدين.
   المخرجات: docs/pitch-ar-fixes.json + تحديث js/data/glossary.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const gfile = path.join(ROOT, "js", "data", "glossary.js");
const T = JSON.parse(fs.readFileSync(path.join(ROOT, "content", "datasets", "pitch-ar-translations.json"), "utf8"));

const GF = require("./lib/glossfile");
const parsed = GF.read();
const header = parsed.header;
const data = parsed.data;
const aliases = parsed.aliases;

const log = { filled: 0, split: 0, review: [], notFound: [] };
data.forEach((g) => {
  const t = T[g.id];
  if (!t) { if (g.ex_pitch && !g.ex_pitch_ar) log.notFound.push(g.id); return; }
  if (!g.ex_pitch) return;
  const before = { ex_pitch: g.ex_pitch, ex_pitch_ar: g.ex_pitch_ar || "" };
  if (t.split) {
    const parts = String(g.ex_pitch).split("—");
    g.ex_pitch = parts[0].trim();
    log.split++;
  }
  g.ex_pitch_ar = t.ar;
  if (t.review) { g.pitch_ar_review = true; log.review.push(g.id); }
  log.filled++;
  if (!log.detail) log.detail = [];
  log.detail.push({ id: g.id, en: g.ex_pitch, before: before.ex_pitch_ar, after: g.ex_pitch_ar, split: !!t.split, review: !!t.review });
});

GF.write(header, data, aliases);
const summary = { filled: log.filled, split: log.split, review: log.review.length, notFound: log.notFound.length, notFoundIds: log.notFound, reviewIds: log.review };
fs.writeFileSync(path.join(ROOT, "docs", "pitch-ar-fixes.json"), JSON.stringify({ summary, entries: log.detail || [] }, null, 1));
console.log(JSON.stringify(summary, null, 1));
