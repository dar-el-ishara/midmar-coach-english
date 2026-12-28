#!/usr/bin/env node
/* تحويل الصوت المتولّد: WAV من tools speak → mp3 صغير جوه الريبو + audio/generated.json
   الاستخدام: node tools/audio-ingest.js [/tmp/mce-audio-map.jsonl]
   بعدها: node tools/build-audio.js  (بيحدّث js/data/audio-map.js) */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const mapPath = process.argv[2] || "/tmp/mce-audio-map.jsonl";
if (!fs.existsSync(mapPath)) { console.error("مفيش خريطة صوت بالمسار: " + mapPath); process.exit(1); }

const manifest = JSON.parse(fs.readFileSync(D("audio/manifest.json"), "utf8"));
const byId = {};
(manifest.entries || []).forEach((e) => { byId[e.id] = e; });

/* أسماء مسطّحة: role/nnnn → id (عشان main يسمّي الملفات بأرقام ثابتة) */
const byNum = {};
const nameFiles = fs.readdirSync(D("audio")).filter((f) => /^naming-.*\.tsv$/.test(f));
nameFiles.forEach((f) => {
  fs.readFileSync(D("audio/" + f), "utf8").split("\n").slice(1).forEach((ln) => {
    const c = ln.split("\t");
    if (c.length < 5) return;
    byNum[c[2] + "/" + c[0]] = c[4];
    if (c[1]) byNum[c[1]] = c[4];
  });
});
function resolveId(key) {
  const k = String(key || "").trim();
  if (byId[k]) return k;
  if (byNum[k]) return byNum[k];
  const m = k.match(/^([a-z]+)\/(\d+)$/);
  if (m) return byNum[m[1] + "/" + String(parseInt(m[2], 10)).padStart(4, "0")] || null;
  return null;
}

const genPath = D("audio/generated.json");
let files = {};
if (fs.existsSync(genPath)) {
  try { files = (JSON.parse(fs.readFileSync(genPath, "utf8")).files) || {}; } catch (e) { files = {}; }
}

let ok = 0, skip = 0, fail = 0, bytes = 0, seconds = 0;
const listening = {};
const rows = fs.readFileSync(mapPath, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
rows.forEach((line) => {
  const [key, src] = line.split("\t");
  const id = resolveId(key);
  const e = id ? byId[id] : null;
  if (!e) { console.error("بند مش في المانيفست: " + key); fail++; return; }
  if (!src || !fs.existsSync(src)) { console.error("الملف مش موجود: " + (src || "—") + " (" + id + ")"); fail++; return; }
  const outRel = "audio/" + e.role + "/" + id + ".mp3";
  const outAbs = D(outRel);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  try {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "24000", "-b:a", "32k", outAbs], { stdio: "pipe" });
    const d = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", outAbs]).toString().trim()) || 0;
    const size = fs.statSync(outAbs).size;
    files[id] = {
      file: outRel,
      remote: "mce-" + e.role + "-" + id + ".mp3",
      dur: Math.round(d * 100) / 100,
      bytes: size,
      voice: (manifest.roles[e.role] || {}).voice || null
    };
    ok++; bytes += size; seconds += d;
  } catch (err) {
    console.error("فشل التحويل: " + id + " — " + String(err.message).split("\n")[0]);
    fail++;
  }
});

/* تجميع دروس الاستماع: كل سطر اتولّد لوحده (بصوت متكلمه)، وبيتلزق في ملف واحد لكل درس */
let lxDone = 0, lxSkip = 0;
const planPath = D("audio/listening-plan.json");
if (fs.existsSync(planPath)) {
  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
  Object.keys(plan).forEach((lid) => {
    const ids = plan[lid];
    const have = ids.every((i) => files[i] && fs.existsSync(D(files[i].file)));
    if (!have) { lxSkip++; return; }
    const listFile = "/tmp/mce-concat-" + lid + ".txt";
    fs.writeFileSync(listFile, ids.map((i) => "file '" + D(files[i].file) + "'").join("\n") + "\n");
    const outRel = "audio/listening/" + lid + ".mp3";
    const outAbs = D(outRel);
    fs.mkdirSync(path.dirname(outAbs), { recursive: true });
    try {
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile, "-ac", "1", "-ar", "24000", "-b:a", "32k", outAbs], { stdio: "pipe" });
      const d = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", outAbs]).toString().trim()) || 0;
      listening[lid] = { file: outRel, dur: Math.round(d * 100) / 100, bytes: fs.statSync(outAbs).size };
      lxDone++;
    } catch (e) {
      console.error("فشل تجميع درس الاستماع " + lid + ": " + String(e.message).split("\n")[0]);
      lxSkip++;
    }
  });
}

const total = Object.keys(files).length;
fs.writeFileSync(genPath, JSON.stringify({
  updated_at: new Date().toISOString(),
  provider: manifest.provider,
  note: "الصوت مولّد بالذكاء الاصطناعي (Gemini TTS) — مش تسجيل بشري.",
  count: total,
  bytes: Object.values(files).reduce((a, f) => a + (f.bytes || 0), 0),
  listening,
  files
}, null, 1));

console.log("اتحوّل: " + ok + " · فشل: " + fail + " · إجمالي المولّد: " + total + " من " + (manifest.counts || {}).entries);
console.log("حجم المولّد: " + (Object.values(files).reduce((a, f) => a + (f.bytes || 0), 0) / 1048576).toFixed(2) + " ميجا · مدة: " + (seconds / 60).toFixed(1) + " دقيقة");
console.log("دروس استماع اتجمّعت: " + lxDone + " · ناقصة: " + lxSkip);
console.log("الخطوة الجاية: node tools/build-audio.js");
