/* المواقف الواقعية 6–10 */
module.exports = [
  {
    id: "sc-match-analysis", title: "تحليل مباراة", level: "B1",
    situation: "بتشرح للجهاز الفني إيه اللي حصل في المباراة: استحواذ، أخطاء، وفرص.",
    phrases: [
      { en: "We had 60 percent possession.", ar: "كان عندنا 60% استحواذ.", pron: "وي هاد سيكستي پرسِنت پوزيشِن" },
      { en: "We lost the ball in midfield.", ar: "فقدنا الكورة في وسط الملعب.", pron: "وي لوست ذَ بول إن ميدفيلد" },
      { en: "They scored from a counter-attack.", ar: "هم سجلوا من هجمة مرتدة.", pron: "ذيه سكورد فروم أ كاونتر أتاك" },
      { en: "That's why we changed the shape.", ar: "عشان كده غيّرنا الشكل.", pron: "ذاتس واي وي تشينجد ذَ شيپ" },
      { en: "We need better first touches.", ar: "محتاجين لمسات أولى أحسن.", pron: "وي نيد بيتر فيرست تاتشز" }
    ],
    dialogue: [
      { who: "You", en: "We had 60 percent possession, but we lost the ball in midfield.", ar: "كان عندنا 60% استحواذ، لكن فقدنا الكورة في وسط الملعب." },
      { who: "Assistant", en: "And the goal?", ar: "والهدف؟" },
      { who: "You", en: "They scored from a counter-attack. That's why we changed the shape.", ar: "سجلوا من هجمة مرتدة. عشان كده غيّرنا الشكل." },
      { who: "Assistant", en: "What do we work on this week?", ar: "نشتغل على إيه الأسبوع ده؟" },
      { who: "You", en: "First touches and passing under pressure.", ar: "اللمسات الأولى والتمرير تحت الضغط." }
    ],
    practice: [
      { q: "عايز تشرح سبب التغيير:", options: ["That's why we changed the shape.", "We changed because.", "Shape change."], answer: 0, why: "That's why = عشان كده." },
      { q: "«فقدنا الكورة في وسط الملعب» =؟", options: ["We lost the ball in midfield.", "We won the ball in midfield.", "We lost the match."], answer: 0, why: "lost = فقدنا." }
    ],
    checklist: ["ابدأ برقم واحد", "قول سبب مش رأي بس", "اربط السبب بالقرار", "اقفل بحاجة نشتغل عليها"]
  },
  {
    id: "sc-player-report", title: "كتابة تقرير لاعب", level: "B2",
    situation: "مطلوب منك تقرير قصير عن لاعب تحت 14 بعد شهر تقييم. التقرير بيتبعت لمدير الأكاديمية.",
    phrases: [
      { en: "He is strong in one-v-one duels.", ar: "هو قوي في الالتحامات الفردية.", pron: "هي إز سترونج إن وَن-أون-وَن ديوَلز" },
      { en: "His first touch needs work.", ar: "لمسته الأولى محتاجة شغل.", pron: "هيز فيرست تاتش نيدز وورك" },
      { en: "He listens and improves quickly.", ar: "بيسمع وبيتحسن بسرعة.", pron: "هي listens آند إمپروڤز كويكلي" },
      { en: "Recommendation: keep him with the under-14 group.", ar: "التوصية: يفضل مع مجموعة تحت 14.", pron: "ريكومِنديشن: كيپ هيم ويذ ذَ أندر فورتين جروب" },
      { en: "Overall, a positive month.", ar: "بشكل عام، شهر إيجابي.", pron: "أوڤر أول، أ پوزيتيڤ مَنث" }
    ],
    dialogue: [
      { who: "Manager", en: "Can you write a short report on Youssef?", ar: "تقدر تكتب تقرير قصير عن يوسف؟" },
      { who: "You", en: "Yes. Strength, area to improve, and a recommendation.", ar: "أيوه. نقطة قوة، نقطة تتحسن، وتوصية." },
      { who: "Manager", en: "Keep it short, please.", ar: "خليه قصير لو سمحت." },
      { who: "You", en: "He is strong in one-v-one duels. His first touch needs work. He listens and improves quickly.", ar: "قوي في الالتحامات الفردية. لمساته الأولى محتاجة شغل. بيسمع وبيتحسن بسرعة." },
      { who: "Manager", en: "Recommendation?", ar: "التوصية؟" },
      { who: "You", en: "Keep him with the under-14 group. Overall, a positive month.", ar: "يفضل مع مجموعة تحت 14. بشكل عام، شهر إيجابي." }
    ],
    practice: [
      { q: "أفضل ترتيب للتقرير:", options: ["قوة، نقطة تحسين، توصية", "توصية وبس", "كلام عام"], answer: 0, why: "الترتيب ده بيخلي التقرير مقنع." },
      { q: "«لمسته الأولى محتاجة شغل» =؟", options: ["His first touch needs work.", "His first touch is good.", "He needs first touch."], answer: 0, why: "needs work = محتاج شغل." }
    ],
    checklist: ["جملة قوة واحدة", "جملة تحسين واحدة", "توصية واضحة", "مدة التقرير قصيرة"]
  },
  {
    id: "sc-job-interview", title: "مقابلة توظيف", level: "B2",
    situation: "مقابلة لوظيفة مدرب في أكاديمية أجنبية. الأسئلة عن الخبرة والأسلوب والتحديات.",
    phrases: [
      { en: "Tell me about yourself.", ar: "احكيلي عن نفسك.", pron: "تيل مي أباوت يورسيلف" },
      { en: "My strength is working with young players.", ar: "نقطة قوتي هي الشغل مع اللاعبين الصغيرين.", pron: "ماي سترينجث إز ووركينج ويذ ينج پلايرز" },
      { en: "I plan sessions with a clear objective.", ar: "بخطّط الحصص بهدف واضح.", pron: "آي پلان سيشنز ويذ أ كلير أوبجيكتيڤ" },
      { en: "I learn from my mistakes.", ar: "بتعلم من أخطائي.", pron: "آي ليرن فروم ماي مِستيكس" },
      { en: "When can you start?", ar: "تقدر تبدأ إمتى؟", pron: "وين كان يو ستارت" }
    ],
    dialogue: [
      { who: "Interviewer", en: "Tell me about yourself.", ar: "احكيلي عن نفسك." },
      { who: "You", en: "My name is Mohamed Ali. I am a football coach from Egypt.", ar: "اسمي محمد علي. أنا مدرب كورة من مصر." },
      { who: "Interviewer", en: "What is your strength?", ar: "إيه نقطة قوتك؟" },
      { who: "You", en: "My strength is working with young players. I plan sessions with a clear objective.", ar: "نقطة قوتي الشغل مع اللاعبين الصغيرين. بخطّط الحصص بهدف واضح." },
      { who: "Interviewer", en: "And your weakness?", ar: "ونقطة ضعفك؟" },
      { who: "You", en: "My English is still improving. I learn from my mistakes every day.", ar: "إنجليزيتي لسه بتتحسن. بتعلم من أخطائي كل يوم." },
      { who: "Interviewer", en: "When can you start?", ar: "تقدر تبدأ إمتى؟" }
    ],
    practice: [
      { q: "سؤال What is your strength? ترد إيه؟", options: ["My strength is working with young players.", "I am fine.", "No strength."], answer: 0, why: "جاوب بمهارة واحدة واضحة." },
      { q: "أحسن رد على سؤال نقطة الضعف:", options: ["My English is improving. I learn from my mistakes.", "I have no weakness.", "I am bad at everything."], answer: 0, why: "صادق + بتتحسن." }
    ],
    checklist: ["عرّف نفسك في 3 جمل", "قول قوة واحدة بمثال", "اعترف بضعف + إزاي بتعالجه", "اسأل سؤال واحد عن الوظيفة"]
  },
  {
    id: "sc-parent", title: "الحديث مع ولي أمر", level: "B2",
    situation: "ولي أمر قلق إن ابنه بيقعد على البنش. محتاج تشرح القرار بهدوء وتحافظ على العلاقة.",
    phrases: [
      { en: "I understand your concern.", ar: "أنا فاهم قلقك.", pron: "آي أندرستاند يور كونسِرن" },
      { en: "He is improving in training.", ar: "هو بيتحسن في التدريب.", pron: "هي إز إمپروڤينج إن ترينينج" },
      { en: "He needs more time with the ball.", ar: "محتاج وقت أكتر مع الكورة.", pron: "هي نيدز مور تايم ويذ ذَ بول" },
      { en: "We will give him minutes this month.", ar: "هنّديله دقايق لعب الشهر ده.", pron: "وي ويل جيڤ هيم مينتس ذيس مَنث" },
      { en: "Thank you for coming.", ar: "شكرًا إنك جيت.", pron: "ثانك يو فور كَمينج" }
    ],
    dialogue: [
      { who: "Parent", en: "Why is my son not playing?", ar: "ليه ابني مش بيلعب؟" },
      { who: "You", en: "I understand your concern. He is improving in training.", ar: "أنا فاهم قلقك. هو بيتحسن في التدريب." },
      { who: "Parent", en: "But he plays at home every day.", ar: "بس هو بيلعب في البيت كل يوم." },
      { who: "You", en: "That is good. He needs more time with the ball and more confidence.", ar: "ده كويس. محتاج وقت أكتر مع الكورة وثقة أكتر." },
      { who: "Parent", en: "So, will he play?", ar: "يعني هيلعب؟" },
      { who: "You", en: "Yes. We will give him minutes this month. Thank you for coming.", ar: "أيوه. هنّديله دقايق لعب الشهر ده. شكرًا إنك جيت." }
    ],
    practice: [
      { q: "أحسن بداية مع ولي أمر غضبان:", options: ["I understand your concern.", "You are wrong.", "He is not good."], answer: 0, why: "الاعتراف بالمشاعر بيهدّي الموقف." },
      { q: "«هنّديله دقايق لعب» =؟", options: ["We will give him minutes.", "We will give him a ball.", "He will give minutes."], answer: 0, why: "give minutes = وقت لعب." }
    ],
    checklist: ["اسمع الأول", "اعترف بالقلق", "قول حقيقة واحدة عن التطور", "قول خطوة واضحة وتاريخ"]
  },
  {
    id: "sc-daily-contact", title: "تواصل يومي خارج الأكاديمية", level: "A2",
    situation: "محتاج تراسل مدير الأكاديمية على واتساب: تأخير، إلغاء حصة، أو طلب أداة.",
    phrases: [
      { en: "Good morning. I am sorry, I will be 10 minutes late.", ar: "صباح الخير. معلش، هتأخر 10 دقايق.", pron: "جود مورنينج. آي آم سوري، آي ويل بي تِن مينتس ليت" },
      { en: "Can we move the session to 6 pm?", ar: "ممكن نأجل الحصة لـ6 بالليل؟", pron: "كان وي موڤ ذَ سيشن تو سيكس پي إم" },
      { en: "We need more cones, please.", ar: "محتاجين مخاريط أكتر لو سمحت.", pron: "وي نيد مور كونز پليز" },
      { en: "Thank you for your help.", ar: "شكرًا على مساعدتك.", pron: "ثانك يو فور يور هيلپ" },
      { en: "See you tomorrow.", ar: "أشوفك بكرة.", pron: "سي يو تومورو" }
    ],
    dialogue: [
      { who: "You", en: "Good morning. I am sorry, I will be 10 minutes late.", ar: "صباح الخير. معلش، هتأخر 10 دقايق." },
      { who: "Manager", en: "No problem. The pitch is free.", ar: "مفيش مشكلة. الملعب فاضي." },
      { who: "You", en: "Thank you. Can we also get more cones, please?", ar: "شكرًا. وممكن مخاريط أكتر لو سمحت؟" },
      { who: "Manager", en: "Yes, I will bring them.", ar: "أيوه، هجيبهم." },
      { who: "You", en: "Thank you for your help. See you tomorrow.", ar: "شكرًا على مساعدتك. أشوفك بكرة." }
    ],
    practice: [
      { q: "عايز تعتذر عن التأخير:", options: ["I am sorry, I will be 10 minutes late.", "I am late, so what?", "Where are you?"], answer: 0, why: "اعتذار + معلومة واضحة." },
      { q: "«ممكن نأجل الحصة؟» =؟", options: ["Can we move the session?", "Can we stop the session?", "Can we sell the session?"], answer: 0, why: "move = يأجل/ينقل." }
    ],
    checklist: ["ابدأ بتحية", "قول المعلومة في جملة واحدة", "اطلب طلب واحد", "اشكر في الآخر"]
  }
];
