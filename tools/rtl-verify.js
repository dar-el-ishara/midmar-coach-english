/* تحقق آلي: بعد escT، أي حرف لاتيني لازم يكون جوه bdi dir=ltr (يعني مفيش نص إنجليزي سايب بره العزل).
   كمان بيدور على الحالات اللي فيها علامات ترقيم عربية حوالي نص إنجليزي (أقواس · شرطات · تنصيص · نقطتين · فاصلة)
   ويتأكد إن العلامة اتلفّت مع النص. المخرج docs/rtl-verify.json */
const fs = require("fs"), path = require("path"), vm = require("vm");
const D = require("./lib/load-data.js")();

/* نسخة escT من core.js نفسه (مش نسخة تانية، عشان الاختبار يختبر الكود الحقيقي) */
const src = fs.readFileSync(path.join(__dirname, "..", "js", "core.js"), "utf8");
const a = src.indexOf("MCE.isolateLatin = function"), b = src.indexOf("MCE.escT = function");
const MCEt = new Function("var MCE = {};" + src.slice(a, b) + "; return MCE;")();
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const escT = (s) => MCEt.isolateLatin(esc(s));

let checked = 0, leaked = [], punctOk = 0, punctBad = [];

function checkText(where, s) {
  if (typeof s !== "string" || !s) return;
  checked++;
  const out = escT(s);
  const stripped = out.replace(/<bdi dir="ltr">[\s\S]*?<\/bdi>/g, "");
  if (/[A-Za-z]/.test(stripped)) leaked.push({ where, text: s.slice(0, 90), out: out.slice(0, 140) });
  /* علامات ترقيم عربية حوالي نص إنجليزي */
  const inside = (chunk) => {
    const esc1 = esc(chunk);
    let i = out.indexOf(esc1);
    while (i >= 0) {
      const open = out.lastIndexOf('<bdi dir="ltr">', i);
      const close = out.indexOf("</bdi>", i);
      if (open >= 0 && close >= 0 && close > i && open < i) return true;
      i = out.indexOf(esc1, i + 1);
    }
    return false;
  };
  const m = s.match(/[\(\[]\s*[A-Za-z][^\)\]]*[\)\]]/g) || [];
  m.forEach((chunk) => {
    if (inside(chunk)) punctOk++; else punctBad.push({ where, chunk: chunk.slice(0, 80) });
  });
  const q = s.match(/«\s*[A-Za-z][^»]*»/g) || [];
  q.forEach((chunk) => {
    if (inside(chunk)) punctOk++; else punctBad.push({ where, chunk: chunk.slice(0, 80) });
  });
}

D.LESSONS.forEach((l) => {
  checkText(l.id + ".goal", l.goal);
  (l.explain || []).forEach((p, i) => checkText(l.id + ".explain[" + i + "]", p));
  (l.produce || []).forEach((p, i) => checkText(l.id + ".produce[" + i + "]", p.prompt));
  (l.drills || []).forEach((d, i) => { checkText(l.id + ".drill[" + i + "]", d.q); (d.options || []).forEach((o) => checkText(l.id + ".drillopt", o)); });
  (l.quiz || []).forEach((q, i) => { checkText(l.id + ".quiz[" + i + "]", q.q); (q.options || []).forEach((o) => checkText(l.id + ".quizopt", o)); });
  if (l.simpler) { checkText(l.id + ".simpler.intro", l.simpler.intro); (l.simpler.bullets || []).forEach((x) => checkText(l.id + ".simpler.bullet", x)); }
  if (l.rule) { checkText(l.id + ".rule.title", l.rule.title); checkText(l.id + ".rule.body", l.rule.body); }
  checkText(l.id + ".pronNote", l.pronNote);
});
(D.GLOSSARY || []).forEach((g) => { checkText(g.id + ".usage", g.usage); checkText(g.id + ".confusable", g.confusable); checkText(g.id + ".ar", g.ar); checkText(g.id + ".ipa_note", g.ipa_note); });
const W = D.window;
((W.MISTAKES || {}).types || []).forEach((t) => { checkText("mistake." + t.id, t.why); (t.items || []).forEach((i) => checkText("mistake.item", i.why)); });
(W.SCENARIOS || []).forEach((s) => { checkText("scenario." + s.id, s.situation); (s.practice || []).forEach((p) => checkText("scenario.practice", p.why)); });
Object.keys(W.LISTENING || {}).forEach((k) => checkText("listening." + k, W.LISTENING[k].goalAr));
const c2 = { window: {}, console: { log() {} } };
vm.createContext(c2);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "data", "exittests.js"), "utf8"), c2);
(c2.window.EXITTESTS || []).forEach((t) => (t.sections || []).forEach((s) => (s.items || []).forEach((i) => checkText("exittest." + t.id + "." + s.id, i.q))));

const res = { checked, leaked: leaked.length, leakedSample: leaked.slice(0, 5), punctIsolated: punctOk, punctNotIsolated: punctBad.length, punctSample: punctBad.slice(0, 8) };
fs.writeFileSync(path.join(__dirname, "..", "docs", "rtl-verify.json"), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
