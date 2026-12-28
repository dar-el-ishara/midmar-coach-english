/* يحوّل content/datasets/common-mistakes.json إلى js/data/mistakes.js اللي التطبيق بيقراه أوفلاين */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const data = JSON.parse(fs.readFileSync(D("content/datasets/common-mistakes.json"), "utf8"));
const out = "/* الأخطاء الشائعة — " + data.types.length + " أنواع · مولّد من content/datasets/common-mistakes.json */\n" +
  "window.MISTAKES = " + JSON.stringify(data) + ";\n";
fs.writeFileSync(D("js/data/mistakes.js"), out);
const items = data.types.reduce((a, t) => a + t.items.length, 0);
console.log(JSON.stringify({ types: data.types.length, items: items, bytes: out.length }));
