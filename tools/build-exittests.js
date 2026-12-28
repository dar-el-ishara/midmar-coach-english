#!/usr/bin/env node
/* يبني اختبارات الخروج الستة من المحتوى الحقيقي (مش أسئلة مخترعة).
   كل اختبار: استماع · كلام · قراءة · كتابة · إنجليزي عام · إنجليزي كروي.
   المخرج: js/data/exittests.js  (بيتقرأ من التطبيق في #/exittest/S0 … S5) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const { toAmerican } = require("./americanize-lib");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const ctx = { window: {}, console };
vm.createContext(ctx);
["js/data/curriculum.js", "js/data/glossary.js", "js/data/lessons-pre-a1.js", "js/data/lessons-a1.js", "js/data/lessons-a2.js", "js/data/lessons-b1.js", "js/data/lessons-b2.js"]
  .forEach((f) => { if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f }); });
const W = ctx.window, C = W.CURRICULUM, G = W.GLOSSARY || [], L = W.LESSONS || {};
const order = C.order;
/* بنود النسخة السابقة: ممنوع حذف بند قديم من اختبار (شرط المستخدم في DEPTH-01) */
let prevTESTS = [];
try {
  const pctx = { window: {}, console: { log() {} } };
  vm.createContext(pctx);
  if (fs.existsSync(D("js/data/exittests.js"))) {
    vm.runInContext(fs.readFileSync(D("js/data/exittests.js"), "utf8"), pctx);
    prevTESTS = pctx.window.EXITTESTS || [];
  }
} catch (e) { prevTESTS = []; }
const GENERAL = ["D02", "D03", "D04"];
const isGeneral = (g) => (g.domains || []).length && (g.domains || []).every((d) => GENERAL.indexOf(d) >= 0);

function stageIds(stage) { return order.filter((id) => C.lessonsMeta[id].stage === stage && L[id]); }
function pick(arr, n, seed) { // اختيار حتمي
  const out = [], used = {};
  let x = seed;
  while (out.length < n && out.length < arr.length) {
    x = (x * 1103515245 + 12345) % 2147483647;
    const i = x % arr.length;
    if (!used[i]) { used[i] = 1; out.push(arr[i]); }
  }
  return out;
}
function shuffleOptions(correct, wrongs, seed) {
  const opts = wrongs.slice(0, 3);
  const pos = seed % (opts.length + 1);
  opts.splice(pos, 0, correct);
  return { options: opts, answer: pos };
}

const STOP = new Set(["the", "and", "a", "an", "of", "to", "in", "on", "for", "with", "is", "are", "was", "were", "we", "i", "he", "she", "they", "it", "my", "our", "this", "that", "at", "by", "from", "as", "be", "have", "has", "had", "will", "would", "can", "could", "not", "no", "yes", "but", "or", "so", "if", "then", "than", "there", "their", "you", "your", "one", "two", "three", "four", "five", "about", "every", "each"]);
const norm = (x) => String(x == null ? "" : x).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const TESTS = [];
/* مستوى كل مرحلة ومستويات المعجم: البند لازم يكون في مستوى الاختبار أو أقل.
   العيب اللي اتلقط: S0 (Pre-A1) كان بيسأل عن conditional وfluency (B2). */
const STAGE_RANK = { S0: 0, S1: 1, S2: 1, S3: 2, S4: 3, S5: 4 };
const LEVEL_RANK = { "pre-a1": 0, a1: 1, a2: 2, b1: 3, b2: 4 };
const gRank = (l) => (LEVEL_RANK[String(l || "").toLowerCase()] !== undefined ? LEVEL_RANK[String(l || "").toLowerCase()] : 4);
function atLevel(pool, stage) {
  const max = STAGE_RANK[stage];
  let out = pool.filter((g) => gRank(g.level) <= max);
  if (out.length < 12) out = pool.filter((g) => gRank(g.level) <= max + 1);
  return out;
}
const usedTerms = new Set();
["S0", "S1", "S2", "S3", "S4", "S5"].forEach((stage, si) => {
  const ids = stageIds(stage);
  const lessons = ids.map((id) => L[id]);
  const allSentences = [];
  lessons.forEach((l) => (l.words || []).forEach((w) => { if (w.ex && w.ex.e && w.ex.a) allSentences.push({ e: w.ex.e, a: w.ex.a, en: w.en }); }));

  /* ١ الاستماع: تسمع جملة (صوت المتصفح) وتختار معناها */
  const listenPicks = pick(allSentences, 4, 17 + si * 31);
  /* خيارات كل بند استماع من معاني الجمل الأربع الصوتية نفسها (نفس المجموعة)، مش خليط من المرحلة كلها */
  const listening = listenPicks.map((s, i) => {
    const wrongs = listenPicks.filter((x) => x.a !== s.a).map((x) => x.a).slice(0, 3);
    const o = shuffleOptions(s.a, wrongs, 3 + i + si);
    return { type: "listen", audio: s.e, q: "اسمع الجملة واختار معناها", options: o.options, answer: o.answer, why: s.e + " = " + s.a };
  });

  /* ٢ القراءة: فقرة من جمل حقيقية من نفس المرحلة + ٣ أسئلة */
  const passagePicks = pick(allSentences, 4, 53 + si * 11);
  const passage = passagePicks.map((x) => x.e).join(" ");
  const reading = passagePicks.slice(0, 3).map((s, i) => {
    const wrongs = pick(allSentences.filter((x) => x.a !== s.a), 3, 211 + i * 13 + si).map((x) => x.a);
    const o = shuffleOptions(s.a, wrongs, 1 + i + si);
    return { q: "في الفقرة: «" + s.e + "» — معناها إيه؟", options: o.options, answer: o.answer, why: s.e + " = " + s.a };
  });

  /* ٣ الكتابة: مهمة إنتاج حقيقية من نفس المرحلة + نموذجها + كلمات نفس الدرس */
  const writeLesson = pick(lessons.filter((l) => (l.produce || []).some((p) => p.type === "write" && p.model)), 1, 7 + si)[0] || {};
  const writeTask = writeLesson.produce || [];
  const wTask = writeTask.filter((p) => p.type === "write" && p.model)[0] || { prompt: "Write five sentences about your week.", model: "This week I worked on passing. We trained twice. The team improved. Next week we play a match. I will work on finishing." };
  /* القايمة من نفس الدرس اللي جابت المهمة والنموذج (كانت بتاخد درس تاني فالكلمات مش مطابقة)،
     وبنسيب فيها الكلمات اللي فعلاً موجودة في النموذج عشان التغذية الراجعة تطابق اللي مكتوب. */
  const lessonWords = (writeLesson.words || []).map((x) => x.en);
  const modelLower = String(wTask.model || "").toLowerCase();
  const modelWords = lessonWords.filter((w) => modelLower.indexOf(String(w).toLowerCase()) >= 0);
  /* لو كلمات الدرس مش ظاهرة في النموذج، بناخد كلمات النموذج نفسه عشان التغذية الراجعة تطابقه */
  let writingWords = modelWords;
  if (writingWords.length < 3) {
    const toks = modelLower.match(/[a-z][a-z'-]{2,}/g) || [];
    writingWords = toks.filter((t, i) => !STOP.has(t) && toks.indexOf(t) === i).slice(0, 6);
  }
  const writing = [{ prompt: wTask.prompt, model: wTask.model, words: writingWords }];

  /* ٤ الكلام: مهمة كلام حقيقية + قائمة تحقق */
  const sayTask = (pick(lessons.filter((l) => (l.produce || []).some((p) => p.type === "say")), 1, 23 + si)[0] || {}).produce || [];
  const sTask = sayTask.filter((p) => p.type === "say")[0] || { prompt: "Say five sentences about your team." };
  const speaking = [{ prompt: sTask.prompt, model: sTask.model || "", checklist: [
    "قدرت أبدأ الجملة من غير وقفة طويلة",
    "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
    "الجملة مفهومة لمستمع مش مصري",
    "استخدمت مصطلح كروي واحد على الأقل"
  ] }];

  /* ٥ و٦ إنجليزي عام / كروي: من المعجم الحقيقي */
  const genPool = atLevel(G.filter((g) => isGeneral(g) && g.ar && g.en), stage);
  const footPool = atLevel(G.filter((g) => !isGeneral(g) && g.ar && g.en), stage);
  function mcqFrom(pool, seed, n) {
    const avail = pool.filter((g) => !usedTerms.has(g.id));
    const picks = pick(avail.length >= n + 4 ? avail : pool, n, seed);
    picks.forEach((g) => usedTerms.add(g.id));
    return picks.map((g, i) => {
      const wrongs = pick(pool.filter((x) => x.ar !== g.ar && x.id !== g.id), 3, seed + i * 29).map((x) => x.ar);
      const o = shuffleOptions(g.ar, wrongs, 2 + i + seed);
      return { q: "«" + g.en + "» معناها إيه؟", options: o.options, answer: o.answer, why: g.en + " = " + g.ar };
    });
  }
  const general = mcqFrom(genPool, 31 + si, 4);
  const football = mcqFrom(footPool, 71 + si, 4);

  const stageInfo = C.stages.filter((s) => s.id === stage)[0];
  TESTS.push({
    id: stage, cefr: stageInfo.cefr, title_ar: stageInfo.ar,
    note: "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
    pass: { section: 0.6, total: 0.65 },
    sections: [
      { id: "listening", ar: "الاستماع", hint: "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).", items: listening },
      { id: "speaking", ar: "الكلام", hint: "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.", items: speaking },
      { id: "reading", ar: "القراءة", hint: "اقرا الفقرة الأول، بعدين جاوب.", passage: passage, items: reading },
      { id: "writing", ar: "الكتابة", hint: "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.", items: writing },
      { id: "general", ar: "إنجليزي عام", hint: "مفردات الحياة اليومية.", items: general },
      { id: "football", ar: "إنجليزي كروي", hint: "مصطلحات التدريب والملعب.", items: football }
    ]
  });
});

/* ١) الحفاظ على بنود النسخة السابقة: البند بيرجع لنفس القسم إلا لو هو نفسه فيه عيب محتوى
   (مصطلح أعلى من مستوى الاختبار · تكرار لنفس المصطلح في نفس الاختبار) — دي الحالات اللي اتصلحت. */
/* ٢) بنود قواعد B2 الجديدة: بنية واحدة لكل سؤال، من دروس U4-7 وU5-7 */
const GRAMMAR = { S4: ["U4-7-L01", "U4-7-L02", "U4-7-L03", "U4-7-L04"], S5: ["U5-7-L01", "U5-7-L02", "U5-7-L03", "U5-7-L04"] };
TESTS.forEach((t) => {
  const ids = GRAMMAR[t.id];
  if (!ids) return;
  const items = [];
  ids.forEach((id) => {
    const les = L[id];
    if (!les) return;
    (les.quiz || []).slice(0, 1).forEach((q) => items.push({ q: q.q, options: q.options, answer: q.answer, why: q.why }));
  });
  if (items.length) t.sections.push({ id: "grammar", ar: "قواعد B2", hint: "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.", items: items });
});

const usedInTest = {};
TESTS.forEach((t) => {
  usedInTest[t.id] = new Set();
  (t.sections || []).forEach((s) => (s.items || []).forEach((i) => {
    const m = String(i.q || "").match(/«([^»]+)»/);
    const g = m ? G.filter((x) => String(x.en || "").toLowerCase() === m[1].toLowerCase())[0] : null;
    if (g) usedInTest[t.id].add(g.id);
  }));
});
if (prevTESTS.length) {
  const byEn = {};
  G.forEach((g) => { byEn[String(g.en || "").toLowerCase()] = g; });
  TESTS.forEach((t) => {
    const p = prevTESTS.filter((x) => x.id === t.id)[0];
    if (!p) return;
    const maxRank = STAGE_RANK[t.id];
    const have = new Set();
    const keyOf = (i) => norm(i.q || i.prompt || i.text) + "|" + (i.options || []).map(norm).join("|");
    t.sections.forEach((s) => (s.items || []).forEach((i) => have.add(keyOf(i))));
    (p.sections || []).forEach((ps) => {
      const sec = t.sections.filter((s) => s.id === ps.id)[0];
      (ps.items || []).forEach((it) => {
        const key = keyOf(it);
        if (!key || have.has(key)) return;
        /* بنود المعجم: ارمي البند لو مصطلحه أعلى من مستوى الاختبار أو مكرر */
        if (ps.id === "general" || ps.id === "football") {
          const mm = key.match(/«([^»]+)»/);
          const g = mm ? byEn[mm[1].toLowerCase()] : null;
          if (g && gRank(g.level) > maxRank) return;
          if (g && usedInTest[t.id].has(g.id)) return;
          if (g) usedInTest[t.id].add(g.id);
        }
        if (ps.id === "writing") {
          const hay = (String(it.prompt || "") + " " + String(it.model || "")).toLowerCase();
          let ws = (it.words || []).filter((w) => hay.indexOf(String(w).toLowerCase()) >= 0);
          if (ws.length < 3) {
            const toks = String(it.model || "").toLowerCase().match(/[a-z][a-z'-]{2,}/g) || [];
            ws = toks.filter((t, k) => !STOP.has(t) && toks.indexOf(t) === k).slice(0, 6);
          }
          it.words = ws;
        }
        have.add(key);
        if (sec) { sec.items.push(it); return; }
        /* مفيش قسم بنفس الاسم: بنعمل قسم واحد ثابت، ونعيد استخدامه بدل ما نكرر لاحقة -kept كل بناء */
        const canonId = String(ps.id).replace(/(?:-kept)+$/, "");
        let kept = t.sections.filter((s) => s.id === canonId)[0] || t.sections.filter((s) => s.id === canonId + "-kept")[0];
        if (!kept) {
          kept = { id: canonId + "-kept", ar: (ps.ar || ps.id) + " (بنود محفوظة)", hint: ps.hint || "", items: [] };
          t.sections.push(kept);
        }
        kept.items.push(it);
      });
    });
  });
}

/* ٣) تنظيف نهائي: مفيش ids مكررة ولا لاحقة -kept متكررة، ومفيش سؤال مكرر جوّه نفس الاختبار */
TESTS.forEach((t) => {
  const seenSec = {};
  t.sections = t.sections.map((s) => {
    let id = String(s.id).replace(/(?:-kept)+$/, "-kept");
    if (id === "-kept") id = "kept";
    if (seenSec[id]) {
      /* قسم مكرر: بنضم بنوده للقسم الأول بنفس الid */
      const first = seenSec[id];
      (s.items || []).forEach((it) => {
        const k = norm(it.q || it.prompt) + "|" + (it.options || []).map(norm).join("|");
        if (!(first.items || []).some((x) => norm(x.q || x.prompt) + "|" + (x.options || []).map(norm).join("|") === k)) first.items.push(it);
      });
      return null;
    }
    seenSec[id] = s;
    s.id = id;
    return s;
  }).filter(Boolean);
  /* إزالة أي سؤال متكرر نصًا داخل نفس الاختبار */
  const seenQ = {};
  t.sections.forEach((s) => {
    s.items = (s.items || []).filter((it) => {
      const k = norm(it.q || it.prompt) + "|" + (it.options || []).map(norm).join("|");
      if (!k) return true;
      if (seenQ[k]) return false;
      seenQ[k] = 1;
      return true;
    });
  });
});

fs.writeFileSync(D("js/data/exittests.js"),
  "/* اختبارات الخروج الستة — مولّدة من محتوى الدروس والمعجم */\nwindow.EXITTESTS = " + JSON.stringify(TESTS, null, 1) + ";\n");
const summary = TESTS.map((t) => t.id + ":" + t.sections.reduce((a, s) => a + s.items.length, 0) + " بند");
console.log("exit tests:", TESTS.length, summary.join(" · "));
