/* مصدر واحد لدالة عزل النص: بتتقرا من js/core.js نفسه (نفس الكود اللي بيشتغل في المتصفح)
   عشان البناء والفحص يستخدموا نفس التنفيذ بالظبط، مفيش نسخة تانية تتفرّع. */
const fs = require("fs"), path = require("path");
const CORE = path.join(__dirname, "..", "..", "js", "core.js");
const src = fs.readFileSync(CORE, "utf8");
const a = src.indexOf("MCE.isolateLatin = function");
const b = src.indexOf("MCE.escT = function");
if (a < 0 || b < 0) throw new Error("مش لاقي isolateLatin في js/core.js");
const MCE = new Function("var MCE = {};" + src.slice(a, b) + "; return MCE;")();
module.exports = { isolateLatin: MCE.isolateLatin, source: CORE };
