/* مراجعة قبول المعجم على ٥ محاور + معالجة الـ٩ مصطلحات اللي بلا IPA موثوق.
   المحاور: الكتابة · المعنى · الترجمة العربية · السياق (مثال + نوع) · النطق.
   قاعدة صارمة: ممنوع اختراع IPA. أي نطق جديد له مصدر مكتوب (CMUdict في الريبو أو ويكاموس برابط).
   الترتيب: بنطبّق إصلاحات النطق الأول، بعدين بنفحص البيانات النهائية، عشان الأرقام تعكس اللي اتسلّم.
   المخرجات: docs/glossary-acceptance.md/json · docs/ipa-fixes.json · docs/human-review/terms-need-expert.md · docs/human-review/pitch-examples-ar.md */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const gfile = path.join(ROOT, "js", "data", "glossary.js");

/* ---------- ١) قراءة المعجم ---------- */
const raw = fs.readFileSync(gfile, "utf8");
const dataStart = raw.indexOf("[");
const header = raw.slice(0, dataStart);
const data = JSON.parse(raw.slice(dataStart).replace(/;\s*$/, ""));

/* ---------- ٢) النطق: مصادر حقيقية ---------- */
const WIKT = "https://en.wiktionary.org/wiki/";
const IPA_FIX = {
  "acl-injury": {
    ipa: "ˌeɪ siː ˈɛl ˈɪndʒɚi",
    source: "CMUdict 0.7b (أسماء الحروف A وC وL + كلمة injury) · " + WIKT + "injury",
    note: "الأحرف من مدخلات CMUdict للحروف، وinjury /ˈɪndʒɚi/ من نفس القاموس"
  },
  "adductors": { ipa: "əˈdʌktəɹz", source: WIKT + "adductor (General American /əˈdʌktəɹ/) + جمع s", note: "الجمع بإضافة z على نهاية المفرد المنشورة" },
  "futsal-ball": { ipa: "ˈfʊtsæl bɔl", source: WIKT + "futsal (/ˈfʊtsæl/) + CMUdict ball (/ˈbɔl/)", note: "كلمتين، كل واحدة من مصدرها" },
  "glutes": { ipa: "ɡluːts", source: WIKT + "glute (/ɡluːt/) + جمع s", note: "الجمع بإضافة s على نهاية المفرد المنشورة" },
  "ppda": { ipa: "ˌpiː piː ˈdiː ˈeɪ", source: "CMUdict 0.7b (أسماء الحروف P وD وA)", note: "اختصار بيتنطق حروف، والنطق من مدخلات الحروف" },
  "rpe": { ipa: "ˌɑr piː ˈiː", source: "CMUdict 0.7b (أسماء الحروف R وP وE)", note: "اختصار بيتنطق حروف، والنطق من مدخلات الحروف" }
};
const NO_SOURCE = {
  "periodization": "ويكاموس فيه الصفحة بس مفيهاش IPA منشور",
  "plyometrics": "ويكاموس بيقول الصفحة محتاجة تسجيل نطق ومفيش IPA منشور",
  "zonal-marking": "ويكاموس فيه /ˈzəʊnəl/ بريطاني بس؛ مفيش نطق أمريكي منشور، وممنوع نخترع"
};
const applied = [];
data.forEach((g) => {
  const fix = IPA_FIX[g.id];
  if (fix) {
    applied.push({ id: g.id, en: g.en, before: { ipa: g.ipa || "", ipa_source: g.ipa_source || "", ipa_note: g.ipa_note || "" }, after: { ipa: fix.ipa, ipa_source: fix.source, ipa_note: fix.note } });
    g.ipa = fix.ipa; g.ipa_source = fix.source; g.ipa_note = fix.note;
  } else if (NO_SOURCE[g.id]) {
    g.ipa = ""; g.ipa_source = ""; g.ipa_note = "مفيش IPA موثوق";
  }
});
fs.writeFileSync(gfile, header + JSON.stringify(data) + ";\n");
fs.writeFileSync(path.join(ROOT, "docs", "ipa-fixes.json"), JSON.stringify({ applied: applied.length, entries: applied, noSource: NO_SOURCE }, null, 1));

/* ---------- ٣) الفحص على ٥ محاور (على البيانات النهائية) ---------- */
const AR = /[\u0600-\u06FF]/;
const seenEn = {};
const rows = [];
const issues = { writing: [], meaning: [], translation: [], context: [], pron: [] };
data.forEach((g) => {
  const en = String(g.en || "").trim();
  const ar = String(g.ar || "").trim();
  const st = { id: g.id, en, ar, pos: g.pos || "", level: g.level || "", ipa: g.ipa || "", status: "ok", problems: [] };
  if (!en) { st.problems.push("writing: مفيش مصطلح إنجليزي"); issues.writing.push(g.id); }
  else if (!/^[A-Za-z][A-Za-z0-9 '’\-\.,;:\?\!\/&()]*$/.test(en)) { st.problems.push("writing: فيه رمز غريب"); issues.writing.push(g.id); }
  const key = en.toLowerCase();
  if (seenEn[key]) { st.problems.push("writing: مكرر مع " + seenEn[key]); issues.writing.push(g.id); }
  else seenEn[key] = g.id;
  if (en !== en.replace(/\s+/g, " ")) { st.problems.push("writing: مسافات زيادة"); issues.writing.push(g.id); }
  if (!ar) { st.problems.push("meaning: مفيش معنى عربي"); issues.meaning.push(g.id); }
  else if (ar.length < 2) { st.problems.push("meaning: معنى قصير أوي"); issues.meaning.push(g.id); }
  if (ar) {
    const outside = ar.replace(/\([^)]*\)/g, "").replace(/\[[^\]]*\]/g, "");
    const latOut = (outside.match(/[A-Za-z]/g) || []).length;
    if (latOut > 0 && latOut / Math.max(1, ar.length) > 0.25) { st.problems.push("translation: حروف إنجليزي جوه الترجمة"); issues.translation.push(g.id); }
    if (!AR.test(ar)) { st.problems.push("translation: الترجمة مش عربية"); issues.translation.push(g.id); }
  }
  if (!g.ex_life && !g.ex_pitch) { st.problems.push("context: مفيش مثال"); issues.context.push(g.id); }
  if (g.ex_pitch && !g.ex_pitch_ar) { st.problems.push("context: مثال الملعب بلا ترجمة عربية"); issues.context.push(g.id); }
  if (!g.pos) { st.problems.push("context: مفيش نوع الكلمة"); issues.context.push(g.id); }
  if (!g.ipa) { st.problems.push("pron: مفيش IPA موثوق (" + (NO_SOURCE[g.id] || "مفيش مصدر") + ")"); issues.pron.push(g.id); }
  st.status = st.problems.length ? "needs-review" : "ok";
  rows.push(st);
});

const withIpa = data.filter((g) => g.ipa).length;
const summary = {
  total: data.length, withIpa, withoutIpa: data.length - withIpa, ipaFixedNow: applied.length,
  needsExpert: issues.pron.length, okAllAxes: rows.filter((r) => r.status === "ok").length,
  needsReview: rows.filter((r) => r.status !== "ok").length,
  issues: Object.keys(issues).map((k) => ({ axis: k, count: new Set(issues[k]).size }))
};
fs.writeFileSync(path.join(ROOT, "docs", "glossary-acceptance.json"), JSON.stringify({ summary, rows }, null, 1));

const md = ["# قبول المعجم — فحص على ٥ محاور", "",
  "المحاور: الكتابة · المعنى · الترجمة العربية · السياق (مثال + نوع الكلمة) · النطق.", "",
  "| البند | العدد |", "|---|---|",
  "| مصطلحات في الملف | " + summary.total + " |",
  "| فيها IPA موثّق | " + summary.withIpa + " |",
  "| من غير IPA موثوق (مكتوب عليها كده) | " + summary.withoutIpa + " |",
  "| اتحلّوا الجولة دي بمصدر حقيقي | " + summary.ipaFixedNow + " |",
  "| محتاجين خبير نطق | " + summary.needsExpert + " |",
  "| سليمة على الخمس محاور | " + summary.okAllAxes + " |",
  "| محتاجة مراجعة | " + summary.needsReview + " |",
  "", "## مشاكل على المحاور", "", "| المحور | عدد المصطلحات |", "|---|---|",
  ...summary.issues.map((i) => "| " + i.axis + " | " + i.count + " |"),
  "", "## اللي اتحل في النطق (مصدر لكل واحد)", "", "| المصطلح | IPA | المصدر |", "|---|---|---|",
  ...applied.map((a) => "| " + a.en + " | /" + a.after.ipa + "/ | " + a.after.ipa_source + " |"),
  "", "## اللي لسه بلا IPA (مفيش مصدر، ومفيش اختراع)", "",
  ...Object.keys(NO_SOURCE).map((k) => "- `" + k + "` — " + NO_SOURCE[k])
];
fs.writeFileSync(path.join(ROOT, "docs", "glossary-acceptance.md"), md.join("\n") + "\n");

/* ملف واحد: كل مصطلح محتاج خبير بالاسم */
const expert = rows.filter((r) => r.problems.length);
fs.writeFileSync(path.join(ROOT, "docs", "human-review", "terms-need-expert.md"), [
  "# مصطلحات محتاجة خبير (ملف واحد بالاسم)", "",
  "**مفيش مراجعة بشرية اتعملت.** دي قايمة عمل للخبير، مش نتيجة.", "",
  "| # | المصطلح | العربي | المستوى | المشكلة |", "|---|---|---|---|---|",
  ...expert.map((r, i) => "| " + (i + 1) + " | " + r.en + " | " + r.ar + " | " + (r.level || "—") + " | " + r.problems.join(" · ") + " |"),
  "", "المجموع: " + expert.length + " مصطلح."
].join("\n") + "\n");

/* ملف عمل: أمثلة الملعب اللي محتاجة ترجمة عربية */
const pitch = data.filter((g) => g.ex_pitch && !g.ex_pitch_ar);
fs.writeFileSync(path.join(ROOT, "docs", "human-review", "pitch-examples-ar.md"), [
  "# أمثلة ملعب محتاجة ترجمة عربية", "",
  pitch.length ? "**قايمة عمل.** السطور دي لسه بلا ترجمة عربية." : "خلصت: كل أمثلة الملعب بقى ليها ترجمة عربية (docs/pitch-ar-fixes.json). الملف ده بيفضل فاضي كإشارة إن مفيش حاجة ناقصة.", "",
  "العدد: " + pitch.length + " مصطلح.", "",
  "| # | المصطلح | الجملة الإنجليزية | الترجمة (تتكتب) |", "|---|---|---|---|",
  ...pitch.map((g, i) => "| " + (i + 1) + " | " + g.en + " | " + g.ex_pitch + " |  |")
].join("\n") + "\n");

console.log(JSON.stringify(summary, null, 1));
