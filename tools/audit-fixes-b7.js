/* دفعة ٧ — إغلاق آخر تكرارات نصوص التدقيق في الدروس والمعجم.
   استبدال نصي مباشر (كل التكرارات) + سجل قبل/بعد في docs/audit-fix-log-b7.json.
   المعجم: بنغيّر قيم نصية بس — مفيش أي تغيير في domains، والفحص بيتأكد من كده. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const PAIRS = [
  ["content/lessons/s4f.js", "The average sprint distance is eight hundred meters.", "Sprint distance is about two hundred meters.", "FACT-02", "آخر تكرار للرقم الغلط في نموذج تاني."],
  ["content/lessons/s5g.js", "Players may not play for two clubs.", "A player may be registered with three clubs and play for two.", "FACT-03", "آخر تكرار لقاعدة الناديين الغلط."],
  ["content/lessons/s4i.js", "CAF level one", "CAF C licence", "FACT-04", "رخصة CAF الصحيحة."],
  ["content/lessons/s4j.js", "CAF level one", "CAF C licence", "FACT-04", "نفس الرخصة."],
  ["content/lessons/s5g.js", "The license must be renewed.", "The license must be renewed every three years with fifteen hours of further education.", "FACT-08", "شرط التجديد الناقص."],
  ["content/lessons/s5e.js", "نصف المساحة", "القناة النصفية", "FACT-10", "half-space = القناة النصفية."],
  ["content/lessons/s4j.js", "نادي هو الممول", "النادي هو الممول", "AR-03", "ناقص «ال»."],
  ["content/lessons/s5h.js", "نادي هو الممول", "النادي هو الممول", "AR-03", "نفس النقص."],
  ["content/lessons/s4k.js", "If we press, we win the ball.", "If we press, we will win the ball.", "CONS-02", "first conditional في درس التراكيب."],
  ["content/lessons/s5h.js", "Kind regards, Mohamed Ali.", "Yours faithfully, Mohamed Ali.", "CONS-04", "بعد Dear Sir or Madam الصيغة Yours faithfully."],
  ["content/lessons/s5l.js", "Kind regards, Mohamed Ali.", "Yours faithfully, Mohamed Ali.", "CONS-04", "نفس الصيغة في خطاب التقديم."],
  ["content/lessons/s4b.js", "التقارب", "التراص", "CONS-06", "توحيد compactness."],
  ["content/lessons/s4c.js", "التقارب", "التراص", "CONS-06", "توحيد compactness."],
  ["content/lessons/s5k.js", "التقارب", "التراص", "CONS-06", "توحيد compactness."],
  ["js/data/glossary.js", "Our expected goals was two", "Our expected goals were two", "CONS-08", "expected goals جمع."],
  ["js/data/glossary.js", "His save percentage is 75.", "His save percentage is 67.", "CONS-03", "٤ إنقاذات من ٦ = ٦٧٪."],
  ["js/data/glossary.js", "may not play for two clubs", "may be registered with three clubs and play for two", "FACT-03", "قاعدة الناديين في المعجم."],
  ["js/data/glossary.js", "The license must be renewed.", "The license must be renewed every three years with fifteen hours of further education.", "FACT-08", "شرط التجديد في المعجم."],
  ["js/data/glossary.js", "نصف المساحة", "القناة النصفية", "FACT-10", "half-space في المعجم."],
  ["js/data/glossary.js", "نادي هو الممول", "النادي هو الممول", "AR-03", "ناقص «ال»."],
  ["js/data/glossary.js", "Kind regards, Mohamed Ali.", "Yours faithfully, Mohamed Ali.", "CONS-04", "صيغة الخطاب الرسمي."]
];

/* قراءة domains قبل أي تغيير في المعجم */
function domainsOf(file) {
  if (file.indexOf("glossary") < 0) return null;
  const ctx = { window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(D(file), "utf8"), ctx);
  return ctx.window.GLOSSARY.map((g) => JSON.stringify(g.domains || [])).join("|");
}
const before = domainsOf("js/data/glossary.js");

const log = [];
PAIRS.forEach(([file, from, to, err, why]) => {
  const p = D(file);
  const text = fs.readFileSync(p, "utf8");
  const n = text.split(from).length - 1;
  if (!n) { log.push({ err, file, from, to, why, count: 0, status: text.indexOf(to) >= 0 ? "already" : "notfound" }); return; }
  const idx = text.indexOf(from);
  fs.writeFileSync(p, text.split(from).join(to));
  log.push({ err, file, from, to, why, count: n, line: text.slice(0, idx).split("\n").length, status: "applied" });
});

const after = domainsOf("js/data/glossary.js");
const domainsUnchanged = before === null || before === after;
fs.writeFileSync(D("docs/audit-fix-log-b7.json"), JSON.stringify({ domainsUnchanged, entries: log }, null, 1));
const summary = {};
log.forEach((l) => { summary[l.status] = (summary[l.status] || 0) + 1; });
console.log(JSON.stringify({ summary, domainsUnchanged }));
log.filter((l) => l.status === "notfound").forEach((l) => console.log("NOTFOUND", l.err, l.file, l.from));
