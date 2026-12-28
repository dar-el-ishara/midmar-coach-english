/* توثيق إصلاح اتجاه النص المختلط (عربي + إنجليزي) بأرقام من الملفات. */
const fs = require("fs"), path = require("path");
const scan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "docs", "rtl-mixed-scan.json"), "utf8"));
const views = fs.readFileSync(path.join(__dirname, "..", "js", "views.js"), "utf8");
const boot = fs.readFileSync(path.join(__dirname, "..", "js", "boot.js"), "utf8");
const mis = fs.readFileSync(path.join(__dirname, "..", "js", "views-mistakes.js"), "utf8");
const count = (s) => (s.match(/escT\(/g) || []).length;

const md = ["# إصلاح اتجاه النص المختلط (RTL)", "",
  "## المشكلة", "",
  "جملة إنجليزية جوه فقرة عربية بتترسم في سياق RTL، فالنقطة أو الفاصلة اللي في آخر الجملة بتقفز لأول السطر والجملة بتتقري بالعكس.",
  "مثال من U3-3-L01 قبل الإصلاح: السطر الأول «مثال: By the end of the session, players will be» والسطر اللي بعده «.able to press in pairs» (النقطة في أول السطر).",
  "",
  "## الحل", "",
  "- `MCE.isolateLatin(html)` في js/core.js: بيلف كل مقطع لاتيني في `<bdi dir=\"ltr\">`، والنص العربي بيفضل زي ما هو.",
  "- `MCE.escT(text)` = تعقيم HTML بعدها عزل. النص اللي بيتحط في attributes (زي `data-speak`) بيفضل بـ`esc` العادي عشان مفيش وسوم جوه attributes.",
  "- عدد المواضع اللي اتحولت لـescT: views.js " + count(views) + " · boot.js " + count(boot) + " · views-mistakes.js " + count(mis) + ".",
  "",
  "## التغطية (فحص آلي: tools/rtl-mixed-scan.js)", "",
  "| المكان | نصوص فيها عربي + إنجليزي |", "|---|---|",
  "| دروس فيها نص مختلط | " + scan.lessons.mixed + " من " + scan.lessons.total + " |",
  "| حقول الشرح (explain) | " + (scan.lessons.fields.explain || 0) + " |",
  "| أسئلة التدريب | " + (scan.lessons.fields["drills.q"] || 0) + " |",
  "| أسئلة الفهم | " + (scan.lessons.fields["quiz.q"] || 0) + " |",
  "| أهداف الدروس | " + (scan.lessons.fields.goal || 0) + " |",
  "| الشرح الأبسط | " + (scan.lessons.fields["simpler.intro"] || 0) + " |",
  "| القاعدة | " + (scan.lessons.fields["rule.body"] || 0) + " |",
  "| مهام الإنتاج | " + (scan.lessons.fields["produce.prompt"] || 0) + " |",
  "| المعجم | " + scan.glossary.mixed + " |",
  "| الأخطاء الشائعة | " + scan.mistakes.mixed + " |",
  "| المواقف | " + scan.scenarios.mixed + " |",
  "| بنود اختبارات الخروج | " + scan.exittests.mixed + " |",
  "| نصوص الاستماع (هدف السماع) | " + scan.listening.mixed + " |",
  "",
  "كل الحقول دي بتترسم عن طريق escT دلوقتي، فالإصلاح شامل ٣٢٨ درس مش الثمانية الجديدة بس.",
  "",
  "## زيادة على الإصلاح: صيغ القواعد في الدروس الجديدة", "",
  "الصيغ زي «If + had + التصريف التالت» كانت بتخلط عربي جوه إنجليزي فيتقطّع المقطع، فاتكتبت من جديد كوحدة إنجليزية واحدة",
  "(If + had + past participle, would have + past participle) والشرح العربي بعدها، وشيلت المسافة اللي قبل النقطة والفاصلة.",
  "",
  "## الدليل البصري", "",
  "- before-u33.png / after-u33.png: نفس الدرس (U3-3-L01) ونفس الفقرة، قبل وبعد.",
  "- compare-u33.png: تكبير الفقرة قبل (فوق) وبعد (تحت).",
  "- compare-u47.png: نفس الشيء في U4-7-L01 (صيغة الشرطية التالتة).",
  "",
  "## اللي لسه", "",
  "- النص العربي جوه جملة إنجليزية (نادر) بيتعامل معاه بنفس العزل، بس ترتيبه البصري بيفضل تابع للسياق. مش موجود في المحتوى الحالي في الدروس.",
  "- فحص الاتجاه آلي بالمقارنة البصرية على ٤ صفحات؛ مش بديل عن مراجعة بشرية لكل صفحة."
].join("\n") + "\n";
fs.writeFileSync(path.join(__dirname, "..", "docs", "rtl-fix.md"), md);
console.log("escT sites:", count(views), count(boot), count(mis));
