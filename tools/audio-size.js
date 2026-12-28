#!/usr/bin/env node
/* قياس حجم الصوت الفعلي + تقدير الحجم عند اكتمال المانيفست.
   node tools/audio-size.js */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

function walk(dir) {
  let bytes = 0, files = 0;
  if (!fs.existsSync(dir)) return { bytes, files };
  fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = walk(p); bytes += r.bytes; files += r.files; }
    else if (/\.mp3$/i.test(e.name)) { bytes += fs.statSync(p).size; files++; }
  });
  return { bytes, files };
}

const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
const man = JSON.parse(fs.readFileSync(D("audio/manifest.json"), "utf8"));
const repo = walk(D("audio"));
const totalBytes = Object.values(gen.files).reduce((a, f) => a + (f.bytes || 0), 0) + Object.values(gen.listening || {}).reduce((a, f) => a + (f.bytes || 0), 0);
const nFiles = Object.keys(gen.files).length + Object.keys(gen.listening || {}).length;
const avg = nFiles ? totalBytes / nFiles : 0;
const total = man.counts.entries + 30; /* ٣٠ ملف مجمّع لدروس الاستماع */
const mb = (b) => (b / 1048576).toFixed(1);

console.log("عدد ملفات الصوت في الريبو: " + repo.files);
console.log("حجم مجلد audio/: " + mb(repo.bytes) + " ميجا");
console.log("متوسط الملف: " + Math.round(avg / 1024) + " كيلو");
console.log("المتولّد: " + nFiles + " ملف من " + man.counts.entries + " نص (+30 مجمّع استماع)");
console.log("تقدير الحجم لو اكتمل كل المانيفست: " + mb(avg * total) + " ميجا (" + total + " ملف)");
console.log("سقف GitHub Pages: ١٠٢٤ ميجا · release الواحد: ١٠٠٠ أصل");
console.log("عدد releases متوقّع للاكتمال: " + Math.ceil(total / 1000));
console.log("الحالة: " + (avg * total > 1024 * 1048576 ? "هيعدّي سقف Pages — لازم نقل جزئي للـrelease بس" : "تحت سقف Pages لحد الآن"));
