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
  coach: {
    ar: "شرح المدرب", voice: "Charon", lang: "en-US", rate: 0.95,
    note: "جمل الشرح والأمثلة في الدروس",
    instructions: "American English. A friendly football coach explaining something simply to an adult beginner: warm, patient, clear, unhurried. Speak at about 110 words per minute, with a short pause between sentences."
  },
  pitch: {
    /* ٢٨/١٢: محمد قرر إن صوت أوامر الملعب هو نفسه صوت شرح المدرب (Charon) — Orus اتشال */
    ar: "أوامر الملعب", voice: "Charon", lang: "en-US", rate: 1.05,
    note: "أوامر وتطبيق كروي — نبرة أمر",
    instructions: "American English. A coach calling a short command across a football pitch: firm, confident, direct. Speak at about 110 words per minute and leave a clear gap between commands. No shouting, no sing-song."
  },
  player: {
    ar: "لاعب صغير بيكلم المدرب", voice: "Leda", lang: "en-US", rate: 1.0,
    note: "حوارات المواقف من اللاعب",
    instructions: "American English. A young player, about twelve, talking to the coach: youthful, polite, curious, a little eager. Speak at about 110 words per minute."
  },
  pron: {
    ar: "الكلمات والحروف (النطق)", voice: "Erinome", lang: "en-US", rate: 0.85,
    note: "كلمة أو حرف واحد — نطق واضح",
    instructions: "American English. Precise pronunciation model for a beginner: clear and slow, about 110 words per minute. Do not add a vowel at the end of the word and do not swallow the last sound."
  },
  arabic: {
    /* ٢٨/١٢: العربي بسرعة عادية — مش بطيء (قرار محمد) */
    ar: "الشرح بالعربي", voice: "Sadachbia", lang: "ar-EG", rate: 1.0,
    note: "الشرح المصري — بسرعة عادية",
    instructions: "Egyptian Arabic as spoken in Cairo. A friendly coach explaining to an adult beginner: natural, warm, everyday words at a normal everyday speaking pace. Do not slow down."
  }
};

/* مكان الاستضافة: release assets على GitHub (مش الريبو — الصوت مش هيتحط في الريبو) */
const AUDIO_CONFIG_PATH = D("audio/config.json");
const AUDIO_CONFIG = fs.existsSync(AUDIO_CONFIG_PATH)
  ? JSON.parse(fs.readFileSync(AUDIO_CONFIG_PATH, "utf8"))
  : { base: null, release_tag: null };

/* مزوّد الصوت المعتمد — الأصوات الخمسة اللي محمد اعتمدها ٢٨/١٢ */
const PROVIDER = {
  name: "Gemini TTS",
  model: "gemini-tts",
  approved: true,
  approved_at: "2026-12-28",
  approved_by: "محمد علي",
  note: "الصوت مولّد بالذكاء الاصطناعي — مش تسجيل بشري."
};

const TIERS = {
  1: "الأساس: الحروف + كلمات الدروس (نطق)",
  2: "جمل الدروس: أمثلة + تطبيق كروي + أوامر",
  3: "المعجم كامل (نطق ١٨٥٩ مصطلح)",
  4: "المواقف العشرة (حوار كامل بالأدوار)",
  5: "اختبارات الخروج + خيارات التدريبات",
  6: "دروس الاستماع الـ٣٠ (حوار) — بتتجمّع ملف واحد لكل درس"
};

const seen = new Map(); // key → entry
const AR_RE = /[\u0600-\u06FF]/;
function id(text, role) { return crypto.createHash("sha1").update(role + "|" + text).digest("hex").slice(0, 12); }

/* بند واحد بعد الفصل: اللغة بتحدد الدور (عربي → الدور العربي، إنجليزي → دور صاحبه) */
function addOne(text, role, tier, where, hold) {
  const t = String(text || "").trim();
  if (!t || t.length < 2) return;
  const isAr = AR_RE.test(t);
  let r = isAr ? "arabic" : (role === "arabic" ? "coach" : role);
  /* كلمة واحدة مالهاش معنى «أمر ملعب» — تتحول للنطق (قرار main ٢٨/١٢) */
  if (r === "pitch" && !/\s/.test(t)) r = "pron";
  /* جملة مش أمر (سؤال أو جملة اسمية/خبرية) تروح لصوت الشرح مش نبرة الأمر */
  if (r === "pitch" && (/\?$/.test(t) || /^(I|You|He|She|It|We|They|The|My|This|That|There|A|An|His|Her|Our|Your|Its)\b/i.test(t))) r = "coach";
  const key = id(t, r);
  if (seen.has(key)) { seen.get(key).n++; return; }
  const e = { id: key, role: r, tier, text: t, file: "audio/" + r + "/" + key + ".mp3", n: 1, where: where || "" };
  if (hold) e.hold = hold;
  seen.set(key, e);
}

/* سطر مخلوط (إنجليزي + عربي) بيتقسم لبندين عشان كل لغة تاخد صوتها */
/* الوسوم اللي بقت جوه بيانات الدروس (عزل اتجاه النص <bdi>) مالهاش لازمة في الصوت */
function stripTags(t) {
  return String(t || "")
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;[^&]*?&gt;/g, "")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ").trim();
}
function add(text, role, tier, where, hold) {
  const raw = stripTags(text);
  if (!raw) return;
  if (AR_RE.test(raw) && /[A-Za-z]{2,}/.test(raw)) {
    const parts = raw.split(/\s+[—–]\s+|\s*[|=·]\s*/).map((x) => x.trim()).filter(Boolean);
    if (parts.length > 1) { parts.forEach((p) => addOne(p, role, tier, where, hold)); return; }
  }
  addOne(raw, role, tier, where, hold);
}

/* الدروس الـ٣٠ اللي وكيل الاستماع شغال عليها — ممنوع نلمسها أو نولّد صوتها */
const LISTENING = (function () {
  const meta = (W.CURRICULUM && W.CURRICULUM.lessonsMeta) || {};
  return Object.keys(meta).filter((k) => /^الاستماع[:：]/.test(String(meta[k].title_ar || "").trim()));
})();
const HOLD_LISTENING = "listening-30";
const HOLD_GLOSSARY = "glossary";
const isHoldListening = (lid) => LISTENING.indexOf(lid) !== -1;

/* طبقة ١ و٢: الدروس */
Object.keys(L).forEach((lid) => {
  const l = L[lid];
  const hold = null; /* دروس الاستماع اتدمجت — مفيش إيقاف */
  (l.words || []).forEach((w) => {
    add(w.en, "pron", 1, lid, hold);
    if (w.ex && w.ex.e) add(w.ex.e, "coach", 2, lid, hold);
    if (w.pitch) add(w.pitch, "pitch", 2, lid, hold);
  });
  (l.sounds || []).forEach((s) => { if (s.example && s.example.en) add(s.example.en, "pron", 1, lid, hold); });
  (l.rule && l.rule.examples || []).forEach((x) => add(x.e, "coach", 2, lid, hold));
  (l.life && l.life.items || []).forEach((x) => add(x.e, "coach", 2, lid, hold));
  (l.pitchUse && l.pitchUse.items || []).forEach((x) => add(x.e, "pitch", 2, lid, hold));
  (l.produce || []).forEach((p) => { if (p.model) add(p.model, "coach", 2, lid, hold); });
  (l.altExamples || []).forEach((x) => add(x.e, "coach", 2, lid, hold));
  (l.simpler && l.simpler.examples || []).forEach((x) => add(x.e, "coach", 2, lid, hold));
});

/* الشرح بالعربي (دور عربي مستقل) */
Object.keys(L).forEach((lid) => {
  const l = L[lid];
  const hold = null;
  if (l.goal) add(l.goal, "arabic", 2, lid, hold);
  (l.explain || []).forEach((x) => add(x, "arabic", 2, lid, hold));
  if (l.simpler && l.simpler.intro) add(l.simpler.intro, "arabic", 2, lid, hold);
});

/* طبقة ٣: المعجم — من عقد الصوت اللي وكيل المعجم جهّزه (docs/glossary-audio-manifest.json):
   حرف = اسم الحرف + صوته + كلمة المثال · word+example = الكلمة ثم المثال · word = الكلمة بس. */
const GAUDIO = {};
const G_IDS = new Set((G || []).map((g) => String(g.id || "")));
const GAM_PATH = D("docs/glossary-audio-manifest.json");
if (fs.existsSync(GAM_PATH)) {
  const gam = JSON.parse(fs.readFileSync(GAM_PATH, "utf8"));
  (gam.items || []).forEach((it) => {
    if (!it || !it.text) return;
    add(it.text, "pron", 3, "glossary", null);
    if (it.id) GAUDIO[it.id] = it.text;
    /* لو المعجم دمج مدخلين، الـid المسحوب يفضل مربوط بنفس النص (صفر رابط مكسور) */
    if (it.id && !G_IDS.has(String(it.id))) {
      const tw = String(it.text || "").trim().toLowerCase();
      const twin = G.filter((g) => String(g.en || "").trim().toLowerCase() === tw.split(".")[0].trim())[0];
      if (twin && twin.id && twin.id !== it.id) GAUDIO[twin.id] = GAUDIO[twin.id] || it.text;
    }
  });
} else {
  G.forEach((g) => { if (g.en) add(g.en, "pron", 3, "glossary", HOLD_GLOSSARY); });
}

/* طبقة ٤: المواقف — كل متحدث بدور صوتي */
S.forEach((sc) => {
  (sc.dialogue || []).forEach((ln) => {
    const who = String(ln.who || "").toLowerCase();
    const role = /player|لاعب|kid|boy|girl/.test(who) ? "player" : "coach";
    add(ln.en, role, 4, sc.id);
  });
  (sc.phrases || []).forEach((p) => add(p.en, "coach", 4, sc.id));
});

/* طبقة ٦: دروس الاستماع — كل سطر بدور المتكلم، والترتيب في خطة تجميع */
const LISTEN_PLAN = {};
const LDIR = D("content/listening/scripts");
if (fs.existsSync(LDIR)) {
  fs.readdirSync(LDIR).filter((f) => /\.txt$/.test(f)).sort().forEach((f) => {
    const lid = f.replace(/\.txt$/, "");
    const lines = fs.readFileSync(path.join(LDIR, f), "utf8").split("\n").map((x) => x.trim()).filter(Boolean);
    const order = [];
    lines.forEach((ln) => {
      const m = ln.match(/^([A-Za-z][A-Za-z ]{0,20}):\s*(.+)$/);
      const who = m ? m[1] : "";
      const text = m ? m[2] : ln;
      const role = /player|kid|boy|girl/i.test(who) ? "player" : "coach";
      add(text, role, 6, "listen:" + lid, null);
      order.push(id(text.trim(), role));
    });
    if (order.length) LISTEN_PLAN[lid] = order;
  });
}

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

const holdCounts = {};
entries.forEach((e) => { const k = e.hold || "ready"; holdCounts[k] = (holdCounts[k] || 0) + 1; });
const ready = entries.filter((e) => !e.hold);
const manifest = {
  version: "1",
  generated_at: new Date().toISOString(),
  note: "المانيفست ده بيوصف كل نص في التطبيق وملف الصوت بتاعه. الأصوات معتمدة؛ التوليد بيشغله main بأمر tools speak عبر tools/speak-queue.sh.",
  provider: PROVIDER,
  hosting: { mode: "release-assets", base: AUDIO_CONFIG.base, release_tag: AUDIO_CONFIG.release_tag,
    note: "ملفات الصوت بتتحمل من رابط الـrelease؛ لو الملف مش موجود أو الشبكة واقفة، التطبيق بيرجع لصوت المتصفح." },
  roles: ROLES,
  tiers: TIERS,
  counts: { entries: entries.length, byRole, byTier, chars, estimatedBytes: estBytes, byHold: holdCounts, ready: ready.length },
  entries
};
fs.mkdirSync(D("audio"), { recursive: true });

/* خريطة خفيفة للتطبيق: بس الملفات اللي اتولدت فعلًا (فاضية دلوقتي) */
const map = { version: "1", generated: 0, roles: ROLES, base: AUDIO_CONFIG.base || null, gAudio: GAUDIO, listeningDur: {}, files: {} };
/* سجل الاستضافة: كل ملف وأي release tag فيه (GitHub بيسقّف ١٠٠٠ أصل للـrelease الواحد) */
const HOSTING = {};
(function () {
  const hp = D("audio/hosting.tsv");
  if (!fs.existsSync(hp)) return;
  fs.readFileSync(hp, "utf8").split("\n").filter(Boolean).forEach((ln) => {
    const c = ln.split("\t");
    if (c[0] && c[1] && !HOSTING[c[0]]) HOSTING[c[0]] = c[1];   /* أول سطر بيكسب: السجل بيتملى من مصدر الحقيقة */
  });
})();
const REPO_SLUG = "dar-el-ishara/midmar-coach-english";
map.texts = entries.length;
map.chars = chars;
map.estimatedBytes = estBytes;
map.byRole = byRole;
map.byTier = byTier;
/* حماية: لو سجل الملفات المولّدة ضاع والملفات موجودة، البناء يفشل بدل ما يمسح الخريطة */
(function guardAudioState() {
  const genP = D("audio/generated.json");
  const mapP = D("js/data/audio-map.js");
  if (fs.existsSync(genP)) return;
  if (!fs.existsSync(mapP)) return;
  const t = fs.readFileSync(mapP, "utf8");
  const m = t.match(/"generated"\s*:\s*(\d+)/);
  if (m && parseInt(m[1], 10) > 0) {
    throw new Error("audio/generated.json مش موجود لكن الخريطة فيها " + m[1] + " ملف — البناء وقف عشان مايمسحش الصوت. رجّع الملف من git.");
  }
})();

if (fs.existsSync(D("audio/generated.json"))) {
  try {
    const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
    Object.keys(gen.files || {}).forEach((k) => {
      const v = gen.files[k];
      const path = typeof v === "string" ? v : (v && v.file) || null;
      const remote = typeof v === "string" ? null : (v && v.remote) || null;
      /* local = ملف جوّه الريبو (بيتشحن مع GitHub Pages) · remote = أصل الـrelease
         التطبيق بيجرب المحلي الأول، ولو مش موجود يروح للـrelease، ولو الاتنين لأ يرجع لصوت المتصفح. */
      const entry = { };
      if (path) entry.local = path;
      if (remote) entry.remote = remote;
      /* لو الملف على release، سجّل الـtag بتاعه (GitHub بيسقّف ١٠٠٠ أصل للـrelease) */
      if (remote && HOSTING[remote]) entry.tag = HOSTING[remote];
      if (v && v.dur) entry.dur = v.dur;
      map.files[k] = (entry.local || entry.remote) ? entry : path;
    });
    map.generated = Object.keys(map.files).length;
    /* المدة الحقيقية للمجمّعات (بدل تقدير الخطة) */
    Object.keys(gen.listening || {}).forEach((id) => { map.listeningDur[id] = gen.listening[id].dur; });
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
manifest.generated = map.generated;
fs.writeFileSync(D("audio/manifest.json"), JSON.stringify(manifest, null, 1));
fs.writeFileSync(D("js/data/audio-map.js"),
  "/* خريطة الصوت — بتتولد من audio/manifest.json + الملفات المتولدة */\nwindow.AUDIOMAP = " + JSON.stringify(map) + ";\n");

/* طابور التوليد: بنود جاهزة بس، مرتبة بالطبقة ثم الدور */
const queue = ready
  .slice()
  .sort((a, b) => (a.tier - b.tier) || a.role.localeCompare(b.role) || (a.where || "").localeCompare(b.where || ""))
  .map((e) => ({ id: e.id, role: e.role, voice: ROLES[e.role].voice, tier: e.tier, where: e.where, text: e.text, instructions: ROLES[e.role].instructions }));
fs.writeFileSync(D("audio/listening-plan.json"), JSON.stringify(LISTEN_PLAN, null, 1));
fs.writeFileSync(D("audio/queue.jsonl"), queue.map((q) => JSON.stringify(q)).join("\n") + "\n");
/* عينة تجريبية: ٦ بنود من كل صوت */
const pilot = [];
Object.keys(ROLES).forEach((r) => {
  const pool = queue.filter((q) => q.role === r).sort((a, b) => a.text.length - b.text.length);
  if (!pool.length) return;
  [0.05, 0.2, 0.45, 0.65, 0.85, 0.97].forEach((f) => {
    const q = pool[Math.min(pool.length - 1, Math.round(f * (pool.length - 1)))];
    if (q && pilot.indexOf(q) === -1) pilot.push(q);
  });
});
fs.writeFileSync(D("audio/queue-pilot.jsonl"), pilot.map((q) => JSON.stringify(q)).join("\n") + "\n");

console.log("صوت: " + entries.length + " نص · " + (estBytes / 1024 / 1024).toFixed(1) + " ميجا تقديري");
console.log("جاهز للتوليد: " + ready.length + " · موقوف: " + JSON.stringify(holdCounts));
console.log("دروس الاستماع الموقوفة: " + LISTENING.length);
console.log("بالأدوار:", JSON.stringify(byRole));
console.log("بالطبقات:", JSON.stringify(byTier));
