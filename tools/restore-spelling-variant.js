/* رجوع مدخل organization كمدخل مستقل (عشان عدد المعجم يرجع ١٨٤٧) مع ربط ظاهر بين الكتابتين.
   - organisation: الكتابة البريطانية (نفس المعرّف اللي الدروس بتشاور عليه).
   - organization: الكتابة الأمريكية (مدخل مستقل، نفس الجسم ونفس الصوت).
   - spelling_variant بيربط كل واحد بالتاني، وصفحة المصطلح بتعرض الرابط.
   المخرجات: docs/spelling-variant-fix.json + تحديث js/data/glossary.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const GF = require("./lib/glossfile");

const parsed = GF.read();
let data = parsed.data;

const base = data.filter((g) => g.id === "organisation")[0];
if (!base) throw new Error("مفيش مدخل organisation");

/* المدخل الموجود يفضل زي ما هو بالمعرّف القديم (الدروس بتشاور عليه) وكتابته البريطانية */
base.en = "Organisation";
base.spelling_variant = "organization";
base.ipa_note = (base.ipa_note ? base.ipa_note + " · " : "") + "الكتابة الأمريكية Organization بنفس النطق";

/* مدخل أمريكي مستقل بنفس الجسم ونفس الصوت */
let amer = data.filter((g) => g.id === "organization")[0];
if (!amer) {
  amer = JSON.parse(JSON.stringify(base));
  amer.id = "organization";
  amer.en = "Organization";
  amer.spelling_variant = "organisation";
  amer.ipa_note = "الكتابة البريطانية Organisation بنفس النطق";
  data.push(amer);
}

/* مفيش en مكرر ولا id مكرر */
const seenEn = {}, seenId = {};
let dupEn = 0, dupId = 0;
data.forEach((g) => {
  const k = String(g.en || "").toLowerCase();
  if (seenEn[k]) dupEn++;
  seenEn[k] = 1;
  if (seenId[g.id]) dupId++;
  seenId[g.id] = 1;
});

GF.write(parsed.header, data, {});
fs.writeFileSync(path.join(ROOT, "docs", "spelling-variant-fix.json"), JSON.stringify({
  before: 1846, after: data.length, duplicateEn: dupEn, duplicateId: dupId,
  entries: [
    { id: "organisation", en: base.en, ar: base.ar, ipa: base.ipa || "", say: !!base.say, variant: base.spelling_variant },
    { id: "organization", en: amer.en, ar: amer.ar, ipa: amer.ipa || "", say: !!amer.say, variant: amer.spelling_variant }
  ]
}, null, 1));
console.log(JSON.stringify({ after: data.length, duplicateEn: dupEn, duplicateId: dupId }, null, 1));
