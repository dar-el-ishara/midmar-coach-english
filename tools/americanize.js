#!/usr/bin/env node
/* تحويل الإنجليزي البريطاني → الأمريكي في المحتوى والواجهة (قرار محمد: أمريكي أساس).
   بيسجّل كل تحويل في docs/spelling-changes.json (ملف، الكلمة، العدد). */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const MAP = {
  centre: "center", centres: "centers", licence: "license", licences: "licenses",
  metre: "meter", metres: "meters", kilometre: "kilometer", kilometres: "kilometers",
  defence: "defense", practise: "practice", practising: "practicing", practised: "practiced",
  organise: "organize", organises: "organizes", organised: "organized", organising: "organizing",
  analyse: "analyze", analyses: "analyzes", analysed: "analyzed", analysing: "analyzing",
  favourite: "favorite", favourites: "favorites", colour: "color", colours: "colors",
  behaviour: "behavior", behaviours: "behaviors", programme: "program", programmes: "programs",
  travelling: "traveling", travelled: "traveled", realise: "realize", realised: "realized",
  realise2: "realize", recognise: "recognize", recognised: "recognized", summarise: "summarize",
  summarised: "summarized", apologise: "apologize", apologised: "apologized", criticise: "criticize",
  specialised: "specialized", specialise: "specialize", emphasis: "emphasis",
  grey: "gray", theatre: "theater", catalogue: "catalog", whilst: "while", towards: "toward",
  judgement: "judgment", cheque: "check", tyre: "tire", aluminium: "aluminum",
  labour: "labor", neighbour: "neighbor", neighbours: "neighbors", honour: "honor",
  favour: "favor", rumour: "rumor", sceptical: "skeptical", cosy: "cozy", defence2: "defense"
};
delete MAP.realise2; delete MAP.defence2; delete MAP.emphasis;
const FILES = [];
["content/lessons", "content/datasets", "content/fixes"].forEach((dir) => {
  const abs = D(dir);
  if (fs.existsSync(abs)) fs.readdirSync(abs).filter((f) => /\.(js|json)$/.test(f)).forEach((f) => FILES.push(path.join(dir, f)));
});
["content/scenarios-a.js", "content/scenarios-b.js", "js/views.js", "js/core.js", "js/boot.js", "index.html", "sw.js", "manifest.webmanifest"].forEach((f) => { if (fs.existsSync(D(f))) FILES.push(f); });

const log = [];
let total = 0;
FILES.forEach((rel) => {
  const abs = D(rel);
  let txt = fs.readFileSync(abs, "utf8");
  const before = txt;
  const hits = {};
  Object.keys(MAP).forEach((uk) => {
    const us = MAP[uk];
    const re = new RegExp("\\b" + uk + "\\b", "gi");
    txt = txt.replace(re, (m) => {
      hits[uk] = (hits[uk] || 0) + 1;
      if (m[0] === m[0].toUpperCase() && m[0] !== m[0].toLowerCase()) return us[0].toUpperCase() + us.slice(1);
      return us;
    });
  });
  if (txt !== before) {
    fs.writeFileSync(abs, txt);
    Object.keys(hits).forEach((k) => { log.push({ file: rel, from: k, to: MAP[k], count: hits[k] }); total += hits[k]; });
  }
});
fs.writeFileSync(D("docs/spelling-changes.json"), JSON.stringify({ total, files: log.length, entries: log }, null, 1));
console.log("تحويلات:", total, "في", log.length, "كلمة/ملف");
