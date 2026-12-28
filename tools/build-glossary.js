/* بناء المعجم: مصطلحات التطبيق القديم (استفادة فقط، بدون تعديل) + كلمات الدروس */
const fs = require("fs"), path = require("path");
const { toAmerican } = require("./americanize-lib");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);

const SEC_DOMAIN = {
  sec01: "D01", sec02: "D02", sec03: "D06", sec04: "D08", sec05: "D07", sec06: "D05",
  sec07: "D08", sec08: "D08", sec09: "D07", sec10: "D10", sec11: "D06", sec12: "D13",
  sec13: "D12", sec14: "D14", sec15: "D09", sec16: "D11", sec17: "D18", sec18: "D16",
  sec19: "D05", sec20: "D04"
};
const LEVEL_MAP = { "0": "Pre-A1", A1: "A1", A2: "A2", B1: "B1", B2: "B2", C1: "C1" };
const STAGE_LEVEL = { S0: "Pre-A1", S1: "A1", S2: "A1", S3: "A2", S4: "B1", S5: "B2" };

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
}

function main() {
  const C = require("./build.js");
  const cur = JSON.parse(fs.readFileSync(D("js/data/curriculum.js"), "utf8").replace(/^[\s\S]*?window\.CURRICULUM = /, "").replace(/;\s*$/, ""));
  const out = new Map();

  /* 1) مصطلحات التطبيق القديم */
  const old = JSON.parse(fs.readFileSync("/workspace/oldharvest/data.js", "utf8").replace(/^window\.APP_DATA\s*=\s*/, "").replace(/;\s*$/, ""));
  const secTitle = {};
  old.sections.forEach((s) => { secTitle[s.id] = s.title; });
  let fromOld = 0;
  old.terms.forEach((t) => {
    const en = String(t.en || "").trim();
    if (!en) return;
    const key = en.toLowerCase();
    if (out.has(key)) return;
    const ex1 = t.s1 || {}, ex2 = t.s2 || {};
    out.set(key, {
      id: slug(en), en,
      ar: t.ar || "",
      pron: t.tr || "",
      ipa: "",
      pos: t.pos || "",
      usage: t.use || t.def || "",
      ex_life: ex1.e || "", ex_life_ar: ex1.a || "",
      ex_pitch: ex2.e || "", ex_pitch_ar: ex2.a || "",
      related: Array.isArray(t.rel) ? t.rel : [],
      confusable: t.vs || "",
      mistakes: t.sub || "",
      level: LEVEL_MAP[t.level] || "A1",
      section: "football",
      domains: [SEC_DOMAIN[t.sec] || "D02"],
      topic: secTitle[t.sec] || "",
      first_lesson: "",
      source: "old-app"
    });
    fromOld++;
  });

  /* 2) كلمات الدروس (المصدر الأدق: الدرس اللي بيقدم الكلمة) */
  let fromLessons = 0, merged = 0;
  const lessonFiles = ["lessons-pre-a1.js", "lessons-a1.js", "lessons-a2.js", "lessons-b1.js", "lessons-b2.js"];
  for (const f of lessonFiles) {
    const p = D("js/data/" + f);
    if (!fs.existsSync(p)) continue;
    const raw = fs.readFileSync(p, "utf8");
    const jsonText = raw.replace(/^[\s\S]*?Object\.assign\(window\.LESSONS \|\| \{\}, /, "").replace(/\);\s*$/, "");
    let lessons;
    try { lessons = JSON.parse(jsonText); } catch (e) { console.error("skip", f, e.message); continue; }
    Object.keys(lessons).forEach((id) => {
      const les = lessons[id], meta = cur.lessonsMeta[id] || {};
      (les.words || []).forEach((w) => {
        const en = String(w.en || "").trim();
        if (!en || en.length > 40) return;
        const key = en.toLowerCase();
        const ex = w.ex || {};
        const base = {
          en, ar: w.ar || "", pron: w.pron || "", ipa: w.ipa || "", pos: w.pos || "",
          ex_life: ex.e || "", ex_life_ar: ex.a || "",
          ex_pitch: w.pitch || "", ex_pitch_ar: "",
          level: STAGE_LEVEL[meta.stage] || "A1",
          section: (["D02","D03","D04"].indexOf(meta.domain) >= 0 ? "general" : "football"),
          domains: [meta.domain || "D02"], first_lesson: id, topic: meta.title_ar || ""
        };
        if (out.has(key)) {
          const cur0 = out.get(key);
          ["ar", "pron", "ipa", "pos", "ex_life", "ex_life_ar", "ex_pitch", "ex_pitch_ar"].forEach((k) => {
            if (!cur0[k] && base[k]) cur0[k] = base[k];
          });
          if (!cur0.first_lesson) cur0.first_lesson = id;
          if (!cur0.domains || !cur0.domains.length) cur0.domains = base.domains;
          if (!cur0.usage) cur0.usage = "بيتقال في: " + (meta.title_ar || "الحصة");
          merged++;
        } else {
          out.set(key, Object.assign({ id: slug(en), related: [], confusable: "", mistakes: "", usage: "بيتقال في: " + (meta.title_ar || "الحصة"), source: "lesson" }, base));
          fromLessons++;
        }
      });
    });
  }


  const list = [...out.values()].sort((a, b) => a.en.localeCompare(b.en));
  const seen = new Set();
  list.forEach((g) => { let id = g.id; let i = 2; while (seen.has(id)) { id = g.id + "-" + i++; } g.id = id; seen.add(id); });
  /* 3) ملاحظات أخطاء مبنية على حروف الكلمة نفسها (مش تخمين) */
  const soundNotes = [
    [/p/i, "فيها صوت P: بيتنطق «پ» (نفخة هوا) مش «ب» — pass مش «باس»."],
    [/v/i, "فيها صوت V: بيتنطق «ڤ» (الشفة على الأسنان مع صوت) مش «ف» — voice مش «فويس»."],
    [/th/i, "فيها TH: اللسان بين الأسنان — ث أو ذ، مش «ت» ولا «س»."],
    [/^[^aeiou]*[bcdfgkpt][bcdfgkpt]/i, "أول الكلمة ساكنين ورا بعض: متحطش حركة بينهم — stop مش «ستوپ»."]
  ];
  list.forEach((g) => {
    if (!g.mistakes) {
      for (const [re, note] of soundNotes) {
        if (re.test(g.en)) { g.mistakes = note; break; }
      }
    }
    if (!g.ex_pitch) { g.ex_pitch = g.ex_life; g.ex_pitch_ar = g.ex_life_ar; g.pitch_from_life = true; }
    /* لو المثال الكروي هو نفسه مثال الحياة ومفيش ترجمة عربية للكروي، ناخد نفس الترجمة (مش ترجمة مخترعة).
       اتضاف ٢٨/١٢ بعد التدقيق: ٤٣ مصطلح عندهم ex_pitch == ex_life و ex_pitch_ar فاضي. */
    if (g.ex_pitch && !g.ex_pitch_ar && g.ex_life && g.ex_pitch === g.ex_life && g.ex_life_ar) {
      g.ex_pitch_ar = g.ex_life_ar; g.pitch_from_life = true;
    }
    if (!g.confusable) g.confusable = "";
  });



  fs.writeFileSync(D("js/data/glossary.js"), "/* المعجم — " + list.length + " مصطلح */\nwindow.GLOSSARY = " + toAmerican(JSON.stringify(list)) + ";\n");

  const byLevel = {}, byDomain = {}, withIpa = list.filter((g) => g.ipa).length,
    withUsage = list.filter((g) => g.usage).length,
    withLife = list.filter((g) => g.ex_life).length,
    withPitch = list.filter((g) => g.ex_pitch).length,
    withConf = list.filter((g) => g.confusable).length,
    withMist = list.filter((g) => g.mistakes).length,
    withRelated = list.filter((g) => (g.related || []).length).length;
  list.forEach((g) => { byLevel[g.level] = (byLevel[g.level] || 0) + 1; (g.domains || []).forEach((d) => { byDomain[d] = (byDomain[d] || 0) + 1; }); });
  const stats = { total: list.length, fromOld, fromLessons, merged, withIpa, withUsage, withLife, withPitch, withConf, withMist, withRelated, byLevel, byDomain };
  fs.writeFileSync(D("docs/glossary-stats.json"), JSON.stringify(stats, null, 2));
  console.log(JSON.stringify(stats, null, 1));
}
main();
