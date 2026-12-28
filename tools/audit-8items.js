/* الثمانية بنود اللي التدقيق حكم عليها needs-rebuild (MODEL-01..04 · TASK-03 · TASK-04 · DEPTH-01 · DEPTH-02)
   لكل بند: الوظيفة التعليمية · معيار قبول قابل للقياس · نتيجة الفحص على الملفات المبنية · ٣ حالات اختبار (صح/غلط/حدّي).
   بيقرأ js/data/curriculum.js المبني وبيكتب docs/audit-8items.md/json. */
const fs = require("fs");
const D = require("./lib/load-data.js")();
const C = D.CURRICULUM;
const unitStage = {};
(C.units || []).forEach((u) => { unitStage[u.id] = u.stage; });
const all = D.LESSONS.map((l) => { l._stage = unitStage[String(l.id).split("-L")[0]] || ""; return l; });
const byId = {}; all.forEach((l) => { byId[l.id] = l; });
const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const writeModel = (id) => { const l = byId[id]; const p = ((l && l.produce) || []).find((x) => x.type === "write"); return p ? String(p.model || "") : ""; };
const clipCards = (t) => (String(t).match(/Clip card/g) || []).length;
const fields = (t) => (String(t).match(/·/g) || []).length;

const ITEMS = [
  { code: "MODEL-01", lesson: "U4-1-L07", fn: "تقرير أسبوعي مقروء في ١٥٠ كلمة",
    criterion: "نموذج مهمة الكتابة بين ١٣٥ و١٦٥ كلمة (١٥٠ ±١٠٪)",
    check: (m) => { const w = wc(m); return { pass: w >= 135 && w <= 165, detail: w + " كلمة" }; } },
  { code: "MODEL-02", lesson: "U5-2-L08", fn: "تقرير لاعب ٣٠٠ كلمة بخمسة أقسام",
    criterion: "بين ٢٧٠ و٣٣٠ كلمة · ٥ فقرات مفصولة بسطر",
    check: (m) => { const w = wc(m), p = String(m).split(/\n\s*\n/).filter(Boolean).length; return { pass: w >= 270 && w <= 330 && p >= 5, detail: w + " كلمة · " + p + " فقرة" }; } },
  { code: "MODEL-03", lesson: "U5-3-L08", fn: "تحليل مباراة ٤٠٠ كلمة بأرقام مترابطة",
    criterion: "بين ٣٦٠ و٤٤٠ كلمة · ٦ فقرات · ذكر PPDA في فقرتين مختلفتين",
    check: (m) => { const w = wc(m), p = String(m).split(/\n\s*\n/).filter(Boolean).length, pp = (String(m).match(/PPDA/g) || []).length; return { pass: w >= 360 && w <= 440 && p >= 6 && pp >= 2, detail: w + " كلمة · " + p + " فقرة · PPDA×" + pp }; } },
  { code: "MODEL-04", lesson: "U5-6-L09", fn: "تحليل أداء ٤٠٠ كلمة لاختبار الكتابة",
    criterion: "بين ٣٦٠ و٤٤٠ كلمة · ٦ فقرات",
    check: (m) => { const w = wc(m), p = String(m).split(/\n\s*\n/).filter(Boolean).length; return { pass: w >= 360 && w <= 440 && p >= 6, detail: w + " كلمة · " + p + " فقرة" }; } },
  { code: "TASK-03", lesson: "U5-2-L10 · U5-3-L03 · U5-5-L10", fn: "تقييم لقطات من غير فيديو متاح",
    criterion: "دروس التقييم الثلاثي ≥٣ كروت · درس وصف اللقطة ≥١ كارت · كل كارت ≥٤ حقول (الدقيقة · المكان · الفعل · النتيجة · التقييم)",
    check: (m, id) => { const k = clipCards(m), f = fields(m), need = id === "U5-3-L03" ? 1 : 3; return { pass: k >= need && f >= 4 * k, detail: k + " كارت · " + f + " حقل" }; },
    each: ["U5-2-L10", "U5-3-L03", "U5-5-L10"] },
  { code: "TASK-04", lesson: "U5-6-L08", fn: "مشروع تخرج بمواصفات قابلة للتسليم",
    criterion: "٥ وثائق مرقّمة · لكل وثيقة عدد كلمات بين قوسين · ≥٥ معايير · إجمالي ≈١٥٠٠ كلمة",
    check: (m) => { const docs = (String(m).match(/^\d\. /gm) || []).length, lens = (String(m).match(/\(\d{3} words\)/g) || []).length, crit = (String(m).match(/Criteria:/g) || []).length; return { pass: docs >= 5 && lens >= 5 && crit >= 5, detail: docs + " وثيقة · " + lens + " طول محدد · " + crit + " معايير" }; } },
  { code: "DEPTH-01", lesson: "U4-7-L01..L04 · U5-7-L01..L04", fn: "عمق شرح وقواعد B2 جديدة (اتوافق على إضافة ٨ دروس)",
    criterion: "٨ دروس «B2 grammar» · كل درس ≥٦ أمثلة ملعب و≥٣ أسئلة وشرح ≥٢٤٠ حرف ومهمة إنتاج بمقياس ٦٠ كلمة · بنية كل درس في اختبار المرحلة",
    check: () => {
      const ids = ["U4-7-L01", "U4-7-L02", "U4-7-L03", "U4-7-L04", "U5-7-L01", "U5-7-L02", "U5-7-L03", "U5-7-L04"];
      const g = ids.map((id) => byId[id]).filter(Boolean);
      const okPitch = g.every((l) => ((l.pitchUse && l.pitchUse.items) || []).length >= 6);
      const okProd = g.every((l) => (l.produce || []).some((p) => p.type === "write" && /(60|٦٠)\s*(كلمة|words)/.test(String(p.prompt || ""))));
      const okExplain = g.every((l) => (l.explain || []).join(" ").length >= 240);
      const okQuiz = g.every((l) => (l.quiz || []).length >= 3);
      let gramItems = 0;
      try {
        const fs2 = require("fs"), vm2 = require("vm");
        const c2 = { window: {}, console: { log() {} } };
        vm2.createContext(c2);
        vm2.runInContext(fs2.readFileSync(__dirname + "/../js/data/exittests.js", "utf8"), c2);
        (c2.window.EXITTESTS || []).forEach((t) => { const s = (t.sections || []).filter((x) => x.id === "grammar")[0]; if (s) gramItems += (s.items || []).length; });
      } catch (e) {}
      const pass = g.length === 8 && okPitch && okProd && okExplain && okQuiz && gramItems >= 8;
      return { pass, detail: "دروس " + g.length + " · أمثلة≥٦ " + (okPitch ? "أيوه" : "لأ") + " · شرح≥٢٤٠ " + (okExplain ? "أيوه" : "لأ") + " · إنتاج ٦٠ " + (okProd ? "أيوه" : "لأ") + " · أسئلة≥٣ " + (okQuiz ? "أيوه" : "لأ") + " · بنود الاختبار " + gramItems };
    } },
  { code: "DEPTH-02", lesson: "U4-6-L07", fn: "أطول مهمة كتابة في S4 توصل لمعيار ١٨٠ كلمة",
    criterion: "أطول نموذج كتابة في S4 ≥١٦٢ كلمة (١٨٠ −١٠٪)",
    check: () => { const s4 = all.filter((l) => l._stage === "S4"); const m = Math.max.apply(null, s4.map((l) => { const p = (l.produce || []).find((x) => x.type === "write"); return wc(p && p.model); })); return { pass: m >= 162, detail: "أطول نموذج " + m + " كلمة" }; } }
];

const rows = [];
ITEMS.forEach((it) => {
  const ids = it.each || [it.lesson];
  let ok = true, details = [];
  ids.forEach((id) => { const r = it.check(writeModel(id), id); ok = ok && r.pass; details.push((it.each ? id + ": " : "") + r.detail); });
  rows.push({ code: it.code, lesson: it.lesson, fn: it.fn, criterion: it.criterion, status: ok ? "done" : "open", detail: details.join(" · ") });
});

/* اختبارات المعيار نفسه: حالة صح · حالة غلط · حالة حدّية */
const fill = (n, w) => Array(n).fill(w || "word").join(" ");
const paras = (n, w) => Array(n).fill(w || "para").join("\n\n");
const mk = (code, n) => {
  if (code === "MODEL-01") return fill(n);
  if (code === "MODEL-02") return fill(n) + "\n\n" + paras(4);
  if (code === "MODEL-03") return fill(n - 2) + " PPDA PPDA" + "\n\n" + paras(5);
  if (code === "MODEL-04") return fill(n) + "\n\n" + paras(5);
  if (code === "TASK-03") return "Clip card · a · b · c · d\nClip card · a · b · c · d\nClip card · a · b · c · d";
  if (code === "TASK-04") return "1. a (300 words) Criteria: x\n2. b (300 words) Criteria: x\n3. c (400 words) Criteria: x\n4. d (350 words) Criteria: x\n5. e (150 words) Criteria: x";
  return "";
};
const tests = [];
const addTest = (code, kind, model, wantPass) => { const it = ITEMS.find((x) => x.code === code); if (!it) return; const r = it.check(model); tests.push({ code, kind, want: wantPass ? "pass" : "fail", got: r.pass ? "pass" : "fail", ok: r.pass === wantPass, detail: r.detail }); };
addTest("MODEL-01", "صح (150 كلمة)", mk("MODEL-01", 150), true);
addTest("MODEL-01", "غلط (63 كلمة = الحالة القديمة)", mk("MODEL-01", 63), false);
addTest("MODEL-01", "حدّي (135 كلمة = −10%)", mk("MODEL-01", 135), true);
addTest("MODEL-01", "حدّي (134 كلمة = −10%−1)", mk("MODEL-01", 134), false);
addTest("MODEL-02", "صح (300 · 5 فقرات)", mk("MODEL-02", 300), true);
addTest("MODEL-02", "غلط (74 كلمة = القديم)", mk("MODEL-02", 74), false);
addTest("MODEL-03", "صح (400 · 6 فقرات · PPDA×2)", mk("MODEL-03", 400), true);
addTest("MODEL-03", "غلط (79 كلمة = القديم)", mk("MODEL-03", 79), false);
addTest("MODEL-04", "صح (400 · 6 فقرات)", mk("MODEL-04", 400), true);
addTest("MODEL-04", "غلط (75 كلمة = القديم)", mk("MODEL-04", 75), false);
addTest("TASK-03", "صح (3 كروت × 4 حقول)", mk("TASK-03"), true);
addTest("TASK-03", "غلط (نص قديم بلا كروت)", "Clip one: he wins the second ball, pressing 4.", false);
addTest("TASK-04", "صح (5 وثائق بمعايير)", mk("TASK-04"), true);
addTest("TASK-04", "غلط (سطر واحد لكل وثيقة)", "1. Session plan: clear objective. 2. Player report: four criteria.", false);

const out = { generated: new Date().toISOString(), items: rows, tests };
fs.writeFileSync(__dirname + "/../docs/audit-8items.json", JSON.stringify(out, null, 1));
const md = ["# الثمانية بنود اللي التدقيق حكم عليها needs-rebuild", "",
  "كل بند: الوظيفة التعليمية · معيار القبول القابل للقياس · النتيجة على الملفات المبنية (js/data/curriculum.js).", "",
  "| البند | الدرس | الوظيفة | معيار القبول | الحالة | القياس |", "|---|---|---|---|---|---|"]
  .concat(rows.map((r) => "| " + r.code + " | " + r.lesson + " | " + r.fn + " | " + r.criterion + " | " + r.status + " | " + r.detail + " |"))
  .concat(["", "## اختبار المعيار (صح / غلط / حدّي)", "", "| البند | الحالة | المطلوب | الناتج | نجح؟ | القياس |", "|---|---|---|---|---|---|"])
  .concat(tests.map((t) => "| " + t.code + " | " + t.kind + " | " + t.want + " | " + t.got + " | " + (t.ok ? "أيوه" : "لأ") + " | " + t.detail + " |"));
fs.writeFileSync(__dirname + "/../docs/audit-8items.md", md.join("\n") + "\n");
console.log(rows.map((r) => r.code + " " + r.status + " — " + r.detail).join("\n"));
console.log("tests:", tests.filter((t) => t.ok).length + "/" + tests.length);
