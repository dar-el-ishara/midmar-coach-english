/* فحص كل ملفات البيانات: ids مكررة أو لاحقة -kept متكررة أو ids مشوهة.
   بيقرا كل js/data/*.js ويمشي على كل الكائنات. المخرج docs/data-id-scan.json */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.join(__dirname, "..", "js", "data");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort();

const out = { files: files.length, malformed: [], duplicateIds: [], keptSuffix: [], perFile: {} };

function walk(node, file, seen) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    const ids = {};
    node.forEach((child) => {
      if (child && typeof child === "object" && typeof child.id === "string") {
        if (ids[child.id]) out.duplicateIds.push({ file, id: child.id, where: "array" });
        ids[child.id] = 1;
        if (/(?:-kept){2,}/.test(child.id)) out.keptSuffix.push({ file, id: child.id });
        if (/(?:-kept){2,}/.test(child.id)) out.malformed.push({ file, id: child.id });
      }
      walk(child, file, seen);
    });
    return;
  }
  Object.keys(node).forEach((k) => {
    if (k === "sections" && Array.isArray(node[k])) {
      const sids = {};
      node[k].forEach((s) => {
        if (s && typeof s.id === "string") {
          if (sids[s.id]) out.duplicateIds.push({ file, id: s.id, where: "sections of " + (node.id || "?") });
          sids[s.id] = 1;
          if (/-kept/.test(s.id)) out.keptSuffix.push({ file, id: s.id, section: true });
        }
      });
    }
    walk(node[k], file, seen);
  });
}

files.forEach((f) => {
  const ctx = { window: {}, console: { log() {} } };
  vm.createContext(ctx);
  try { vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx); } catch (e) { out.perFile[f] = "error: " + e.message; return; }
  const before = out.malformed.length + out.duplicateIds.length + out.keptSuffix.length;
  Object.keys(ctx.window).forEach((k) => walk(ctx.window[k], f, {}));
  out.perFile[f] = (out.malformed.length + out.duplicateIds.length + out.keptSuffix.length) - before;
});

const summary = {
  files: out.files,
  malformedIds: out.malformed.length,
  duplicateIds: out.duplicateIds.length,
  keptSuffixIds: out.keptSuffix.length,
  sample: out.malformed.slice(0, 5).concat(out.duplicateIds.slice(0, 5)),
  keptSample: out.keptSuffix.slice(0, 8)
};
fs.writeFileSync(path.join(__dirname, "..", "docs", "data-id-scan.json"), JSON.stringify({ summary, detail: out }, null, 1));
console.log(JSON.stringify(summary, null, 1));
