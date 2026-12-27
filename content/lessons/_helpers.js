/* أدوات بناء محتوى الدروس: بيانات + مولّدات أسئلة صحيحة */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const letters = require(path.join(ROOT, "content/datasets/letters.json"));
const extra = require(path.join(ROOT, "content/datasets/extra-sounds.json"));
const words = require(path.join(ROOT, "content/datasets/coach-words.json"));
const byLetter = Object.fromEntries(letters.map((l) => [l.L, l]));

let counter = 0;
function mkMcq(q, correct, wrongs, why) {
  const opts = wrongs.slice();
  const pos = counter++ % (opts.length + 1);
  opts.splice(pos, 0, correct);
  return { dim: "meaning", type: "mcq", q, options: opts, answer: pos, why: why || "" };
}
function mcqDim(dim, q, correct, wrongs, why) {
  const d = mkMcq(q, correct, wrongs, why);
  d.dim = dim;
  return d;
}
function order(q, answer, ar, wordsArr) {
  return { dim: "sentence", type: "order", q, words: wordsArr, answer, ar };
}
function typeDrill(dim, q, answer, ar) {
  return { dim, type: "type", q, answer, ar };
}
function listen(word, correct, wrongs, why) {
  const d = mkMcq("اسمع الكلمة واختار معناها", correct, wrongs, why);
  d.type = "listen";
  d.dim = "meaning";
  d.word = word;
  return d;
}
function letterWords(subset) {
  return subset.map((L) => {
    const l = byLetter[L];
    return { en: l.L, ar: "حرف " + l.L, pron: l.name_ar, pos: "حرف", ipa: l.ipa_name,
      ex: { e: l.word, a: l.word_ar }, pitch: l.word + " — " + l.word_ar };
  });
}
function letterSounds(subset) {
  return subset.map((L) => {
    const l = byLetter[L];
    return { sym: l.L, name_ar: l.name_ar, ipa: l.sound_ipa, example: { en: l.word, ar: l.word_ar }, tip: l.tip };
  });
}
function wordEntry(o) {
  return { en: o.en, ar: o.ar, pron: o.pron || "", pos: o.pos || "اسم", ipa: o.ipa || "",
    ex: o.ex || { e: o.en, a: o.ar }, pitch: o.pitch || "" };
}
function cmdWords(list) {
  return list.map((en) => {
    const c = words.commands.find((x) => x.en === en);
    return { en: c.en, ar: c.ar, pron: c.pron, pos: "فعل أمر", ex: { e: c.pitch, a: c.ar }, pitch: c.pitch };
  });
}
function numWord(n) {
  const m = words.numbersWords;
  if (m[String(n)]) return m[String(n)];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10, u = n % 10;
    return m[String(t)] + "-" + m[String(u)];
  }
  return String(n);
}
function numAr(n) {
  const ones = ["صفر","واحد","اتنين","تلاتة","أربعة","خمسة","ستة","سبعة","تمانية","تسعة","عشرة","حداشر","اتناشر","تلتاشر","أربعتاشر","خمستاشر","ستاشر","سبعتاشر","تمنتاشر","تسعتاشر"];
  if (n <= 19) return ones[n];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10, u = n % 10;
    const tens = { 20:"عشرين",30:"تلاتين",40:"أربعين",50:"خمسين",60:"ستين",70:"سبعين",80:"تمنين",90:"تسعين" };
    return u ? ones[u] + " و" + tens[t] : tens[t];
  }
  return String(n);
}
function numWordsRange(from, to) {
  const out = [];
  for (let n = from; n <= to; n++) out.push({ en: numWord(n), ar: numAr(n), pron: numWord(n), pos: "عدد", ex: { e: "Number " + n + ": " + numWord(n) + ".", a: "الرقم " + n + " = " + numAr(n) }, pitch: "Do " + numWord(n) + " reps." });
  return out;
}
module.exports = { letters, extra, words, byLetter, mkMcq, mcqDim, order, typeDrill, listen, letterWords, letterSounds, wordEntry, cmdWords, numWord, numAr, numWordsRange };

/* درس مفردات عام: يولّد 5 تدريبات (الأبعاد الخمسة) من كلمات الدرس نفسه */
function vocabLesson(o) {
  const ws = o.words;
  const w = (i) => ws[i % ws.length];
  const drills = [
    mcqDim("meaning", "إيه معنى «" + w(0).en + "»؟", w(0).ar, [w(1).ar, w(2).ar, w(3).ar], w(0).en + " = " + w(0).ar),
    mcqDim("word", "عايز تقول «" + w(1).ar + "» — أنهي كلمة إنجليزية؟", w(1).en, [w(0).en, w(2).en, w(3).en], w(1).ar + " = " + w(1).en),
    order("رتّب الجملة", o.pitchUse.items[0].e, o.pitchUse.items[0].a, o.pitchUse.items[0].e.split(" ").sort((a, b) => a.length - b.length)),
    mcqDim("conversation", "المدرب قال: «" + o.pitchUse.items[0].e + "» — إيه اللي بيطلبه؟", o.pitchUse.items[0].a, [w(2).ar, w(3).ar, o.life.items[0].a], "الجملة معناها: " + o.pitchUse.items[0].a),
    mcqDim("pitch", "اللاعب محتاج «" + w(2).ar + "» — تقول إيه في الملعب؟", w(2).en, [w(0).en, w(1).en, w(3).en], w(2).ar + " = " + w(2).en)
  ];
  return {
    id: o.id, titleEn: o.titleEn, goal: o.goal, minutes: o.minutes || 20,
    explain: o.explain, words: ws, sounds: o.sounds || [], rule: o.rule || null,
    life: o.life, pitchUse: o.pitchUse, produce: o.produce,
    drills: drills.concat(o.extraDrills || []), quiz: o.quiz,
    review: { cards: ws.slice(0, 8).map((x) => ({ front: x.en, back: x.ar })), prev: o.prev || [] },
    simpler: o.simpler, altExamples: o.altExamples
  };
}
module.exports.vocabLesson = vocabLesson;
module.exports.w = wordEntry;
