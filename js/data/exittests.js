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
      "audio": "Breakfast at seven.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اجري للمخروط.",
       "بص على الكورة.",
       "خلينا نعمل مراجعة.",
       "الفطار الساعة سبعة."
      ],
      "answer": 3,
      "why": "Breakfast at seven. = الفطار الساعة سبعة."
     },
     {
      "type": "listen",
      "audio": "Run to the cone.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اجري للمخروط.",
       "الفطار الساعة سبعة.",
       "بص على الكورة.",
       "خلينا نعمل مراجعة."
      ],
      "answer": 0,
      "why": "Run to the cone. = اجري للمخروط."
     },
     {
      "type": "listen",
      "audio": "Look at the ball.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الفطار الساعة سبعة.",
       "بص على الكورة.",
       "اجري للمخروط.",
       "خلينا نعمل مراجعة."
      ],
      "answer": 1,
      "why": "Look at the ball. = بص على الكورة."
     },
     {
      "type": "listen",
      "audio": "Let's do a review.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الفطار الساعة سبعة.",
       "اجري للمخروط.",
       "خلينا نعمل مراجعة.",
       "بص على الكورة."
      ],
      "answer": 2,
      "why": "Let's do a review. = خلينا نعمل مراجعة."
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "قول تمرين كامل بالأرقام: 3 مجموعات × <bdi dir=\"ltr\">10</bdi> تكرارات",
      "model": "Three sets of ten reps.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     },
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
    "passage": "Three laps. half This is a score. voice",
    "items": [
     {
      "q": "في الفقرة: «Three laps.» — معناها إيه؟",
      "options": [
       "الفيست أبيض.",
       "تلات لفات.",
       "دي شبكة.",
       "بحب السمك."
      ],
      "answer": 1,
      "why": "Three laps. = تلات لفات."
     },
     {
      "q": "في الفقرة: «half» — معناها إيه؟",
      "options": [
       "ده لاعب.",
       "وضع كويس.",
       "شوط",
       "ده إيقاع."
      ],
      "answer": 2,
      "why": "half = شوط"
     },
     {
      "q": "في الفقرة: «This is a score.» — معناها إيه؟",
      "options": [
       "إجابة كويسة!",
       "ابدأ على صفارتي.",
       "لاعب متأخر.",
       "ده نتيجة المباراة / يسجّل."
      ],
      "answer": 3,
      "why": "This is a score. = ده نتيجة المباراة / يسجّل."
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
       "ball",
       "cone",
       "goal",
       "pass",
       "team"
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
      "q": "«isn't» معناها إيه؟",
      "options": [
       "خطة",
       "مش",
       "حرف",
       "خطين"
      ],
      "answer": 1,
      "why": "isn't = مش"
     },
     {
      "q": "«attack» معناها إيه؟",
      "options": [
       "أنا",
       "تسديدة",
       "هجوم",
       "اعمل"
      ],
      "answer": 2,
      "why": "attack = هجوم"
     },
     {
      "q": "«sorry» معناها إيه؟",
      "options": [
       "بنت",
       "مستوى",
       "أهلاً",
       "آسف / معلش"
      ],
      "answer": 3,
      "why": "sorry = آسف / معلش"
     },
     {
      "q": "«coffee» معناها إيه؟",
      "options": [
       "قهوة",
       "مية (ماء)",
       "من (ابتداء من)",
       "حط"
      ],
      "answer": 0,
      "why": "coffee = قهوة"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«twenty-five» معناها إيه؟",
      "options": [
       "حرف E",
       "خمسة وعشرين",
       "حرف M",
       "يجري (هو)"
      ],
      "answer": 1,
      "why": "twenty-five = خمسة وعشرين"
     },
     {
      "q": "«W» معناها إيه؟",
      "options": [
       "حرف V",
       "حرف P",
       "حرف W",
       "مخاريط"
      ],
      "answer": 2,
      "why": "W = حرف W"
     },
     {
      "q": "«M» معناها إيه؟",
      "options": [
       "يجري (هو)",
       "حرف صغير",
       "خمسة وستين",
       "حرف M"
      ],
      "answer": 3,
      "why": "M = حرف M"
     },
     {
      "q": "«forty-five» معناها إيه؟",
      "options": [
       "خمسة وأربعين",
       "حرف L",
       "أقل (كمية)",
       "اتبع"
      ],
      "answer": 0,
      "why": "forty-five = خمسة وأربعين"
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
       "النهاردة الأحد"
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
       "النهاردة الأحد"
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
       "النهاردة الأحد"
      ],
      "answer": 2,
      "why": "Two touches max. = لمستين بالكتير"
     },
     {
      "type": "listen",
      "audio": "Today is Sunday.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم كويس النهاردة",
       "راقب رقم 9",
       "لمستين بالكتير",
       "النهاردة الأحد"
      ],
      "answer": 3,
      "why": "Today is Sunday. = النهاردة الأحد"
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
       "بنتدرب يوم الخميس",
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
       "اللياقة مهمة",
       "اتجه للكورة"
      ],
      "answer": 3,
      "why": "Face the ball. = اتجه للكورة"
     },
     {
      "q": "في الفقرة: «Four skills.» — معناها إيه؟",
      "options": [
       "أربع مهارات",
       "السبت مشغول",
       "ده يتذكر.",
       "أشوفك الأسبوع الجاي"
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
       "how",
       "get",
       "academy"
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
      "q": "«straight» معناها إيه؟",
      "options": [
       "تشرب حاجة؟",
       "تحت",
       "على طول",
       "فلوس"
      ],
      "answer": 2,
      "why": "straight = على طول"
     },
     {
      "q": "«together» معناها إيه؟",
      "options": [
       "الاتنين",
       "تسجيل دخول",
       "فطار",
       "مع بعض"
      ],
      "answer": 3,
      "why": "together = مع بعض"
     },
     {
      "q": "«over» معناها إيه؟",
      "options": [
       "فوق",
       "يسحب",
       "أهلاً",
       "منطقة الجزاء"
      ],
      "answer": 0,
      "why": "over = فوق"
     },
     {
      "q": "«Result» معناها إيه؟",
      "options": [
       "حرف",
       "نتيجة (الماتش)",
       "جاكيت",
       "إمتى"
      ],
      "answer": 1,
      "why": "Result = نتيجة (الماتش)"
     },
     {
      "q": "«meat» معناها إيه؟",
      "options": [
       "ماروحتش",
       "نمت",
       "لحمة",
       "أكاديمية"
      ],
      "answer": 2,
      "why": "meat = لحمة"
     },
     {
      "q": "«headache» معناها إيه؟",
      "options": [
       "صداع",
       "يلعب",
       "هات/تحصل على",
       "مرتين"
      ],
      "answer": 0,
      "why": "headache = صداع"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Rest» معناها إيه؟",
      "options": [
       "سبعين",
       "ارتداد",
       "يريح",
       "يفكر"
      ],
      "answer": 2,
      "why": "Rest = يريح"
     },
     {
      "q": "«Dribbling» معناها إيه؟",
      "options": [
       "زميل في الفريق",
       "نعم",
       "غيّر",
       "التنطيط"
      ],
      "answer": 3,
      "why": "Dribbling = التنطيط"
     },
     {
      "q": "«listen» معناها إيه؟",
      "options": [
       "يسمع (بانتباه)",
       "أبيض",
       "يجري (هو)",
       "رسغ"
      ],
      "answer": 0,
      "why": "listen = يسمع (بانتباه)"
     },
     {
      "q": "«come out» معناها إيه؟",
      "options": [
       "قمصان التدريب",
       "اطلع",
       "اتنين",
       "عندك وقت"
      ],
      "answer": 1,
      "why": "come out = اطلع"
     },
     {
      "q": "«shape» معناها إيه؟",
      "options": [
       "مفصل",
       "التنشيط",
       "حافظ على الاستحواذ",
       "شكل"
      ],
      "answer": 3,
      "why": "shape = شكل"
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
       "لمسة رأس موجهة عند القائم القريب"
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
       "لمسة رأس موجهة عند القائم القريب"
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
       "لمسة رأس موجهة عند القائم القريب",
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
       "لمسة رأس موجهة عند القائم القريب",
       "الكبير كويس",
       "تشنج في السمانة",
       "بحب العوم"
      ],
      "answer": 0,
      "why": "A flick-on at the near post. = لمسة رأس موجهة عند القائم القريب"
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
       "area",
       "place",
       "mark out",
       "corner",
       "line up"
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
      "q": "«size» معناها إيه؟",
      "options": [
       "دلوقتي",
       "غالبًا / كتير من الأوقات",
       "جوه (جوّا حاجة)",
       "مقاس"
      ],
      "answer": 3,
      "why": "size = مقاس"
     },
     {
      "q": "«now» معناها إيه؟",
      "options": [
       "دلوقتي",
       "عن",
       "يعني (المعنى)",
       "كرة القدم (أمريكي)"
      ],
      "answer": 0,
      "why": "now = دلوقتي"
     },
     {
      "q": "«big» معناها إيه؟",
      "options": [
       "وسط",
       "كبير (عام)",
       "جوه (جوّا حاجة)",
       "يشرب/مشروب"
      ],
      "answer": 1,
      "why": "big = كبير (عام)"
     },
     {
      "q": "«her team» معناها إيه؟",
      "options": [
       "إيه",
       "قديم",
       "فريقها",
       "قميص"
      ],
      "answer": 2,
      "why": "her team = فريقها"
     },
     {
      "q": "«good morning» معناها إيه؟",
      "options": [
       "يوم راحة",
       "كتير",
       "إيجار",
       "صباح الخير"
      ],
      "answer": 3,
      "why": "good morning = صباح الخير"
     },
     {
      "q": "«breakfast» معناها إيه؟",
      "options": [
       "فطار",
       "أنا سامعك",
       "أتوبيس",
       "دليل"
      ],
      "answer": 0,
      "why": "breakfast = فطار"
     },
     {
      "q": "«free time» معناها إيه؟",
      "options": [
       "منطقة الجزاء",
       "وقت فاضي",
       "مش (هو)",
       "يقيس"
      ],
      "answer": 1,
      "why": "free time = وقت فاضي"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«bruise» معناها إيه؟",
      "options": [
       "التحكم في الكرة",
       "كتف",
       "حاد",
       "كدمة زرقاء"
      ],
      "answer": 3,
      "why": "bruise = كدمة زرقاء"
     },
     {
      "q": "«Penalty Kick» معناها إيه؟",
      "options": [
       "ضربة جزاء",
       "يضغط",
       "أبيض",
       "حرف I"
      ],
      "answer": 0,
      "why": "Penalty Kick = ضربة جزاء"
     },
     {
      "q": "«finally» معناها إيه؟",
      "options": [
       "يشرح",
       "في الآخر",
       "مفصل",
       "خمسة وستين"
      ],
      "answer": 1,
      "why": "finally = في الآخر"
     },
     {
      "q": "«Follow» معناها إيه؟",
      "options": [
       "قوائم المرمى",
       "التوقيت",
       "اتبع",
       "اتناشر"
      ],
      "answer": 2,
      "why": "Follow = اتبع"
     },
     {
      "q": "«organization» معناها إيه؟",
      "options": [
       "البند الجاي",
       "أخصائي علاج طبيعي",
       "مبدأ",
       "تنظيم"
      ],
      "answer": 3,
      "why": "organization = تنظيم"
     },
     {
      "q": "«organisation» معناها إيه؟",
      "options": [
       "البند الجاي",
       "أخصائي علاج طبيعي",
       "مبدأ",
       "تنظيم"
      ],
      "answer": 3,
      "why": "organisation = تنظيم"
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
      "audio": "A simple drill.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقدم عمر كويس",
       "بنلعب وقت إضافي",
       "تمرين بسيط",
       "كلكم هنا لو سمحت"
      ],
      "answer": 2,
      "why": "A simple drill. = تمرين بسيط"
     },
     {
      "type": "listen",
      "audio": "Omar's progress is good.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تمرين بسيط",
       "بنلعب وقت إضافي",
       "كلكم هنا لو سمحت",
       "تقدم عمر كويس"
      ],
      "answer": 3,
      "why": "Omar's progress is good. = تقدم عمر كويس"
     },
     {
      "type": "listen",
      "audio": "We play extra time.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بنلعب وقت إضافي",
       "تمرين بسيط",
       "تقدم عمر كويس",
       "كلكم هنا لو سمحت"
      ],
      "answer": 0,
      "why": "We play extra time. = بنلعب وقت إضافي"
     },
     {
      "type": "listen",
      "audio": "Everyone in, please.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تمرين بسيط",
       "كلكم هنا لو سمحت",
       "تقدم عمر كويس",
       "بنلعب وقت إضافي"
      ],
      "answer": 1,
      "why": "Everyone in, please. = كلكم هنا لو سمحت"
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
    "passage": "Will he play on Friday? Your passport, please. We will press high. I'm ready.",
    "items": [
     {
      "q": "في الفقرة: «Will he play on Friday?» — معناها إيه؟",
      "options": [
       "هيلعب الجمعة؟",
       "مساء الخير يا أستاذ أحمد",
       "الحصة كانت كويسة",
       "بشرح التمرين"
      ],
      "answer": 0,
      "why": "Will he play on Friday? = هيلعب الجمعة؟"
     },
     {
      "q": "في الفقرة: «Your passport, please.» — معناها إيه؟",
      "options": [
       "اتدربت إمبارح؟",
       "جواز سفرك، لو سمحت",
       "كسبنا 2-1",
       "اختبار قصير"
      ],
      "answer": 1,
      "why": "Your passport, please. = جواز سفرك، لو سمحت"
     },
     {
      "q": "في الفقرة: «We will press high.» — معناها إيه؟",
      "options": [
       "كرر التمرين",
       "المدرب قال إننا كنا قريبين",
       "هنضغط عالي",
       "هنتدرب بكرة"
      ],
      "answer": 2,
      "why": "We will press high. = هنضغط عالي"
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
       "Good evening",
       "Mr",
       "nice to see you",
       "thanks for coming",
       "progress",
       "talk about"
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
      "q": "«children» معناها إيه؟",
      "options": [
       "أطفال",
       "عربية",
       "أخت",
       "يوم راحة"
      ],
      "answer": 0,
      "why": "children = أطفال"
     },
     {
      "q": "«large» معناها إيه؟",
      "options": [
       "الأسبوع اللي فات",
       "كبير (حجم)",
       "سنة",
       "دوري"
      ],
      "answer": 1,
      "why": "large = كبير (حجم)"
     },
     {
      "q": "«how much» معناها إيه؟",
      "options": [
       "آسف / معلش",
       "لنعد إلى البداية",
       "بكام",
       "لُف شمال"
      ],
      "answer": 2,
      "why": "how much = بكام"
     },
     {
      "q": "«fast» معناها إيه؟",
      "options": [
       "كبير (عام)",
       "الأربع",
       "إنت (سؤال)",
       "سريع"
      ],
      "answer": 3,
      "why": "fast = سريع"
     },
     {
      "q": "«record» معناها إيه؟",
      "options": [
       "يسجّل",
       "مضطر",
       "يتفرج (هو)",
       "الشهر الجاي"
      ],
      "answer": 0,
      "why": "record = يسجّل"
     },
     {
      "q": "«will» معناها إيه؟",
      "options": [
       "بشرط",
       "هـ (مستقبل)",
       "مع إن",
       "قائمة (أكل)"
      ],
      "answer": 1,
      "why": "will = هـ (مستقبل)"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«quiet» معناها إيه؟",
      "options": [
       "هادي",
       "أستاذ/سيد",
       "تلاتة",
       "حرف W"
      ],
      "answer": 0,
      "why": "quiet = هادي"
     },
     {
      "q": "«Man On» معناها إيه؟",
      "options": [
       "حاول مرة أخرى",
       "فيه ضغط وراك",
       "تنظيم",
       "الإنهاء"
      ],
      "answer": 1,
      "why": "Man On = فيه ضغط وراك"
     },
     {
      "q": "«Jog» معناها إيه؟",
      "options": [
       "وسط مدافع",
       "نقطة المنتصف",
       "اجري جري خفيف",
       "خمسة وتمنين"
      ],
      "answer": 2,
      "why": "Jog = اجري جري خفيف"
     },
     {
      "q": "«Role» معناها إيه؟",
      "options": [
       "تمريرة طويلة",
       "مجموعات",
       "يواجه",
       "الدور"
      ],
      "answer": 3,
      "why": "Role = الدور"
     },
     {
      "q": "«one touch» معناها إيه؟",
      "options": [
       "لمسة واحدة",
       "بعد كده",
       "عضلة",
       "الأبجدية"
      ],
      "answer": 0,
      "why": "one touch = لمسة واحدة"
     },
     {
      "q": "«your turn» معناها إيه؟",
      "options": [
       "قطع التمريرة",
       "جري",
       "المركز",
       "دورك"
      ],
      "answer": 3,
      "why": "your turn = دورك"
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
      "audio": "The host asked about pressing.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تعبان طول الأسبوع",
       "أنا هكتب المحضر",
       "اطلعوا!",
       "المقدم سأل عن الضغط"
      ],
      "answer": 3,
      "why": "The host asked about pressing. = المقدم سأل عن الضغط"
     },
     {
      "type": "listen",
      "audio": "He has been tired all week.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تعبان طول الأسبوع",
       "المقدم سأل عن الضغط",
       "أنا هكتب المحضر",
       "اطلعوا!"
      ],
      "answer": 0,
      "why": "He has been tired all week. = تعبان طول الأسبوع"
     },
     {
      "type": "listen",
      "audio": "I will take the minutes.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "المقدم سأل عن الضغط",
       "أنا هكتب المحضر",
       "تعبان طول الأسبوع",
       "اطلعوا!"
      ],
      "answer": 1,
      "why": "I will take the minutes. = أنا هكتب المحضر"
     },
     {
      "type": "listen",
      "audio": "Step up!",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "المقدم سأل عن الضغط",
       "تعبان طول الأسبوع",
       "اطلعوا!",
       "أنا هكتب المحضر"
      ],
      "answer": 2,
      "why": "Step up! = اطلعوا!"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "لخص المقال في <bdi dir=\"ltr\">30</bdi> ثانية",
      "model": "According to the article, pressing is about running together. A compact block of eight can win the ball in six seconds.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     },
     {
      "prompt": "لخص المقال في 30 ثانية",
      "model": "According to the article, pressing is about running together. A compact block of eight can win the ball in six seconds.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     },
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
    "passage": "I gave two weeks' notice. I want to improve accuracy. Prepare the agenda. Summarize the decisions.",
    "items": [
     {
      "q": "في الفقرة: «I gave two weeks' notice.» — معناها إيه؟",
      "options": [
       "اختبار قصير",
       "أديت إشعار بأسبوعين",
       "خلاصة القول، بنغير الشكل",
       "شوف تاريخ الانتهاء"
      ],
      "answer": 1,
      "why": "I gave two weeks' notice. = أديت إشعار بأسبوعين"
     },
     {
      "q": "في الفقرة: «I want to improve accuracy.» — معناها إيه؟",
      "options": [
       "أعتقد خلصنا",
       "قيّم الحصة من 1 لـ10",
       "عايز أحسن الدقة",
       "السبت يوم الماتش"
      ],
      "answer": 2,
      "why": "I want to improve accuracy. = عايز أحسن الدقة"
     },
     {
      "q": "في الفقرة: «Prepare the agenda.» — معناها إيه؟",
      "options": [
       "اتجنبوا الفاولات قريب من المنطقة",
       "الموعد النهائي الجمعة",
       "شد في العضلة الأمامية",
       "جهز الأجندة"
      ],
      "answer": 3,
      "why": "Prepare the agenda. = جهز الأجندة"
     },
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
      "prompt": "اكتب إيميل مهني 6 سطور",
      "model": "Subject: Friendly match on Friday. Dear Mr Smith, I am writing to confirm the friendly match on Friday at five. Could you please confirm the number of players? The session plan is attached. Thank you. Best regards, Mohamed Ali.",
      "words": [
       "subject",
       "I am writing to",
       "confirm",
       "attached",
       "best regards"
      ]
     },
     {
      "prompt": "اكتب 4 جمل بأرقام ونسب",
      "model": "The load increased by ten percent. The average RPE is seven. They run twice as much as us. Our sprint distance is slightly higher.",
      "words": [
       "load",
       "increased",
       "ten",
       "percent",
       "average",
       "rpe"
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
      "q": "«there is» معناها إيه؟",
      "options": [
       "استنى لحظة",
       "فيه (واحد)",
       "ينتهي",
       "تاني"
      ],
      "answer": 1,
      "why": "there is = فيه (واحد)"
     },
     {
      "q": "«once a month» معناها إيه؟",
      "options": [
       "مرتين",
       "المتقدم للوظيفة",
       "مرة في الشهر",
       "إيه"
      ],
      "answer": 2,
      "why": "once a month = مرة في الشهر"
     },
     {
      "q": "«ended» معناها إيه؟",
      "options": [
       "في رأيي",
       "كمان",
       "فراخ",
       "انتهى"
      ],
      "answer": 3,
      "why": "ended = انتهى"
     },
     {
      "q": "«bread» معناها إيه؟",
      "options": [
       "عيش",
       "نعود للمحاولة",
       "بيتدرب (من فترة)",
       "يعني (ربط كلام)"
      ],
      "answer": 0,
      "why": "bread = عيش"
     },
     {
      "q": "«make» معناها إيه؟",
      "options": [
       "هذا ليس ما تدربنا عليه",
       "اعمل",
       "شوية",
       "غلطة"
      ],
      "answer": 1,
      "why": "make = اعمل"
     },
     {
      "q": "«Win» معناها إيه؟",
      "options": [
       "قريب من هنا",
       "نحتاج أن نكون أكثر جرأة",
       "يفوز / فوز",
       "هجوم"
      ],
      "answer": 2,
      "why": "Win = يفوز / فوز"
     },
     {
      "q": "«We Go Again» معناها إيه؟",
      "options": [
       "في يوم",
       "تشرب حاجة؟",
       "سنة",
       "نعود للمحاولة"
      ],
      "answer": 3,
      "why": "We Go Again = نعود للمحاولة"
     },
     {
      "q": "«expiry date» معناها إيه؟",
      "options": [
       "تاريخ الانتهاء",
       "ما رأيته اليوم",
       "مباراة",
       "كاش"
      ],
      "answer": 0,
      "why": "expiry date = تاريخ الانتهاء"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Run With It» معناها إيه؟",
      "options": [
       "يعالج",
       "اجرِ بها",
       "أربية",
       "ضربة جزاء"
      ],
      "answer": 1,
      "why": "Run With It = اجرِ بها"
     },
     {
      "q": "«what time» معناها إيه؟",
      "options": [
       "الركن / ضربة ركنية",
       "قسم",
       "الساعة كام",
       "أرِني"
      ],
      "answer": 2,
      "why": "what time = الساعة كام"
     },
     {
      "q": "«who takes this action?» معناها إيه؟",
      "options": [
       "اجري جري خفيف",
       "تغيير الاتجاه",
       "مناسب للمرحلة السنية",
       "مين هيعمل المهمة دي؟"
      ],
      "answer": 3,
      "why": "who takes this action? = مين هيعمل المهمة دي؟"
     },
     {
      "q": "«Scouting» معناها إيه؟",
      "options": [
       "الاستكشاف / الكشافة",
       "يعيد التدوير",
       "العقلية",
       "العودة المتوقعة"
      ],
      "answer": 0,
      "why": "Scouting = الاستكشاف / الكشافة"
     },
     {
      "q": "«from my point of view» معناها إيه؟",
      "options": [
       "تبديل المراكز",
       "تقرير عن",
       "من وجهة نظري",
       "إبعاد الكرة (دفاع) · تصريح طبي (عودة للعب)"
      ],
      "answer": 2,
      "why": "from my point of view = من وجهة نظري"
     },
     {
      "q": "«Foul» معناها إيه؟",
      "options": [
       "شد عضلي",
       "صدر",
       "مرحلة",
       "خطأ / عرقلة"
      ],
      "answer": 3,
      "why": "Foul = خطأ / عرقلة"
     }
    ]
   },
   {
    "id": "grammar-kept-kept-kept-kept-kept",
    "ar": "قواعد B2 (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة)",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "الجزء اللي بعد if في الشرطية التالتة بياخد إيه؟",
      "options": [
       "would have + التصريف التالت",
       "have + التصريف التالت",
       "had + التصريف التالت"
      ],
      "answer": 2,
      "why": "if + had + p.p. والجزء التاني would have + p.p."
     }
    ]
   },
   {
    "id": "grammar-kept-kept-kept-kept-kept",
    "ar": "قواعد B2 (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة)",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "The goal was rule out for offside.",
       "The goal did ruled out for offside.",
       "The goal was ruled out for offside."
      ],
      "answer": 2,
      "why": "was + التصريف التالت."
     }
    ]
   },
   {
    "id": "grammar-kept-kept-kept-kept",
    "ar": "قواعد B2 (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة)",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "الجزء اللي بعد <bdi dir=\"ltr\">if</bdi> في الشرطية التالتة بياخد إيه؟",
      "options": [
       "<bdi dir=\"ltr\">would have +</bdi> التصريف التالت",
       "<bdi dir=\"ltr\">have +</bdi> التصريف التالت",
       "<bdi dir=\"ltr\">had +</bdi> التصريف التالت"
      ],
      "answer": 2,
      "why": "if + had + p.p. والجزء التاني would have + p.p."
     }
    ]
   },
   {
    "id": "grammar",
    "ar": "قواعد B2",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "الجزء اللي بعد <bdi dir=\"ltr\">if</bdi> في الشرطية التالتة بياخد إيه؟",
      "options": [
       "<bdi dir=\"ltr\">would have +</bdi> التصريف التالت",
       "<bdi dir=\"ltr\">have +</bdi> التصريف التالت",
       "<bdi dir=\"ltr\">had +</bdi> التصريف التالت"
      ],
      "answer": 2,
      "why": "if + had + p.p. والجزء التاني would have + p.p."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">The goal was rule out for offside.</bdi>",
       "<bdi dir=\"ltr\">The goal did ruled out for offside.</bdi>",
       "<bdi dir=\"ltr\">The goal was ruled out for offside.</bdi>"
      ],
      "answer": 2,
      "why": "was + التصريف التالت."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">He told that we hold the line.</bdi>",
       "<bdi dir=\"ltr\">He said us to hold the line.</bdi>",
       "<bdi dir=\"ltr\">He told us to hold the line.</bdi>"
      ],
      "answer": 2,
      "why": "tell + شخص + to."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">Ali, that joined in 2023, starts on the left.</bdi>",
       "<bdi dir=\"ltr\">Ali who joined in 2023, starts on the left.</bdi>",
       "<bdi dir=\"ltr\">Ali, who joined in 2023, starts on the left.</bdi>"
      ],
      "answer": 2,
      "why": "who بعد فاصلة، وممنوع that."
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
      "audio": "I plan three sessions.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بخطط تلات حصص",
       "في موعد أقصاه سبع أيام قبل",
       "اشتراك سنوي",
       "مكانش عندنا فكرة إن الخط مكسور"
      ],
      "answer": 0,
      "why": "I plan three sessions. = بخطط تلات حصص"
     },
     {
      "type": "listen",
      "audio": "No later than seven days before.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بخطط تلات حصص",
       "في موعد أقصاه سبع أيام قبل",
       "اشتراك سنوي",
       "مكانش عندنا فكرة إن الخط مكسور"
      ],
      "answer": 1,
      "why": "No later than seven days before. = في موعد أقصاه سبع أيام قبل"
     },
     {
      "type": "listen",
      "audio": "An annual subscription.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بخطط تلات حصص",
       "في موعد أقصاه سبع أيام قبل",
       "اشتراك سنوي",
       "مكانش عندنا فكرة إن الخط مكسور"
      ],
      "answer": 2,
      "why": "An annual subscription. = اشتراك سنوي"
     },
     {
      "type": "listen",
      "audio": "Little did we know the line was broken.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "بخطط تلات حصص",
       "في موعد أقصاه سبع أيام قبل",
       "اشتراك سنوي",
       "مكانش عندنا فكرة إن الخط مكسور"
      ],
      "answer": 3,
      "why": "Little did we know the line was broken. = مكانش عندنا فكرة إن الخط مكسور"
     }
    ]
   },
   {
    "id": "speaking",
    "ar": "الكلام",
    "hint": "قول إجابتك بصوت عالي وبعدين علّم على اللي قدرت عليه. التقييم النهائي للنطق محتاج مدرس.",
    "items": [
     {
      "prompt": "قول الجمل بصوت عالي",
      "model": "He said the session had been cancelled. The player who scored was substituted.",
      "checklist": [
       "قدرت أبدأ الجملة من غير وقفة طويلة",
       "استخدمت ٣ كلمات على الأقل من كلمات المرحلة",
       "الجملة مفهومة لمستمع مش مصري",
       "استخدمت مصطلح كروي واحد على الأقل"
      ]
     },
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
    "passage": "Observe three clips. The outcome was a chance. I will support you. Clear progress.",
    "items": [
     {
      "q": "في الفقرة: «Observe three clips.» — معناها إيه؟",
      "options": [
       "قدمت على تصريح عمل",
       "أكد بالإيميل لو سمحت",
       "لاحظ تلات مقاطع",
       "هنضيف حصتين"
      ],
      "answer": 2,
      "why": "Observe three clips. = لاحظ تلات مقاطع"
     },
     {
      "q": "في الفقرة: «The outcome was a chance.» — معناها إيه؟",
      "options": [
       "في الحيازة كنا صابرين",
       "كمّل، أنت قريب",
       "هيشتغل على رجله الشمال",
       "النتيجة كانت فرصة"
      ],
      "answer": 3,
      "why": "The outcome was a chance. = النتيجة كانت فرصة"
     },
     {
      "q": "في الفقرة: «I will support you.» — معناها إيه؟",
      "options": [
       "هساندك.",
       "اتمرن كل يوم",
       "بعد كده بيطلع",
       "مبدأ تدريبي"
      ],
      "answer": 0,
      "why": "I will support you. = هساندك."
     },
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
      "prompt": "اكتب تحليل مباراة <bdi dir=\"ltr\">400</bdi> كلمة (6 فقرات)",
      "model": "Match analysis — Academy under-16 versus Nasr, final score 1-1, home. We played a 4-3-3 with a high press in the first half and dropped to a 4-4-2 block after sixty minutes.\n\nNumbers. We had 58 percent possession, twelve shots, four on target, and an expected goals value of 1.4. Nasr had eight shots, three on target and an expected goals value of 0.9. Our PPDA was 7.2 in the first half and 11.6 in the second, which shows exactly what the video shows: we pressed hard early and then sat deeper.\n\nFirst phase. For thirty-five minutes our press worked. The front three pressed the ball-side center-back, the midfield three locked the inside passes, and Nasr played long. We won the ball back in their half nine times and created three chances from those recoveries. Our goal came from one of them: a recovery by the right winger, a one-touch pass inside, and a finish from the edge of the box.\n\nSecond phase. After the break we lost the same pressure. The front three pressed alone, the midfield line dropped four meters, and the space between the lines grew to fifteen meters. Nasr found the free man between the lines six times in twenty minutes and equalised from a cut-back after exactly that pattern. The two center-backs also stopped stepping out, so the opponent's striker could receive with his back to goal and lay the ball off without any pressure from behind.\n\nTurning point. The turning point was not the goal. It was the substitution in the fifty-fifth minute: we replaced our central midfielder with a forward, moved to 4-4-2, and lost the player who had been covering the space in front of the back four. From that moment our PPDA went from 7.2 to 11.6 and Nasr's passes into the final third doubled.\n\nConclusion. The team can press, but only when the three lines move together. Two actions for next week: a pressing session with a rule that the midfield line may not drop more than five meters from the front three, and a video session on the six passes Nasr played between our lines. We keep the shape, we keep the pressing trigger, and we change one thing only: the distance between the lines.",
      "words": [
       "match",
       "analysis",
       "academy",
       "under-",
       "versus",
       "nasr"
      ]
     },
     {
      "prompt": "اكتب تحليل مباراة 400 كلمة (6 فقرات)",
      "model": "Match analysis — Academy under-16 versus Nasr, final score 1-1, home. We played a 4-3-3 with a high press in the first half and dropped to a 4-4-2 block after sixty minutes.\n\nNumbers. We had 58 percent possession, twelve shots, four on target, and an expected goals value of 1.4. Nasr had eight shots, three on target and an expected goals value of 0.9. Our PPDA was 7.2 in the first half and 11.6 in the second, which shows exactly what the video shows: we pressed hard early and then sat deeper.\n\nFirst phase. For thirty-five minutes our press worked. The front three pressed the ball-side center-back, the midfield three locked the inside passes, and Nasr played long. We won the ball back in their half nine times and created three chances from those recoveries. Our goal came from one of them: a recovery by the right winger, a one-touch pass inside, and a finish from the edge of the box.\n\nSecond phase. After the break we lost the same pressure. The front three pressed alone, the midfield line dropped four meters, and the space between the lines grew to fifteen meters. Nasr found the free man between the lines six times in twenty minutes and equalised from a cut-back after exactly that pattern. The two center-backs also stopped stepping out, so the opponent's striker could receive with his back to goal and lay the ball off without any pressure from behind.\n\nTurning point. The turning point was not the goal. It was the substitution in the fifty-fifth minute: we replaced our central midfielder with a forward, moved to 4-4-2, and lost the player who had been covering the space in front of the back four. From that moment our PPDA went from 7.2 to 11.6 and Nasr's passes into the final third doubled.\n\nConclusion. The team can press, but only when the three lines move together. Two actions for next week: a pressing session with a rule that the midfield line may not drop more than five meters from the front three, and a video session on the six passes Nasr played between our lines. We keep the shape, we keep the pressing trigger, and we change one thing only: the distance between the lines.",
      "words": [
       "match",
       "analysis",
       "academy",
       "under-",
       "versus",
       "nasr"
      ]
     },
     {
      "prompt": "اكتب 4 جمل انضباط",
      "model": "This is your warning. If it continues, you will sit out. Every action has a consequence. I will talk to you after the session.",
      "words": [
       "warning",
       "continues",
       "sit",
       "out",
       "action",
       "consequence"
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
      "q": "«Referee» معناها إيه؟",
      "options": [
       "اعمل",
       "إحنا",
       "حكم المباراة",
       "في اللحظة دي"
      ],
      "answer": 2,
      "why": "Referee = حكم المباراة"
     },
     {
      "q": "«Goal» معناها إيه؟",
      "options": [
       "هل (ماضي)",
       "محلل",
       "غلط",
       "هدف (الكورة في الشبكة)"
      ],
      "answer": 3,
      "why": "Goal = هدف (الكورة في الشبكة)"
     },
     {
      "q": "«try» معناها إيه؟",
      "options": [
       "يحاول",
       "يستخدم",
       "أوصل لـ",
       "إصابة"
      ],
      "answer": 0,
      "why": "try = يحاول"
     },
     {
      "q": "«rent» معناها إيه؟",
      "options": [
       "ملعب",
       "إيجار",
       "وسط",
       "يوافق"
      ],
      "answer": 1,
      "why": "rent = إيجار"
     },
     {
      "q": "«That Is Not What We Trained» معناها إيه؟",
      "options": [
       "اعمل",
       "إحنا",
       "هذا ليس ما تدربنا عليه",
       "في اللحظة دي"
      ],
      "answer": 2,
      "why": "That Is Not What We Trained = هذا ليس ما تدربنا عليه"
     },
     {
      "q": "«lift» معناها إيه؟",
      "options": [
       "هل (ماضي)",
       "محلل",
       "غلط",
       "أسانسير"
      ],
      "answer": 3,
      "why": "lift = أسانسير"
     },
     {
      "q": "«point» معناها إيه؟",
      "options": [
       "نقطة/رأي",
       "يستخدم",
       "أوصل لـ",
       "إصابة"
      ],
      "answer": 0,
      "why": "point = نقطة/رأي"
     },
     {
      "q": "«counter» معناها إيه؟",
      "options": [
       "خطة",
       "هجمة مرتدة (اختصار)",
       "يقابل",
       "يوافق"
      ],
      "answer": 1,
      "why": "counter = هجمة مرتدة (اختصار)"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«any» معناها إيه؟",
      "options": [
       "إيدين أمينة",
       "استغلال المساحة",
       "أي",
       "حافظ على العرض"
      ],
      "answer": 2,
      "why": "any = أي"
     },
     {
      "q": "«watched» معناها إيه؟",
      "options": [
       "وقف (ماضي)",
       "مرّر (ماضي)",
       "هنبقى نبلغك",
       "اتفرج (ماضي)"
      ],
      "answer": 3,
      "why": "watched = اتفرج (ماضي)"
     },
     {
      "q": "«Goalkeeper Positioning» معناها إيه؟",
      "options": [
       "تمركز الحارس",
       "يدير حصة",
       "حرف كبير",
       "الخط الأول"
      ],
      "answer": 0,
      "why": "Goalkeeper Positioning = تمركز الحارس"
     },
     {
      "q": "«show inside» معناها إيه؟",
      "options": [
       "أسلوب اللعب",
       "وجّهه لجوه",
       "التهاب",
       "تمريرة بينية"
      ],
      "answer": 1,
      "why": "show inside = وجّهه لجوه"
     },
     {
      "q": "«safe hands» معناها إيه؟",
      "options": [
       "آمن",
       "يستغل",
       "إيدين أمينة",
       "حافظ على الخط"
      ],
      "answer": 2,
      "why": "safe hands = إيدين أمينة"
     },
     {
      "q": "«first-time shot» معناها إيه؟",
      "options": [
       "ساعة إيقاف",
       "يمرر (هو)",
       "هنبقى نبلغك",
       "تسديدة من أول لمسة"
      ],
      "answer": 3,
      "why": "first-time shot = تسديدة من أول لمسة"
     },
     {
      "q": "«Scan the Field» معناها إيه؟",
      "options": [
       "امسح الملعب",
       "يجري",
       "حرف كبير",
       "الخط الأول"
      ],
      "answer": 0,
      "why": "Scan the Field = امسح الملعب"
     },
     {
      "q": "«small letter» معناها إيه؟",
      "options": [
       "أسلوب اللعب",
       "حرف صغير",
       "التهاب",
       "تمريرة بينية"
      ],
      "answer": 1,
      "why": "small letter = حرف صغير"
     }
    ]
   },
   {
    "id": "grammar-kept-kept-kept-kept-kept",
    "ar": "قواعد B2 (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة)",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "«كان لازم نقفل» بالإنجليزي إزاي؟",
      "options": [
       "We should had closed.",
       "We should have closed.",
       "We should close."
      ],
      "answer": 1,
      "why": "should + have + التصريف التالت."
     }
    ]
   },
   {
    "id": "grammar-kept-kept-kept-kept-kept",
    "ar": "قواعد B2 (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة) (بنود محفوظة)",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "Not once did we pressed together.",
       "Not once did we press together.",
       "Not once we did press together."
      ],
      "answer": 1,
      "why": "بعد أداة النفي: فعل مساعد + فاعل + فعل أساسي في المصدر."
     }
    ]
   },
   {
    "id": "grammar",
    "ar": "قواعد B2",
    "hint": "بنية واحدة لكل سؤال، من دروس قواعد B2 المضافة.",
    "items": [
     {
      "q": "«كان لازم نقفل» بالإنجليزي إزاي؟",
      "options": [
       "<bdi dir=\"ltr\">We should had closed.</bdi>",
       "<bdi dir=\"ltr\">We should have closed.</bdi>",
       "<bdi dir=\"ltr\">We should close.</bdi>"
      ],
      "answer": 1,
      "why": "should + have + التصريف التالت."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">Not once did we pressed together.</bdi>",
       "<bdi dir=\"ltr\">Not once did we press together.</bdi>",
       "<bdi dir=\"ltr\">Not once we did press together.</bdi>"
      ],
      "answer": 1,
      "why": "بعد أداة النفي: فعل مساعد + فاعل + فعل أساسي في المصدر."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">What we lacked was lacking a forward pass.</bdi>",
       "<bdi dir=\"ltr\">What we lacked was a forward pass.</bdi>",
       "<bdi dir=\"ltr\">What we lacked it was a forward pass.</bdi>"
      ],
      "answer": 1,
      "why": "What + جملة + was + التركيز، من غير it."
     },
     {
      "q": "أنهي جملة صح؟",
      "options": [
       "<bdi dir=\"ltr\">Despite of the pressure, we lost the ball.</bdi>",
       "<bdi dir=\"ltr\">Despite the pressure, we lost the ball.</bdi>",
       "<bdi dir=\"ltr\">Despite we pressed, we lost the ball.</bdi>"
      ],
      "answer": 1,
      "why": "despite + اسم، ومفيش of بعدها."
     }
    ]
   }
  ]
 }
];
