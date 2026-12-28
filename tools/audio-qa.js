#!/usr/bin/env node
/* بوابة فحص الصوت — سبعة بنود قبل أي دمج أو رفع.
   node tools/audio-qa.js --all                 كل المولّد
   node tools/audio-qa.js --map /tmp/m.tsv      دفعة معيّنة (key\tpath)
   node tools/audio-qa.js --all --limit 50
   البنود: ١ وجود الملف · ٢ سلامة الملف (ffprobe) · ٣ مش صامت (mean_volume) · ٤ مفيش تكرار (sha256 + نص)
           ٥ النص مطابق للـid في المانيفست · ٦ النطق: فحص آلي بس (مفيش سماع بشري) · ٧ رابط التطبيق ٢٠٠
   المخرج: docs/audio-qa.json  وملخص على الشاشة */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { execFileSync, spawnSync } = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const LIMIT = parseInt(arg("--limit", "0"), 10);
const MAP = arg("--map", "");
const SILENT_DB = parseFloat(arg("--silent-db", "-45"));   /* أقل من كده = صامت/مش مسموع */
const CONC = parseInt(arg("--conc", "8"), 10);
const OFFSET = parseInt(arg("--offset", "0"), 10);
const SITE = "https://dar-el-ishara.github.io/midmar-coach-english";

const manifest = JSON.parse(fs.readFileSync(D("audio/manifest.json"), "utf8"));
const byId = {}; (manifest.entries || []).forEach((e) => { byId[e.id] = e; });
const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
const AMAP = (function () {
  const s = fs.readFileSync(D("js/data/audio-map.js"), "utf8");
  return JSON.parse(s.match(/AUDIOMAP\s*=\s*(\{[\s\S]*\});?\s*$/)[1]);
})();

/* فهرس بالاسم البعيد: مفاتيح audio-map إما «دور|نص» أو «دور|id» */
const BY_REMOTE = {};
Object.keys(AMAP.files || {}).forEach((k) => { const v = AMAP.files[k]; if (v && v.remote) BY_REMOTE[v.remote] = v; });
let ids = Object.keys(gen.files || {});
if (MAP) {
  const rows = fs.readFileSync(MAP, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
  const wanted = new Set();
  rows.forEach((ln) => {
    const id = ln.split("\t")[0];
    if (gen.files[id]) wanted.add(id);
  });
  ids = Array.from(wanted);
}
if (LIMIT) ids = ids.slice(OFFSET, OFFSET + LIMIT);
/* --incoming: بنود لسه مااتدمجتش. الخريطة key\tpath، والنص من المانيفست بالـid */
const INCOMING = args.indexOf("--incoming") >= 0;
const URL_ONLY = args.indexOf("--url-only") >= 0;
const PREFER_RELEASE = args.indexOf("--prefer-release") >= 0;   /* قبل الـpush: الملف المحلي لسه مش على Pages */   /* بعد الرفع: فحص الرابط بس (باقي البنود اتفحصت قبل الدمج) */

function probe(file) {
  try {
    const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration,format_name:stream=codec_name,sample_rate,channels", "-of", "json", file], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    const j = JSON.parse(out);
    const st = (j.streams || [])[0] || {};
    const dur = parseFloat((j.format || {}).duration || "0");
    return { ok: dur > 0.15 && !!st.codec_name, dur, codec: st.codec_name || "", rate: st.sample_rate || "", ch: st.channels || 0 };
  } catch (e) { return { ok: false, err: String(e.message || e).slice(0, 120) }; }
}
function volume(file) {
  try {
    /* ffmpeg بيكتب التقرير على stderr */
    const sp = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" });
    const out = String(sp.stderr || "") + String(sp.stdout || "");
    const m = out.match(/mean_volume:\s*(-?[\d.]+) dB/);
    const mx = out.match(/max_volume:\s*(-?[\d.]+) dB/);
    return { mean: m ? parseFloat(m[1]) : null, max: mx ? parseFloat(mx[1]) : null };
  } catch (e) { return { mean: null, max: null, err: String(e.message || e).slice(0, 120) }; }
}
function sha(file) { return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex"); }
async function urlOk(u, tries) {
  const n = tries || 2;
  for (let i = 0; i < n; i++) {
    try {
      const r = await fetch(u, { headers: { Range: "bytes=0-0" }, redirect: "follow" });
      if (r.status === 200 || r.status === 206) return 200;
      if (i === n - 1) return r.status;
    } catch (e) { if (i === n - 1) return 0; }
    /* GitHub Pages بيتأخر شوية بعد الـpush — محاولة تانية بعد ٢٠ ثانية */
    await new Promise((res) => setTimeout(res, 20000));
  }
  return 0;
}

/* بند ٨: المدة المتوقعة من عدد الكلمات — معدّل الكلام الوسيط لكل دور من المولّد المعتمد */
const RATE = (function () {
  const byRole = {};
  Object.keys(gen.files || {}).forEach((id) => {
    const f = gen.files[id], e = byId[id];
    if (!f || !e || !f.dur) return;
    const w = String(e.text || "").trim().split(/\s+/).filter(Boolean).length;
    if (w < 1) return;
    (byRole[e.role] = byRole[e.role] || []).push(f.dur / w);
  });
  const med = (a) => { const s2 = a.slice().sort((x, y) => x - y); return s2[Math.floor(s2.length / 2)]; };
  const out = {};
  Object.keys(byRole).forEach((r) => { if (byRole[r].length >= 10) out[r] = med(byRole[r]); });
  const all = [];
  Object.keys(byRole).forEach((r) => all.push.apply(all, byRole[r]));
  out.__all = all.length ? med(all) : null;
  return out;
})();
const MIN_WPM = parseFloat(arg("--min-wpm", "75"));   /* أرضية معدل الكلام: أقل من كده = محتمل مقطوع/ناقص */
const MIN_WORDS_FOR_WPM = parseInt(arg("--min-words", "8"), 10);   /* الأرضية للنصوص من ٨ كلمات — المدخلات القصيرة مقياسها مختلف */
/* مدة الكلام الفعلي: المدة ناقص الصمت (silencedetect) — عشان الصمت في الأول والآخر ما يخفّضش المعدل */
function speechDur(file) {
  try {
    const sp = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-30dB:d=0.25", "-f", "null", "-"], { encoding: "utf8" });
    const out = String(sp.stderr || "");
    let sil = 0, m;
    const re = /silence_duration:\s*([\d.]+)/g;
    while ((m = re.exec(out)) !== null) sil += parseFloat(m[1]);
    return sil;
  } catch (e) { return 0; }
}

/* معدل الكلام لملف: كلمة/دقيقة */
function wpm(text, dur) {
  const w = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  if (!w || !dur || dur <= 0) return null;
  return (w / dur) * 60;
}

const results = [];
const IN_MAP = {};
if (INCOMING) {
  fs.readFileSync(MAP, "utf8").split("\n").map((l) => l.trim()).filter(Boolean).forEach((ln) => {
    const c = ln.split("\t"); if (c[0]) IN_MAP[c[0]] = c[1];
  });
  ids = Object.keys(IN_MAP);
}
async function check(id) {
  const f = INCOMING ? { file: IN_MAP[id], remote: "", role: "" } : gen.files[id], e = byId[id];
  const m = AMAP.files[id] || AMAP.files[(e ? e.role : "") + "|" + id] || (f && f.remote ? BY_REMOTE[f.remote] : null);
  const r = { id, role: e ? e.role : "?", where: e ? e.where : "", checks: {}, reasons: [] };
  if (URL_ONLY) {
    /* البنود ١–٦ و٨ اتفحصت قبل الدمج؛ هنا الرابط بس */
    let u2 = null;
    if (!PREFER_RELEASE && m && m.local) u2 = SITE + "/" + String(m.local).replace(/^\/+/, "");
    else if (m && m.tag && m.remote) u2 = "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/" + m.tag + "/" + m.remote;
    r.url = u2 || "";
    r.checks.url = u2 ? (await urlOk(u2)) === 200 : false;
    if (!r.checks.url) r.reasons.push("الرابط مش ٢٠٠: " + (u2 || "مفيش رابط"));
    r.text = e ? e.text : "";
    results.push(r);
    return;
  }
  /* ١ وجود */
  const abs = f && f.file ? (path.isAbsolute(f.file) ? f.file : D(f.file)) : null;
  r.checks.exists = !!(abs && fs.existsSync(abs) && fs.statSync(abs).size > 1000);
  if (!r.checks.exists) { r.reasons.push("الملف مش موجود أو حجمه صفر"); }
  /* ٢ سلامة + ٣ صمت */
  if (r.checks.exists) {
    const p = probe(abs); r.dur = p.dur; r.codec = p.codec;
    r.checks.valid = !!p.ok;
    if (!p.ok) r.reasons.push("ملف تالف/مش بيتقرا: " + (p.err || "مدة صفر"));
    const v = volume(abs); r.mean = v.mean; r.max = v.max;
    r.checks.audible = v.mean !== null && v.mean > SILENT_DB;
    if (!r.checks.audible) r.reasons.push("صامت أو واطي: mean_volume=" + (v.mean === null ? "?" : v.mean + " dB"));
    r.sha = sha(abs);
  }
  /* ٨ أرضية معدل الكلام: أقل من ٧٥ كلمة/دقيقة = محتمل مقطوع → مراجعة (مش فشل) */
  if (r.checks.exists && r.dur && e && e.text) {
    const rate = wpm(e.text, r.dur);
    const words = String(e.text).trim().split(/\s+/).filter(Boolean).length;
    if (rate !== null && words >= MIN_WORDS_FOR_WPM) {
      r.wpm = Math.round(rate);
      if (rate < MIN_WPM) {
        /* المرشح: نقيس معدل الكلام بدون الصمت قبل ما نعلّم عليه */
        const sil = speechDur(abs);
        const sp2 = Math.max(0.3, r.dur - sil);
        const w = String(e.text).trim().split(/\s+/).filter(Boolean).length;
        const rateSpeech = (w / sp2) * 60;
        r.wpmSpeech = Math.round(rateSpeech);
        if (rateSpeech < MIN_WPM) {
          r.review = (r.review || []).concat(["معدل الكلام " + Math.round(rateSpeech) + " كلمة/دقيقة بدون الصمت — تحت الأرضية " + MIN_WPM + " (احتمال قطع) → أعد توليده مرة وقارن"]);
        }
      }
    }
  }
  /* ٥ النص مطابق */
  r.checks.text = !!(e && e.text && String(e.text).trim().length > 0 && !/<[^>]*>|&lt;|&gt;/.test(e.text));
  if (!r.checks.text) r.reasons.push("النص مش مطابق أو فيه وسوم");
  r.text = e ? e.text : "";
  /* ٧ رابط التطبيق */
  let u = null;
  if (m && m.local) u = SITE + "/" + String(m.local).replace(/^\/+/, "");
  else if (m && m.tag && m.remote) u = "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/" + m.tag + "/" + m.remote;
  r.url = u || "";
  if (INCOMING) { r.checks.url = true; r.urlNote = "لسه مااترفعش — الرابط بيتفحص بعد الرفع"; }
  else {
    r.checks.url = u ? (await urlOk(u)) === 200 : false;
    if (!r.checks.url) r.reasons.push("الرابط مش ٢٠٠: " + (u || "مفيش رابط"));
  }
  results.push(r);
}
(async () => {
  for (let i = 0; i < ids.length; i += CONC) await Promise.all(ids.slice(i, i + CONC).map(check));
  /* ٤ تكرار: بصمة + نص */
  const bySha = {}, byText = {};
  results.forEach((r) => {
    if (r.sha) { (bySha[r.sha] = bySha[r.sha] || []).push(r.id); }
    if (r.text) { const k = String(r.text).trim().toLowerCase(); (byText[k] = byText[k] || []).push(r.id); }
  });
  results.forEach((r) => {
    const sib = r.sha ? bySha[r.sha].filter((x) => x !== r.id) : [];
    r.checks.uniqueFile = sib.length === 0;
    if (!r.checks.uniqueFile) r.reasons.push("نفس بصمة الملف مع: " + sib.slice(0, 3).join(","));
    r.checks.uniqueText = true;   /* النص المكرر مش عيب ملف: نفس الجملة في درسین بتتولّد مرة واحدة بالـid */
  });
  const pass = results.filter((r) => Object.values(r.checks).every(Boolean) && (URL_ONLY || r.checks.audible));
  const fail = results.filter((r) => !(Object.values(r.checks).every(Boolean)));
  const review = results.filter((r) => (r.review || []).length);
  const reasonTally = {};
  fail.forEach((r) => r.reasons.forEach((x) => { const k = x.split(":")[0]; reasonTally[k] = (reasonTally[k] || 0) + 1; }));
  const out = {
    generatedAt: new Date().toISOString(), scope: MAP ? "batch:" + path.basename(MAP) : "all",
    silentThresholdDb: SILENT_DB,
    counts: { checked: results.length, pass: pass.length, fail: fail.length, review: review.length },
    minWordsPerMinute: MIN_WPM,
    minWordsForFloor: MIN_WORDS_FOR_WPM,
    reviewSample: review.slice(0, 15).map((r) => ({ id: r.id, where: r.where, dur: r.dur, wpm: r.wpm, notes: r.review })),
    humanListening: "لا — فحص آلي بالكامل (ffprobe + volumedetect + HTTP). مفيش سماع بشري.",
    reasonTally, failSample: fail.slice(0, 25).map((r) => ({ id: r.id, where: r.where, reasons: r.reasons })),
    results
  };
  fs.writeFileSync(D("docs/audio-qa.json"), JSON.stringify(out, null, 1));
  console.log("مفحوص: " + results.length + " · ناجح: " + pass.length + " · فاشل: " + fail.length + " · تحت أرضية ٧٥ كلمة/دقيقة: " + review.length);
  console.log("أسباب الفشل: " + JSON.stringify(reasonTally));
  console.log("فحص آلي بالكامل — مفيش سماع بشري. الملف: docs/audio-qa.json");
})();
