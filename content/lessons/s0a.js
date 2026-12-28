/* S0 · U0-1 · L01–L05: الحروف والأصوات */
const H = require("./_helpers");

/* أسماء مفردة في الطبيعة بتاخد the مش a/an (the sun). */
const UNIQUE_NOUNS = { sun: 1, sky: 1, moon: 1 };
function letterLesson(o) {
  const ws = H.letterWords(o.subset), ss = H.letterSounds(o.subset);
  const first = H.byLetter[o.subset[0]], second = H.byLetter[o.subset[1]], third = H.byLetter[o.subset[2]];
  const drills = [
    H.mcqDim("meaning", "إيه اسم الحرف " + first.L + " لما تسمعه؟", first.name_ar,
      [second.name_ar, third.name_ar, H.byLetter[o.subset[3]].name_ar], "اسم الحرف غير صوته. " + first.L + " اسمه «" + first.name_ar + "»."),
    H.mcqDim("word", "أنهي كلمة بتبدأ بصوت حرف " + second.L + "؟", second.word,
      [first.word, third.word, H.byLetter[o.subset[4]].word], "صوت " + second.L + " هو " + second.sound_ar + "، و" + second.word + " بتبدأ بالصوت ده."),
    H.order("رتّب الجملة", "This is " + (UNIQUE_NOUNS[first.word] ? "the " : (/^[aeiou]/i.test(first.word) ? "an " : "a ")) + first.word, "دي " + first.word_ar, ["is", "This", (UNIQUE_NOUNS[first.word] ? "the" : (/^[aeiou]/i.test(first.word) ? "an" : "a")), first.word].sort((a, b) => a.length - b.length)),
    H.mcqDim("conversation", "المدرب قال: " + second.word.toUpperCase().split("").join("-") + ". إيه الكلمة؟", second.word,
      [first.word, third.word, H.byLetter[o.subset[4]].word], "التهجئة بتتقال حرف حرف: " + second.word + " = " + second.word.toUpperCase().split("").join("-") + "."),
    H.mcqDim("pitch", "عايز تقول للاعب «" + third.word_ar + "» — تقول إيه؟", third.word,
      [first.word, second.word, H.byLetter[o.subset[4]].word], third.word + " = " + third.word_ar + ".")
  ].concat(o.extraDrills || []);
  return {
    id: o.id, titleEn: o.titleEn, goal: o.goal, minutes: o.minutes || 20,
    explain: o.explain, words: ws, sounds: ss, rule: o.rule || null,
    life: o.life, pitchUse: o.pitchUse, produce: o.produce,
    drills: drills, quiz: o.quiz,
    review: { cards: ws.map((w) => ({ front: w.ex.e, back: w.ex.a })), prev: o.prev || [] },
    simpler: o.simpler, altExamples: o.altExamples
  };
}

module.exports = [
  letterLesson({
    id: "U0-1-L01", titleEn: "Letter names and sounds A–F", minutes: 20,
    subset: ["A", "B", "C", "D", "E", "F"],
    goal: "تعرف شكل أول 6 حروف، اسم كل حرف، وصوته جوه الكلمة، وتقرأ كلمة واحدة لكل حرف.",
    explain: [
      "الإنجليزي 26 حرف. كل حرف ليه اسم (زي ما بتقوله في التليفون) وصوت (زي ما بتقوله جوه الكلمة). الاتنين مختلفين، وده أول حاجة لازم تفرّقها.",
      "خد الحرف A: اسمه «إيه»، لكن صوته جوه الكلمة «آ» زي apple. B اسمه «بي» وصوته «ب» زي ball.",
      "الدرس ده 6 حروف بس: A B C D E F. متحاولش تحفظ الأبجدية كلها مرة واحدة. حرف حرف، وصوت وصوت.",
      "كل حرف هنا معاه كلمة كورة أو حياة يومية بتبدأ بيه، عشان الكلمة تفضل في دماغك بالصوت مش بالحفظ."
    ],
    life: { title: "في الحياة اليومية", items: [
      { e: "A for apple, B for ball.", a: "أ لتفاحة، ب لكورة." },
      { e: "My name starts with B.", a: "اسمي بيبدأ بحرف ب." }
    ] },
    pitchUse: { title: "في الملعب", items: [
      { e: "B: ball. C: cone. D: drill.", a: "ب: كورة. ك: مخروط. د: تمرين." },
      { e: "Put the cone on the line.", a: "حط المخروط على الخط." }
    ] },
    produce: [
      { type: "say", prompt: "قول أسماء الحروف الستة بصوت عالي: A B C D E F", model: "A, B, C, D, E, F" },
      { type: "write", prompt: "اكتب كلمة «كورة» بالإنجليزي", model: "ball" },
      { type: "say", prompt: "قول 3 كلمات من الدرس: كورة، مخروط، تمرين", model: "ball, cone, drill" }
    ],
    quiz: [
      { q: "إيه الفرق بين اسم الحرف وصوته؟", options: ["الاسم زي ما بتقوله لوحده، والصوت جوه الكلمة", "مفيش فرق", "الاسم للإنجليزي بس"], answer: 0, why: "A اسمه «إيه» وصوته «آ» في apple." },
      { q: "كلمة cone بتبدأ بصوت أنهي حرف؟", options: ["C", "A", "F"], answer: 0, why: "cone بتبدأ بصوت /k/ اللي هو حرف C." },
      { q: "كلمة ball معناها إيه؟", options: ["كورة", "مخروط", "تمرين"], answer: 0, why: "ball = كورة، cone = مخروط، drill = تمرين." }
    ],
    simpler: { intro: "خلّيها أبسط من كده: حرفين بس النهاردة.", bullets: ["A اسمه «إيه» وصوته «آ» — apple.", "B اسمه «بي» وصوته «ب» — ball."],
      examples: [{ e: "A — apple", a: "أ — تفاحة" }, { e: "B — ball", a: "ب — كورة" }] },
    altExamples: [{ e: "D for defender.", a: "د لمدافع." }, { e: "F for football.", a: "ف لكورة القدم." }]
  }),
  letterLesson({
    id: "U0-1-L02", titleEn: "Letter names and sounds G–L", minutes: 20,
    subset: ["G", "H", "I", "J", "K", "L"], prev: ["U0-1-L01"],
    goal: "تكمّل الحروف من G لـ L بنفس الطريقة: الاسم، الصوت، وكلمة لكل حرف.",
    explain: [
      "نفس طريقة الدرس اللي قبله. الحرف ليه اسم وصوت، والكلمة بتثبّت الصوت.",
      "خد بالك من G: ليها صوتين — /dʒ/ قبل e/i (زي giant)، و/g/ قبل a/o/u (زي goal). «الجيم المصرية» = /g/، فمتسمهاش «ج». في الملعب هتسمع goal أكتر.",
      "K ساعات بتبقى ساكتة في أول الكلمة قبل n: know بتتقال «نو» مش «كنو».",
      "I اسمه «آي» لكن صوته جوه الكلمة «إ» زي in."
    ],
    life: { title: "في الحياة اليومية", items: [
      { e: "I am in the car.", a: "أنا في العربية." },
      { e: "Look at the goal.", a: "بص على المرمى." }
    ] },
    pitchUse: { title: "في الملعب", items: [
      { e: "Goal! Great kick!", a: "جول! شوطة جامدة!" },
      { e: "Jog to the line.", a: "اجري جري خفيف للخط." }
    ] },
    produce: [
      { type: "say", prompt: "قول الحروف: G H I J K L", model: "G, H, I, J, K, L" },
      { type: "write", prompt: "اكتب كلمة «هدف» بالإنجليزي", model: "goal" },
      { type: "say", prompt: "قول كلمتين بحرف L", model: "line, lip" }
    ],
    quiz: [
      { q: "G في كلمة goal بتتنطق إزاي؟", options: ["/g/ زي goal", "/dʒ/ زي giant", "ساكتة"], answer: 0, why: "قبل a/o/u صوت G بيبقى /g/ زي goal." },
      { q: "كلمة line معناها؟", options: ["خط", "مرمى", "شبكة"], answer: 0, why: "line = خط." },
      { q: "K في كلمة know؟", options: ["ساكتة، بتتقال «نو»", "بتتنطق ك", "بتتنطق ج"], answer: 0, why: "K قبل n في أول الكلمة بتسكت." }
    ],
    simpler: { intro: "حرفين بس دلوقتي: G و L.", bullets: ["G = «جي» اسمه، وصوته «ج مصرية» في goal.", "L = «إل»، وصوته ل زي line."],
      examples: [{ e: "G — goal", a: "ج — هدف" }, { e: "L — line", a: "ل — خط" }] },
    altExamples: [{ e: "H for half.", a: "ه لشوط." }, { e: "K for kick.", a: "ك لشوطة." }]
  }),
  letterLesson({
    id: "U0-1-L03", titleEn: "Letter names and sounds M–R", minutes: 20,
    subset: ["M", "N", "O", "P", "Q", "R"], prev: ["U0-1-L02"],
    goal: "تتعرف على M–R، وأهم حاجة: الفرق بين P و B اللي بيفرق في المعنى.",
    explain: [
      "أهم حرف في الدرس ده هو P. كتير من المصريين بينطقوه «ب»، وده بيغيّر المعنى: pass تبقى bass، وpitch تبقى كلمة تانية خالص.",
      "P مهموس: تقفل الشفتين وتنفخ هوا من غير صوت. B فيها صوت من الحلق.",
      "Q بتيجي مع u تقريبًا دايمًا: qu = «كو» زي quick.",
      "R الإنجليزية أخف من الر العربية، واللسان مش بيرتعش."
    ],
    life: { title: "في الحياة اليومية", items: [
      { e: "Pass me the water, please.", a: "مرّرلي المية لو سمحت." },
      { e: "My name is Mohamed.", a: "اسمي محمد." }
    ] },
    pitchUse: { title: "في الملعب", items: [
      { e: "Pass the ball!", a: "مرّر الكورة!" },
      { e: "Quick, quick! Run!", a: "بسرعة، بسرعة! اجري!" }
    ] },
    produce: [
      { type: "say", prompt: "قول الأزواج دي بصوت عالي: pass / bass — pin / bin", model: "pass, bass, pin, bin" },
      { type: "write", prompt: "اكتب كلمة «مرّر» بالإنجليزي", model: "pass" },
      { type: "say", prompt: "قول الحروف: M N O P Q R", model: "M, N, O, P, Q, R" }
    ],
    quiz: [
      { q: "P مختلفة عن B إزاي؟", options: ["P من غير صوت (نفخة هوا)", "P فيها صوت", "مفيش فرق"], answer: 0, why: "P مهموس، B فيها صوت — والفرق بيغيّر معنى الكلمة." },
      { q: "qu بتتنطق إزاي؟", options: ["كو", "كيو", "كو-و"], answer: 0, why: "quick = «كويك»." },
      { q: "كلمة match معناها؟", options: ["مباراة", "مرمى", "شبكة"], answer: 0, why: "match = مباراة." }
    ],
    simpler: { intro: "الدرس ده حرف واحد مهم: P.", bullets: ["P مش ب. جرب: pass — پاس.", "B فيها صوت: ball — بول."],
      examples: [{ e: "pass", a: "پاس" }, { e: "ball", a: "بول" }] },
    altExamples: [{ e: "N for net.", a: "ن لشبكة." }, { e: "R for run.", a: "ر لاجري." }]
  }),
  letterLesson({
    id: "U0-1-L04", titleEn: "Letter names and sounds S–X", minutes: 20,
    subset: ["S", "T", "U", "V", "W", "X"], prev: ["U0-1-L03"],
    goal: "تتعرف على S–X، وعلى الفرق بين V و F اللي بيغيّر معنى voice.",
    explain: [
      "S لوحدها «س»، ومع h بتبقى «ش» زي shoot.",
      "V مش ف: الشفة السفلية على الأسنان العليا وصوّت من الحلق. voice = «ڤويس» مش «فويس».",
      "X صوتها ك+س وبتيجي غالبًا في وسط الكلمة زي box.",
      "U اسمه «يو» وصوته في up «أ»."
    ],
    life: { title: "في الحياة اليومية", items: [
      { e: "Two tickets, please.", a: "تذكرتين لو سمحت." },
      { e: "Very good!", a: "جيد جدًا!" }
    ] },
    pitchUse: { title: "في الملعب", items: [
      { e: "Shoot! Shoot now!", a: "سدد! سدد دلوقتي!" },
      { e: "Use your voice.", a: "استخدم صوتك (اتكلم)." }
    ] },
    produce: [
      { type: "say", prompt: "قول: very — ferry — voice — face", model: "very, ferry, voice, face" },
      { type: "write", prompt: "اكتب كلمة «يسدد» بالإنجليزي", model: "shoot" },
      { type: "say", prompt: "قول الحروف: S T U V W X", model: "S, T, U, V, W, X" }
    ],
    quiz: [
      { q: "V بتتنطق إزاي؟", options: ["ڤ (فيها صوت)", "ف", "ب"], answer: 0, why: "V = ڤ. F هي اللي من غير صوت." },
      { q: "sh بتدي صوت إيه؟", options: ["ش", "س", "خ"], answer: 0, why: "s + h = ش زي shoot." },
      { q: "كلمة team معناها؟", options: ["فريق", "تمرين", "ملعب"], answer: 0, why: "team = فريق." }
    ],
    simpler: { intro: "حرفين بس: S و V.", bullets: ["S = س، وsh = ش.", "V = ڤ، مش ف."],
      examples: [{ e: "shoot", a: "يسدد" }, { e: "voice", a: "ڤويس (صوت)" }] },
    altExamples: [{ e: "W for warm-up.", a: "و لإحماء." }, { e: "X in box.", a: "إكس في بوكس." }]
  }),
  letterLesson({
    id: "U0-1-L05", titleEn: "Y–Z and digraphs sh, ch, th", minutes: 22,
    subset: ["Y", "Z", "W", "S", "T", "C"], prev: ["U0-1-L04"],
    goal: "تكمّل الحروف Y و Z، وتتعلم الحروف المركبة sh / ch / th اللي بتدي صوت واحد.",
    explain: [
      "خلصنا الحروف كلها بـ Y و Z. Y في أول الكلمة «ي» (yellow)، وفي آخرها «آي» (my).",
      "الحروف المركبة: حرفين بيتجمعوا ويدّوا صوت واحد. sh = ش، ch = تش، th = ث/ذ.",
      "th أهم صوت في الدرس: اللسان بين الأسنان. مش «ت» ومش «س». three = «ثري».",
      "ph = ف (phase)، ng = صوت من الأنف في آخر الكلمة (running)."
    ],
    life: { title: "في الحياة اليومية", items: [
      { e: "Thank you very much.", a: "شكرًا جزيلًا." },
      { e: "This is my phone.", a: "ده تليفوني." }
    ] },
    pitchUse: { title: "في الملعب", items: [
      { e: "Three laps, then stretching.", a: "تلات لفات، وبعدها إطالة." },
      { e: "Change sides!", a: "غيّروا الجهات!" }
    ] },
    produce: [
      { type: "say", prompt: "قول الأصوات: sh — ch — th — ph — ng", model: "sh, ch, th, ph, ng" },
      { type: "write", prompt: "اكتب كلمة «تلاتة» بالإنجليزي", model: "three" },
      { type: "say", prompt: "قول: three · think · this · that", model: "three, think, this, that" }
    ],
    quiz: [
      { q: "th بتتنطق إزاي؟", options: ["اللسان بين الأسنان (ث/ذ)", "ت", "س"], answer: 0, why: "th صوت مش موجود في العربي بالظبط — اللسان بين الأسنان." },
      { q: "ch بتدي صوت؟", options: ["تش", "ك", "ش"], answer: 0, why: "ch = تش زي change." },
      { q: "Y في كلمة my بتتنطق؟", options: ["آي", "ي", "ساكتة"], answer: 0, why: "في آخر الكلمة Y = آي." }
    ],
    simpler: { intro: "صوت واحد بس مهم: th.", bullets: ["حط لسانك بين سنانك وقول «ث».", "three = ثري، think = ثينك."],
      examples: [{ e: "three", a: "تلاتة" }, { e: "think", a: "يفكر" }] },
    altExamples: [{ e: "Z for zone.", a: "ز لمنطقة." }, { e: "sh in shoot.", a: "ش في شوت." }]
  })
];
