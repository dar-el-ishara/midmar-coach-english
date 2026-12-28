/* محمّل بيانات التطبيق: بيشغّل كل js/data/*.js في سياق واحد ويرجّع LESSONS + CURRICULUM + GLOSSARY. */
const fs = require("fs"), path = require("path"), vm = require("vm");
module.exports = function loadData(root) {
  root = root || path.join(__dirname, "..", "..");
  const dir = path.join(root, "js", "data");
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.createContext(ctx);
  fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort().forEach((f) => {
    try { vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f }); } catch (e) {}
  });
  const W = ctx.window;
  const raw = W.LESSONS || W.lessons || {};
  const lessons = Array.isArray(raw) ? raw : Object.keys(raw).map((k) => raw[k]);
  return { LESSONS: lessons, CURRICULUM: W.CURRICULUM || {}, GLOSSARY: W.GLOSSARY || [], window: W };
};
