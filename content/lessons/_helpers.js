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
/* ترجمة جملة الأمر نفسها (مش الكلمة بس) — عشان المثال الإنجليزي يبقى مترجم كامل. */
const COMMAND_SENTENCE_AR = {
  "Stand on the line.": "قف على الخط.", "Stop! Stop the ball.": "قف! وقّف الكورة.", "Go on my whistle.": "ابدأ على صفارتي.",
  "Come here, please.": "تعالى هنا لو سمحت.", "Look at the ball.": "بص على الكورة.", "Listen to me.": "اسمع كلامي.",
  "Pass the ball.": "مرّر الكورة.", "Shoot first time.": "سدد من أول لمسة.", "Run to the cone.": "اجري للمخروط.",
  "Jog two laps.": "اجري جري خفيف لفتين.", "Sprint ten meters.": "اجري بأقصى سرعة عشرة متر.", "Jump and head the ball.": "انط واضرب الكورة برأسك.",
  "Turn with the ball.": "لُف بالكورة.", "Kick with your laces.": "ارفس بمشط القدم.", "Throw the ball in.": "ارمِ الكورة من التماس.",
  "Catch the ball.": "امسك الكورة.", "Wait for the pass.": "استنى التمريرة.", "Start on my signal.": "ابدأ على إشارتي.",
  "Finish the move.": "خلّص الهجمة.", "Change sides.": "غيّر الجهات.", "Follow your pass.": "اتبع تمريرتك.",
  "Watch the far post.": "راقب القائم البعيد.", "Take one step back.": "خد خطوة لورا.", "Give me the ball.": "إدّيني الكورة."
};
function cmdWords(list) {
  return list.map((en) => {
    const c = words.commands.find((x) => x.en === en);
    return { en: c.en, ar: c.ar, pron: c.pron, pos: "فعل أمر", ex: { e: c.pitch, a: COMMAND_SENTENCE_AR[c.pitch] || c.ar }, pitch: c.pitch };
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
    const tens = { 20:"عشرين",30:"تلاتين",40:"أربعين",50:"خمسين",60:"ستين",70:"سبعين",80:"تمانين",90:"تسعين" };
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
function shuffleTokens(sentence) {
  /* ترتيب ثابت في كل بناء (مش عشوائي)، بس مش مرتّب بطول الكلمة:
     التدقيق لقى أول توكن دايمًا أقصر كلمة (إشارة مجانية للحل) و١٨ جملة كانت معروضة بالترتيب الصح. */
  const ws = String(sentence).trim().split(/\s+/);
  let seed = 7;
  for (const ch of sentence) seed = (seed * 31 + ch.codePointAt(0)) % 1000003;
  const arr = ws.map((w, i) => ({ w, k: (seed * (i + 11) + 13) % 997 }));
  arr.sort((a, b) => a.k - b.k);
  const out = arr.map((x) => x.w);
  if (out.join(" ") === ws.join(" ")) out.push(out.shift());
  return out;
}
function vocabLesson(o) {
  const ws = o.words;
  const w = (i) => ws[i % ws.length];
  /* كل جمل الدرس (كروي + حياتي + بديل + أبسط) في مكان واحد */
  const pairs = [].concat(o.pitchUse.items || [], o.life.items || [], o.altExamples || [], (o.simpler && o.simpler.examples) || []).filter((x) => x && x.e);
  /* بُعد «الجملة» لازم يكون جملة قصيرة قابلة للترتيب (٤–٩ كلمات):
     التدقيق لقى تدريبات ترتيب بـ٢٢ كلمة / ٤ جمل مش قابلة للحل. */
  const shortEnough = pairs.filter((x) => { const n = String(x.e).trim().split(/\s+/).length; return n >= 4 && n <= 9; });
  const sentItem = shortEnough[0] || pairs[0] || o.pitchUse.items[0];
  /* بُعد «المحادثة» جملة تانية غير جملة الترتيب */
  const convPool = pairs.filter((x) => x.e !== sentItem.e);
  /* الإجابة الصح مش أطول خيار: التدقيق لقى ٢٦٧ تدريب الإجابة فيه هي الخيار الوحيد الطويل.
     بنختار جملة إجابة من أقصر الترجمات، والخيارات الغلط من الباقي. */
  const byLen = convPool.slice().sort((x, y) => String(x.a).length - String(y.a).length);
  const convItem = byLen[0] || sentItem;
  /* خيارات المحادثة من جمل دروس بنفس الطول، مش كلمات مفردة */
  const pool = convPool.map((x) => x.a).filter((a) => a && a !== convItem.a && String(a).split(/\s+/).length >= 2);
  const wrongs = [];
  pool.forEach((a) => { if (wrongs.length < 3 && wrongs.indexOf(a) < 0) wrongs.push(a); });
  while (wrongs.length < 3) wrongs.push(w(wrongs.length + 4).ar + " — مش ده اللي اتقال");
  /* بُعد «الاستخدام الكروي»: جملة كاملة من الملعب، مش كلمة مفردة:
     التدقيق لقى ٣١٤ تدريب بيسأل «اللاعب محتاج «كلمة» — تقول إيه في الملعب؟» وده تكرار لبُعد اختيار الكلمة. */
  const target = w(2);
  const answer = target.pitch || (target.ex && target.ex.e) || ("Look at the " + target.en + ".");
  const wrongSentences = [];
  ws.forEach((x) => { const s2 = x.pitch || (x.ex && x.ex.e); if (s2 && s2 !== answer && wrongSentences.length < 3 && wrongSentences.indexOf(s2) < 0) wrongSentences.push(s2); });
  while (wrongSentences.length < 3) { const fb = "Pass the ball to the " + w(wrongSentences.length + 5).en + "."; if (wrongSentences.indexOf(fb) < 0) wrongSentences.push(fb); else wrongSentences.push(fb + " "); }
  const drills = [
    mcqDim("meaning", "إيه معنى «" + w(0).en + "»؟", w(0).ar, [w(1).ar, w(2).ar, w(3).ar], w(0).en + " = " + w(0).ar),
    mcqDim("word", "عايز تقول «" + w(1).ar + "» — أنهي كلمة إنجليزية؟", w(1).en, [w(0).en, w(2).en, w(3).en], w(1).ar + " = " + w(1).en),
    order("رتّب الجملة", sentItem.e, sentItem.a, shuffleTokens(sentItem.e)),
    mcqDim("conversation", "المدرب قال: «" + convItem.e + "» — إيه معناها؟", convItem.a, wrongs, "الجملة معناها: " + convItem.a),
    mcqDim("pitch", "إنت في التمرين وعايز تستخدم «" + target.ar + "» — أنهي جملة تقولها؟", answer, wrongSentences, target.ar + " = " + target.en + " · " + answer)
  ];
  /* بنود التدقيق بتقدر تستبدل تدريب مولّد بالكامل (زي سؤال فيه إجابتين صح) من غير ما تتخانق مع المولّد. */
  if (o.replaceDrills) Object.keys(o.replaceDrills).forEach((k) => { drills[+k] = o.replaceDrills[k]; });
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
