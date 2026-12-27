/* المواقف الواقعية 1–5 */
module.exports = [
  {
    id: "sc-academy-manager", title: "تعارف مع مدير أكاديمية أجنبي", level: "A1",
    situation: "أول يوم ليك في أكاديمية أجنبية. مدير الأكاديمية استقبلك في المكتب وعايز يعرف مين إنت وبتشتغل إزاي.",
    phrases: [
      { en: "Good morning. My name is Mohamed Ali.", ar: "صباح الخير. اسمي محمد علي.", pron: "جود مورنينج. ماي نيم إز محمد علي", note: "ابدأ بالتحية والاسم — مش بالشغل." },
      { en: "I am a football coach from Egypt.", ar: "أنا مدرب كورة من مصر.", pron: "آي آم أ فوتبول كوتش فروم إيجيپت" },
      { en: "I work with young players.", ar: "بشتغل مع لاعبين صغيرين.", pron: "آي وورك ويذ ينج پلايرز" },
      { en: "Nice to meet you.", ar: "فرصة سعيدة.", pron: "نايس تو ميت يو" },
      { en: "Can you show me the pitch, please?", ar: "ممكن توريني الملعب لو سمحت؟", pron: "كان يو شو مي ذَ پيتش پليز" }
    ],
    dialogue: [
      { who: "Manager", en: "Good morning. Welcome to the academy.", ar: "صباح الخير. أهلاً بيك في الأكاديمية." },
      { who: "You", en: "Good morning. My name is Mohamed Ali. Nice to meet you.", ar: "صباح الخير. اسمي محمد علي. فرصة سعيدة." },
      { who: "Manager", en: "Nice to meet you too. What is your experience?", ar: "فرصة سعيدة. إيه خبرتك؟" },
      { who: "You", en: "I am a football coach from Egypt. I work with young players, under 12.", ar: "أنا مدرب كورة من مصر. بشتغل مع لاعبين صغيرين، تحت 12." },
      { who: "Manager", en: "Good. Do you speak English?", ar: "كويس. بتتكلم إنجليزي؟" },
      { who: "You", en: "A little. I am learning every day.", ar: "شوية. بتعلم كل يوم." }
    ],
    practice: [
      { q: "المدير قال: What is your experience? ترد إيه؟", options: ["I am a coach from Egypt. I work with young players.", "Yes, thank you.", "Where is the pitch?"], answer: 0, why: "السؤال عن الخبرة — جاوب بالشغل مش بـ yes/no." },
      { q: "عايز تسأل عن الملعب بأدب:", options: ["Can you show me the pitch, please?", "Pitch!", "Give me pitch."], answer: 0, why: "Can you… please ألطف صيغة." }
    ],
    checklist: ["سلّم وقل اسمك كامل", "قول شغلك في جملة واحدة", "اسأل سؤال واحد عن المكان", "اشكر المدير في الآخر"]
  },
  {
    id: "sc-explain-drill", title: "شرح تمرين للاعبين", level: "A2",
    situation: "عندك تمرين تمرير في مساحة 20×20. اللاعيبة واقفين وعايزين يفهموا المطلوب من أول مرة.",
    phrases: [
      { en: "Listen, please. This drill is for passing.", ar: "اسمعوا لو سمحت. التمرين ده للتمرير.", pron: "ليسن پليز. ذيس دريل إز فور پاسينج" },
      { en: "Work in pairs.", ar: "اشتغلوا في أزواج.", pron: "وورك إن پيرز" },
      { en: "One ball for each pair.", ar: "كورة لكل اتنين.", pron: "وَن بول فور إيتش پير" },
      { en: "Pass with your right foot, then move.", ar: "مرّر بقدمك اليمين، وبعدها اتحرك.", pron: "پاس ويذ يور رايت فوت، ذِن موڤ" },
      { en: "Any questions?", ar: "في أي أسئلة؟", pron: "إني كويستشنز" }
    ],
    dialogue: [
      { who: "You", en: "Listen, please. This drill is for passing. Work in pairs.", ar: "اسمعوا لو سمحت. التمرين ده للتمرير. اشتغلوا في أزواج." },
      { who: "Player", en: "Coach, one ball or two?", ar: "كوتش، كورة واحدة ولا اتنين؟" },
      { who: "You", en: "One ball for each pair. Pass, then move.", ar: "كورة لكل اتنين. مرّر، وبعدها اتحرك." },
      { who: "Player", en: "How many minutes?", ar: "كام دقيقة؟" },
      { who: "You", en: "Ten minutes. Then we change.", ar: "عشر دقايق. وبعدها بنغيّر." },
      { who: "You", en: "Ready? Go!", ar: "جاهزين؟ ابدأوا!" }
    ],
    practice: [
      { q: "اللاعب سأل: How many minutes? ترد إيه؟", options: ["Ten minutes, then we change.", "Yes.", "One ball."], answer: 0, why: "السؤال عن الوقت — جاوب بالوقت." },
      { q: "أفضل ترتيب لشرح التمرين:", options: ["الهدف، التنظيم، الخطوات، سؤال", "الخطوات وبس", "الأسماء وبس"], answer: 0, why: "الهدف الأول بيثبّت الفهم." }
    ],
    checklist: ["قول هدف التمرين في جملة", "قول التنظيم (مساحة/عدد/كورة)", "قول خطوة واحدة واضحة", "اسأل Any questions?"]
  },
  {
    id: "sc-correct-player", title: "تصحيح خطأ لاعب", level: "A2",
    situation: "لاعب وسط بيمرر لورا في كل مرة بدل ما يبص لقدام. شكله خايف يغلط.",
    phrases: [
      { en: "Good effort. Try again.", ar: "محاولة كويسة. حاول تاني.", pron: "جود إيفورت. تراي أجين" },
      { en: "Look forward first.", ar: "بص لقدام الأول.", pron: "لوك فورورد فيرست" },
      { en: "If the pass is on, play it.", ar: "لو التمريرة متاحة، العبها.", pron: "إف ذَ پاس إز أون، پلاي إت" },
      { en: "Keep your head up.", ar: "خلي راسك مرفوعة.", pron: "كيپ يور هيد أپ" },
      { en: "I would rather you try and lose it than never look.", ar: "أفضل إنك تحاول وتفقدها من إنك متبصش أبدًا.", pron: "آي وود راذر يو تراي آند لوز إت ذان نيفر لوك" }
    ],
    dialogue: [
      { who: "You", en: "Good effort. Come here one second.", ar: "محاولة كويسة. تعالى ثانية." },
      { who: "Player", en: "Sorry, coach.", ar: "معلش يا كوتش." },
      { who: "You", en: "No problem. Look forward first. If the pass is on, play it.", ar: "مفيش مشكلة. بص لقدام الأول. لو التمريرة متاحة العبها." },
      { who: "Player", en: "Okay, coach. I am scared to lose the ball.", ar: "تمام يا كوتش. أنا خايف أفقد الكورة." },
      { who: "You", en: "I know. Try and lose it — that is fine. Never looking is the problem.", ar: "عارف. حاول وافقدها — ده عادي. المشكلة إنك متبصش أبدًا." },
      { who: "Player", en: "Okay. I will try.", ar: "تمام. هحاول." }
    ],
    practice: [
      { q: "اللاعب قال: I am scared to lose the ball. ترد إيه؟", options: ["That is fine. Try and lose it — never looking is the problem.", "You are a bad player.", "Don't play."], answer: 0, why: "التصحيح على القرار مش على الشخص." },
      { q: "أفضل بداية لتصحيح غلط:", options: ["Good effort. Try again.", "No! Wrong!", "Stop playing."], answer: 0, why: "ابدأ بالتشجيع قبل التصحيح." }
    ],
    checklist: ["ابدأ بحاجة إيجابية", "صحّح قرار واحد بس", "قول السبب", "اسأله يفهم ولا لأ"]
  },
  {
    id: "sc-match-instructions", title: "تعليمات أثناء المباراة", level: "A2",
    situation: "فريقك متأخر 1-0 في الشوط التاني. اللاعيبة متوترة وبتلعب بعيد عن بعض.",
    phrases: [
      { en: "Stay compact! Don't leave space.", ar: "خليكوا قريبين! متسيبوش مساحات.", pron: "ستيه كومپاكت! دونت ليڤ سپيس" },
      { en: "Press the ball!", ar: "اضغطوا على الكورة!", pron: "پريس ذَ بول" },
      { en: "Two minutes left. Keep going!", ar: "فاضل دقيقتين. كمّلوا!", pron: "تو مينتس ليفت. كيپ جوينج" },
      { en: "Play forward, not back!", ar: "العبوا لقدام مش لورا!", pron: "پلاي فورورد، نوت باك" },
      { en: "Well done, keep this shape.", ar: "برافو، حافظوا على الشكل ده.", pron: "ويل دَن، كيپ ذيس شيپ" }
    ],
    dialogue: [
      { who: "You", en: "Stay compact! Don't leave space between the lines.", ar: "خليكوا قريبين! متسيبوش مساحة بين الخطوط." },
      { who: "Player", en: "Coach, press now?", ar: "كوتش، نضغط دلوقتي؟" },
      { who: "You", en: "Yes, press the ball. Two minutes left. Keep going!", ar: "أيوه، اضغطوا على الكورة. فاضل دقيقتين. كمّلوا!" },
      { who: "Player", en: "Okay!", ar: "تمام!" },
      { who: "You", en: "Play forward, not back!", ar: "العبوا لقدام مش لورا!" }
    ],
    practice: [
      { q: "عايز الفريق يضغط دلوقتي:", options: ["Press the ball!", "Stay back!", "Slow down!"], answer: 0, why: "press = يضغط." },
      { q: "«فاضل دقيقتين» =؟", options: ["Two minutes left.", "Two minutes ago.", "Two minutes late."], answer: 0, why: "left = فاضل." }
    ],
    checklist: ["أمر واحد قصير في المرة", "صوت عالي وواضح", "قول الوقت الفاضل", "اشكرهم بعد المجهود"]
  },
  {
    id: "sc-staff-meeting", title: "اجتماع جهاز فني", level: "B1",
    situation: "اجتماع أسبوعي مع المدرب المساعد ومعد الأحمال. محتاجين يوزّعوا شغل الأسبوع ويقرروا خطة الإحماء.",
    phrases: [
      { en: "I think we need more work on pressing.", ar: "أنا شايف إننا محتاجين شغل أكتر على الضغط.", pron: "آي ثينك وي نيد مور وورك أون پريسينج" },
      { en: "I agree, but I would add recovery.", ar: "أنا موافق، بس هضيف استشفاء.", pron: "آي أجري، بَت آي وود آد ريكَڤري" },
      { en: "Can you take the warm-up?", ar: "تقدر تاخد الإحماء؟", pron: "كان يو تيك ذَ وورم أپ" },
      { en: "Let's start with the video.", ar: "خلينا نبدأ بالفيديو.", pron: "ليتس ستارت ويذ ذَ ڤيديو" },
      { en: "So, we agree on this plan.", ar: "يعني اتفقنا على الخطة دي.", pron: "سو، وي أجري أون ذيس پلان" }
    ],
    dialogue: [
      { who: "You", en: "Let's start with the video from Saturday.", ar: "خلينا نبدأ بفيديو السبت." },
      { who: "Assistant", en: "The pressing was late in the second half.", ar: "الضغط كان متأخر في الشوط التاني." },
      { who: "You", en: "I agree, but I would add recovery. The players were tired.", ar: "موافق، بس هضيف استشفاء. اللاعيبة كانوا تعبانين." },
      { who: "Fitness coach", en: "I can take the recovery session on Tuesday.", ar: "أقدر آخد حصة الاستشفاء يوم التلات." },
      { who: "You", en: "Good. Can you take the warm-up on Thursday too?", ar: "كويس. تقدر تاخد الإحماء يوم الخميس كمان؟" },
      { who: "Fitness coach", en: "Yes, no problem.", ar: "أيوه، مفيش مشكلة." },
      { who: "You", en: "So, we agree on this plan.", ar: "يعني اتفقنا على الخطة دي." }
    ],
    practice: [
      { q: "عايز توافق وتضيف حاجة:", options: ["I agree, but I would add recovery.", "No, you are wrong.", "Yes, yes, yes."], answer: 0, why: "I agree, but… = موافقة + إضافة." },
      { q: "عايز توزّع مهمة:", options: ["Can you take the warm-up?", "I take the warm-up.", "Warm-up!"], answer: 0, why: "Can you take…? = توزيع مهذب." }
    ],
    checklist: ["ابدأ بجدول أعمال", "قول رأيك بصيغة I think", "وزّع مهمة واحدة لكل واحد", "اقفل بجملة اتفاق"]
  }
];
