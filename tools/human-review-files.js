/* توليد ملفات المراجعة البشرية الستة (ما عدا ملف IPA اللي بيتولد من glossary-review.js).
   كل ملف: المحتوى المطلوب · سبب الحاجة لبشري · المختص · قائمة تحقق · حالة المراجعة. الأرقام محسوبة من الملفات. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const ctx = { window: {}, console };
vm.createContext(ctx);
["curriculum", "lessons-pre-a1", "lessons-a1", "lessons-a2", "lessons-b1", "lessons-b2", "glossary"].forEach((f) => vm.runInContext(fs.readFileSync(D("js/data/" + f + ".js"), "utf8"), ctx));
const L = ctx.window.LESSONS, G = ctx.window.GLOSSARY;

const words = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const models = ["U4-1-L07", "U5-2-L08", "U5-3-L08", "U5-6-L09"].map((id) => {
  const p = (L[id].produce || []).find((x) => x.type === "write");
  return { id, prompt: p.prompt, need: parseInt((p.prompt.match(/(\d{3})/) || [0, 0])[1], 10) || 150, have: words(p.model), model: p.model };
});
const s5 = Object.keys(L).filter((id) => /^U5-/.test(id));
const s4 = Object.keys(L).filter((id) => /^U4-/.test(id));
const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const avgS5 = avg(s5.map((id) => (L[id].explain || []).join(" ").length));
const avgS4 = avg(s4.map((id) => (L[id].explain || []).join(" ").length));
const b2 = s5.filter((id) => (L[id].rule ? 1 : 0)).length;
const pitchWords = Object.keys(L).reduce((n, id) => n + (L[id].words || []).filter((w) => w.pitch).length, 0);
const pitchS45 = [...s4, ...s5].reduce((n, id) => n + (L[id].words || []).filter((w) => w.pitch).length, 0);
const listening = fs.readdirSync(D("content/listening/scripts")).filter((f) => f.endsWith(".txt"));
const listenWords = listening.map((f) => words(fs.readFileSync(D("content/listening/scripts/" + f), "utf8")));

const dir = D("docs/human-review");
fs.mkdirSync(dir, { recursive: true });

function file(name, title, body) {
  fs.writeFileSync(path.join(dir, name), "# " + title + "\n\n**حالة المراجعة:** لم تبدأ\n\n" + body + "\n");
}

file("long-writing-models.md", "مراجعة بشرية — نماذج الكتابة الطويلة (150/300/400 كلمة)", [
  "**المحتوى المطلوب:** " + models.length + " مهمة كتابة في S4/S5 نماذجها أقصر من المطلوب:", "",
  "| الدرس | المطلوب | طول النموذج الحالي |", "|---|---|---|",
  ...models.map((m) => "| " + m.id + " | " + m.need + " كلمة | " + m.have + " كلمة |"), "",
  "**ليه محتاج بشري:** نموذج ٤٠٠ كلمة تقرير تحليل مباراة محتاج لغة تقرير حقيقية (بنية فقرات، مصطلحات، أرقام متسقة) — مش تكرار جمل. الأرقام في النموذج لازم تبقى متسقة مع بعضها.",
  "", "**المختص:** مدرس إنجليزي متخصص في الإنجليزية للأغراض المهنية (ESP) أو مدرب UEFA B بيكتب تقارير بالإنجليزي.",
  "", "**قائمة التحقق للمراجع:**",
  "- [ ] النموذج بالطول المطلوب (±١٠٪)",
  "- [ ] البنية مطابقة للمطلوب في المهمة (فقرات/أقسام)",
  "- [ ] كل الأرقام متسقة مع بعضها (نسبة الإنقاذ = الإنقاذات ÷ التسديدات)",
  "- [ ] مستوى اللغة B1/B2 مش C1",
  "- [ ] مفيش ادعاء مصدر أو رقم بلا سياق"
].join("\n"));

file("b2-depth.md", "مراجعة بشرية — عمق مستوى B2 (S5)", [
  "**المحتوى المطلوب:** " + s5.length + " درس في S5. متوسط طول الشرح: S4 = " + avgS4 + " حرف · S5 = " + avgS5 + " حرف. دروس فيها `rule` (قاعدة نحوية) في S5: " + b2 + " من " + s5.length + ".",
  "", "الفرق الحقيقي بين B1 وB2 المفروض يكون في: inversion بعد النفي · cleft sentences · mixed conditionals · passive reporting (It is said that…) · hedging (might/may/tend to) · تمييز الأزمنة الدقيقة.",
  "", "**ليه محتاج بشري:** قرار منهجي — هل نضيف ٦–٨ دروس قواعد B2 (يعني تغيير في خريطة المنهج والاختبارات) ولا S5 يفضل مفردات وتقييم؟ القرار ده لمحمد مع مدرس، مش للوكيل.",
  "", "**المختص:** مدرس إنجليزي + مصمم منهج CEFR.",
  "", "**قائمة التحقق للمراجع:**",
  "- [ ] فيه فرق مقاس بين شرح S4 وS5 (طول + تعقيد)",
  "- [ ] كل قاعدة B2 ليها درس مستقل + تدريب",
  "- [ ] اختبار خروج B2 بيقيس القواعد دي",
  "- [ ] مفيش محتوى C1 متسرب لمستوى B2"
].join("\n"));

file("graduation-project.md", "مراجعة بشرية — معايير تصحيح مشروع التخرج (U5-6-L08)", [
  "**المحتوى المطلوب:** مشروع التخرج ٥ وثائق (خطة حصة · تقرير لاعب · تحليل مباراة · إيميل رسمي · سيرة). كل وثيقة حاليًا سطر واحد من غير عدد كلمات ولا نموذج ولا معايير تصحيح.",
  "", "**ليه محتاج بشري:** معايير التصحيح (rubric) قرار تقييمي: إيه اللي يخلي التقرير «ناجح»؟ مين يقيسه؟ الوكيل يقدر يكتب rubric مقترح بس مش يقره.",
  "", "**المختص:** مقيّم معتمد (UEFA/CAF) أو مدرس إنجليزي بيقيّم كتابة مهنية.",
  "", "**قائمة التحقق للمراجع:**",
  "- [ ] لكل وثيقة: عدد كلمات + نموذج + ٣ معايير على الأقل",
  "- [ ] كل معيار له وزن ومستوى (ناجح/جيد/ممتاز)",
  "- [ ] مفيش معيار «ذوقي» مش قابل للقياس",
  "- [ ] المشروع كله ليه درجة نجاح واضحة"
].join("\n"));

file("listening-scripts.md", "مراجعة بشرية — نصوص الاستماع الـ٣٠", [
  "**المحتوى المطلوب:** " + listening.length + " نص استماع في content/listening/scripts. الأطوال: " + Math.min.apply(null, listenWords) + "–" + Math.max.apply(null, listenWords) + " كلمة (متوسط " + avg(listenWords) + "). كل نص متولّد آليًا وبيراجعه مدرس.",
  "", "**ليه محتاج بشري:** النص هو اللي بيتولّد منه الصوت، فأي جملة غريبة أو مصطلح غلط بتتسمع للمتعلم زي ما هي. مراجعة مدرس مش رفاهية.",
  "", "**المختص:** مدرس إنجليزي (يفضل ناطق أصلي) بيعرف سياق تدريب الكورة.",
  "", "**قائمة التحقق للمراجع:**",
  "- [ ] كل جملة إنجليزي طبيعي ومنطوق زي ما المدرب بيقول",
  "- [ ] المصطلح الكروي صح في سياقه",
  "- [ ] مفيش رقم أو ادعاء بلا سياق",
  "- [ ] الأطوال مناسبة للمستوى (Pre-A1 قصير جدًا · B1 أطول)",
  "- [ ] مفيش محتوى غير لائق"
].join("\n"));

file("pitch-examples.md", "مراجعة بشرية — أمثلة الكلمات الكروية", [
  "**المحتوى المطلوب:** " + pitchWords + " كلمة في الدروس عندها مثال كروي خاص، منهم " + pitchS45 + " في S4/S5.",
  "", "الأمثلة الكروية هي اللي بتعلّم المدرب يستخدم المصطلح في الملعب مش في الكتاب. المصطلح اللي مثاله مش طبيعي بيثبّت لغة مش بتتقال.",
  "", "**ليه محتاج بشري:** الحكم على «الجملة دي بتتقال فعلًا في أكاديمية إنجليزية؟» محتاج خبرة ميدانية.",
  "", "**المختص:** مدرب كورة مصري شغال (أو شغال قبل كده) في أكاديمية إنجليزية/دولية.",
  "", "**قائمة التحقق للمراجع:**",
  "- [ ] الجملة بتتقال فعلًا في التمرين (مش ترجمة حرفية)",
  "- [ ] المصطلح مستخدم في سياقه الصح (اسم/فعل/أمر)",
  "- [ ] مفيش كلمة عربي مدسوسة في مثال إنجليزي",
  "- [ ] الأمثلة المتشابهة مش مكررة بلا داعي"
].join("\n"));

console.log(JSON.stringify({ files: 6, listening: listening.length, pitchWords, avgS5, avgS4 }));
