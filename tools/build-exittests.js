#!/usr/bin/env node
/* يبني اختبارات الخروج الستة من المحتوى الحقيقي (مش أسئلة مخترعة).
   كل اختبار: استماع · كلام · قراءة · كتابة · إنجليزي عام · إنجليزي كروي.
   المخرج: js/data/exittests.js  (بيتقرأ من التطبيق في #/exittest/S0 … S5)

   قواعد البناء (اتظبطت ٢٨/١٢ بعد التدقيق):
   - كل بند من مستوى الاختبار أو أقل: مفيش مصطلح B2 في اختبار Pre-A1.
   - مفيش مصطلح متكرر بين اختبارين.
   - الاستماع والقراءة من جمل حقيقية كاملة (٤ كلمات + فعل)، مش تسميات أقسام أو قطع ناقصة.
   - فقرة القراءة من درس واحد (موضوع واحد)، وخيارات الغلط من معاني جمل الفقرة نفسها.
   - كلمات مهمة الكتابة بتتاخد من نموذج المهمة نفسها، مش من درس عشوائي. */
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

/* ترتيب المستويات: بنقارن مستوى المصطلح بمستوى الاختبار */
const LEVEL = { "Pre-A1": 0, "A1": 1, "A2": 2, "B1": 3, "B2": 4 };
const STAGE_LEVEL = { S0: 0, S1: 1, S2: 1, S3: 2, S4: 3, S5: 4 };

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

/* جملة صالحة للاستماع/القراءة: ٤ كلمات على الأقل + فيها فعل + مش تسمية قسم */
const VERB = /\b(is|are|was|were|am|be|have|has|had|will|would|can|could|must|should|do|does|did|go|goes|went|come|comes|came|stop|stops|repeat|repeats|mark|marks|pass|passes|passed|press|presses|pressed|play|plays|played|run|runs|ran|cover|covers|covered|follow|follows|followed|like|likes|draw|draws|drew|taper|tapers|tapered|change|changes|changed|end|ends|ended|put|puts|take|takes|took|give|gives|gave|get|gets|got|make|makes|made|see|sees|saw|say|says|said|tell|tells|told|know|knows|think|thinks|work|works|worked|train|trains|trained|injure|injures|injured|use|uses|used|need|needs|want|wants|keep|keeps|kept|start|starts|started|finish|finishes|finished|improve|improves|improved|move|moves|moved|score|scores|scored|win|wins|won|lose|loses|lost|call|calls|called|check|checks|checked|add|adds|added|ask|asks|asked|answer|answers|answered|speak|speaks|spoke|talk|talks|talked|meet|meets|met|bring|brings|brought|send|sends|sent|write|writes|wrote|read|reads|learn|learns|learnt|teach|teaches|taught|build|builds|built|create|creates|created|avoid|avoids|avoided|prevent|prevents|prevented|protect|protects|protected)\b/i;
const META = /\b(section|part|unit|lesson|step|test|review|exercise|chapter)\b/i;
function usableSentence(s) {
  const e = String((s && s.e) || "").trim();
  if (!e) return false;
  const w = e.split(/\s+/).filter(Boolean);
  if (w.length < 4) return false;
  if (!VERB.test(e)) return false;
  if (META.test(e)) return false;
  return true;
}

/* كلمات مهمة الكتابة: من نموذج المهمة نفسها (كلمات محتوى، مش أدوات ربط) */
const STOP = new Set(("the and for with that this from they have will was were are you your our his her their not but all can out who what when where which how into over under about after before then than them there here also more most some any very too its it's we i he she a an to of in on at as so if do does did be been has had by or no yes").split(" "));
function targetsFromModel(model) {
  const words = String(model || "").toLowerCase().match(/[a-z][a-z'-]{2,}/g) || [];
  const seen = new Set(), out = [];
  words.forEach((w) => { if (STOP.has(w) || seen.has(w)) return; seen.add(w); out.push(w); });
  const inGloss = new Set(G.map((g) => String(g.en).toLowerCase()));
  const pref = out.filter((w) => inGloss.has(w));
  const chosen = (pref.length >= 2 ? pref : out).slice(0, 8);
  return chosen.length >= 2 ? chosen : out.slice(0, 2);
}

const TESTS = [];
const usedHeadwords = new Set();   // منع تكرار المصطلح بين الاختبارات

["S0", "S1", "S2", "S3", "S4", "S5"].forEach((stage, si) => {
  const stageLevel = STAGE_LEVEL[stage];
  const ids = stageIds(stage);
  const lessons = ids.map((id) => L[id]);
  const allSentences = [];
  lessons.forEach((l) => (l.words || []).forEach((w) => { if (w.ex && w.ex.e && w.ex.a) allSentences.push({ e: w.ex.e, a: w.ex.a, en: w.en }); }));
  const sentences = allSentences.filter(usableSentence);

  /* ١ الاستماع: تسمع جملة وتختار معناها — الخيارات من نفس مجموعة الجمل الصوتية */
  const listenPicks = pick(sentences.length >= 6 ? sentences : allSentences, 4, 17 + si * 31);
  const listening = listenPicks.map((s, i) => {
    const wrongs = listenPicks.filter((x) => x.a !== s.a).map((x) => x.a).slice(0, 3);
    const o = shuffleOptions(s.a, wrongs, 3 + i + si);
    return { type: "listen", audio: s.e, q: "اسمع الجملة واختار معناها", options: o.options, answer: o.answer, why: s.e + " = " + s.a };
  });

  /* ٢ القراءة: فقرة من درس واحد (موضوع واحد) + ٣ أسئلة، والغلط من معاني جمل الفقرة */
  const lessonWithText = pick(lessons.filter((l) => (l.words || []).filter((w) => w.ex && usableSentence({ e: w.ex.e })).length >= 3), 1, 53 + si * 11)[0];
  const pool = (lessonWithText ? (lessonWithText.words || []).filter((w) => w.ex && w.ex.e && w.ex.a && usableSentence({ e: w.ex.e })).map((w) => ({ e: w.ex.e, a: w.ex.a })) : sentences);
  const passagePicks = pool.slice(0, 4);
  const passage = passagePicks.map((x) => x.e).join(" ");
  const reading = passagePicks.slice(0, 3).map((s, i) => {
    const wrongs = passagePicks.filter((x) => x.a !== s.a).map((x) => x.a);
    while (wrongs.length < 3) wrongs.push(sentences[(i * 7 + si * 3) % Math.max(1, sentences.length)].a);
    const o = shuffleOptions(s.a, wrongs, 1 + i + si);
    return { q: "في الفقرة: «" + s.e + "» — معناها إيه؟", options: o.options, answer: o.answer, why: s.e + " = " + s.a };
  });

  /* ٣ الكتابة: مهمة إنتاج حقيقية + نموذجها + كلمات المهمة من النموذج */
  const writeLesson = pick(lessons.filter((l) => (l.produce || []).some((p) => p.type === "write" && p.model)), 1, 7 + si)[0] || {};
  const wTask = ((writeLesson.produce || []).filter((p) => p.type === "write" && p.model)[0]) || { prompt: "Write five sentences about your week.", model: "This week I worked on passing. We trained twice. The team improved. Next week we play a match. I will work on finishing." };
  const writing = [{ prompt: wTask.prompt, model: wTask.model, words: targetsFromModel(wTask.model) }];

  /* ٤ الكلام: مهمة كلام حقيقية + قائمة تحقق */
  const sayLesson = pick(lessons.filter((l) => (l.produce || []).some((p) => p.type === "say")), 1, 23 + si)[0] || {};
  const sTask = ((sayLesson.produce || []).filter((p) => p.type === "say")[0]) || { prompt: "Say five sentences about your team." };
  const speaking = [{ prompt: sTask.prompt, model: sTask.model || "", checklist: [
    "قدرت أبدأ الجملة من غير وقفة طويلة",
    "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
    "الجملة مفهومة لمستمع مش مصري",
    "استخدمت مصطلح كروي واحد على الأقل"
  ] }];

  /* ٥ و٦ إنجليزي عام / كروي: من المعجم، بمستوى الاختبار أو أقل، ومن غير تكرار بين الاختبارات */
  const genPool = G.filter((g) => isGeneral(g) && g.ar && g.en && (LEVEL[g.level] === undefined || LEVEL[g.level] <= stageLevel));
  const footPool = G.filter((g) => !isGeneral(g) && g.ar && g.en && (LEVEL[g.level] === undefined || LEVEL[g.level] <= stageLevel));
  function mcqFrom(pool, seed, n) {
    const avail = pool.filter((g) => !usedHeadwords.has(String(g.en).toLowerCase()));
    const chosen = pick(avail.length >= n ? avail : pool, n, seed);
    return chosen.map((g, i) => {
      usedHeadwords.add(String(g.en).toLowerCase());
      const others = pool.filter((x) => x.ar !== g.ar && !chosen.some((c) => c.ar === x.ar));
      const wrongs = pick(others.length >= 3 ? others : pool.filter((x) => x.ar !== g.ar), 3, seed + i * 29).map((x) => x.ar);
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

/* ١) الحفاظ على كل بند من النسخة السابقة: أي بند مش موجود في التوليد الجديد بيرجع لنفس القسم */
if (prevTESTS.length) {
  TESTS.forEach((t) => {
    const p = prevTESTS.filter((x) => x.id === t.id)[0];
    if (!p) return;
    const have = new Set();
    t.sections.forEach((s) => (s.items || []).forEach((i) => have.add(String(i.q || i.prompt || i.text || ""))));
    (p.sections || []).forEach((ps) => {
      const sec = t.sections.filter((s) => s.id === ps.id)[0];
      (ps.items || []).forEach((it) => {
        const key = String(it.q || it.prompt || it.text || "");
        if (!key || have.has(key)) return;
        have.add(key);
        if (sec) sec.items.push(it);
        else t.sections.push({ id: ps.id + "-kept", ar: (ps.ar || ps.id) + " (بنود محفوظة)", hint: ps.hint || "", items: [it] });
      });
    });
  });
}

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

fs.writeFileSync(D("js/data/exittests.js"),
  "/* اختبارات الخروج الستة — مولّدة من محتوى الدروس والمعجم */\nwindow.EXITTESTS = " + JSON.stringify(TESTS, null, 1) + ";\n");
const summary = TESTS.map((t) => t.id + ":" + t.sections.reduce((a, s) => a + s.items.length, 0) + " بند");
console.log("exit tests:", TESTS.length, summary.join(" · "));
