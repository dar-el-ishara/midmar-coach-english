/* بناء بيانات الاستماع من نصوص مكتوبة + بيانات التدريبات.
   المصدر: content/listening/scripts/<ID>.txt  +  content/listening/meta/*.json
   المخرج: js/data/listening.js (بيقراه التطبيق) + content/listening/manifest.json (عقد توليد الصوت للبنّاء)
   القاعدة: مفيش ملف صوت بيتولّد هنا. البنّاء هو اللي بيولّد audio/listening/<ID>.mp3 من نفس النص. */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const SCRIPT_DIR = D("content/listening/scripts");
const META_DIR = D("content/listening/meta");
const LEVELS = { U0: "Pre-A1", U1: "A1.1", U2: "A1.2", U3: "A2", U4: "B1", U5: "B2" };
const DISPLAY = {
  COACH: "Coach", PLAYER: "Player", ASSISTANT: "Assistant", FRIEND: "Friend", HOST: "Host", GUEST: "Guest",
  PARENT: "Parent", COMMENTATOR: "Commentator", LECTURER: "Lecturer", STUDENT: "Student",
  INTERVIEWER: "Interviewer", CANDIDATE: "Candidate", DIRECTOR: "Director", MANAGER: "Manager",
  CHAIR: "Chair", FITNESS: "Fitness coach", ANALYST: "Analyst", COHOST: "Co-host",
  GKCOACH: "GK coach", SPEAKER: "Speaker", AUDIENCE: "Audience"
};
const DIMS = ["gist", "detail", "number", "intent"];
const TYPES = ["mcq", "tf", "gap", "order"];

function readMeta() {
  const out = [];
  fs.readdirSync(META_DIR).filter((f) => f.endsWith(".json")).sort().forEach((f) => {
    const arr = JSON.parse(fs.readFileSync(path.join(META_DIR, f), "utf8"));
    arr.forEach((x) => out.push(Object.assign({ _file: f }, x)));
  });
  return out;
}
function parseScript(id) {
  const p = path.join(SCRIPT_DIR, id + ".txt");
  if (!fs.existsSync(p)) return null;
  const raw = fs.readFileSync(p, "utf8").replace(/\r/g, "").split("\n");
  const lines = [];
  const errors = [];
  raw.forEach((ln, i) => {
    if (!ln.trim()) return;
    const m = ln.match(/^([A-Z][A-Z0-9 _-]*):\s*(.+)$/);
    if (!m) { errors.push(id + " سطر " + (i + 1) + " من غير اسم متكلم"); return; }
    lines.push({ sp: m[1], spName: DISPLAY[m[1]] || m[1], t: m[2].trim() });
  });
  return { lines, errors };
}
function words(s) { return String(s).trim().split(/\s+/).filter(Boolean).length; }

function build() {
  const metas = readMeta();
  const errors = [], warnings = [];
  const out = {}, manifest = [], stats = { lessons: 0, totalWords: 0, totalSec: 0, exercises: 0, types: {}, dims: {} };
  const seen = {};
  metas.forEach((m) => {
    const id = m.id;
    if (!id) { errors.push(m._file + ": بند من غير id"); return; }
    if (seen[id]) errors.push(id + ": مكرر في " + m._file + " و " + seen[id]);
    seen[id] = m._file;
    const level = LEVELS[String(id).slice(0, 2)];
    if (!level) errors.push(id + ": كود درس مش معروف");
    const sc = parseScript(id);
    if (!sc) { errors.push(id + ": مفيش ملف نص في content/listening/scripts/"); return; }
    sc.errors.forEach((e) => errors.push(e));
    const spoken = sc.lines.reduce((n, l) => n + words(l.t), 0);
    if (spoken < 25) warnings.push(id + ": النص قصير جدًا (" + spoken + " كلمة)");
    const wpm = m.wpm || 140;
    const durationSec = Math.round((spoken / wpm) * 60);
    const speakers = [];
    sc.lines.forEach((l) => { if (!speakers.some((s) => s.label === l.sp)) speakers.push({ label: l.sp, display: l.spName }); });
    if (!m.goalAr || !m.gistAr) errors.push(id + ": ناقص goalAr أو gistAr");
    const ex = m.exercises || [];
    if (ex.length < 4) errors.push(id + ": تدريبات أقل من ٤");
    const dims = {};
    ex.forEach((e, i) => {
      if (TYPES.indexOf(e.type) < 0) errors.push(id + " تدريب " + i + ": نوع مش معروف " + e.type);
      if (DIMS.indexOf(e.dim) < 0) errors.push(id + " تدريب " + i + ": بُعد مش معروف " + e.dim);
      dims[e.dim] = (dims[e.dim] || 0) + 1;
      stats.types[e.type] = (stats.types[e.type] || 0) + 1;
      stats.dims[e.dim] = (stats.dims[e.dim] || 0) + 1;
      if (e.type === "mcq" || e.type === "tf") {
        if (!Array.isArray(e.options) || e.options.length < 2) errors.push(id + " تدريب " + i + ": خيارات ناقصة");
        else {
          if (new Set(e.options.map((x) => String(x).trim())).size !== e.options.length) errors.push(id + " تدريب " + i + ": خيارات مكررة");
          if (typeof e.answer !== "number" || e.answer < 0 || e.answer >= e.options.length) errors.push(id + " تدريب " + i + ": answer خارج الخيارات");
        }
      }
      if (e.type === "gap" && !e.answer) errors.push(id + " تدريب " + i + ": gap من غير answer");
      if (e.type === "order") {
        if (!Array.isArray(e.words) || e.words.length < 2) errors.push(id + " تدريب " + i + ": order من غير كلمات");
        if (!e.answer) errors.push(id + " تدريب " + i + ": order من غير answer");
      }
      if (!e.why) warnings.push(id + " تدريب " + i + ": من غير تفسير why");
    });
    DIMS.forEach((d) => { if (!dims[d]) errors.push(id + ": ناقص بُعد " + d); });
    if (ex.every((e) => e.type === "mcq" || e.type === "tf")) errors.push(id + ": كله اختيار من متعدد — لازم نوع تاني");
    const off = m.offline || {};
    if (!off.note || !Array.isArray(off.steps) || off.steps.length < 2) errors.push(id + ": بديل الأوفلاين ناقص");
    const transcript = sc.lines.map((l) => l.spName + ": " + l.t).join("\n");
    out[id] = {
      id, level, kind: m.kind || "", wpm, wordCount: spoken, durationSec,
      audioFile: "audio/listening/" + id + ".mp3",
      scriptFile: "content/listening/scripts/" + id + ".txt",
      speakers, lines: sc.lines, transcript,
      goalAr: m.goalAr, gistAr: m.gistAr, voiceBrief: m.voiceBrief || "",
      exercises: ex.map((e) => {
        const o = { type: e.type, dim: e.dim, q: e.q };
        if (e.options) o.options = e.options;
        if (typeof e.answer === "number") o.answer = e.answer;
        if (e.answer && typeof e.answer === "string") o.answerText = e.answer;
        if (e.words) o.words = e.words;
        if (e.ar) o.ar = e.ar;
        o.why = e.why || "";
        return o;
      }),
      offline: { note: off.note, steps: off.steps }
    };
    manifest.push({
      id, level, kind: m.kind || "", scriptFile: out[id].scriptFile, audioFile: out[id].audioFile,
      speakers: speakers.map((s) => s.display), wpm, wordCount: spoken, durationSec,
      rateNote: "سرعة " + wpm + " كلمة/دقيقة. المدة المسموحة ±١٥٪ (" + Math.round(durationSec * 0.85) + "–" + Math.round(durationSec * 1.15) + " ثانية).",
      voiceBrief: m.voiceBrief || ""
    });
    stats.lessons++; stats.totalWords += spoken; stats.totalSec += durationSec; stats.exercises += ex.length;
  });
  /* لازم يكونوا ٣٠ درس الاستماع بالظبط */
  const EXPECTED = ["U0-2-L09","U0-3-L07","U0-4-L09","U1-1-L09","U1-3-L09","U1-4-L09","U1-5-L06","U2-1-L08","U2-2-L08","U2-3-L08","U2-4-L07","U2-5-L05","U3-1-L08","U3-2-L08","U3-3-L08","U3-4-L08","U3-5-L07","U3-6-L04","U4-1-L09","U4-2-L08","U4-3-L08","U4-4-L06","U4-5-L08","U4-6-L04","U5-1-L07","U5-2-L07","U5-3-L07","U5-4-L07","U5-5-L06","U5-6-L04"];
  EXPECTED.forEach((id) => { if (!out[id]) errors.push(id + ": درس استماع من غير بيانات"); });
  Object.keys(out).forEach((id) => { if (EXPECTED.indexOf(id) < 0) warnings.push(id + ": مش في قائمة الـ٣٠"); });
  return { out, manifest, stats, errors, warnings };
}

function beforeState() {
  const { loadSpecs } = require("./build.js");
  const specs = loadSpecs();
  const ids = Object.keys(specs).filter((id) => /^Listening/.test(String(specs[id].titleEn || "")));
  const rows = {};
  ids.forEach((id) => {
    const s = specs[id], texts = [];
    (s.explain || []).forEach((t) => texts.push(t));
    (s.words || []).forEach((w) => { texts.push(w.en || ""); texts.push((w.ex && w.ex.e) || ""); });
    ((s.life && s.life.items) || []).forEach((x) => texts.push(x.e));
    ((s.pitchUse && s.pitchUse.items) || []).forEach((x) => texts.push(x.e));
    (s.quiz || []).forEach((q) => texts.push(q.q + " " + (q.options || []).join(" ")));
    const en = texts.join(" ").split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
    const longest = texts.map((t) => String(t).split(/\s+/).filter((x) => /[A-Za-z]/.test(x)).length).reduce((a, b) => Math.max(a, b), 0);
    rows[id] = {
      titleEn: s.titleEn, minutes: s.minutes || 0,
      audioFiles: 0, audioSec: 0, transcriptWords: 0,
      listeningExercises: (s.drills || []).filter((d) => d.type === "listen").length,
      englishWordsInLesson: en, longestEnglishRun: longest
    };
  });
  return rows;
}

if (require.main === module) {
  const r = build();
  const before = beforeState();
  const log = { generated: new Date().toISOString().slice(0, 10), lessons: [] };
  Object.keys(r.out).sort().forEach((id) => {
    const a = r.out[id], b = before[id] || {};
    log.lessons.push({
      id, level: a.level,
      before: b,
      after: { scriptWords: a.wordCount, durationSec: a.durationSec, exercises: a.exercises.length, audioFile: a.audioFile, transcriptHiddenUntilAnswered: true }
    });
  });
  fs.writeFileSync(D("js/data/listening.js"),
    "/* بيانات دروس الاستماع — مولّدة من content/listening/ (٣٠ درسًا). مفيش صوت هنا: الصوت بيتولّد من نفس النصوص. */\nwindow.LISTENING = " +
    JSON.stringify(r.out, null, 1) + ";\n");
  fs.writeFileSync(D("content/listening/manifest.json"), JSON.stringify({
    version: "1.0", generated: new Date().toISOString().slice(0, 10),
    note: "كل مقطع هنا نص مكتوب للتطبيق بيتولّد صوت آلي (TTS) وقت البناء. مفيش تسجيل بشري ومفيش ادعاء بيه. البنّاء يولّد الملفات في نفس المسارات ويكاشها في sw.js.",
    voicePolicy: "أصوات ثابتة وقت البناء (مش صوت المتصفح): صوت أمريكي هادي واضح، صوت مختلف لكل متكلم، ونفس العائلة الصوتية في كل دروس المرحلة. السرعة من rateNote.",
    lessons: r.manifest
  }, null, 1) + "\n");
  fs.writeFileSync(D("docs/listening-before-after.json"), JSON.stringify(log, null, 1) + "\n");
  fs.writeFileSync(D("docs/listening-stats.json"), JSON.stringify(Object.assign({}, r.stats, {
    errors: r.errors.length, warnings: r.warnings.length
  }), null, 1) + "\n");
  console.log("lessons:", r.stats.lessons, "words:", r.stats.totalWords, "sec:", r.stats.totalSec, "exercises:", r.stats.exercises);
  console.log("types:", JSON.stringify(r.stats.types), "dims:", JSON.stringify(r.stats.dims));
  if (r.warnings.length) console.log("WARN:", r.warnings.join("\n"));
  if (r.errors.length) { console.log("ERRORS:\n" + r.errors.join("\n")); process.exit(1); }
}
module.exports = { build, beforeState };
