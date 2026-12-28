#!/usr/bin/env node
/* بيبني خريطة أسماء مسطّحة بنفس ترقيم main:
   عدّاد لكل صوت على حدة، بترتيب الطوابير اللي اتبعتت له بالظبط (مواقف → استماع → نطق ١ → …).
   المخرج: audio/naming-all.tsv  (n · file · role · voice · id · tier · where · text)
   الاستخدام: node tools/build-naming.js [queuefile ...] */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const files = process.argv.slice(2);
const qs = (files.length ? files : ["audio/queue-p1.jsonl", "audio/queue-listening.jsonl", "audio/queue-pron1.jsonl"])
  .map((f) => (path.isAbsolute(f) ? f : D(f)))
  .filter((f) => fs.existsSync(f));

const counter = {};      /* voice → رقم */
const rows = ["n\tfile\trole\tvoice\tid\ttier\twhere\ttext"];
qs.forEach((f) => {
  fs.readFileSync(f, "utf8").split("\n").filter(Boolean).forEach((ln) => {
    let x; try { x = JSON.parse(ln); } catch (e) { return; }
    const v = x.voice || "?";
    counter[v] = (counter[v] || 0) + 1;
    const n = String(counter[v]).padStart(4, "0");
    rows.push([n, "mce-" + x.role + "-" + n + ".mp3", x.role, v, x.id, x.tier, x.where || "",
      String(x.text || "").replace(/\t/g, " ")].join("\t"));
  });
});
fs.writeFileSync(D("audio/naming-all.tsv"), rows.join("\n") + "\n");
const byVoice = {};
Object.keys(counter).forEach((v) => { byVoice[v] = counter[v]; });
console.log("ملفات الطوابير: " + qs.length + " · بنود: " + (rows.length - 1));
console.log("آخر رقم لكل صوت: " + JSON.stringify(byVoice));
