/* اختبارات الخروج الستة — مولّدة من محتوى الدروس والمعجم */
window.EXITTESTS = [
 {
  "id": "S0",
  "cefr": "Pre-A1",
  "title_ar": "التأسيس: أصوات وحروف وأول كلمات",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "This is pressure.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عندنا خمسة وسبعين دقيقة.",
       "دي منطقة الجزاء.",
       "أهلاً",
       "ده ضغط."
      ],
      "answer": 3,
      "why": "This is pressure. = ده ضغط."
     },
     {
      "type": "listen",
      "audio": "We have seventy-five minutes.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عندنا خمسة وسبعين دقيقة.",
       "ده ضغط.",
       "دي منطقة الجزاء.",
       "أهلاً"
      ],
      "answer": 0,
      "why": "We have seventy-five minutes. = عندنا خمسة وسبعين دقيقة."
     },
     {
      "type": "listen",
      "audio": "This is a box.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "ده ضغط.",
       "دي منطقة الجزاء.",
       "عندنا خمسة وسبعين دقيقة.",
       "أهلاً"
      ],
      "answer": 1,
      "why": "This is a box. = دي منطقة الجزاء."
     },
     {
      "type": "listen",
      "audio": "Hello, coach.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "ده ضغط.",
       "عندنا خمسة وسبعين دقيقة.",
       "أهلاً",
       "دي منطقة الجزاء."
      ],
      "answer": 2,
      "why": "Hello, coach. = أهلاً"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "قول تمرين كامل بالأرقام: 3 مجموعات × 10 تكرارات",
      "model": "Three sets of ten reps.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "This is a circle. Number 3: three. I understand. box",
    "items": [
     {
      "q": "في الفقرة: «This is a circle.» — معناها إيه؟",
      "options": [
       "استخدم صوتك.",
       "دي دايرة.",
       "بأكل عيش.",
       "خد خطوة لورا."
      ],
      "answer": 1,
      "why": "This is a circle. = دي دايرة."
     },
     {
      "q": "في الفقرة: «Number 3: three.» — معناها إيه؟",
      "options": [
       "هي بتجري بسرعة.",
       "كسبنا الكرة الثانية.",
       "الرقم 3 = تلاتة",
       "لو سمحت، فين المكتب؟"
      ],
      "answer": 2,
      "why": "Number 3: three. = الرقم 3 = تلاتة"
     },
     {
      "q": "في الفقرة: «I understand.» — معناها إيه؟",
      "options": [
       "مرّر الكورة.",
       "عندنا خمسين دقيقة.",
       "اسمي محمد.",
       "أنا فاهم."
      ],
      "answer": 3,
      "why": "I understand. = أنا فاهم."
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب 5 كلمات كورة",
      "model": "ball, cone, goal, pass, team",
      "words": [
       "what",
       "where",
       "who",
       "this",
       "there",
       "answer"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«speaking» معناها إيه؟",
      "options": [
       "تحذير",
       "كلام",
       "الخلاصة العملية",
       "مرتب"
      ],
      "answer": 1,
      "why": "speaking = كلام"
     },
     {
      "q": "«his» معناها إيه؟",
      "options": [
       "أساسي",
       "إزاي",
       "بتاعه",
       "النقطة المفتاحية"
      ],
      "answer": 2,
      "why": "his = بتاعه"
     },
     {
      "q": "«problem» معناها إيه؟",
      "options": [
       "في اللحظة دي",
       "يدفع",
       "يسأل عن",
       "مشكلة"
      ],
      "answer": 3,
      "why": "problem = مشكلة"
     },
     {
      "q": "«takeaway» معناها إيه؟",
      "options": [
       "الخلاصة العملية",
       "ضغط",
       "شاي",
       "ملعب التدريب"
      ],
      "answer": 0,
      "why": "takeaway = الخلاصة العملية"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Challenge» معناها إيه؟",
      "options": [
       "تشنج",
       "يتحدى",
       "إيدين أمينة",
       "سنقدر"
      ],
      "answer": 1,
      "why": "Challenge = يتحدى"
     },
     {
      "q": "«working on» معناها إيه؟",
      "options": [
       "يريح",
       "بيقدم كويس",
       "بنشتغل على",
       "حمل عالي"
      ],
      "answer": 2,
      "why": "working on = بنشتغل على"
     },
     {
      "q": "«passes» معناها إيه؟",
      "options": [
       "تمانية",
       "هادي",
       "حرف O",
       "يمرر (هو)"
      ],
      "answer": 3,
      "why": "passes = يمرر (هو)"
     },
     {
      "q": "«Intensity» معناها إيه؟",
      "options": [
       "الشدة",
       "سبعتاشر",
       "حرف كبير",
       "رقم مرجعي"
      ],
      "answer": 0,
      "why": "Intensity = الشدة"
     }
    ]
   }
  ]
 },
 {
  "id": "S1",
  "cefr": "A1.1",
  "title_ar": "البداية: أعرّف نفسي وأدير أوامر الحصة",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "Good progress today.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم كويس النهاردة",
       "راقب رقم 9",
       "لمستين بالكتير",
       "الحد يوم راحة."
      ],
      "answer": 0,
      "why": "Good progress today. = تقدم كويس النهاردة"
     },
     {
      "type": "listen",
      "audio": "Mark the number 9.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم كويس النهاردة",
       "راقب رقم 9",
       "لمستين بالكتير",
       "الحد يوم راحة."
      ],
      "answer": 1,
      "why": "Mark the number 9. = راقب رقم 9"
     },
     {
      "type": "listen",
      "audio": "Two touches max.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم كويس النهاردة",
       "راقب رقم 9",
       "لمستين بالكتير",
       "الحد يوم راحة."
      ],
      "answer": 2,
      "why": "Two touches max. = لمستين بالكتير"
     },
     {
      "type": "listen",
      "audio": "Sunday is a rest day.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم كويس النهاردة",
       "راقب رقم 9",
       "لمستين بالكتير",
       "الحد يوم راحة."
      ],
      "answer": 3,
      "why": "Sunday is a rest day. = الحد يوم راحة."
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "قول 3 أوامر نهي في الملعب",
      "model": "Don't stop! Don't dive in! Don't leave space!",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "Ten minutes. Face the ball. Four skills. The pitch is far.",
    "items": [
     {
      "q": "في الفقرة: «Ten minutes.» — معناها إيه؟",
      "options": [
       "الأدوات: كور ومخاريط",
       "الخميس يوم تدريب.",
       "عشر دقايق",
       "درجة كويسة"
      ],
      "answer": 2,
      "why": "Ten minutes. = عشر دقايق"
     },
     {
      "q": "في الفقرة: «Face the ball.» — معناها إيه؟",
      "options": [
       "المدير مشغول",
       "التمرين ده للتمرير",
       "دي لياقة.",
       "اتجه للكورة"
      ],
      "answer": 3,
      "why": "Face the ball. = اتجه للكورة"
     },
     {
      "q": "في الفقرة: «Four skills.» — معناها إيه؟",
      "options": [
       "أربع مهارات",
       "السبت يوم الماتش.",
       "ده يتذكر.",
       "الأسبوع الجاي بنلعب بره."
      ],
      "answer": 0,
      "why": "Four skills. = أربع مهارات"
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب: أوصل للأكاديمية إزاي؟",
      "model": "How do I get to the academy?",
      "words": [
       "coach",
       "train",
       "play",
       "work",
       "teach",
       "watch",
       "usually",
       "twice"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«pay» معناها إيه؟",
      "options": [
       "تقدم",
       "تقرير إصابة",
       "يدفع",
       "وسط"
      ],
      "answer": 2,
      "why": "pay = يدفع"
     },
     {
      "q": "«due» معناها إيه؟",
      "options": [
       "تعادل",
       "تاكسي",
       "فرصة سعيدة",
       "مستحق"
      ],
      "answer": 3,
      "why": "due = مستحق"
     },
     {
      "q": "«last night» معناها إيه؟",
      "options": [
       "إمبارح بالليل",
       "مقبلات",
       "شربت",
       "كل يوم"
      ],
      "answer": 0,
      "why": "last night = إمبارح بالليل"
     },
     {
      "q": "«negotiate» معناها إيه؟",
      "options": [
       "تدفئة",
       "يتفاوض",
       "مستندات ناقصة",
       "بلا أعذار"
      ],
      "answer": 1,
      "why": "negotiate = يتفاوض"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«eighty» معناها إيه؟",
      "options": [
       "لمسة واحدة",
       "تسديدة طائرة",
       "تمنين",
       "العضلات الضامة"
      ],
      "answer": 2,
      "why": "eighty = تمنين"
     },
     {
      "q": "«Overlapping Run» معناها إيه؟",
      "options": [
       "اتجاه الجسم",
       "نجيلة صناعية",
       "مرحلة",
       "الجري المتجاوز خارجيًا"
      ],
      "answer": 3,
      "why": "Overlapping Run = الجري المتجاوز خارجيًا"
     },
     {
      "q": "«quarter past» معناها إيه؟",
      "options": [
       "وربع",
       "محور",
       "الضغط",
       "يطوّل"
      ],
      "answer": 0,
      "why": "quarter past = وربع"
     },
     {
      "q": "«back in» معناها إيه؟",
      "options": [
       "نسبة الإنقاذ",
       "يرجع خلال",
       "ألعاب صغيرة العدد",
       "أصل"
      ],
      "answer": 1,
      "why": "back in = يرجع خلال"
     }
    ]
   }
  ]
 },
 {
  "id": "S2",
  "cefr": "A1.2",
  "title_ar": "الأساس: روتين الحصة ومهارات اللعب",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "Large is good.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تشنج في السمانة",
       "الكبير كويس",
       "بحب العوم",
       "تمريرة بالراس عند القريب"
      ],
      "answer": 1,
      "why": "Large is good. = الكبير كويس"
     },
     {
      "type": "listen",
      "audio": "Calf cramp.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الكبير كويس",
       "بحب العوم",
       "تشنج في السمانة",
       "تمريرة بالراس عند القريب"
      ],
      "answer": 2,
      "why": "Calf cramp. = تشنج في السمانة"
     },
     {
      "type": "listen",
      "audio": "I like swimming.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الكبير كويس",
       "تشنج في السمانة",
       "تمريرة بالراس عند القريب",
       "بحب العوم"
      ],
      "answer": 3,
      "why": "I like swimming. = بحب العوم"
     },
     {
      "type": "listen",
      "audio": "A flick-on at the near post.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تمريرة بالراس عند القريب",
       "الكبير كويس",
       "تشنج في السمانة",
       "بحب العوم"
      ],
      "answer": 0,
      "why": "A flick-on at the near post. = تمريرة بالراس عند القريب"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "اشتري جزم جديد",
      "model": "I would like new shoes, size 42, please.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "Earlier! Short passes, quick. They drew 0-0. I can't move it.",
    "items": [
     {
      "q": "في الفقرة: «Earlier!» — معناها إيه؟",
      "options": [
       "التوقيت هو كل حاجة",
       "نص ساعة",
       "بلّغ عن الإصابة",
       "بدري!"
      ],
      "answer": 3,
      "why": "Earlier! = بدري!"
     },
     {
      "q": "في الفقرة: «Short passes, quick.» — معناها إيه؟",
      "options": [
       "تمريرات قصيرة، بسرعة",
       "أعلى!",
       "كاب أزرق",
       "في الآخر بنروح البيت"
      ],
      "answer": 0,
      "why": "Short passes, quick. = تمريرات قصيرة، بسرعة"
     },
     {
      "q": "في الفقرة: «They drew 0-0.» — معناها إيه؟",
      "options": [
       "هي بتتدرب مرتين في الأسبوع",
       "تعادلوا 0-0",
       "بوش القدم!",
       "هو بيلعب؟"
      ],
      "answer": 1,
      "why": "They drew 0-0. = تعادلوا 0-0"
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب خطوات تجهيز ملعب",
      "model": "First, mark out a 20x20 area. Then, place a cone in each corner. After that, line up the balls. Finally, put the bibs near the bench.",
      "words": [
       "equipment list",
       "set-up",
       "check",
       "safe",
       "enough",
       "ready"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«try on» معناها إيه؟",
      "options": [
       "لو مش",
       "أيام",
       "شوية",
       "يقيس"
      ],
      "answer": 3,
      "why": "try on = يقيس"
     },
     {
      "q": "«early» معناها إيه؟",
      "options": [
       "بدري",
       "غلط",
       "لو مش",
       "مستوى"
      ],
      "answer": 0,
      "why": "early = بدري"
     },
     {
      "q": "«so» معناها إيه؟",
      "options": [
       "حكم المباراة",
       "يعني",
       "فطار",
       "تسديدة"
      ],
      "answer": 1,
      "why": "so = يعني"
     },
     {
      "q": "«answer» معناها إيه؟",
      "options": [
       "كاش",
       "مشوار",
       "إجابة/يرد",
       "سلطة"
      ],
      "answer": 2,
      "why": "answer = إجابة/يرد"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«runs» معناها إيه؟",
      "options": [
       "هيشتغل على",
       "بروتين",
       "تكتيكي",
       "يجري (هو)"
      ],
      "answer": 3,
      "why": "runs = يجري (هو)"
     },
     {
      "q": "«Help Him» معناها إيه؟",
      "options": [
       "ساعده",
       "الكتلة المتوسطة",
       "في أسئلة؟",
       "تلج"
      ],
      "answer": 0,
      "why": "Help Him = ساعده"
     },
     {
      "q": "«Grid» معناها إيه؟",
      "options": [
       "في أسئلة؟",
       "شبكة / تقسيم المساحة",
       "رقبة",
       "يرى"
      ],
      "answer": 1,
      "why": "Grid = شبكة / تقسيم المساحة"
     },
     {
      "q": "«Corner Kick» معناها إيه؟",
      "options": [
       "تقرير المنافس",
       "القدرة الهوائية",
       "ضربة ركنية",
       "بشكل ثابت"
      ],
      "answer": 2,
      "why": "Corner Kick = ضربة ركنية"
     }
    ]
   }
  ]
 },
 {
  "id": "S3",
  "cefr": "A2",
  "title_ar": "الانطلاق: ماضي الحصة والمراكز والتخطيط",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "Stop.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "كرر التمرين",
       "تمرين بسيط",
       "قف",
       "مشكلة واحدة: اللمسة الأولى"
      ],
      "answer": 2,
      "why": "Stop. = قف"
     },
     {
      "type": "listen",
      "audio": "Repeat the drill.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "قف",
       "تمرين بسيط",
       "مشكلة واحدة: اللمسة الأولى",
       "كرر التمرين"
      ],
      "answer": 3,
      "why": "Repeat the drill. = كرر التمرين"
     },
     {
      "type": "listen",
      "audio": "A simple drill.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تمرين بسيط",
       "قف",
       "كرر التمرين",
       "مشكلة واحدة: اللمسة الأولى"
      ],
      "answer": 0,
      "why": "A simple drill. = تمرين بسيط"
     },
     {
      "type": "listen",
      "audio": "One problem: first touch.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "قف",
       "مشكلة واحدة: اللمسة الأولى",
       "كرر التمرين",
       "تمرين بسيط"
      ],
      "answer": 1,
      "why": "One problem: first touch. = مشكلة واحدة: اللمسة الأولى"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "رد على 3 أسئلة بصوت عالي",
      "model": "Yes, he is improving. Of course he will play. He can practice at home.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "Right, listen. We plan to change the shape. The session ended at seven. Thank you for your time.",
    "items": [
     {
      "q": "في الفقرة: «Right, listen.» — معناها إيه؟",
      "options": [
       "طيب، اسمعوا",
       "أنا موافقك",
       "وسط الملعب بيمرر",
       "خسرنا 1-0"
      ],
      "answer": 0,
      "why": "Right, listen. = طيب، اسمعوا"
     },
     {
      "q": "في الفقرة: «We plan to change the shape.» — معناها إيه؟",
      "options": [
       "شنطة واحدة",
       "مخططين نغير الشكل",
       "عمل جيد يا علي",
       "400 تمريرة"
      ],
      "answer": 1,
      "why": "We plan to change the shape. = مخططين نغير الشكل"
     },
     {
      "q": "في الفقرة: «The session ended at seven.» — معناها إيه؟",
      "options": [
       "مشكلة واحدة النهاردة",
       "الحصة بدأت الساعة ستة",
       "الحصة انتهت الساعة سبعة",
       "الظهيرين بيطلعوا"
      ],
      "answer": 2,
      "why": "The session ended at seven. = الحصة انتهت الساعة سبعة"
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب 4 جمل تحية وفتح",
      "model": "Good evening, Mr Ahmed. Nice to see you. Thanks for coming. I'd like to talk about Omar's progress.",
      "words": [
       "game plan",
       "high line",
       "drop",
       "side",
       "simple",
       "first touch",
       "second ball",
       "set piece"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«Score» معناها إيه؟",
      "options": [
       "النتيجة / يسجل",
       "رخيص",
       "نقاط",
       "خليك"
      ],
      "answer": 0,
      "why": "Score = النتيجة / يسجل"
     },
     {
      "q": "«utilities» معناها إيه؟",
      "options": [
       "مرتب",
       "مرافق",
       "بتاعهم",
       "مية بس"
      ],
      "answer": 1,
      "why": "utilities = مرافق"
     },
     {
      "q": "«understand» معناها إيه؟",
      "options": [
       "سخونية",
       "في يوم",
       "يفهم",
       "بتاعنا"
      ],
      "answer": 2,
      "why": "understand = يفهم"
     },
     {
      "q": "«socks» معناها إيه؟",
      "options": [
       "لذلك",
       "يسجّل",
       "أهلاً وسهلاً",
       "شرابات"
      ],
      "answer": 3,
      "why": "socks = شرابات"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Distribution» معناها إيه؟",
      "options": [
       "التوزيع",
       "في الخلاصة",
       "منفاخ",
       "يتكيف"
      ],
      "answer": 0,
      "why": "Distribution = التوزيع"
     },
     {
      "q": "«Session Plan» معناها إيه؟",
      "options": [
       "تمزق",
       "خطة الوحدة التدريبية",
       "واضح",
       "أستاذ/سيد"
      ],
      "answer": 1,
      "why": "Session Plan = خطة الوحدة التدريبية"
     },
     {
      "q": "«shoulder» معناها إيه؟",
      "options": [
       "المراجعة الفردية",
       "العقلية",
       "كتف",
       "مرحلة الهجوم"
      ],
      "answer": 2,
      "why": "shoulder = كتف"
     },
     {
      "q": "«Central Midfielder» معناها إيه؟",
      "options": [
       "بدون مقاومة",
       "ابقَ مركزًا",
       "أستاذ/سيد",
       "وسط ملعب"
      ],
      "answer": 3,
      "why": "Central Midfielder = وسط ملعب"
     }
    ]
   }
  ]
 },
 {
  "id": "S4",
  "cefr": "B1",
  "title_ar": "الاحتراف الجزئي: التقارير والاجتماعات والتخصص",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "We cover behind the press.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اتصاب في التدريب",
       "هتابع مع العلاج الطبيعي",
       "قسم الكلام",
       "بنغطي ورا الضغط"
      ],
      "answer": 3,
      "why": "We cover behind the press. = بنغطي ورا الضغط"
     },
     {
      "type": "listen",
      "audio": "He was injured in training.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اتصاب في التدريب",
       "بنغطي ورا الضغط",
       "هتابع مع العلاج الطبيعي",
       "قسم الكلام"
      ],
      "answer": 0,
      "why": "He was injured in training. = اتصاب في التدريب"
     },
     {
      "type": "listen",
      "audio": "I will follow up with the physio.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بنغطي ورا الضغط",
       "هتابع مع العلاج الطبيعي",
       "اتصاب في التدريب",
       "قسم الكلام"
      ],
      "answer": 1,
      "why": "I will follow up with the physio. = هتابع مع العلاج الطبيعي"
     },
     {
      "type": "listen",
      "audio": "Speaking section.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بنغطي ورا الضغط",
       "اتصاب في التدريب",
       "قسم الكلام",
       "هتابع مع العلاج الطبيعي"
      ],
      "answer": 2,
      "why": "Speaking section. = قسم الكلام"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "اشرح الأسبوع في دقيقة",
      "model": "Monday is high load and Friday is low intensity. The average RPE is seven. We monitor recovery every day.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "We taper before the match. The federation regulation. Therefore, we changed the shape. A third man run breaks the line.",
    "items": [
     {
      "q": "في الفقرة: «We taper before the match.» — معناها إيه؟",
      "options": [
       "طريقة الإصابة كانت جري سريع",
       "بنخفف قبل الماتش",
       "الجناح بيطلع يضغط",
       "تحياتي، محمد"
      ],
      "answer": 1,
      "why": "We taper before the match. = بنخفف قبل الماتش"
     },
     {
      "q": "في الفقرة: «The federation regulation.» — معناها إيه؟",
      "options": [
       "جاهز للإصابات",
       "أكبر تحدي كان اللغة",
       "لائحة الاتحاد",
       "حسب المقال الضغط جماعي"
      ],
      "answer": 2,
      "why": "The federation regulation. = لائحة الاتحاد"
     },
     {
      "q": "في الفقرة: «Therefore, we changed the shape.» — معناها إيه؟",
      "options": [
       "الجمعة شدة قليلة",
       "محتاج أحسن الاستماع",
       "الجاهزية قليلة النهاردة",
       "لذلك غيرنا الشكل"
      ],
      "answer": 3,
      "why": "Therefore, we changed the shape. = لذلك غيرنا الشكل"
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب 4 جمل بأرقام ونسب",
      "model": "The load increased by ten percent. The average RPE is seven. They run twice as much as us. Our sprint distance is slightly higher.",
      "words": [
       "if",
       "will improve",
       "unless",
       "if not",
       "as long as",
       "result"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«a little» معناها إيه؟",
      "options": [
       "تحت",
       "شوية",
       "مش (هو)",
       "لذلك"
      ],
      "answer": 1,
      "why": "a little = شوية"
     },
     {
      "q": "«short» معناها إيه؟",
      "options": [
       "أقل من",
       "لمدة ستين دقيقة",
       "قصير",
       "عمل"
      ],
      "answer": 2,
      "why": "short = قصير"
     },
     {
      "q": "«example» معناها إيه؟",
      "options": [
       "أعتذر",
       "مسؤول",
       "يستخدم",
       "مثال"
      ],
      "answer": 3,
      "why": "example = مثال"
     },
     {
      "q": "«Academy» معناها إيه؟",
      "options": [
       "أكاديمية",
       "لاعب",
       "تاريخ الانتهاء",
       "فريقك"
      ],
      "answer": 0,
      "why": "Academy = أكاديمية"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Grassroots» معناها إيه؟",
      "options": [
       "سبعتاشر",
       "قاعدة الهرم / الناشئين",
       "يحفز",
       "نقاط العمل"
      ],
      "answer": 1,
      "why": "Grassroots = قاعدة الهرم / الناشئين"
     },
     {
      "q": "«Acceleration» معناها إيه؟",
      "options": [
       "الثني",
       "إنجاز",
       "التسارع",
       "يساعد"
      ],
      "answer": 2,
      "why": "Acceleration = التسارع"
     },
     {
      "q": "«One-on-One» معناها إيه؟",
      "options": [
       "إحصاءات",
       "قياس",
       "يوقّع",
       "مواجهة فردية مع الحارس"
      ],
      "answer": 3,
      "why": "One-on-One = مواجهة فردية مع الحارس"
     },
     {
      "q": "«flat» معناها إيه؟",
      "options": [
       "مفرغة",
       "نص الملعب / شوط",
       "قِف",
       "تحكم قريب"
      ],
      "answer": 0,
      "why": "flat = مفرغة"
     }
    ]
   }
  ]
 },
 {
  "id": "S5",
  "cefr": "B2",
  "title_ar": "الاحتراف: قيادة وتقييم وتحليل وأكاديميات",
  "note": "إكمال دروس المرحلة مش دليل إنك وصلت المستوى. الاختبار ده هو اللي بيقيس.",
  "pass": {
   "section": 0.6,
   "total": 0.65
  },
  "sections": [
   {
    "id": "listening",
    "ar": "الاستماع",
    "hint": "اضغط «اسمع» — الصوت صوت المتصفح (مش تسجيل بشري).",
    "items": [
     {
      "type": "listen",
      "audio": "Children must be under supervision.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأطفال لازم يكونوا تحت إشراف",
       "خطاب تقديم",
       "اختبار قصير",
       "بنسجل علينا من الركنيات"
      ],
      "answer": 0,
      "why": "Children must be under supervision. = الأطفال لازم يكونوا تحت إشراف"
     },
     {
      "type": "listen",
      "audio": "A cover letter.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأطفال لازم يكونوا تحت إشراف",
       "خطاب تقديم",
       "اختبار قصير",
       "بنسجل علينا من الركنيات"
      ],
      "answer": 1,
      "why": "A cover letter. = خطاب تقديم"
     },
     {
      "type": "listen",
      "audio": "A short test.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأطفال لازم يكونوا تحت إشراف",
       "خطاب تقديم",
       "اختبار قصير",
       "بنسجل علينا من الركنيات"
      ],
      "answer": 2,
      "why": "A short test. = اختبار قصير"
     },
     {
      "type": "listen",
      "audio": "We concede from corners.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأطفال لازم يكونوا تحت إشراف",
       "خطاب تقديم",
       "اختبار قصير",
       "بنسجل علينا من الركنيات"
      ],
      "answer": 3,
      "why": "We concede from corners. = بنسجل علينا من الركنيات"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "اشرح الخطة للاعب",
      "model": "Currently you play as a winger. Your target is five goals in three months. You will work on your left foot, and we will measure it every month.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     }
    ]
   },
   {
    "id": "reading",
    "ar": "القراءة",
    "hint": "اقرا الفقرة الأول، بعدين جاوب.",
    "passage": "Key metrics are highlighted. I enclose the documents. The context was a cup match. I have a biometrics appointment.",
    "items": [
     {
      "q": "في الفقرة: «Key metrics are highlighted.» — معناها إيه؟",
      "options": [
       "اختبار عملي",
       "اوصف موقف صعب",
       "المقاييس الأساسية بارزة",
       "دقة التوزيع 68%"
      ],
      "answer": 2,
      "why": "Key metrics are highlighted. = المقاييس الأساسية بارزة"
     },
     {
      "q": "في الفقرة: «I enclose the documents.» — معناها إيه؟",
      "options": [
       "خطاب تقديم",
       "حاسس بثقة في المقاييس",
       "تقدم واضح",
       "أرفق المستندات"
      ],
      "answer": 3,
      "why": "I enclose the documents. = أرفق المستندات"
     },
     {
      "q": "في الفقرة: «The context was a cup match.» — معناها إيه؟",
      "options": [
       "السياق كان ماتش كأس",
       "التغذية الصعبة محتاجة اهتمام",
       "بتفسر الرقم ده إزاي؟",
       "حاسس بثقة في الكتابة الرسمية"
      ],
      "answer": 0,
      "why": "The context was a cup match. = السياق كان ماتش كأس"
     }
    ]
   },
   {
    "id": "writing",
    "ar": "الكتابة",
    "hint": "اكتب إجابتك — التقييم بخمسة معايير مش مطابقة حرفية.",
    "items": [
     {
      "prompt": "اكتب 4 جمل انضباط",
      "model": "This is your warning. If it continues, you will sit out. Every action has a consequence. I will talk to you after the session.",
      "words": [
       "shot-stopping",
       "distribution",
       "commanding the box",
       "one-v-one",
       "sweeper-keeper",
       "set position",
       "crosses"
      ]
     }
    ]
   },
   {
    "id": "general",
    "ar": "إنجليزي عام",
    "hint": "مفردات الحياة اليومية.",
    "items": [
     {
      "q": "«Technical Area» معناها إيه؟",
      "options": [
       "بودكاست",
       "بقشيش",
       "منطقة المدرب",
       "السبب هو"
      ],
      "answer": 2,
      "why": "Technical Area = منطقة المدرب"
     },
     {
      "q": "«argue» معناها إيه؟",
      "options": [
       "تأمين",
       "مبتدئ",
       "مفتاح",
       "يقدم حجة"
      ],
      "answer": 3,
      "why": "argue = يقدم حجة"
     },
     {
      "q": "«repair» معناها إيه؟",
      "options": [
       "إصلاح",
       "ابن",
       "مستوى",
       "امشي على طول"
      ],
      "answer": 0,
      "why": "repair = إصلاح"
     },
     {
      "q": "«reading» معناها إيه؟",
      "options": [
       "عادة",
       "قراءة",
       "قائمة الفريق",
       "على الأرض"
      ],
      "answer": 1,
      "why": "reading = قراءة"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«strength work» معناها إيه؟",
      "options": [
       "يدخل لجوه",
       "حرف P",
       "شغل قوة",
       "ينظم"
      ],
      "answer": 2,
      "why": "strength work = شغل قوة"
     },
     {
      "q": "«light work» معناها إيه؟",
      "options": [
       "رد الفعل",
       "يعمل",
       "ابعد بيدك",
       "شغل خفيف"
      ],
      "answer": 3,
      "why": "light work = شغل خفيف"
     },
     {
      "q": "«Can» معناها إيه؟",
      "options": [
       "يستطيع",
       "حركة تمويه",
       "التشكيل",
       "المدرب قال"
      ],
      "answer": 0,
      "why": "Can = يستطيع"
     },
     {
      "q": "«Physiotherapist» معناها إيه؟",
      "options": [
       "يدير حصة",
       "أخصائي علاج طبيعي",
       "توصيات",
       "العب للأمام"
      ],
      "answer": 1,
      "why": "Physiotherapist = أخصائي علاج طبيعي"
     }
    ]
   }
  ]
 }
];
