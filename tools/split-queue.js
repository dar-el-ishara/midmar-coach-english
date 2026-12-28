#!/usr/bin/env node
/* تقسيم طابور الصوت لملفات جاهزة للتشغيل عند main.
   node tools/split-queue.js [--size 500] [--out /downloads]
   المخرج:
     queue-p<N>.jsonl        ← الأولويات: المواقف (طبقة ٤) + نطق الطبقة ١
     queue-all-<NN>.jsonl    ← الطابور الكامل (كل الجاهز) مرتب بالطبقة
   كل ملف بنود JSONL بنفس شكل audio/queue.jsonl. */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const getArg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const SIZE = parseInt(getArg("--size", "500"), 10);
const OUT = getArg("--out", "/downloads");

const q = fs.readFileSync(path.join(ROOT, "audio/queue.jsonl"), "utf8")
  .split("\n").map((l) => l.trim()).filter(Boolean).map((l) => JSON.parse(l));

const prio = q.filter((x) => x.tier === 4 || x.tier === 1);

function writeSet(rows, prefix) {
  const made = [];
  for (let i = 0; i < rows.length; i += SIZE) {
    const n = String(Math.floor(i / SIZE) + 1).padStart(prefix === "queue-all" ? 2 : 0, "0");
    const f = path.join(OUT, prefix + "-" + n + ".jsonl");
    fs.writeFileSync(f, rows.slice(i, i + SIZE).map((r) => JSON.stringify(r)).join("\n") + "\n");
    made.push(f + " (" + Math.min(SIZE, rows.length - i) + ")");
  }
  return made;
}

fs.mkdirSync(OUT, { recursive: true });
const a = writeSet(prio, "queue-p");
const b = writeSet(q, "queue-all");
console.log("الأولويات (مواقف + نطق طبقة ١): " + prio.length + " بند");
a.forEach((x) => console.log("  " + x));
console.log("الكامل: " + q.length + " بند");
b.forEach((x) => console.log("  " + x));
