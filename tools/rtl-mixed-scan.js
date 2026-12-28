/* فحص شامل: كل نص فيه عربي + إنجليزي في بيانات التطبيق (عشان العيب الواحد ما يفضلش في حتة).
   بيدور على كل حقل نصي في الدروس والمعجم والأخطاء والمواقف والاستماع والاختبارات. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const D = require("./lib/load-data.js")();
const AR = /[\u0600-\u06FF]/;
const LAT = /[A-Za-z]/;

const out = { lessons: { total: 0, mixed: 0, fields: {} }, glossary: { mixed: 0 }, mistakes: { mixed: 0 }, scenarios: { mixed: 0 }, listening: { mixed: 0 }, exittests: { mixed: 0 } };

function scanLessons() {
  D.LESSONS.forEach((l) => {
    out.lessons.total++;
    let hit = false;
    const check = (val, key) => {
      if (typeof val !== "string") return;
      if (AR.test(val) && LAT.test(val)) { out.lessons.fields[key] = (out.lessons.fields[key] || 0) + 1; hit = true; }
    };
    check(l.goal, "goal");
    (l.explain || []).forEach((p) => check(p, "explain"));
    (l.words || []).forEach((w) => { check(w.ar, "words.ar"); check(w.pitch, "words.pitch"); });
    (l.produce || []).forEach((p) => check(p.prompt, "produce.prompt"));
    (l.drills || []).forEach((d) => check(d.q, "drills.q"));
    (l.quiz || []).forEach((q) => { check(q.q, "quiz.q"); (q.options || []).forEach((o) => check(o, "quiz.options")); });
    if (l.simpler) { check(l.simpler.intro, "simpler.intro"); (l.simpler.bullets || []).forEach((b) => check(b, "simpler.bullets")); }
    if (l.rule) { check(l.rule.title, "rule.title"); check(l.rule.body, "rule.body"); }
    (l.sounds || []).forEach((s) => check(s.tip, "sounds.tip"));
    check(l.pronNote, "pronNote");
    if (hit) out.lessons.mixed++;
  });
}
scanLessons();

(D.GLOSSARY || []).forEach((g) => { [g.usage, g.ipa_note, g.confusable, g.ar].forEach((v) => { if (typeof v === "string" && AR.test(v) && LAT.test(v)) out.glossary.mixed++; }); });
const W = D.window;
const MIS = W.MISTAKES || { types: [] };
(MIS.types || []).forEach((t) => { if (typeof t.why === "string" && AR.test(t.why) && LAT.test(t.why)) out.mistakes.mixed++; (t.items || []).forEach((i) => { if (AR.test(String(i.why)) && LAT.test(String(i.why))) out.mistakes.mixed++; }); });
(W.SCENARIOS || []).forEach((s) => { [s.situation].forEach((v) => { if (AR.test(String(v)) && LAT.test(String(v))) out.scenarios.mixed++; }); (s.practice || []).forEach((p) => { if (AR.test(String(p.why)) && LAT.test(String(p.why))) out.scenarios.mixed++; }); });
const LIS = W.LISTENING || {};
Object.keys(LIS).forEach((k) => { const g = LIS[k].goalAr; if (AR.test(String(g)) && LAT.test(String(g))) out.listening.mixed++; });
const c2 = { window: {}, console: { log() {} } };
vm.createContext(c2);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "data", "exittests.js"), "utf8"), c2);
(c2.window.EXITTESTS || []).forEach((t) => (t.sections || []).forEach((s) => (s.items || []).forEach((i) => { if (AR.test(String(i.q)) && LAT.test(String(i.q))) out.exittests.mixed++; })));

fs.writeFileSync(path.join(__dirname, "..", "docs", "rtl-mixed-scan.json"), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.lessons.fields));
console.log("lessons mixed:", out.lessons.mixed, "of", out.lessons.total, "| glossary", out.glossary.mixed, "| mistakes", out.mistakes.mixed, "| scenarios", out.scenarios.mixed, "| listening", out.listening.mixed, "| exittests", out.exittests.mixed);
