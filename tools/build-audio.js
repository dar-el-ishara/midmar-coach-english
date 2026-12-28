#!/usr/bin/env node
/* خط أنابيب الصوت — بيبني مانيفست الصوت من المحتوى الحقيقي.
   مش بيولّد صوت. بيجهّز: كل نص إنجليزي/عربي → دور (role) + طبقة (tier) + اسم ملف ثابت.
   المخرج:
     audio/manifest.json   ← المانيفست الكامل (الأدوار + الأصوات المعتمدة + كل بند)
     js/data/audio-map.js  ← خريطة خفيفة يستخدمها التطبيق (بتتولد من المانيفست)
   التوليد نفسه بيتشغل بأمر --generate بعد ما الأصوات تتعتمد. */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const ctx = { window: {}, console };
vm.createContext(ctx);
["js/data/curriculum.js", "js/data/glossary.js", "js/data/scenarios.js", "js/data/exittests.js",
 "js/data/lessons-pre-a1.js", "js/data/lessons-a1.js", "js/data/lessons-a2.js", "js/data/lessons-b1.js", "js/data/lessons-b2.js"]
  .forEach((f) => { if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f }); });
const W = ctx.window, L = W.LESSONS || {}, G = W.GLOSSARY || [], S = W.SCENARIOS || [], T = W.EXITTESTS || [];

/* الأدوار: كل دور له صوت مستقل. */
const ROLES = {
  coach:   { ar: "شرح المدرب", voice: null, lang: "en-US", rate: 0.95, note: "جمل الشرح والأمثلة في الدروس" },
  pitch:   { ar: "أوامر الملعب", voice: null, lang: "en-US", rate: 1.05, note: "أوامر وتطبيق كروي — نبرة أمر" },
  player:  { ar: "لاعب صغير بيكلم المدرب", voice: null, lang: "en-US", rate: 1.0, note: "حوارات المواقف من اللاعب" },
  pron:    { ar: "الكلمات والحروف (النطق)", voice: null, lang: "en-US", rate: 0.85, note: "كلمة أو حرف واحد — نطق واضح" },
  arabic:  { ar: "الشرح بالعربي", voice: null, lang: "ar-EG", rate: 0.95, note: "الشرح المصري" }
};

const TIERS = {
  1: "الأساس: الحروف + كلمات الدروس (نطق)",
  2: "جمل الدروس: أمثلة + تطبيق كروي + أوامر",
  3: "المعجم كامل (نطق ١٨٥٩ مصطلح)",
  4: "المواقف العشرة (حوار كامل بالأدوار)",
  5: "اختبارات الخروج + خيارات التدريبات"
};

const seen = new Map(); // key → entry
function id(text, role) { return crypto.createHash("sha1").update(role + "|" + text).digest("hex").slice(0, 12); }
function add(text, role, tier, where) {
  const t = String(text || "").trim();
  if (!t) return;
  if (t.length < 2) return;
  const key = id(t, role);
  if (seen.has(key)) { seen.get(key).n++; return; }
  seen.set(key, { id: key, role, tier, text: t, file: "audio/" + role + "/" + key + ".mp3", n: 1, where: where || "" });
}

/* طبقة ١ و٢: الدروس */
Object.keys(L).forEach((lid) => {
  const l = L[lid];
  (l.words || []).forEach((w) => {
    add(w.en, "pron", 1, lid);
    if (w.ex && w.ex.e) add(w.ex.e, "coach", 2, lid);
    if (w.pitch) add(w.pitch, "pitch", 2, lid);
  });
  (l.sounds || []).forEach((s) => { if (s.example && s.example.en) add(s.example.en, "pron", 1, lid); });
  (l.rule && l.rule.examples || []).forEach((x) => add(x.e, "coach", 2, lid));
  (l.life && l.life.items || []).forEach((x) => add(x.e, "coach", 2, lid));
  (l.pitchUse && l.pitchUse.items || []).forEach((x) => add(x.e, "pitch", 2, lid));
  (l.produce || []).forEach((p) => { if (p.model) add(p.model, "coach", 2, lid); });
  (l.altExamples || []).forEach((x) => add(x.e, "coach", 2, lid));
  (l.simpler && l.simpler.examples || []).forEach((x) => add(x.e, "coach", 2, lid));
});

/* الشرح بالعربي (دور عربي مستقل) */
Object.keys(L).forEach((lid) => {
  const l = L[lid];
  if (l.goal) add(l.goal, "arabic", 2, lid);
  (l.explain || []).forEach((x) => add(x, "arabic", 2, lid));
  if (l.simpler && l.simpler.intro) add(l.simpler.intro, "arabic", 2, lid);
});

/* طبقة ٣: المعجم */
G.forEach((g) => { if (g.en) add(g.en, "pron", 3, "glossary"); });

/* طبقة ٤: المواقف — كل متحدث بدور صوتي */
S.forEach((sc) => {
  (sc.dialogue || []).forEach((ln) => {
    const who = String(ln.who || "").toLowerCase();
    const role = /player|لاعب|kid|boy|girl/.test(who) ? "player" : "coach";
    add(ln.en, role, 4, sc.id);
  });
  (sc.phrases || []).forEach((p) => add(p.en, "coach", 4, sc.id));
});

/* طبقة ٥: اختبارات الخروج */
T.forEach((t) => {
  (t.sections || []).forEach((sec) => {
    (sec.items || []).forEach((it) => {
      if (it.audio) add(it.audio, "coach", 5, t.id);
      if (it.prompt && /[a-z]/i.test(it.prompt) && sec.id === "speaking") add(it.prompt, "coach", 5, t.id);
    });
  });
});

const entries = Array.from(seen.values());
const byRole = {}, byTier = {};
entries.forEach((e) => {
  byRole[e.role] = (byRole[e.role] || 0) + 1;
  byTier[e.tier] = (byTier[e.tier] || 0) + 1;
});
const chars = entries.reduce((a, e) => a + e.text.length, 0);
/* تقدير الحجم: ~ ٦٠٠ بايت لكل حرف في mp3 أحادي ٤٨kbps (تقدير محافظ) */
const estBytes = Math.round(chars * 600);

const manifest = {
  version: "1",
  generated_at: new Date().toISOString(),
  note: "المانيفست ده بيوصف كل نص في التطبيق وملف الصوت بتاعه. التوليد لسه ما اشتغلش — الملفات بتتولد بعد اعتماد الأصوات.",
  provider: { name: null, model: null, approved: false, approved_at: null },
  roles: ROLES,
  tiers: TIERS,
  counts: { entries: entries.length, byRole, byTier, chars, estimatedBytes: estBytes },
  generated: 0,
  entries
};
fs.mkdirSync(D("audio"), { recursive: true });
fs.writeFileSync(D("audio/manifest.json"), JSON.stringify(manifest, null, 1));

/* خريطة خفيفة للتطبيق: بس الملفات اللي اتولدت فعلًا (فاضية دلوقتي) */
const map = { version: "1", generated: 0, roles: ROLES, files: {} };
if (fs.existsSync(D("audio/generated.json"))) {
  try {
    const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
    Object.keys(gen.files || {}).forEach((k) => { map.files[k] = gen.files[k]; });
    map.generated = Object.keys(map.files).length;
  } catch (e) {}
}
/* الخريطة اللي التطبيق بيقراها: مفتاحها "role|text" عشان البحث يبقى فوري */
const byText = {};
entries.forEach((e) => {
  const f = (map.files[e.id] || map.files[e.role + "|" + e.text]);
  if (f) byText[e.role + "|" + e.text] = f;
});
map.files = byText;
map.generated = Object.keys(byText).length;
fs.writeFileSync(D("js/data/audio-map.js"),
  "/* خريطة الصوت — بتتولد من audio/manifest.json + الملفات المتولدة */\nwindow.AUDIOMAP = " + JSON.stringify(map) + ";\n");

console.log("صوت: " + entries.length + " نص · " + (estBytes / 1024 / 1024).toFixed(1) + " ميجا تقديري");
console.log("بالأدوار:", JSON.stringify(byRole));
console.log("بالطبقات:", JSON.stringify(byTier));
