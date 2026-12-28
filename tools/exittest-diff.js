const fs = require("fs"), vm = require("vm");
function load(p) { const c = { window: {}, console: { log() {} } }; vm.createContext(c); vm.runInContext(fs.readFileSync(p, "utf8"), c); return c.window.EXITTESTS; }
const A = load("/tmp/exit-before-fix.js"), B = load("js/data/exittests.js");
const key = (i) => String(i.q || i.prompt || i.text || "");
const flat = (T) => { const out = []; T.forEach((t) => (t.sections || []).forEach((s) => (s.items || []).forEach((i) => out.push({ test: t.id, sec: s.id, k: key(i), it: i })))); return out; };
const a = flat(A), b = flat(B);
const setB = new Set(b.map((x) => x.test + "|" + x.k));
const dropped = a.filter((x) => !setB.has(x.test + "|" + x.k));
const added = b.filter((x) => !new Set(a.map((y) => y.test + "|" + y.k)).has(x.test + "|" + x.k));
const droppedBy = {};
dropped.forEach((d) => { droppedBy[d.test + "/" + d.sec] = (droppedBy[d.test + "/" + d.sec] || 0) + 1; });
console.log(JSON.stringify({ before: a.length, after: b.length, dropped: dropped.length, droppedBy, added: added.length, droppedSample: dropped.slice(0, 6).map((d) => d.test + " " + d.k.slice(0, 40)) }, null, 1));
