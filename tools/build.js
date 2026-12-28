/* بناء بيانات التطبيق من ملفات المحتوى + خريطة المتطلبات المعتمدة */
const fs = require("fs");
const { toAmerican } = require("./americanize-lib");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

function parseCSV(text) {
  text = text.replace(/^\uFEFF/, "");
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const cells = []; let cur = "", q = false;
    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      if (q) { if (ch === '"') { if (line[j + 1] === '"') { cur += '"'; j++; } else q = false; } else cur += ch; }
      else { if (ch === '"') q = true; else if (ch === ",") { cells.push(cur); cur = ""; } else cur += ch; }
    }
    cells.push(cur); rows.push(cells);
  }
  const head = rows.shift();
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] || ""])));
}

const STAGE_INFO = {
  S0: { cefr: "Pre-A1", ar: "التأسيس: أصوات وحروف وأول كلمات", hours: 60, file: "pre-a1" },
  S1: { cefr: "A1.1", ar: "البداية: أعرّف نفسي وأدير أوامر الحصة", hours: 70, file: "a1" },
  S2: { cefr: "A1.2", ar: "الأساس: روتين الحصة ومهارات اللعب", hours: 70, file: "a1" },
  S3: { cefr: "A2", ar: "الانطلاق: ماضي الحصة والمراكز والتخطيط", hours: 90, file: "a2" },
  S4: { cefr: "B1", ar: "الاحتراف الجزئي: التقارير والاجتماعات والتخصص", hours: 110, file: "b1" },
  S5: { cefr: "B2", ar: "الاحتراف: قيادة وتقييم وتحليل وأكاديميات", hours: 120, file: "b2" }
};
const EXIT_TESTS = {
  S0: "اختبار Pre-A1: 40 سؤال استماع وقراءة + 10 أوامر منطوقة",
  S1: "اختبار A1.1: استماع 15 + قراءة 10 + محادثة دقيقتين + كتابة 8 جمل",
  S2: "اختبار A1.2: استماع 20 + قراءة 15 + محادثة 3 دقائق + كتابة 10 جمل",
  S3: "اختبار A2: استماع 25 + قراءة 20 + محادثة 5 دقائق + كتابة 120 كلمة",
  S4: "اختبار B1: استماع 30 + قراءة 25 + محادثة 8 دقائق + كتابة 180 كلمة",
  S5: "اختبار B2: استماع 35 + قراءة 30 + محادثة 10 دقائق + كتابة 250 كلمة + مقابلة توظيف"
};

function buildCurriculum() {
  /* الخريطة المصدر بقت جوّه الريبو (content/datasets/prerequisites.csv) بدل مسار خارجي،
     عشان البناء يشتغل من أي نسخة clone. الملف ده اتولّد من js/data/curriculum.js نفسه
     والبناء طلع مطابق حرفيًا للخريطة اللي كانت موجودة. */
  const csvPath = [D("content/datasets/prerequisites.csv"), "/downloads/prerequisites-12329d4e.csv"].find((p) => fs.existsSync(p));
  if (!csvPath) throw new Error("مفيش ملف الخريطة content/datasets/prerequisites.csv");
  const rows = parseCSV(fs.readFileSync(csvPath, "utf8"));
  const stageOrder = ["S0", "S1", "S2", "S3", "S4", "S5"];
  const stages = stageOrder.map((id) => {
    const rs = rows.filter((r) => r.stage === id);
    return {
      id, cefr: STAGE_INFO[id].cefr, ar: STAGE_INFO[id].ar, title: STAGE_INFO[id].ar,
      lessons: rs.length, hours: STAGE_INFO[id].hours, exitTest: EXIT_TESTS[id],
      goal: rs.length ? `${rs.length} درسًا · ${STAGE_INFO[id].hours} ساعة تقديرية` : ""
    };
  });
  const unitsMap = new Map();
  rows.forEach((r) => {
    if (!unitsMap.has(r.unit)) unitsMap.set(r.unit, { id: r.unit, stage: r.stage, title_ar: r.unit_title_ar, lessons: [] });
    unitsMap.get(r.unit).lessons.push(r.lesson_id);
  });
  const units = [...unitsMap.values()].map((u, i) => ({ ...u, n: i + 1 }));
  const lessonsMeta = {};
  const order = [];
  rows.forEach((r) => {
    order.push(r.lesson_id);
    lessonsMeta[r.lesson_id] = {
      stage: r.stage, cefr: r.cefr, unit: r.unit, domain: r.domain, domain_ar: r.domain_ar,
      title_ar: r.title_ar, focus_en: r.focus_en, new_words: parseInt(r.new_words, 10) || 0,
      requires: r.requires ? r.requires.split(/[·؛,،|]/).map((s) => s.trim()).filter(Boolean) : [],
      unlocks: r.unlocks ? r.unlocks.split(/[·؛,،|]/).map((s) => s.trim()).filter(Boolean) : [],
      mastery_check: r.mastery_check
    };
  });
  const domains = {};
  rows.forEach((r) => { domains[r.domain] = r.domain_ar; });
  const extra = JSON.parse(fs.readFileSync(D("content/datasets/extra-sounds.json"), "utf8"));
  const C = {
    version: "1.0", built: "2026-12-28",
    appName: "MIDMAR FOOTBALL COACH ENGLISH", appNameAr: "إنجليزي المدرب",
    source: "خريطة معتمدة: 328 درسًا في 34 وحدة و6 مراحل (prerequisites.csv)",
    stages, units, lessonsMeta, order, domains,
    dims: [
      { id: "meaning", ar: "فهم المعنى", hint: "تفهم الكلمة من معناها العربي" },
      { id: "word", ar: "اختيار الكلمة الصحيحة", hint: "تختار الكلمة المناسبة للموقف" },
      { id: "sentence", ar: "تكوين الجملة", hint: "ترتّب الكلمات جملة صحيحة" },
      { id: "conversation", ar: "فهم المحادثة", hint: "تفهم الرد المناسب في حوار" },
      { id: "pitch", ar: "استخدام المصطلح في موقف كروي", hint: "تستخدم الكلمة في الملعب" }
    ],
    pronErrors: extra.pronErrors,
    c1Track: {
      title: "مسار C1 (بعد B2)",
      note: "مسار متقدم مخطّط بعد إتمام B2: إدارة اجتماع إنجليزي كامل، إقناع، وتحليل تكتيكي متقدم. لسه مش مكتوب في النسخة دي.",
      lessons: [
        "إدارة اجتماع جهاز فني كامل بالإنجليزي",
        "بناء حجة والرد على اعتراض",
        "تحليل تكتيكي متقدم: pressing triggers / half-spaces",
        "كتابة تحليل أداء بمصادر",
        "المفاوضة في عقد أو ميزانية"
      ]
    }
  };
  writeCurriculum(C);
  return C;
}

function writeCurriculum(C) {
  fs.writeFileSync(D("js/data/curriculum.js"),
    "/* خريطة المنهج — مولّدة من prerequisites.csv (328 درسًا) */\nwindow.CURRICULUM = " + toAmerican(JSON.stringify(C, null, 1)) + ";\n");
}

/* ---- توحيد عدد الكلمات في الخريطة مع المحتوى ----
   التدقيق (META-01 وبنود E-005…E-069): new_words في الخريطة كان بيقول ١٠ والدروس فيها ٨، في ١١٩ من ١٢٠ درس.
   الرقم بقى = عدد كلمات الدرس الفعلي. السجل في docs/new-words-fixes.json. */
function syncNewWords(C, specs) {
  const log = [];
  Object.keys(specs).sort().forEach((id) => {
    const m = C.lessonsMeta[id];
    if (!m) return;
    const n = (specs[id].words || []).length;
    if (m.new_words === n) return;
    log.push({ lesson: id, before: m.new_words, after: n });
    m.new_words = n;
  });
  if (log.length) writeCurriculum(C);
  fs.writeFileSync(D("docs/new-words-fixes.json"), JSON.stringify({ total: log.length, entries: log }, null, 1));
  return log;
}

function loadSpecs() {
  const dir = D("content/lessons");
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".js")).sort()) {
    const mod = require(path.join(dir, f));
    const list = Array.isArray(mod) ? mod : Object.values(mod);
    for (const les of list) {
      if (!les || !les.id) continue;
      out[les.id] = les;
    }
  }
  return out;
}

/* ---- تصحيح الأمثلة والترجمات ----
   باجات مكتشفة في التدقيق: جمل زي «This is a apple» و«This is a shoot» (أداة غلط أو فعل مكان اسم)،
   وترجمة عربية كلمة واحدة لجملة كاملة. الحل هنا وقت البناء: قواعد ثابتة + جدول استثناءات
   في content/fixes/examples-fix.json. السجل الكامل (قبل/بعد) بيتكتب في docs/example-fixes.json. */
const UNCOUNTABLE = new Set(["training","fitness","stretching","technique","tactics","possession","pressure","space","tempo","progress","recovery","rest","intensity","load","movement","offside","quality","speed","strength","skill","assessment","duration","routine","schedule","practice","injury","football"]);
function arFeminine(ar) { const t = String(ar).trim(); return /ة$/.test(t) || /اء$/.test(t); }
function firstPerson(ar) { const t = String(ar).trim(); return /^ي/.test(t) ? "أ" + t.slice(1) : t; }
function normaliseExamples(specs) {
  let overrides = {};
  try { overrides = JSON.parse(fs.readFileSync(D("content/fixes/examples-fix.json"), "utf8")); } catch (e) {}
  const log = [];
  Object.keys(specs).sort().forEach((id) => {
    (specs[id].words || []).forEach((w, wi) => {
      const ex = w.ex || {};
      const e = String(ex.e || "");
      const a = String(ex.a || "");
      const key = w.en;
      const fallback = /^This is /.test(e);
      const truncated = e.split(/\s+/).length >= 3 && !/\s/.test(a.trim());
      if (!fallback && !truncated) return;
      let next = null;
      if (overrides[key]) next = overrides[key];
      else if (fallback) {
        if (w.pos === "فعل") next = { e: "I want to " + w.en + ".", a: "عايز " + firstPerson(w.ar) + "." };
        else if (w.pos === "صفة" || w.pos === "صفة ملكية" || w.pos === "تعبير") next = { e: "It is " + w.en + ".", a: "ده " + w.ar + "." };
        else {
          const unc = UNCOUNTABLE.has(String(w.en).toLowerCase());
          const art = unc ? "" : (/^[aeiou]/i.test(w.en) ? "an " : "a ");
          next = { e: "This is " + art + w.en + ".", a: (arFeminine(w.ar) ? "دي " : "ده ") + w.ar + "." };
        }
      }
      if (!next) return;
      if (next.e === e && next.a === a) return;
      log.push({ lesson: id, wordIndex: wi, en: w.en, before: { e, a }, after: next });
      w.ex = { e: next.e, a: next.a };
    });
  });
  try { fs.writeFileSync(D("docs/example-fixes.json"), JSON.stringify({ total: log.length, entries: log }, null, 0)); } catch (e) {}
  return log;
}

/* ---- توزيع مفاتيح الإجابة في الاختبارات (حتمي ومتوازن) ----
   المشكلة: كل الـ quiz كانت answer: 0، فالمتعلم ينجح بالضغط على أول خيار.
   الحل: ترتيب الخيارات بيتدار بحيث الإجابة الصح تيجي في موضع متوازن،
   بنفس الترتيب في كل بناء (حتمي، مش عشوائي كل تحميل). نصوص الأسئلة والخيارات مش بتتغير. */
function normaliseQuizKeys(specs) {
  const ids = Object.keys(specs).sort();
  const log = [];
  let k = 0;
  ids.forEach((id) => {
    const les = specs[id];
    (les.quiz || []).forEach((q, qi) => {
      if (!Array.isArray(q.options) || typeof q.answer !== "number") return;
      const n = q.options.length;
      if (n < 2) return;
      const target = k % n;              // توزيع متساوي على المواضع
      k++;
      const oldIndex = q.answer;
      if (oldIndex === target) { log.push({ id, qi, n, before: oldIndex, after: target, moved: false }); return; }
      // إزاحة دائرية للخيارات لحد ما الإجابة تيجي في الموضع المستهدف
      const shift = (oldIndex - target + n) % n;
      const opts = q.options.slice(shift).concat(q.options.slice(0, shift));
      q.options = opts;
      q.answer = target;
      log.push({ id, qi, n, before: oldIndex, after: target, moved: true });
    });
  });
  return log;
}

/* ---- نوع الكلمة لكل كلمة (POS) ----
   التدقيق (POS-01 وبنود E-011…E-131): pos كان قالب واحد لكل الدرس — «اسم» لكل كلمات ١٢٠ درس،
   و«فعل» لـ since/for/experience. الجدول في content/fixes/pos-fixes.json بيتطبق على كل الدروس. */
function normalisePos(specs) {
  const fix = JSON.parse(fs.readFileSync(D("content/fixes/pos-fixes.json"), "utf8")).map;
  const key = (s) => String(s || "").trim().toLowerCase();
  const log = [];
  Object.keys(specs).sort().forEach((id) => {
    /* بنطبّق على S2–S5 بس: بنود POS في التدقيق كلها من هناك، ومش بنلمس «فعل أمر» المضبوط في دروس الأوامر. */
    if (!/^U[2-5]-/.test(id)) return;
    (specs[id].words || []).forEach((w, wi) => {
      const want = fix[key(w.en)];
      if (!want || w.pos === want || w.pos === "فعل أمر") return;
      log.push({ lesson: id, wordIndex: wi, en: w.en, before: w.pos, after: want });
      w.pos = want;
    });
  });
  fs.writeFileSync(D("docs/pos-fixes.json"), JSON.stringify({ total: log.length, entries: log }, null, 1));
  return log;
}

/* ---- نماذج الكتابة الطويلة (MODEL-01..04) ومهمة ١٨٠ كلمة (DEPTH-02) ----
   التدقيق لقى النماذج ٦٣/٧٤/٧٩/٧٥ كلمة والمطلوب 150/300/400/400. النصوص في content/models/audit-models.js
   وبتتحقن في مهمة الكتابة بتاعة الدرس وقت البناء، والسجل في docs/long-models-log.json. */
function applyLongModels(specs) {
  let M = {};
  try { M = require(D("content/models/audit-models.js")); } catch (e) { return []; }
  const log = [];
  Object.keys(M).forEach((code) => {
    const m = M[code], les = specs[m.lesson];
    if (!les) { log.push({ code, lesson: m.lesson, status: "no-lesson" }); return; }
    const p = (les.produce || []).find((x) => x.type === "write");
    if (!p) { log.push({ code, lesson: m.lesson, status: "no-write-task" }); return; }
    const before = String(p.model || "");
    const w = (t) => String(t).trim().split(/\s+/).filter(Boolean).length;
    p.model = m.text;
    log.push({ code, lesson: m.lesson, beforeWords: w(before), afterWords: w(m.text), target: m.target, status: "applied" });
  });
  fs.writeFileSync(D("docs/long-models-log.json"), JSON.stringify({ total: log.length, entries: log }, null, 1));
  return log;
}

/* ---- TASK-03 (دروس اللقطات) وTASK-04 (مشروع التخرج): استبدال نص مهمة الكتابة بالمادة المبنية ----
   المطابقة على نص النموذج القديم، والسجل في docs/audit-tasks-log.json. */
function applyAuditTasks(specs) {
  let T = {};
  try { T = require(D("content/models/audit-tasks.js")); } catch (e) { return []; }
  const log = [];
  const all = Object.keys(specs).map((k) => specs[k]);
  const swap = (entry, code) => {
    const les = all.find((l) => (l.produce || []).some((p) => String(p.model || "").includes(entry.match)));
    if (!les) { log.push({ code, status: "no-match" }); return; }
    const p = les.produce.find((x) => String(x.model || "").includes(entry.match));
    const before = String(p.model || "");
    p.model = entry.text;
    if (entry.task) p.prompt = entry.task;
    log.push({ code, lesson: les.id, status: "applied", beforeChars: before.length, afterChars: entry.text.length });
  };
  (T.TASK03 || []).forEach((e) => swap(e, "TASK-03"));
  if (T.TASK04) swap(T.TASK04, "TASK-04");
  fs.writeFileSync(D("docs/audit-tasks-log.json"), JSON.stringify({ total: log.length, entries: log }, null, 1));
  return log;
}

function buildLessons(C, specs) {
  const longModels = applyLongModels(specs);
  const auditTasks = applyAuditTasks(specs);
  const exampleLog = normaliseExamples(specs);
  const posLog = normalisePos(specs);
/* ---- عزل النص الإنجليزي جوه النصوص العربية وقت البناء ----
   جملة إنجليزية جوه فقرة عربية بتترسم RTL فالنقطة والأقواس بتقفز. البناء بيلف كل مقطع إنجليزي في
   <bdi dir="ltr"> جوه البيانات نفسها، فالتطبيق بيستقبلها جاهزة. الدالة نفسها اللي في js/core.js
   (بتتقرا منه، مفيش نسخة تانية). السجل في docs/rtl-build-isolation.json. */
function isolateLessonText(specs) {
  const { isolateLatin } = require("./lib/isolate");
  const log = { lessons: 0, fields: {} };
  const doIt = (key, v) => {
    if (typeof v !== "string" || !v) return v;
    const out = isolateLatin(v);
    if (out !== v) log.fields[key] = (log.fields[key] || 0) + 1;
    return out;
  };
  Object.keys(specs).forEach((id) => {
    const l = specs[id];
    let hit = false;
    const mark = (before, after) => { if (before !== after) hit = true; return after; };
    l.goal = mark(l.goal, doIt("goal", l.goal));
    l.explain = (l.explain || []).map((p) => mark(p, doIt("explain", p)));
    (l.produce || []).forEach((p) => { p.prompt = mark(p.prompt, doIt("produce.prompt", p.prompt)); });
    (l.drills || []).forEach((d) => { d.q = mark(d.q, doIt("drills.q", d.q)); d.options = (d.options || []).map((o) => mark(o, doIt("drills.options", o))); });
    (l.quiz || []).forEach((q) => { q.q = mark(q.q, doIt("quiz.q", q.q)); q.options = (q.options || []).map((o) => mark(o, doIt("quiz.options", o))); });
    if (l.simpler) { l.simpler.intro = mark(l.simpler.intro, doIt("simpler.intro", l.simpler.intro)); l.simpler.bullets = (l.simpler.bullets || []).map((b) => mark(b, doIt("simpler.bullets", b))); }
    if (l.rule) { l.rule.title = mark(l.rule.title, doIt("rule.title", l.rule.title)); l.rule.body = mark(l.rule.body, doIt("rule.body", l.rule.body)); }
    (l.sounds || []).forEach((s) => { s.tip = mark(s.tip, doIt("sounds.tip", s.tip)); });
    l.pronNote = mark(l.pronNote, doIt("pronNote", l.pronNote));
    if (hit) log.lessons++;
  });
  fs.writeFileSync(D("docs/rtl-build-isolation.json"), JSON.stringify(log, null, 1));
  return log;
}

  const quizLog = normaliseQuizKeys(specs);
  const rtlLog = isolateLessonText(specs);
  try { fs.writeFileSync(D("docs/quiz-key-map.json"), JSON.stringify({ total: quizLog.length, moved: quizLog.filter((x) => x.moved).length, entries: quizLog }, null, 0)); } catch (e) {}
  const byFile = {};
  const meta = C.lessonsMeta;
  let unknown = [];
  Object.keys(specs).forEach((id) => {
    if (!meta[id]) { unknown.push(id); return; }
    const f = STAGE_INFO[meta[id].stage].file;
    (byFile[f] = byFile[f] || {})[id] = specs[id];
  });
  const files = { "pre-a1": "lessons-pre-a1.js", a1: "lessons-a1.js", a2: "lessons-a2.js", b1: "lessons-b1.js", b2: "lessons-b2.js" };
  Object.entries(files).forEach(([key, name]) => {
    const data = byFile[key] || {};
    fs.writeFileSync(D("js/data/" + name),
      "/* دروس " + key + " — " + Object.keys(data).length + " درسًا مكتوبًا */\nwindow.LESSONS = Object.assign(window.LESSONS || {}, " + toAmerican(JSON.stringify(data, null, 1)) + ");\n");
  });
  return { count: Object.keys(specs).length - unknown.length, unknown };
}

module.exports = { parseCSV, buildCurriculum, buildLessons, loadSpecs, D, STAGE_INFO, syncNewWords };

if (require.main === module) {
  const C = buildCurriculum();
  const specs = loadSpecs();
  const nw = syncNewWords(C, specs);
  const r = buildLessons(C, specs);
  /* بصمة نسخة جديدة على ملفات JS/CSS عشان الكاش ما يمنعش التحديث */
  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 12);
  const idxPath = D("index.html");
  let idx = fs.readFileSync(idxPath, "utf8").replace(/\?v=\d+/g, "?v=" + stamp);
  fs.writeFileSync(idxPath, idx);
  console.log("curriculum: stages", C.stages.length, "units", C.units.length, "lessons", C.order.length);
  console.log("lessons written:", r.count, r.unknown.length ? "UNKNOWN: " + r.unknown.join(",") : "");
}
