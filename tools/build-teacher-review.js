#!/usr/bin/env node
/* ملف مراجعة المدرّس — ملف واحد يقدر يقراه ويعلّم عليه.
   node tools/build-teacher-review.js   → docs/review/teacher-review.html
   مهم: الملف ده أداة مراجعة. مفيش أي بند فيه اتُراجع بشريًا، والقرار بيسجّله المدرّس. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const ctx = { window: {} };
vm.createContext(ctx);
["js/data/curriculum.js", "js/data/lessons-pre-a1.js", "js/data/lessons-a1.js", "js/data/lessons-a2.js", "js/data/lessons-b1.js", "js/data/lessons-b2.js", "js/data/glossary.js", "js/data/listening.js"]
  .forEach((f) => { if (fs.existsSync(D(f))) vm.runInContext(fs.readFileSync(D(f), "utf8"), ctx, { filename: f }); });
const W = ctx.window, C = W.CURRICULUM, L = W.LESSONS || {}, G = W.GLOSSARY || [], LI = W.LISTENING || {};

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lessonIds = [];
(C.units || []).forEach((u) => (u.lessons || []).forEach((x) => lessonIds.push(typeof x === "string" ? x : x.id)));

const listening = Object.keys(LI).map((k) => LI[k]).filter((x) => x && x.lines);
const noIpa = G.filter((g) => !g.ipa || !String(g.ipa).trim());

/* أخطاء ترجمة/سياق محتملة: النصوص اللي وكيل الإصلاح علّمها، + نماذج الكتابة الطويلة */
const writingFlags = [
  ["MODEL-01", "U4-1-L07", "150 كلمة", "الترابط · دقة الأرقام · طبيعية الإنجليزية · مناسبة المستوى"],
  ["MODEL-02", "U5-2-L08", "302 كلمة", "نفس المحاور"],
  ["MODEL-03", "U5-3-L08", "376 كلمة", "نفس المحاور"],
  ["MODEL-04", "U5-6-L09", "378 كلمة", "نفس المحاور"],
  ["DEPTH-02", "U4-6-L07", "173 كلمة", "نفس المحاور"],
  ["TASK-03", "U5-2-L10", "671 حرف", "مادة مبنية — راجع منطقها جوّه فريق حقيقي"],
  ["TASK-03", "U5-3-L03", "467 حرف", "نفس الملاحظة"],
  ["TASK-03", "U5-5-L10", "517 حرف", "نفس الملاحظة"],
  ["TASK-04", "U5-6-L08", "1304 حرف", "نفس الملاحظة"]
];

function decisionBlock(id) {
  return '<div class="dec" data-id="' + esc(id) + '">' +
    '<label><input type="radio" name="d-' + esc(id) + '" value="ok" data-k="' + esc(id) + '"> سليم</label>' +
    '<label><input type="radio" name="d-' + esc(id) + '" value="fix" data-k="' + esc(id) + '"> يحتاج تعديل</label>' +
    '<textarea rows="2" placeholder="ملاحظة المدرّس" data-t="' + esc(id) + '"></textarea>' +
    '</div>';
}

let html = [];
html.push('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">');
html.push('<title>ملف مراجعة المدرّس — إنجليزي المدرب</title>');
html.push('<style>' +
  'body{font-family:system-ui,Segoe UI,Arial,sans-serif;margin:0;padding:18px;line-height:1.8;color:#111;background:#fff;max-width:900px}' +
  'h1{font-size:22px;margin:0 0 6px}h2{font-size:19px;margin:28px 0 10px;border-bottom:2px solid #111;padding-bottom:4px}' +
  'h3{font-size:15px;margin:16px 0 4px}.en{direction:ltr;text-align:left;font-family:ui-monospace,Consolas,monospace;background:#f5f5f5;padding:6px 8px;border-radius:6px;display:block;margin:4px 0}' +
  '.meta{color:#555;font-size:13px}.warn{background:#fff3cd;border:1px solid #e0c060;padding:10px;border-radius:8px;margin:10px 0}' +
  '.dec{display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap;margin:6px 0 14px;font-size:14px}' +
  '.dec label{display:flex;gap:4px;align-items:center}.dec textarea{flex:1;min-width:240px;font:inherit;padding:4px}' +
  '.item{border-top:1px solid #ddd;padding-top:8px;margin-top:8px}ul{margin:4px 0 4px 20px}' +
  '@media print{.dec textarea{border:1px solid #999}body{padding:0}}' +
  '</style>');
html.push('<body>');
html.push('<h1>ملف مراجعة المدرّس — إنجليزي المدرب</h1>');
html.push('<div class="warn"><b>مافيش أي بند في الملف ده اتُراجع بشريًا.</b> ده ملف عمل للمدرّس: يقرا، ويعلّم، ويكتب ملاحظاته. القرار بيسجّله هو، ومحدش بيسجّله بالنيابة عنه. الصوت مولّد بالذكاء الاصطناعي (Gemini TTS) — مش تسجيل بشري.</div>');
html.push('<div class="meta">الاسم: ____________ · التاريخ: ____________ · عدد البنود في الملف: ' + (listening.length + lessonIds.length + noIpa.length + writingFlags.length) + '</div>');

/* ١ نصوص الاستماع */
html.push('<h2>١) نصوص الاستماع (' + listening.length + ')</h2>');
listening.forEach((x) => {
  html.push('<div class="item"><h3>' + esc(x.id) + ' — ' + esc(x.kind || "") + ' · ' + esc(x.level || "") + ' · ' + (x.wordCount || 0) + ' كلمة · ' + (x.wpm || "—") + ' كلمة/دقيقة</h3>');
  (x.lines || []).forEach((ln) => {
    html.push('<div class="meta">' + esc(ln.spName || ln.sp || "") + ':</div><span class="en" dir="ltr">' + esc(ln.t) + '</span>');
  });
  html.push(decisionBlock("listen-" + x.id));
  html.push('</div>');
});

/* ٢ الشرح التربوي */
html.push('<h2>٢) الشرح التربوي للدروس (' + lessonIds.length + ')</h2>');
lessonIds.forEach((id) => {
  const l = L[id];
  if (!l) { html.push('<div class="item"><h3>' + esc(id) + '</h3><div class="meta">مفيش بيانات للدرس ده</div></div>'); return; }
  html.push('<div class="item"><h3>' + esc(id) + ' · ' + esc(l.level || "") + '</h3>');
  if (l.goalAr) html.push('<div class="meta">هدف السماع: ' + esc(l.goalAr) + '</div>');
  if (l.rule && (l.rule.title || l.rule.body)) {
    html.push('<div><b>' + esc(l.rule.title || "") + '</b></div>');
    html.push('<div>' + esc(l.rule.body || "") + '</div>');
  }
  const ex = (l.rule && l.rule.examples || []).slice(0, 2);
  ex.forEach((x2) => html.push('<span class="en" dir="ltr">' + esc(x2.e) + '</span><div class="meta">' + esc(x2.a || "") + '</div>'));
  html.push(decisionBlock("lesson-" + id));
  html.push('</div>');
});

/* ٣ نطق */
html.push('<h2>٣) مصطلحات محتاجة مراجعة نطق (' + noIpa.length + ')</h2>');
html.push('<div class="meta">المصطلحات دي مفيش لها IPA موثوق في المصادر المتاحة، وممنوع نخترع نطق.</div>');
noIpa.forEach((g) => {
  html.push('<div class="item"><h3>' + esc(g.en) + ' — ' + esc(g.ar) + ' · ' + esc(g.level || "") + '</h3>');
  html.push('<div class="meta">النطق المكتوب بالعربي: ' + esc(g.pron || "—") + ' · IPA: —</div>');
  html.push(decisionBlock("pron-" + g.id));
  html.push('</div>');
});

/* ٤ ترجمة/سياق */
html.push('<h2>٤) أخطاء ترجمة أو سياق محتملة (' + writingFlags.length + ')</h2>');
writingFlags.forEach((w) => {
  html.push('<div class="item"><h3>' + esc(w[0]) + ' · ' + esc(w[1]) + ' · ' + esc(w[2]) + '</h3>');
  html.push('<div class="meta">' + esc(w[3]) + '</div>');
  html.push(decisionBlock("writing-" + w[0] + "-" + w[1]));
  html.push('</div>');
});

/* ٥ القرار العام */
html.push('<h2>٥) قرار المدرّس</h2>');
html.push('<div class="dec"><label><input type="radio" name="final" value="pass"> المحتوى مناسب للطالب كما هو</label>' +
  '<label><input type="radio" name="final" value="fix"> محتاج تعديلات (مكتوبة فوق)</label></div>');
html.push('<textarea rows="4" style="width:100%" placeholder="ملاحظات عامة" data-t="final-notes"></textarea>');
html.push('<p class="meta">التعليمات بتتسجل في المتصفح تلقائيًا على نفس الجهاز. للطباعة: Ctrl/Cmd + P.</p>');
html.push('<script>' +
  'var K="mce-teacher-review";var st={};try{st=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}' +
  'document.querySelectorAll("[data-k]").forEach(function(el){var k=el.getAttribute("data-k");if(st["d:"+k]===el.value)el.checked=true;el.addEventListener("change",function(){st["d:"+k]=el.value;save()})});' +
  'document.querySelectorAll("[data-t]").forEach(function(el){var k=el.getAttribute("data-t");if(st["t:"+k])el.value=st["t:"+k];el.addEventListener("input",function(){st["t:"+k]=el.value;save()})});' +
  'function save(){localStorage.setItem(K,JSON.stringify(st))}' +
  '</script></body></html>');

fs.mkdirSync(D("docs/review"), { recursive: true });
fs.writeFileSync(D("docs/review/teacher-review.html"), html.join("\n"));
console.log("اتكتب: docs/review/teacher-review.html · استماع " + listening.length + " · دروس " + lessonIds.length + " · نطق " + noIpa.length + " · كتابة " + writingFlags.length);
console.log("ملاحظة: مفيش أي بند اتُراجع بشريًا — الملف أداة مراجعة بس.");
