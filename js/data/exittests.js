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
      "audio": "The session is 60 minutes.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الفيست أصفر.",
       "ده غلط صغير.",
       "تدريب الرشاقة مرتين في الأسبوع",
       "الحصة 60 دقيقة."
      ],
      "answer": 3,
      "why": "The session is 60 minutes. = الحصة 60 دقيقة."
     },
     {
      "type": "listen",
      "audio": "The bib is yellow.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الفيست أصفر.",
       "الحصة 60 دقيقة.",
       "ده غلط صغير.",
       "تدريب الرشاقة مرتين في الأسبوع"
      ],
      "answer": 0,
      "why": "The bib is yellow. = الفيست أصفر."
     },
     {
      "type": "listen",
      "audio": "It is a small mistake.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الحصة 60 دقيقة.",
       "ده غلط صغير.",
       "الفيست أصفر.",
       "تدريب الرشاقة مرتين في الأسبوع"
      ],
      "answer": 1,
      "why": "It is a small mistake. = ده غلط صغير."
     },
     {
      "type": "listen",
      "audio": "Agility training is twice a week.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الحصة 60 دقيقة.",
       "الفيست أصفر.",
       "تدريب الرشاقة مرتين في الأسبوع",
       "ده غلط صغير."
      ],
      "answer": 2,
      "why": "Agility training is twice a week. = تدريب الرشاقة مرتين في الأسبوع"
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
    "passage": "The bib is red. The bib is blue. The bib is green. The bib is yellow.",
    "items": [
     {
      "q": "في الفقرة: «The bib is red.» — معناها إيه؟",
      "options": [
       "الفيست أزرق.",
       "الفيست أحمر.",
       "الفيست أخضر.",
       "الفيست أصفر."
      ],
      "answer": 1,
      "why": "The bib is red. = الفيست أحمر."
     },
     {
      "q": "في الفقرة: «The bib is blue.» — معناها إيه؟",
      "options": [
       "الفيست أحمر.",
       "الفيست أخضر.",
       "الفيست أزرق.",
       "الفيست أصفر."
      ],
      "answer": 2,
      "why": "The bib is blue. = الفيست أزرق."
     },
     {
      "q": "في الفقرة: «The bib is green.» — معناها إيه؟",
      "options": [
       "الفيست أحمر.",
       "الفيست أزرق.",
       "الفيست أصفر.",
       "الفيست أخضر."
      ],
      "answer": 3,
      "why": "The bib is green. = الفيست أخضر."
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
       "صباح الخير",
       "مش",
       "جاهز",
       "أم"
      ],
      "answer": 1,
      "why": "isn't = مش"
     },
     {
      "q": "«attack» معناها إيه؟",
      "options": [
       "جديد",
       "تعليمات (جمع)",
       "هجوم",
       "حمل"
      ],
      "answer": 2,
      "why": "attack = هجوم"
     },
     {
      "q": "«sorry» معناها إيه؟",
      "options": [
       "خطين",
       "فرصة سعيدة",
       "هل هو",
       "آسف / معلش"
      ],
      "answer": 3,
      "why": "sorry = آسف / معلش"
     },
     {
      "q": "«coffee» معناها إيه؟",
      "options": [
       "قهوة",
       "أب",
       "يتهجى",
       "جاهز لـ"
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
       "تعالى",
       "خمسة وعشرين",
       "يرى",
       "جري"
      ],
      "answer": 1,
      "why": "twenty-five = خمسة وعشرين"
     },
     {
      "q": "«W» معناها إيه؟",
      "options": [
       "جري",
       "استنى",
       "حرف W",
       "أكثر"
      ],
      "answer": 2,
      "why": "W = حرف W"
     },
     {
      "q": "«M» معناها إيه؟",
      "options": [
       "يفعل",
       "نص الملعب / شوط",
       "يملك / لديه",
       "حرف M"
      ],
      "answer": 3,
      "why": "M = حرف M"
     },
     {
      "q": "«forty-five» معناها إيه؟",
      "options": [
       "خمسة وأربعين",
       "سبعة",
       "دايرة",
       "انط"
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
      "audio": "What is his age?",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عمره كام؟",
       "قدمه الشمال محتاجة شغل",
       "الفريق جاهز",
       "بنتدرب مرتين في الأسبوع"
      ],
      "answer": 0,
      "why": "What is his age? = عمره كام؟"
     },
     {
      "type": "listen",
      "audio": "His left foot needs work.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عمره كام؟",
       "قدمه الشمال محتاجة شغل",
       "الفريق جاهز",
       "بنتدرب مرتين في الأسبوع"
      ],
      "answer": 1,
      "why": "His left foot needs work. = قدمه الشمال محتاجة شغل"
     },
     {
      "type": "listen",
      "audio": "The team is ready.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عمره كام؟",
       "قدمه الشمال محتاجة شغل",
       "الفريق جاهز",
       "بنتدرب مرتين في الأسبوع"
      ],
      "answer": 2,
      "why": "The team is ready. = الفريق جاهز"
     },
     {
      "type": "listen",
      "audio": "We train twice a week.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عمره كام؟",
       "قدمه الشمال محتاجة شغل",
       "الفريق جاهز",
       "بنتدرب مرتين في الأسبوع"
      ],
      "answer": 3,
      "why": "We train twice a week. = بنتدرب مرتين في الأسبوع"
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
    "passage": "Where is the pharmacy? I need a doctor. I have a headache. He has a fever.",
    "items": [
     {
      "q": "في الفقرة: «Where is the pharmacy?» — معناها إيه؟",
      "options": [
       "محتاج دكتور",
       "عندي صداع",
       "فين الصيدلية؟",
       "عنده سخونية"
      ],
      "answer": 2,
      "why": "Where is the pharmacy? = فين الصيدلية؟"
     },
     {
      "q": "في الفقرة: «I need a doctor.» — معناها إيه؟",
      "options": [
       "فين الصيدلية؟",
       "عندي صداع",
       "عنده سخونية",
       "محتاج دكتور"
      ],
      "answer": 3,
      "why": "I need a doctor. = محتاج دكتور"
     },
     {
      "q": "في الفقرة: «I have a headache.» — معناها إيه؟",
      "options": [
       "عندي صداع",
       "فين الصيدلية؟",
       "محتاج دكتور",
       "عنده سخونية"
      ],
      "answer": 0,
      "why": "I have a headache. = عندي صداع"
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
       "محطة",
       "النهاردة",
       "على طول",
       "بتاعنا"
      ],
      "answer": 2,
      "why": "straight = على طول"
     },
     {
      "q": "«together» معناها إيه؟",
      "options": [
       "قريب (مسافة)",
       "ورا",
       "حمل",
       "مع بعض"
      ],
      "answer": 3,
      "why": "together = مع بعض"
     },
     {
      "q": "«over» معناها إيه؟",
      "options": [
       "فوق",
       "دور",
       "تعادل",
       "جناح (المنطقة)"
      ],
      "answer": 0,
      "why": "over = فوق"
     },
     {
      "q": "«Result» معناها إيه؟",
      "options": [
       "ميعاد",
       "نتيجة (الماتش)",
       "من (من وقت كذا)",
       "ساندويتش"
      ],
      "answer": 1,
      "why": "Result = نتيجة (الماتش)"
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
       "ظهير أيمن",
       "المدة",
       "يريح",
       "اسمعني"
      ],
      "answer": 2,
      "why": "Rest = يريح"
     },
     {
      "q": "«Dribbling» معناها إيه؟",
      "options": [
       "تسعة",
       "ارفع رأسك",
       "مشروع",
       "التنطيط"
      ],
      "answer": 3,
      "why": "Dribbling = التنطيط"
     },
     {
      "q": "«listen» معناها إيه؟",
      "options": [
       "يسمع (بانتباه)",
       "حافظ على الخط",
       "سلم رشاقة",
       "تسعة"
      ],
      "answer": 0,
      "why": "listen = يسمع (بانتباه)"
     },
     {
      "q": "«come out» معناها إيه؟",
      "options": [
       "تمنين",
       "اطلع",
       "فخذ",
       "أي"
      ],
      "answer": 1,
      "why": "come out = اطلع"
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
      "audio": "He needs first aid.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "كور التدريب قديمة",
       "محتاج إسعاف أولي",
       "محتاج يومين راحة",
       "أنا بشتغل دلوقتي"
      ],
      "answer": 1,
      "why": "He needs first aid. = محتاج إسعاف أولي"
     },
     {
      "type": "listen",
      "audio": "Training balls are old.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "محتاج إسعاف أولي",
       "محتاج يومين راحة",
       "كور التدريب قديمة",
       "أنا بشتغل دلوقتي"
      ],
      "answer": 2,
      "why": "Training balls are old. = كور التدريب قديمة"
     },
     {
      "type": "listen",
      "audio": "He needs two days of rest.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "محتاج إسعاف أولي",
       "كور التدريب قديمة",
       "أنا بشتغل دلوقتي",
       "محتاج يومين راحة"
      ],
      "answer": 3,
      "why": "He needs two days of rest. = محتاج يومين راحة"
     },
     {
      "type": "listen",
      "audio": "I am working now.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "أنا بشتغل دلوقتي",
       "محتاج إسعاف أولي",
       "كور التدريب قديمة",
       "محتاج يومين راحة"
      ],
      "answer": 0,
      "why": "I am working now. = أنا بشتغل دلوقتي"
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
    "passage": "Do you coach here? I don't work on Friday. He doesn't train today. Do you always arrive early?",
    "items": [
     {
      "q": "في الفقرة: «Do you coach here?» — معناها إيه؟",
      "options": [
       "أنا مش بشتغل الجمعة",
       "هو مش بيتدرب النهاردة",
       "بتوصل بدري دايمًا؟",
       "إنت بتدرب هنا؟"
      ],
      "answer": 3,
      "why": "Do you coach here? = إنت بتدرب هنا؟"
     },
     {
      "q": "في الفقرة: «I don't work on Friday.» — معناها إيه؟",
      "options": [
       "أنا مش بشتغل الجمعة",
       "إنت بتدرب هنا؟",
       "هو مش بيتدرب النهاردة",
       "بتوصل بدري دايمًا؟"
      ],
      "answer": 0,
      "why": "I don't work on Friday. = أنا مش بشتغل الجمعة"
     },
     {
      "q": "في الفقرة: «He doesn't train today.» — معناها إيه؟",
      "options": [
       "إنت بتدرب هنا؟",
       "هو مش بيتدرب النهاردة",
       "أنا مش بشتغل الجمعة",
       "بتوصل بدري دايمًا؟"
      ],
      "answer": 1,
      "why": "He doesn't train today. = هو مش بيتدرب النهاردة"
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
       "first",
       "mark",
       "area",
       "place",
       "cone",
       "corner",
       "line",
       "balls"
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
       "حط",
       "رخيص",
       "من (ابتداء من)",
       "مقاس"
      ],
      "answer": 3,
      "why": "size = مقاس"
     },
     {
      "q": "«now» معناها إيه؟",
      "options": [
       "دلوقتي",
       "أوصل إزاي لـ",
       "مترو",
       "إحماء"
      ],
      "answer": 0,
      "why": "now = دلوقتي"
     },
     {
      "q": "«big» معناها إيه؟",
      "options": [
       "قهوة",
       "كبير (عام)",
       "قطر / يتدرب",
       "إحماء"
      ],
      "answer": 1,
      "why": "big = كبير (عام)"
     },
     {
      "q": "«her team» معناها إيه؟",
      "options": [
       "لُف شمال",
       "وقت العيلة",
       "فريقها",
       "بهدوء"
      ],
      "answer": 2,
      "why": "her team = فريقها"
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
       "راس",
       "يمرر (هو)",
       "قوائم المرمى",
       "كدمة زرقاء"
      ],
      "answer": 3,
      "why": "bruise = كدمة زرقاء"
     },
     {
      "q": "«Penalty Kick» معناها إيه؟",
      "options": [
       "ضربة جزاء",
       "التنطيط",
       "شارة القائد",
       "تعليمة واحدة"
      ],
      "answer": 0,
      "why": "Penalty Kick = ضربة جزاء"
     },
     {
      "q": "«finally» معناها إيه؟",
      "options": [
       "صوت غليظ (موسيقى)",
       "في الآخر",
       "جري",
       "ألم"
      ],
      "answer": 1,
      "why": "finally = في الآخر"
     },
     {
      "q": "«Follow» معناها إيه؟",
      "options": [
       "التوقيت",
       "باطن القدم",
       "اتبع",
       "ساعده"
      ],
      "answer": 2,
      "why": "Follow = اتبع"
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
      "audio": "Go on a quick break.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "هنتدرب بكرة",
       "متاح يوم الجمعة؟",
       "اطلع في هجمة سريعة",
       "نقطة التحول كان الهدف"
      ],
      "answer": 2,
      "why": "Go on a quick break. = اطلع في هجمة سريعة"
     },
     {
      "type": "listen",
      "audio": "We are going to train tomorrow.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اطلع في هجمة سريعة",
       "متاح يوم الجمعة؟",
       "نقطة التحول كان الهدف",
       "هنتدرب بكرة"
      ],
      "answer": 3,
      "why": "We are going to train tomorrow. = هنتدرب بكرة"
     },
     {
      "type": "listen",
      "audio": "Is it available on Friday?",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "متاح يوم الجمعة؟",
       "اطلع في هجمة سريعة",
       "هنتدرب بكرة",
       "نقطة التحول كان الهدف"
      ],
      "answer": 0,
      "why": "Is it available on Friday? = متاح يوم الجمعة؟"
     },
     {
      "type": "listen",
      "audio": "The turning point was the goal.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اطلع في هجمة سريعة",
       "نقطة التحول كان الهدف",
       "هنتدرب بكرة",
       "متاح يوم الجمعة؟"
      ],
      "answer": 1,
      "why": "The turning point was the goal. = نقطة التحول كان الهدف"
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
    "passage": "The session was good. The players were tired. The drill was good. The pitch was bad.",
    "items": [
     {
      "q": "في الفقرة: «The session was good.» — معناها إيه؟",
      "options": [
       "الحصة كانت كويسة",
       "اللاعيبة كانوا تعبانين",
       "التمرين كان كويس",
       "الملعب كان وحش"
      ],
      "answer": 0,
      "why": "The session was good. = الحصة كانت كويسة"
     },
     {
      "q": "في الفقرة: «The players were tired.» — معناها إيه؟",
      "options": [
       "الحصة كانت كويسة",
       "اللاعيبة كانوا تعبانين",
       "التمرين كان كويس",
       "الملعب كان وحش"
      ],
      "answer": 1,
      "why": "The players were tired. = اللاعيبة كانوا تعبانين"
     },
     {
      "q": "في الفقرة: «The drill was good.» — معناها إيه؟",
      "options": [
       "الحصة كانت كويسة",
       "اللاعيبة كانوا تعبانين",
       "التمرين كان كويس",
       "الملعب كان وحش"
      ],
      "answer": 2,
      "why": "The drill was good. = التمرين كان كويس"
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
       "good",
       "evening",
       "see",
       "thanks",
       "like",
       "talk",
       "progress"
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
       "لم (نفي)",
       "الطبق الرئيسي",
       "عدة زيادة"
      ],
      "answer": 0,
      "why": "children = أطفال"
     },
     {
      "q": "«large» معناها إيه؟",
      "options": [
       "مرة في الشهر",
       "كبير (حجم)",
       "حجز",
       "ربع"
      ],
      "answer": 1,
      "why": "large = كبير (حجم)"
     },
     {
      "q": "«how much» معناها إيه؟",
      "options": [
       "الأربع",
       "لُف يمين",
       "بكام",
       "بارد"
      ],
      "answer": 2,
      "why": "how much = بكام"
     },
     {
      "q": "«fast» معناها إيه؟",
      "options": [
       "هات/تحصل على",
       "كرة القدم (أمريكي)",
       "الصبح",
       "سريع"
      ],
      "answer": 3,
      "why": "fast = سريع"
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
       "تابع تسديدتك",
       "يتقدم",
       "حاجز"
      ],
      "answer": 0,
      "why": "quiet = هادي"
     },
     {
      "q": "«Man On» معناها إيه؟",
      "options": [
       "خمسة وتلاتين",
       "فيه ضغط وراك",
       "إسعاف",
       "لا تتحرك"
      ],
      "answer": 1,
      "why": "Man On = فيه ضغط وراك"
     },
     {
      "q": "«Jog» معناها إيه؟",
      "options": [
       "خطير",
       "انتبه",
       "اجري جري خفيف",
       "بيتحسن؟"
      ],
      "answer": 2,
      "why": "Jog = اجري جري خفيف"
     },
     {
      "q": "«Role» معناها إيه؟",
      "options": [
       "الجزء الرئيسي",
       "مبلول",
       "تدخل منزلق",
       "الدور"
      ],
      "answer": 3,
      "why": "Role = الدور"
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
      "audio": "Write a short summary.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "حسب المقال الضغط جماعي",
       "التراص بيكسب الكور التانية",
       "مشكلتي الأساسية الاستماع",
       "اكتب ملخص قصير"
      ],
      "answer": 3,
      "why": "Write a short summary. = اكتب ملخص قصير"
     },
     {
      "type": "listen",
      "audio": "According to the article, pressing is collective.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "حسب المقال الضغط جماعي",
       "اكتب ملخص قصير",
       "التراص بيكسب الكور التانية",
       "مشكلتي الأساسية الاستماع"
      ],
      "answer": 0,
      "why": "According to the article, pressing is collective. = حسب المقال الضغط جماعي"
     },
     {
      "type": "listen",
      "audio": "Compactness wins second balls.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اكتب ملخص قصير",
       "التراص بيكسب الكور التانية",
       "حسب المقال الضغط جماعي",
       "مشكلتي الأساسية الاستماع"
      ],
      "answer": 1,
      "why": "Compactness wins second balls. = التراص بيكسب الكور التانية"
     },
     {
      "type": "listen",
      "audio": "My main problem is listening.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "اكتب ملخص قصير",
       "حسب المقال الضغط جماعي",
       "مشكلتي الأساسية الاستماع",
       "التراص بيكسب الكور التانية"
      ],
      "answer": 2,
      "why": "My main problem is listening. = مشكلتي الأساسية الاستماع"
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
    "passage": "According to the article, pressing is collective. The key point is compactness. There is no evidence for that. The author claims pressing wins games.",
    "items": [
     {
      "q": "في الفقرة: «According to the article, pressing is collective.» — معناها إيه؟",
      "options": [
       "النقطة المفتاحية التقارب",
       "حسب المقال الضغط جماعي",
       "مفيش دليل على ده",
       "المؤلف بيدّعي إن الضغط بيكسب الماتشات"
      ],
      "answer": 1,
      "why": "According to the article, pressing is collective. = حسب المقال الضغط جماعي"
     },
     {
      "q": "في الفقرة: «The key point is compactness.» — معناها إيه؟",
      "options": [
       "حسب المقال الضغط جماعي",
       "مفيش دليل على ده",
       "النقطة المفتاحية التقارب",
       "المؤلف بيدّعي إن الضغط بيكسب الماتشات"
      ],
      "answer": 2,
      "why": "The key point is compactness. = النقطة المفتاحية التقارب"
     },
     {
      "q": "في الفقرة: «There is no evidence for that.» — معناها إيه؟",
      "options": [
       "حسب المقال الضغط جماعي",
       "النقطة المفتاحية التقارب",
       "المؤلف بيدّعي إن الضغط بيكسب الماتشات",
       "مفيش دليل على ده"
      ],
      "answer": 3,
      "why": "There is no evidence for that. = مفيش دليل على ده"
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
       "load",
       "ten",
       "percent",
       "average",
       "rpe",
       "seven",
       "run",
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
      "q": "«there is» معناها إيه؟",
      "options": [
       "دورة",
       "فيه (واحد)",
       "إدّى",
       "جاهز"
      ],
      "answer": 1,
      "why": "there is = فيه (واحد)"
     },
     {
      "q": "«once a month» معناها إيه؟",
      "options": [
       "خد بالك",
       "شاف",
       "مرة في الشهر",
       "مقاس"
      ],
      "answer": 2,
      "why": "once a month = مرة في الشهر"
     },
     {
      "q": "«ended» معناها إيه؟",
      "options": [
       "لأن",
       "يشتري",
       "في أقرب وقت",
       "انتهى"
      ],
      "answer": 3,
      "why": "ended = انتهى"
     },
     {
      "q": "«bread» معناها إيه؟",
      "options": [
       "عيش",
       "مسموح",
       "خطين",
       "بالليل"
      ],
      "answer": 0,
      "why": "bread = عيش"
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
       "تجاوز خارجي",
       "اجرِ بها",
       "كارت أصفر",
       "أدوات"
      ],
      "answer": 1,
      "why": "Run With It = اجرِ بها"
     },
     {
      "q": "«what time» معناها إيه؟",
      "options": [
       "في الخلاصة",
       "الأخير",
       "الساعة كام",
       "الركن / ضربة ركنية"
      ],
      "answer": 2,
      "why": "what time = الساعة كام"
     },
     {
      "q": "«who takes this action?» معناها إيه؟",
      "options": [
       "لا / متـ",
       "تلات مرات",
       "يتحكم",
       "مين هيعمل المهمة دي؟"
      ],
      "answer": 3,
      "why": "who takes this action? = مين هيعمل المهمة دي؟"
     },
     {
      "q": "«Scouting» معناها إيه؟",
      "options": [
       "الاستكشاف / الكشافة",
       "يرفق",
       "عشرة",
       "جري"
      ],
      "answer": 0,
      "why": "Scouting = الاستكشاف / الكشافة"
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
      "audio": "The impact is that the group waits.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأثر إن المجموعة بتستنى",
       "السبت يوم الماتش",
       "البيانات غيرت تخطيطنا",
       "محتاجين إعادة ضبط"
      ],
      "answer": 0,
      "why": "The impact is that the group waits. = الأثر إن المجموعة بتستنى"
     },
     {
      "type": "listen",
      "audio": "Saturday is match day.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأثر إن المجموعة بتستنى",
       "السبت يوم الماتش",
       "البيانات غيرت تخطيطنا",
       "محتاجين إعادة ضبط"
      ],
      "answer": 1,
      "why": "Saturday is match day. = السبت يوم الماتش"
     },
     {
      "type": "listen",
      "audio": "Data changed our planning.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأثر إن المجموعة بتستنى",
       "السبت يوم الماتش",
       "البيانات غيرت تخطيطنا",
       "محتاجين إعادة ضبط"
      ],
      "answer": 2,
      "why": "Data changed our planning. = البيانات غيرت تخطيطنا"
     },
     {
      "type": "listen",
      "audio": "We need a reset.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الأثر إن المجموعة بتستنى",
       "السبت يوم الماتش",
       "البيانات غيرت تخطيطنا",
       "محتاجين إعادة ضبط"
      ],
      "answer": 3,
      "why": "We need a reset. = محتاجين إعادة ضبط"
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
    "passage": "Confidence is built through evidence. Self-talk must be specific. Under pressure, keep it simple.",
    "items": [
     {
      "q": "في الفقرة: «Confidence is built through evidence.» — معناها إيه؟",
      "options": [
       "الحوار الداخلي لازم يكون محدد",
       "تحت الضغط، خليها بسيطة",
       "الثقة بتتبني بالأدلة",
       "محتاجين إعادة ضبط"
      ],
      "answer": 2,
      "why": "Confidence is built through evidence. = الثقة بتتبني بالأدلة"
     },
     {
      "q": "في الفقرة: «Self-talk must be specific.» — معناها إيه؟",
      "options": [
       "الثقة بتتبني بالأدلة",
       "تحت الضغط، خليها بسيطة",
       "مش محتاجين نصعّد الموضوع",
       "الحوار الداخلي لازم يكون محدد"
      ],
      "answer": 3,
      "why": "Self-talk must be specific. = الحوار الداخلي لازم يكون محدد"
     },
     {
      "q": "في الفقرة: «Under pressure, keep it simple.» — معناها إيه؟",
      "options": [
       "تحت الضغط، خليها بسيطة",
       "الثقة بتتبني بالأدلة",
       "الحوار الداخلي لازم يكون محدد",
       "السبب بسيط"
      ],
      "answer": 0,
      "why": "Under pressure, keep it simple. = تحت الضغط، خليها بسيطة"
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
       "warning",
       "every",
       "action",
       "consequence",
       "talk",
       "session"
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
       "المدرب المسؤول",
       "يفضل",
       "حكم المباراة",
       "مسؤول"
      ],
      "answer": 2,
      "why": "Referee = حكم المباراة"
     },
     {
      "q": "«Goal» معناها إيه؟",
      "options": [
       "سلطة",
       "فريقك",
       "تكرار / تدريب",
       "هدف (الكورة في الشبكة)"
      ],
      "answer": 3,
      "why": "Goal = هدف (الكورة في الشبكة)"
     },
     {
      "q": "«try» معناها إيه؟",
      "options": [
       "يحاول",
       "مقال",
       "تأمين (بوليصة)",
       "هل (ماضي)"
      ],
      "answer": 0,
      "why": "try = يحاول"
     },
     {
      "q": "«rent» معناها إيه؟",
      "options": [
       "أنا بشتغل مع",
       "إيجار",
       "يتهجى",
       "الدرجة التانية"
      ],
      "answer": 1,
      "why": "rent = إيجار"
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
       "حجم العينة",
       "مواجهة فردية مع الحارس",
       "أي",
       "التركيز"
      ],
      "answer": 2,
      "why": "any = أي"
     },
     {
      "q": "«watched» معناها إيه؟",
      "options": [
       "عشرة",
       "واحد كمان",
       "قياس",
       "اتفرج (ماضي)"
      ],
      "answer": 3,
      "why": "watched = اتفرج (ماضي)"
     },
     {
      "q": "«Goalkeeper Positioning» معناها إيه؟",
      "options": [
       "تمركز الحارس",
       "يكون",
       "صعّبها",
       "يبلّغ"
      ],
      "answer": 0,
      "why": "Goalkeeper Positioning = تمركز الحارس"
     },
     {
      "q": "«show inside» معناها إيه؟",
      "options": [
       "يشرح",
       "وجّهه لجوه",
       "خلينا نبدأ",
       "مرتبط باللعبة"
      ],
      "answer": 1,
      "why": "show inside = وجّهه لجوه"
     }
    ]
   }
  ]
 }
];
