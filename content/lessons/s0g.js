/* S0 · U0-4 · L01–L05 */
const H = require("./_helpers"), V = H.vocabLesson, E = H.wordEntry;
const mk = (rows, pos, dom) => rows.map(([en, ar, pron, pitch, pitchAr]) => E({ en, ar, pron, pos: pos || "اسم", ex: { e: pitch || ("This is " + en + "."), a: pitchAr || ar }, pitch: pitch || "" }));

const train30 = mk([
  ["session", "حصة تدريب", "سيشن"], ["drill", "تمرين", "دريل"], ["exercise", "تمرين بدني", "إكسِسايز"], ["warm-up", "إحماء", "وورم أپ"],
  ["cool-down", "تهدئة", "كول داون"], ["stretching", "إطالة", "ستريتشينج"], ["fitness", "لياقة", "فيتنس"], ["strength", "قوة", "سترينجث"],
  ["speed", "سرعة", "سپيد", "Speed wins duels.", "السرعة بتكسب الالتحامات"], ["agility", "رشاقة", "أجيلتي", "Agility training is twice a week.", "تدريب الرشاقة مرتين في الأسبوع"], ["technique", "مهارة/تكنيك", "تكنيك", "Technique comes before speed.", "المهارة قبل السرعة"], ["tactics", "تكتيك", "تكتيكس", "We work on tactics every week.", "بنشتغل على التكتيك كل أسبوع"],
  ["formation", "خطة/تشكيل", "فورميشِن"], ["position", "مركز/وضع", "پوزيشِن"], ["movement", "تحرك", "موڤمِنت"], ["recovery", "استشفاء", "ريكَڤري"],
  ["injury", "إصابة", "إنجري"], ["rest", "راحة", "رِست"], ["intensity", "شدة", "إنتنسِتي"], ["load", "حمل", "لود"],
  ["plan", "خطة", "پلان"], ["goal", "مرمى / هدف", "جول"], ["target", "مستهدف", "تارجت"], ["progress", "تقدم", "پروجريس"],
  ["level", "مستوى", "ليفل"], ["group", "مجموعة", "جروب"], ["team", "فريق", "تيم"], ["player", "لاعب", "پلاير"],
  ["coach", "مدرب", "كوتش"], ["staff", "جهاز فني", "ستاف"]
], "اسم");

const play30 = mk([
  ["pass", "تمريرة", "پاس"], ["shot", "تسديدة", "شوت"], ["cross", "عرضية", "كروس"], ["dribble", "مراوغة", "دريبِل"],
  ["tackle", "التحام/افتكاك", "تاكِل"], ["header", "ضربة رأس", "هيدر"], ["save", "تصدي", "سيڤ"], ["corner", "ركنية", "كورنر"],
  ["free kick", "ضربة حرة", "فري كيك"], ["penalty", "ضربة جزاء", "پينالتي"], ["offside", "تسلل", "أوفسايد"], ["foul", "خطأ", "فاول"],
  ["card", "كارت (أصفر/أحمر)", "كارد"], ["referee", "حكم", "ريفري"], ["score", "نتيجة المباراة / يسجّل", "سكور"], ["assist", "صناعة هدف", "أسِست"],
  ["possession", "استحواذ", "پوزيشِن"], ["attack", "هجوم", "أتاك"], ["defense", "دفاع", "ديفنس"], ["midfield", "وسط الملعب", "ميدفيلد"],
  ["wing", "جناح", "وينج"], ["counter", "هجمة مرتدة", "كاونتر"], ["pressure", "ضغط", "پريشر"], ["space", "مساحة", "سپيس"],
  ["first touch", "لمسة أولى", "فيرست تاتش"], ["second ball", "الكورة التانية", "سيكند بول"], ["duel", "التحام ثنائي", "ديوَل"],
  ["tempo", "إيقاع", "تيمپو"], ["build-up", "بناء الهجمة", "بيلد أپ"], ["finish", "إنهاء", "فينش"]
], "اسم");

const verbs = mk([
  ["go", "روح", "جو", "Go to the line."], ["come", "تعالى", "كَم", "Come here."], ["give", "إدّي", "جيڤ", "Give me the ball."],
  ["take", "خُد", "تيك", "Take a cone."], ["put", "حط", "پوت", "Put it here."], ["get", "هات/تحصل على", "جيت", "Get the ball."],
  ["make", "اعمل", "ميك", "Make two lines."], ["keep", "حافظ على", "كيپ", "Keep the ball."], ["hold", "امسك", "هولد", "Hold the ball."],
  ["move", "اتحرك", "موڤ", "Move faster."], ["turn", "لُف", "تورن", "Turn left."], ["stay", "خليك", "ستيه", "Stay here."]
], "فعل أمر");

const greet = mk([
  ["hello", "أهلاً", "هيلو", "Hello, coach."], ["hi", "أهلاً (ودّية)", "هاي", "Hi, how are you?"], ["good morning", "صباح الخير", "جود مورنينج", "Good morning, team."],
  ["good evening", "مساء الخير", "جود إيڤنينج", "Good evening, coach."], ["how are you", "إزيك", "هاو آر يو", "How are you today?"], ["fine, thank you", "تمام، شكرًا", "فاين ثانك يو", "Fine, thank you."],
  ["nice to meet you", "فرصة سعيدة", "نايس تو ميت يو", "Nice to meet you."], ["see you", "أشوفك", "سي يو", "See you tomorrow."], ["goodbye", "مع السلامة", "جود باي", "Goodbye, coach."],
  ["welcome", "أهلاً وسهلاً", "ويلكَم", "Welcome to the academy."]
], "تعبير");

const food = mk([
  ["water", "مية", "ووتر", "Water, please."], ["bread", "عيش", "بريد", "I eat bread."], ["rice", "رز", "رايس", "Rice and chicken."], ["chicken", "فراخ", "تشيكن", "Chicken, please."],
  ["meat", "لحمة", "ميت", "No meat today."], ["fish", "سمك", "فيش", "I like fish."], ["milk", "لبن", "ميلك", "A glass of milk."], ["tea", "شاي", "تي", "Tea with milk."],
  ["coffee", "قهوة", "كوفي", "One coffee, please."], ["fruit", "فاكهة", "فروت", "Fruit is good."], ["vegetables", "خضار", "ڤيجتبلز", "Eat vegetables."], ["breakfast", "فطار", "بريكفست", "Breakfast at seven."]
], "اسم");

module.exports = [
  V({ id: "U0-4-L01", titleEn: "30 core training words", minutes: 28, prev: ["U0-3-L10"],
    goal: "تتعلم 30 كلمة أساسية في التدريب تسمعها كل يوم في أي أكاديمية.",
    explain: ["دي الكلمات اللي بتتكرر كل حصة: session, drill, warm-up, fitness, tactics, formation.",
      "مش محتاج تحفظهم مرة واحدة — التطبيق هيرجّعهم لك في المراجعة كل يوم شوية.",
      "اتعلم الكلمة بصوتها وجملتها، مش بالترجمة الحرفية."],
    words: train30,
    life: { title: "في الحياة اليومية", items: [{ e: "I have a plan.", a: "عندي خطة." }, { e: "Good progress today.", a: "تقدم كويس النهاردة." }] },
    pitchUse: { title: "في الملعب", items: [{ e: "Today's session is short.", a: "حصة النهاردة قصيرة." }, { e: "The warm-up is ten minutes.", a: "الإحماء عشر دقايق." }] },
    produce: [{ type: "say", prompt: "قول 10 كلمات تدريب من غير ما تبص", model: "session, drill, warm-up, fitness, speed, agility, tactics, formation, recovery, load" }, { type: "write", prompt: "اكتب «إحماء» و«تهدئة»", model: "warm-up, cool-down" }],
    quiz: [{ q: "warm-up معناها؟", options: ["إحماء", "تهدئة", "إطالة"], answer: 0, why: "warm-up = إحماء، cool-down = تهدئة." },
      { q: "formation معناها؟", options: ["تشكيل/خطة", "لياقة", "إصابة"], answer: 0, why: "formation = التشكيل." },
      { q: "recovery معناها؟", options: ["استشفاء", "قوة", "سرعة"], answer: 0, why: "recovery = استشفاء." }],
    simpler: { intro: "5 كلمات بس النهاردة.", bullets: ["session حصة · drill تمرين · warm-up إحماء · team فريق · coach مدرب"], examples: [{ e: "The session is at six.", a: "الحصة الساعة ستة." }] },
    altExamples: [{ e: "Load management is important.", a: "إدارة الحمل مهمة." }] }),

  V({ id: "U0-4-L02", titleEn: "30 playing words", minutes: 28, prev: ["U0-4-L01"],
    goal: "تتعلم 30 كلمة في اللعب والمباراة تستخدمها في التحليل والأوامر.",
    explain: ["دي كلمات اللعب: pass, shot, cross, dribble, tackle, header, offside, penalty.",
      "نفس الكلمة بتستخدمها كاسم وكفعل: pass (تمريرة) و pass (يمرر).",
      "لما تسمع المعلق الإنجليزي، الكلمات دي هي اللي هتفهمها أول حاجة."],
    words: play30,
    life: { title: "في الحياة اليومية", items: [{ e: "What is the score?", a: "النتيجة كام؟" }, { e: "Good game!", a: "مباراة كويسة!" }] },
    pitchUse: { title: "في الملعب", items: [{ e: "Good first touch!", a: "لمسة أولى كويسة!" }, { e: "Win the second ball.", a: "اكسب الكرة التانية." }] },
    produce: [{ type: "say", prompt: "قول 10 كلمات لعب من غير ما تبص", model: "pass, shot, cross, dribble, tackle, header, save, corner, penalty, offside" }, { type: "write", prompt: "اكتب «تسديدة» و«عرضية»", model: "shot, cross" }],
    quiz: [{ q: "offside معناها؟", options: ["تسلل", "خطأ", "ركنية"], answer: 0, why: "offside = تسلل." },
      { q: "first touch معناها؟", options: ["لمسة أولى", "أول مباراة", "أول هدف"], answer: 0, why: "first touch = اللمسة الأولى." },
      { q: "possession معناها؟", options: ["استحواذ", "هجوم", "دفاع"], answer: 0, why: "possession = استحواذ." }],
    simpler: { intro: "5 كلمات بس.", bullets: ["pass تمريرة · shot تسديدة · goal هدف · team فريق · match مباراة"], examples: [{ e: "Nice pass!", a: "تمريرة حلوة!" }] },
    altExamples: [{ e: "Win the duel.", a: "اكسب التحام." }] }),

  V({ id: "U0-4-L03", titleEn: "Core movement verbs", minutes: 20, prev: ["U0-4-L02"],
    goal: "تستخدم أفعال الحركة الأساسية في الأوامر اليومية.",
    explain: ["أفعال الحركة هي قلب أوامر الملعب: go, come, give, take, put, get, make, keep, hold, move, turn, stay.",
      "أغلبها أمر من كلمة واحدة، وبعضها بياخد مفعول: put it here.",
      "خد بالك من put (حط) و get (هات) — بيترجموا غلط كتير."],
    words: verbs,
    life: { title: "في الحياة اليومية", items: [{ e: "Take this, please.", a: "خد ده لو سمحت." }, { e: "Put it on the table.", a: "حطه على الترابيزة." }] },
    pitchUse: { title: "في الملعب", items: [{ e: "Put the cones here.", a: "حط المخاريط هنا." }, { e: "Keep the ball.", a: "حافظ على الكورة." }] },
    produce: [{ type: "say", prompt: "قول 6 أفعال حركة وإنت بتعملهم", model: "go, come, take, put, move, turn" }, { type: "write", prompt: "اكتب «حط الكورة هنا»", model: "Put the ball here." }],
    quiz: [{ q: "put معناها؟", options: ["حط", "خد", "إدّي"], answer: 0, why: "put = حط." },
      { q: "keep معناها؟", options: ["حافظ على", "ارمي", "اجري"], answer: 0, why: "keep = حافظ على." },
      { q: "«اتحرك أسرع» =؟", options: ["Move faster.", "Turn faster.", "Stay faster."], answer: 0, why: "move = اتحرك." }],
    simpler: { intro: "3 أفعال: go, come, put.", bullets: ["go روح · come تعالى · put حط"], examples: [{ e: "Come here.", a: "تعالى هنا." }] },
    altExamples: [{ e: "Get the ball.", a: "هات الكورة." }] }),

  V({ id: "U0-4-L04", titleEn: "Greetings and introductions", minutes: 20, prev: ["U0-4-L03"],
    goal: "تسلّم وتعرّف بنفسك في أول يوم في أكاديمية أجنبية.",
    explain: ["التحية في الإنجليزي بسيطة: hello / good morning / good evening.",
      "بعدها على طول: How are you? والرد: Fine, thank you. أو I'm good, thanks.",
      "آخر حاجة: Nice to meet you — دي أهم جملة في أول لقاء مع مدير أكاديمية."],
    words: greet,
    life: { title: "في الحياة اليومية", items: [{ e: "Good morning! How are you?", a: "صباح الخير! إزيك؟" }, { e: "Fine, thank you. And you?", a: "تمام، شكرًا. وإنت؟" }] },
    pitchUse: { title: "في الملعب", items: [{ e: "Good morning, team.", a: "صباح الخير يا فريق." }, { e: "Welcome to the academy.", a: "أهلاً بيك في الأكاديمية." }] },
    produce: [{ type: "say", prompt: "سلّم على مدير الأكاديمية وعرّف نفسك", model: "Good morning. My name is Mohamed. Nice to meet you." }, { type: "write", prompt: "اكتب «فرصة سعيدة»", model: "Nice to meet you." }],
    quiz: [{ q: "رد How are you؟", options: ["Fine, thank you.", "My name is Ali.", "Goodbye."], answer: 0, why: "Fine/Good + thanks." },
      { q: "good evening بتتقال؟", options: ["بعد الضهر/بالليل", "الصبح", "أي وقت"], answer: 0, why: "evening = بعد الضهر." },
      { q: "Nice to meet you معناها؟", options: ["فرصة سعيدة", "مع السلامة", "إزيك"], answer: 0, why: "تحية أول لقاء." }],
    simpler: { intro: "جملتين: Hello + My name is…", bullets: ["Hello = أهلاً.", "My name is Ali = اسمي علي."], examples: [{ e: "Hello, I am Mohamed.", a: "أهلاً، أنا محمد." }] },
    altExamples: [{ e: "See you tomorrow.", a: "أشوفك بكرة." }] }),

  V({ id: "U0-4-L05", titleEn: "Food and drink basics", minutes: 20, prev: ["U0-4-L04"],
    goal: "تطلب أكل وشرب بسيط وتفهم قائمة قصيرة.",
    explain: ["في الأكاديمية هتاكل مع الفريق: water, tea, bread, rice, chicken.",
      "الطلب المهذب: «Water, please» أو «Can I have water, please?».",
      "كلمات زي breakfast و lunch بتفيدك في الكلام عن يومك."],
    words: food,
    life: { title: "في الحياة اليومية", items: [{ e: "Can I have water, please?", a: "ممكن مية لو سمحت؟" }, { e: "I eat breakfast at seven.", a: "بفطر الساعة سبعة." }] },
    pitchUse: { title: "في الملعب", items: [{ e: "Drink water, please.", a: "اشرب مية لو سمحت." }, { e: "Eat fruit after training.", a: "كل فاكهة بعد التدريب." }] },
    produce: [{ type: "say", prompt: "اطلب فطار بسيط بالإنجليزي", model: "Can I have bread and tea, please?" }, { type: "write", prompt: "اكتب «مية لو سمحت»", model: "Water, please." }],
    quiz: [{ q: "«ممكن مية لو سمحت؟» =؟", options: ["Can I have water, please?", "I water.", "Water you?"], answer: 0, why: "Can I have… = ممكن آخد." },
      { q: "breakfast معناها؟", options: ["فطار", "غدا", "عشا"], answer: 0, why: "breakfast = فطار." },
      { q: "vegetables معناها؟", options: ["خضار", "فاكهة", "لحمة"], answer: 0, why: "vegetables = خضار." }],
    simpler: { intro: "3 كلمات: water, tea, bread.", bullets: ["مية · شاي · عيش"], examples: [{ e: "Tea, please.", a: "شاي لو سمحت." }] },
    altExamples: [{ e: "Rice and chicken.", a: "رز وفراخ." }] })
];
