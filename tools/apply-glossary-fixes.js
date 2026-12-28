/* تطبيق تصحيحات المعجم: النطق + التصنيف + الأمثلة + الترجمة + التكرار + IPA + الأخطاء الشائعة.
   قراءة: js/data/glossary.js · js/data/lessons-*.js · content/fixes/glossary-fixes.json
          content/datasets/ipa-cmudict.json · content/datasets/common-mistakes.json
   كتابة: js/data/glossary.js · docs/glossary-stats.json · docs/glossary-fix-log.json
   ممنوع يشتغل مرتين على نفس الملف (بيتحقق من العلامة في أول السطر). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const MARK = "/* المعجم — نسخة مصححة";

const FIX = JSON.parse(fs.readFileSync(D("content/fixes/glossary-fixes.json"), "utf8"));
const IPA = JSON.parse(fs.readFileSync(D("content/datasets/ipa-cmudict.json"), "utf8"));
const CM = JSON.parse(fs.readFileSync(D("content/datasets/common-mistakes.json"), "utf8"));
let UKUS = { words: {} };
try { UKUS = JSON.parse(fs.readFileSync(D("content/datasets/ipa-uk-us.json"), "utf8")); } catch (e) {}

const raw = fs.readFileSync(D("js/data/glossary.js"), "utf8");
if (raw.indexOf(MARK) === 0) { console.error("المعجم متصحح قبل كده. رجّعه بـ git checkout -- js/data/glossary.js"); process.exit(1); }

const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(raw, ctx);
["lessons-pre-a1", "lessons-a1", "lessons-a2", "lessons-b1", "lessons-b2"].forEach((f) => {
  const p = D("js/data/" + f + ".js");
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx);
});
const G0 = ctx.window.GLOSSARY;
const L = ctx.window.LESSONS || {};

/* فهرس كلمات الدروس: أول ظهور للكلمة */
const lessonWord = {};
Object.keys(L).forEach((id) => (L[id].words || []).forEach((w) => {
  const k = String(w.en || "").trim().toLowerCase();
  if (!k) return;
  if (!lessonWord[k]) lessonWord[k] = { id, w };
}));

const LEVEL_ORDER = ["Pre-A1", "A1", "A2", "B1", "B2", "C1"];
const lowerLevel = (a, b) => {
  const ia = LEVEL_ORDER.indexOf(a), ib = LEVEL_ORDER.indexOf(b);
  if (ia < 0) return b; if (ib < 0) return a;
  return ia <= ib ? a : b;
};
const key = (g) => String(g.en || "").trim().toLowerCase();
const log = [];
const note = (g, field, before, after, why) => {
  if (String(before) === String(after)) return;
  log.push({ id: g.id, en: g.en, field, before: before, after: after, why: why });
};

/* ---------- ١) دمج التكرار ---------- */
const normKey = (s) => String(s || "").toLowerCase().replace(/^(a|an|the)\s+/, "").replace(/[^a-z0-9]+/g, "");
const byNorm = {};
G0.forEach((g) => { const k = normKey(g.en); (byNorm[k] = byNorm[k] || []).push(g); });
const alias = {};
const dropped = [];
const fields = ["ar", "pron", "ipa", "pos", "usage", "ex_life", "ex_life_ar", "ex_pitch", "ex_pitch_ar", "confusable", "topic"];
Object.keys(FIX.merge || {}).forEach((canonKey) => {
  const variants = [canonKey].concat(FIX.merge[canonKey]).map(normKey);
  const group = [];
  variants.forEach((v) => (byNorm[v] || []).forEach((g) => { if (group.indexOf(g) < 0) group.push(g); }));
  if (group.length < 2) { console.error("دمج مش لاقي طرفين: " + canonKey); return; }
  const score = (g) => (normKey(g.en) === normKey(canonKey) ? 100 : 0) + (/-(2|3)$/.test(g.id) ? -100 : 0) + fields.filter((f) => g[f]).length;
  const canon = group.slice().sort((a, b) => score(b) - score(a))[0];
  group.forEach((h) => {
    if (h === canon) return;
    fields.forEach((f) => {
      if (!h[f]) return;
      if (!canon[f]) { canon[f] = h[f]; log.push({ id: canon.id, en: canon.en, field: f, before: "", after: h[f], why: "دمج تكرار من " + h.en }); }
      else if (f === "ar" && String(canon.ar).trim() !== String(h.ar).trim()) {
        const before = canon.ar;
        canon.ar = canon.ar + " · " + h.ar;
        log.push({ id: canon.id, en: canon.en, field: "ar", before: before, after: canon.ar, why: "ضم معنى من " + h.en + " (متشالش)" });
      }
    });
    (h.related || []).forEach((r) => { canon.related = canon.related || []; if (canon.related.indexOf(r) < 0 && normKey(r) !== normKey(canon.en)) canon.related.push(r); });
    (h.domains || []).forEach((dd) => { canon.domains = canon.domains || []; if (canon.domains.indexOf(dd) < 0) canon.domains.push(dd); });
    if (h.ex_life && h.ex_life !== canon.ex_life) {
      canon.alts = canon.alts || [];
      canon.alts.push({ e: h.ex_life, a: h.ex_life_ar || "", from: h.en });
    }
    if (h.confusable && canon.confusable && canon.confusable.indexOf(h.confusable) < 0) canon.confusable += " · " + h.confusable;
    canon.level = lowerLevel(canon.level, h.level);
    if (!canon.first_lesson && h.first_lesson) canon.first_lesson = h.first_lesson;
    if (h.id !== canon.id) alias[h.id] = canon.id;
    dropped.push({ id: h.id, en: h.en, into: canon.id });
  });
});
const merged = G0.filter((g) => !dropped.some((d) => d.id === g.id && d.en === g.en));

/* ---------- ٢) النطق ---------- */
const PERSIAN = { "ی": "ي", "ک": "ك", "ﻻ": "لا" };
const persianFix = (s) => String(s || "").replace(/[یکﮐﮏﮎ]/g, (ch) => PERSIAN[ch] || ch);
/* كلمات فيها /p/ أو /v/ حسب قاموس CMU */
function phonemesOf(en) {
  const parts = String(en).toLowerCase().split(/[^a-z']+/).filter(Boolean);
  const ipas = parts.map((p) => IPA.ipa[p] || "");
  return ipas.join(" ");
}
function pvNormalize(g) {
  const ipa = phonemesOf(g.en);
  if (!ipa) return null;
  const hasP = /p/.test(ipa), hasV = /v/.test(ipa), hasF = /f/.test(ipa);
  let pron = g.pron || "";
  if (!pron) return null;
  const before = pron;
  if (hasP && !/پ/.test(pron)) {
    const bCount = (pron.match(/ب/g) || []).length;
    const pCount = (ipa.match(/p/g) || []).length;
    if (bCount === pCount) pron = pron.replace(/ب/g, "پ");
  }
  if (hasV && !/ڤ/.test(pron) && !hasF) {
    const fCount = (pron.match(/ف/g) || []).length;
    const vCount = (ipa.match(/v/g) || []).length;
    if (fCount === vCount) pron = pron.replace(/ف/g, "ڤ");
  }
  return pron === before ? null : pron;
}

/* ---------- ٣) IPA ---------- */
function ipaOf(en) {
  const parts = String(en).toLowerCase().split(/[^a-z']+/).filter(Boolean);
  if (!parts.length) return "";
  const out = [];
  for (const p of parts) {
    const v = IPA.ipa[p];
    if (!v) return "";
    out.push(v.replace(/^\/|\/$/g, ""));
  }
  return "/" + out.join(" ") + "/";
}

/* ---------- ٤) الأخطاء الشائعة لكل مدخل ---------- */
const REFS = CM.glossary_refs || {};
const GRAMMAR = {};
(CM.types || []).forEach((t) => { GRAMMAR[t.id] = t; });
function mistakesOf(g, ipa) {
  const en = g.en, low = en.toLowerCase(), pron = g.pron || "";
  let items = [];
  const sounds = ipa || phonemesOf(en);
  const isLetter = g.pos === "حرف";
  const push = (type, wrong, right, why) => { if (wrong && right && wrong !== right) items.push({ type: type, wrong: wrong, right: right, why: why }); };
  /* P/B */
  if (/p/.test(sounds) && /پ/.test(pron) && !isLetter) {
    push("p-b", pron.replace(/پ/g, "ب"), pron,
      "«" + en + "» فيها صوت P: پ بنفخة هوا من غير صوت. الـ«ب» بتخليها كلمة تانية.");
  }
  /* V/F */
  if (/v/.test(sounds) && /ڤ/.test(pron) && !isLetter) {
    push("v-f", pron.replace(/ڤ/g, "ف"), pron,
      "«" + en + "» فيها صوت V: ڤ بالشفة على الأسنان مع صوت. الـ«ف» بتغيّر الكلمة.");
  }
  /* TH */
  if (/[θð]/.test(sounds) && !isLetter) {
    push("th", pron.replace(/ث/g, "ت").replace(/ذ/g, "د"), pron,
      "«" + en + "» فيها TH: طرف اللسان بين الأسنان. مش «ت» ولا «د».");
  }
  /* تجمع السواكن في أول الكلمة */
  if (/^[bcdfgklmnprstvwz]{2,}/i.test(low) && !isLetter) {
    push("clusters", "«إ" + pron + "»", pron, "«" + en + "» بتبدأ بساكنين ورا بعض. مفيش حركة بينهم.");
  }
  /* نهايات الكلمات */
  if ((/(ed|ing)$/.test(low) || /[^sui]s$/.test(low)) && !isLetter) {
    let wrong = pron, note = "";
    if (/ed$/.test(low)) { wrong = pron.replace(/(د|ت|إد|يد)$/, ""); note = "الماضي -ed ليه تلات أصوات: t / d / id حسب آخر صوت. لو اتشال الفعل بيرجع للمضارع."; }
    else if (/ing$/.test(low)) { wrong = pron.replace(/(ينج|نج|ينچ|ج)$/, ""); note = "الـ ing جزء من الكلمة، مش زيادة تتشال."; }
    else { wrong = pron.replace(/(س|ز|إز)$/, ""); note = "آخر s لازم تتسمع، وإلا الجمع أو الفعل يضيع."; }
    push("endings", wrong, pron, "«" + en + "»: " + note);
  }
  const cust = (FIX.mistake_note || {})[low];
  if (cust) {
    items = items.filter((x) => x.type !== cust.type);
    items.unshift({ type: cust.type, wrong: cust.wrong, right: cust.right, why: cust.why });
  }
  return items;
}

/* ---------- ٥) التطبيق ---------- */
const stats = {
  before: {}, after: {}
};
const count = (list) => {
  const o = { total: list.length, noPron: 0, latinPron: 0, persianPron: 0, ipa: 0, ipaNote: 0, defaultEx: 0, shortTr: 0, sameAr: 0, mistakes: 0, mistakeItems: 0, football: 0, general: 0, posVerbAsNoun: 0, ukus: 0 };
  list.forEach((g) => {
    if (!g.pron) o.noPron++;
    if (/[a-zA-Z]/.test(g.pron || "")) o.latinPron++;
    if (/[یک]/.test(g.pron || "")) o.persianPron++;
    if (g.ipa) o.ipa++;
    if (g.ipa_note) o.ipaNote++;
    if (/^This is\b/.test(g.ex_life || "")) o.defaultEx++;
    const a = (g.ex_life_ar || "").trim(), e = (g.ex_life || "").trim();
    if (a && e && e.split(/\s+/).length >= 3 && a.split(/\s+/).length === 1) o.shortTr++;
    if (a && a === (g.ar || "").trim() && e.split(/\s+/).length >= 3) o.sameAr++;
    if (g.mistakes) o.mistakes++;
    if (g.mistake_items && g.mistake_items.length) o.mistakeItems++;
    if (g.section === "football") o.football++;
    if (g.section === "general") o.general++;
    if (g.pos === "اسم" && /^ي/.test(g.ar || "") && !/^يوم/.test(g.ar || "")) o.posVerbAsNoun++;
    if (g.ukus) o.ukus++;
  });
  return o;
};
stats.before = count(G0);

const VERB_AR = /^ي[^\s]/;
const POS_EXCEPT = { "match day": 1, "recovery day": 1, "day": 1, "daily": 1 };

merged.forEach((g) => {
  const k = key(g);
  /* النطق */
  const pronBefore = g.pron;
  if (FIX.pron[k]) {
    note(g, "pron", g.pron, FIX.pron[k], "تصحيح نطق (قاموس التصحيحات)");
    g.pron = FIX.pron[k];
  } else if (lessonWord[k] && lessonWord[k].w.pron && lessonWord[k].w.pron !== g.pron && (FIX.pron_keep_glossary || []).indexOf(k) < 0) {
    note(g, "pron", g.pron, lessonWord[k].w.pron, "نطق الدرس (نفس الكلمة في " + lessonWord[k].id + ")");
    g.pron = lessonWord[k].w.pron;
  }
  if (/[یک]/.test(g.pron || "")) {
    const fixed = persianFix(g.pron);
    note(g, "pron", g.pron, fixed, "حروف فارسية (ی ک) بدل عربية (ي ك)");
    g.pron = fixed;
  }
  if (!FIX.pron[k] && !(lessonWord[k] && lessonWord[k].w.pron)) {
    const pv = pvNormalize(g);
    if (pv) { note(g, "pron", g.pron, pv, "توحيد پ/ڤ حسب صوت الكلمة في CMUdict"); g.pron = pv; }
  }

  /* IPA */
  const ipaBefore = g.ipa;
  if (!(g.pos === "حرف" && g.ipa)) {
    const ipa = ipaOf(g.en);
    if (ipa) { g.ipa = ipa; g.ipa_source = "cmudict-0.7b"; }
    else { g.ipa = ""; g.ipa_note = "نطق بالحروف بس"; }
    if (g.ipa !== ipaBefore) note(g, "ipa", ipaBefore, g.ipa || "(فاضي: نطق بالحروف بس)", "IPA من CMUdict (أمريكي عام)");
  } else if (g.ipa) {
    g.ipa_source = "letters.json";
  }

  /* بريطاني/أمريكي */
  const u = (UKUS.words || {})[k];
  if (u && u.us && u.uk) g.ukus = "أمريكي " + u.us + " · بريطاني " + u.uk + (FIX.ukus_note && FIX.ukus_note[k] ? " (" + FIX.ukus_note[k] + ")" : "");
  else if (FIX.ukus_note && FIX.ukus_note[k]) g.ukus = FIX.ukus_note[k];
  if (u && u.us && u.uk) g.ukus_source = "wiktionary";

  /* التصنيف */
  if (FIX.pos[k]) { note(g, "pos", g.pos, FIX.pos[k], "تصحيح نوع الكلمة"); g.pos = FIX.pos[k]; }
  else if (!POS_EXCEPT[k] && (g.pos === "اسم" || g.pos === "صفة") && VERB_AR.test(g.ar || "")) {
    note(g, "pos", g.pos, "فعل", "المعنى فعل (يبدأ بـ ي) والنوع كان اسم/صفة");
    g.pos = "فعل";
  }
  if (FIX.level[k]) { note(g, "level", g.level, FIX.level[k], "تصحيح المستوى"); g.level = FIX.level[k]; }
  if (FIX.section[k]) { note(g, "section", g.section, FIX.section[k], "مصطلح مش كروي → General Life English"); g.section = FIX.section[k]; }
  if (FIX.ar[k]) { note(g, "ar", g.ar, FIX.ar[k], "تصحيح/توضيح المعنى (بدون حذف معنى صحيح)"); g.ar = FIX.ar[k]; }

  /* الأمثلة */
  if (FIX.example[k]) {
    note(g, "ex_life", g.ex_life, FIX.example[k].e, "مثال افتراضي «This is X» → جملة حقيقية");
    note(g, "ex_life_ar", g.ex_life_ar, FIX.example[k].a, "ترجمة المثال");
    g.ex_life = FIX.example[k].e;
    g.ex_life_ar = FIX.example[k].a;
    if (g.pitch_from_life) { g.ex_pitch = FIX.example[k].e; g.ex_pitch_ar = FIX.example[k].a; }
  }

  /* الأخطاء الشائعة */
  /* إيه اللي بيتقال في الصوت (لخط الصوت وقت البناء) */
  const isLetterNow = g.pos === "حرف";
  const exHasWord = g.ex_life && g.en && String(g.ex_life).toLowerCase().indexOf(String(g.en).toLowerCase()) >= 0;
  if (isLetterNow) {
    g.say = { mode: "letter", text: g.en + ". " + (g.ex_life || ""), note: "اسم الحرف + صوت الحرف + كلمة المثال (من letters.json)" };
  } else if (exHasWord && String(g.ex_life).trim().toLowerCase() !== String(g.en).trim().toLowerCase()) {
    g.say = { mode: "word+example", text: g.en + ". " + g.ex_life, note: "الكلمة، وقفة قصيرة، ثم المثال" };
  } else {
    g.say = { mode: "word", text: g.en, note: "الكلمة بس (المثال مش بيضيف نطق جديد)" };
  }

  const had = g.mistakes || "";
  g.mistakes = "";
  g.mistake_items = mistakesOf(g, g.ipa);
  const refs = (REFS[k] || []).filter((r) => GRAMMAR[r]);
  if (refs.length) g.mistake_refs = refs;
  if (had && g.mistake_items.length) note(g, "mistakes", had.slice(0, 60), g.mistake_items.map((m) => m.type).join("+"), "قالب عام → خطأ خاص بالكلمة");
  else if (had) note(g, "mistakes", had.slice(0, 60), "(اتشال: ملاحظة القالب مش خاصة بالكلمة)", "حذف ملاحظة القالب العامة");
});

/* ترتيب زي الأول */
merged.sort((a, b) => a.en.localeCompare(b.en));

stats.after = count(merged);

const header = MARK + " " + merged.length + " مصطلح · IPA أمريكي من CMUdict · أخطاء شائعة ٨ أنواع · " + new Date().toISOString().slice(0, 10) + " */";
fs.writeFileSync(D("js/data/glossary.js"),
  header + "\nwindow.GLOSSARY = " + JSON.stringify(merged) + ";\n" +
  "window.GLOSSARY_ALIASES = " + JSON.stringify(alias) + ";\n" +
  "window.GLOSSARY_META = " + JSON.stringify({
    total: merged.length,
    aliases: Object.keys(alias).length,
    ipa_source: "CMUdict 0.7b (General American) + letters.json",
    mistakes: (CM.types || []).length + " أنواع",
    built: "2026-12-28"
  }) + ";\n");

/* الإحصاءات والسجل */
const byLevel = {}, byDomain = {}, bySection = {};
merged.forEach((g) => {
  byLevel[g.level] = (byLevel[g.level] || 0) + 1;
  bySection[g.section] = (bySection[g.section] || 0) + 1;
  (g.domains || []).forEach((d) => { byDomain[d] = (byDomain[d] || 0) + 1; });
});
const mistakeTypeCount = {};
merged.forEach((g) => (g.mistake_items || []).forEach((m) => { mistakeTypeCount[m.type] = (mistakeTypeCount[m.type] || 0) + 1; }));
fs.writeFileSync(D("docs/glossary-stats.json"), JSON.stringify({
  total: merged.length,
  aliasesMerged: Object.keys(alias).length,
  byLevel, byDomain, bySection,
  withIpa: stats.after.ipa,
  ipaFromCmudict: merged.filter((g) => g.ipa_source === "cmudict-0.7b").length,
  ipaFromLetters: merged.filter((g) => g.ipa_source === "letters.json").length,
  ipaNoteOnly: stats.after.ipaNote,
  withUkUs: stats.after.ukus,
  withMistakeItems: stats.after.mistakeItems,
  mistakeItemTypes: mistakeTypeCount,
  grammarTypes: (CM.types || []).length,
  withConfusable: merged.filter((g) => g.confusable).length,
  withRelated: merged.filter((g) => (g.related || []).length).length
}, null, 2));

fs.writeFileSync(D("docs/glossary-audio-manifest.json"), JSON.stringify({
  built: "2026-12-28",
  rule: "letter = اسم الحرف + صوته + كلمة المثال · word+example = الكلمة ثم المثال · word = الكلمة بس",
  accent: "American English",
  counts: merged.reduce((a, g) => { a[g.say.mode] = (a[g.say.mode] || 0) + 1; return a; }, {}),
  items: merged.map((g) => ({ id: g.id, en: g.en, pron: g.pron, ipa: g.ipa, mode: g.say.mode, text: g.say.text }))
}, null, 0));

fs.writeFileSync(D("docs/glossary-fix-log.json"), JSON.stringify({
  built: "2026-12-28",
  rules: FIX.meta.rules,
  before: stats.before,
  after: stats.after,
  droppedDuplicates: dropped,
  aliases: alias,
  changes: log
}, null, 1));

console.log(JSON.stringify({ before: stats.before, after: stats.after, dropped: dropped.length, log: log.length, mistakeTypes: mistakeTypeCount }, null, 1));
