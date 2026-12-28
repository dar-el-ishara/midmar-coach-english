/* المراجعة البشرية (الجولة ٣): مين محتاج مدرّس/خبير بالاسم — من غير أي نتيجة مراجعة وهمية.
   بيقرأ js/data/listening.js وjs/data/glossary.js وjs/data/lessons-*.js ويكتب:
   docs/human-review/listening-scripts.md · writing-needs-teacher.md · terms-need-expert.md · docs/depth01-proposal.md */
const fs = require("fs"), path = require("path");
const D = require("./lib/load-data.js")();
const W = D.window;
const out = path.join(__dirname, "..", "docs", "human-review");
fs.mkdirSync(out, { recursive: true });

/* 1) نصوص الاستماع اللي محتاجة مدرّس يتأكد إنها طبيعية ومناسبة للمستوى */
const L = W.LISTENING || W.listening || [];
const listening = Array.isArray(L) ? L : Object.keys(L).map((k) => Object.assign({ id: k }, L[k]));
const unitStage = {}; (D.CURRICULUM.units || []).forEach((u) => { unitStage[u.id] = u.stage; });
const stageOf = (id) => unitStage[String(id).split("-L")[0]] || "";
const byId = {}; D.LESSONS.forEach((l) => { byId[l.id] = l; });
const listenRows = listening.map((x, i) => {
  const t = Array.isArray(x.lines) ? x.lines.map((l) => String(l.t || "")).join(" ") : String(x.text || x.script || x.body || "");
  const id = x.id || x.lesson || "";
  const les = byId[id] || {};
  return { n: i + 1, id, lesson: id, stage: stageOf(id), words: x.wordCount || t.split(/\s+/).filter(Boolean).length, kind: x.kind || "", title: les.titleEn || x.title || "", text: t };
});
fs.writeFileSync(path.join(out, "listening-scripts.md"), [
  "# نصوص الاستماع اللي محتاجة مراجعة مدرّس",
  "",
  "العدد الكلي: " + listenRows.length + " نصًا. المطلوب من المدرّس: يتأكد إن النص طبيعي في الكلام الحقيقي، مناسب لمستوى الوحدة، ومفيهوش معلومة غلط عن اللعبة.",
  "الحالة: **مفيش مراجعة بشرية اتعملت** — الجدول ده قائمة العمل، مش نتيجة.",
  "",
  "| # | الدرس | المرحلة | النوع | كلمات | العنوان |",
  "|---|---|---|---|---|---|",
  ...listenRows.map((r) => "| " + r.n + " | " + r.lesson + " | " + r.stage + " | " + r.kind + " | " + r.words + " | " + r.title + " |")
].join("\n") + "\n");

/* 2) الكتابة اللي مش قادر أحكم عليها بثقة */
const longLog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "docs", "long-models-log.json"), "utf8"));
const tasksLog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "docs", "audit-tasks-log.json"), "utf8"));
fs.writeFileSync(path.join(out, "writing-needs-teacher.md"), [
  "# كتابة محتاجة مدرّس يراجعها",
  "",
  "أنا كتبت النصوص دي بنفسي في الجولة دي، فمعرفش أقول إنها وصلت جودة نموذج امتحان B2 من غير قارئ بشري. المطلوب: مدرّس B2 يقرأها ويقيّمها على ٤ محاور (الترابط · دقة الأرقام · طبيعية الإنجليزية · مناسبة المستوى).",
  "",
  "| البند | الدرس | كلمات بعد | المطلوب |",
  "|---|---|---|---|",
  ...longLog.entries.map((e) => "| " + e.code + " | " + e.lesson + " | " + e.afterWords + " | " + e.target + " |"),
  ...tasksLog.entries.map((e) => "| " + e.code + " | " + e.lesson + " | " + (e.afterChars || 0) + " حرف | مادة مبنية |"),
  "",
  "كمان: أي نص فيه أرقام مباراة (نموذج تحليل المباراة والأداء) لازم المدرب يتأكد إنه منطقي جوّه سياق فريق حقيقي، لأني مألفتوش من مباراة حقيقية."
].join("\n") + "\n");

/* 3) مصطلحات محتاجة خبير نطق */
const G = D.GLOSSARY || [];
const noIpa = G.filter((g) => !g.ipa);
const pitchFromLife = G.filter((g) => g.pitch_from_life);
fs.writeFileSync(path.join(out, "terms-need-expert.md"), [
  "# مصطلحات محتاجة خبير نطق",
  "",
  "## ١) من غير IPA موثّق (" + noIpa.length + " من " + G.length + ")",
  "مكتوب جنبها «مفيش IPA موثوق» في المعجم، ومحدش اخترع لها نطق. المطلوب: خبير نطق يكتب IPA من مصدر (قاموس أو تسجيل معتمد).",
  "",
  ...noIpa.map((g) => "- `" + g.en + "` — " + (g.ar || "") + " · نطق بالحروف: " + (typeof g.say === "string" ? g.say : (g.say && g.say.text) || g.pron || "—")),
  "",
  "## ٢) نطق من الحروف بس (" + pitchFromLife.length + " مصطلح)",
  "دي مصطلحات ملعب مصري/إنجليزي اتنقلت سماعًا؛ النطق مكتوب بالحروف العربية. مش خطأ، بس محتاج خبير يأكد النطق المعياري واللهجة.",
  ""
].join("\n") + "\n");

/* 4) DEPTH-01: الخلل تصميم تعليمي مش صياغة */
const s45 = D.LESSONS.filter((l) => { const st = stageOf(l.id); return st === "S4" || st === "S5"; });
const avg = (arr) => Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
const lenS4 = s45.filter((l) => stageOf(l.id) === "S4").map((l) => (l.explain || []).join(" ").length);
const lenS5 = s45.filter((l) => stageOf(l.id) === "S5").map((l) => (l.explain || []).join(" ").length);
fs.writeFileSync(path.join(__dirname, "..", "docs", "depth01-proposal.md"), [
  "# DEPTH-01 — عمق الشرح وقواعد B2: الخلل تصميم تعليمي مش صياغة",
  "",
  "## القياس الحالي (من الملفات)",
  "- دروس S4: " + lenS4.length + " · متوسط طول الشرح " + avg(lenS4) + " حرف",
  "- دروس S5: " + lenS5.length + " · متوسط طول الشرح " + avg(lenS5) + " حرف",
  "- دروس قواعد موسومة B2: 0",
  "",
  "## ليه مش إصلاح صياغة",
  "طول الشرح مش المشكلة الحقيقية. المشكلة إن المنهج مبني على «كلمة + جملة ملعب + مهمة إنتاج»، ومفيش فيه بنية نحوية B2 صريحة (شرطية تالتة، مبني للمجهول، كلام منقول، relative clauses غير محددة، inversion بعد النفي، perfect modals، cleft، concession). إضافة جملة شرح أطول لكل درس مش هتضيف بنية لغوية.",
  "",
  "## المقترح (محتاج قرار من المستخدم — بيغيّر الخريطة)",
  "٨ دروس قواعد B2 جديدة، كل واحد: بنية واحدة · ٦ جمل ملعب · تمرين تحويل · إنتاج مكتوب ٦٠ كلمة · معيار قبول.",
  "1. Third conditional — «لو كنا ضغطنا بدري، كنا سجلنا»",
  "2. Past passive في تقرير المباراة — «the goal was scored from a cut-back»",
  "3. Reported speech في تعليمات المدرب — «he said the line was too high»",
  "4. Non-defining relative clauses في تقرير اللاعب — «Ali, who joined in 2023, …»",
  "5. Perfect modals في التحليل — «we should have closed the far side»",
  "6. Inversion بعد النفي — «Not once did we press together»",
  "7. Cleft sentences في العرض — «What we lacked was a forward pass»",
  "8. Concession — «Although we pressed well, we lost the second ball»",
  "",
  "## معيار القبول لو اتوافق",
  "كل بنية: درس واحد على الأقل · ٦ أمثلة ملعب · تمرين إنتاج بمقياس (٦٠ كلمة) · ظهور البنية في اختبار المرحلة.",
  "**الأثر:** عدد الدروس 320 → 328، واختبارات المراحل S4/S5 تحتاج بنود جديدة. ده قرار خريطة، مش تعديل نص، فمش عملته من نفسي."
].join("\n") + "\n");

console.log("listening:", listenRows.length, "| noIpa:", noIpa.length, "| pitch:", pitchFromLife.length, "| S4 avg:", avg(lenS4), "| S5 avg:", avg(lenS5));
