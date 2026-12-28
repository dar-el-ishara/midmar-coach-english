/* بريطاني/أمريكي: بيسحب نطق الكلمة من ويكاموس (قسم English) ويسجّل مصدرها.
   node tools/ipa-uk-us.js   →  content/datasets/ipa-uk-us.json */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const WORDS = ["schedule", "can't", "half", "after", "fast", "last", "ask", "grass", "pass",
  "water", "tomato", "advertisement", "either", "route", "data", "garage", "leisure",
  "mobile", "vitamin", "privacy", "process", "vase", "zebra", "missile", "figure", "z"];

function englishSection(text) {
  const i = text.indexOf("==English==");
  if (i < 0) return "";
  const rest = text.slice(i + 11);
  const j = rest.search(/\n==[^=]/);
  return j < 0 ? rest : rest.slice(0, j);
}
function pick(text) {
  const tpl = text.match(/\{\{IPA\|en\|[^{}]*\}\}/g) || [];
  const us = [], uk = [];
  tpl.forEach((t) => {
    const ipas = (t.match(/\/[^/|]+\//g) || []);
    if (/a=(US|General American|GA)\b/i.test(t)) us.push(...ipas);
    if (/a=(RP|Received Pronunciation|UK|British)\b/i.test(t)) uk.push(...ipas);
  });
  return { us: us[0] || "", uk: uk[0] || "" };
}

(async () => {
  const url = "https://en.wiktionary.org/w/api.php?action=query&format=json&prop=revisions&rvprop=content&rvslots=main&titles=" +
    WORDS.map(encodeURIComponent).join("|");
  const res = await fetch(url, { headers: { "User-Agent": "midmar-coach-english/1.0 (content audit)" } });
  const j = await res.json();
  const pages = j.query.pages || {};
  const out = {};
  Object.keys(pages).forEach((k) => {
    const p = pages[k];
    if (!p.title || p.missing !== undefined) return;
    const txt = p.revisions && p.revisions[0] && p.revisions[0].slots && p.revisions[0].slots.main["*"];
    if (!txt) return;
    const en = englishSection(txt);
    const r = pick(en);
    if (r.us || r.uk) out[p.title.toLowerCase()] = { us: r.us, uk: r.uk, url: "https://en.wiktionary.org/wiki/" + encodeURIComponent(p.title) };
  });
  fs.writeFileSync(D("content/datasets/ipa-uk-us.json"), JSON.stringify({
    meta: {
      source: "English Wiktionary, English section pronunciation templates",
      url_pattern: "https://en.wiktionary.org/wiki/<word>",
      fetched_at: "2026-12-28",
      license: "CC BY-SA 4.0",
      note: "بس الكلمات اللي النطق فيها بيختلف فعلًا بين أمريكي وبريطاني. الفاضي معناه إن ويكاموس مالقاش النطق بالتصنيف."
    },
    words: out
  }, null, 1));
  console.log(JSON.stringify(out, null, 1));
})();
