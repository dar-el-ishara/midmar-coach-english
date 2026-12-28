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
       "إحماء",
       "كسبنا الكرة الثانية.",
       "بيتنا قريب",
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
       "دي عرضية.",
       "سريع",
       "الأوضة كبيرة"
      ],
      "answer": 0,
      "why": "We have seventy-five minutes. = عندنا خمسة وسبعين دقيقة."
     },
     {
      "type": "listen",
      "audio": "This is a box.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الفيست أزرق.",
       "دي منطقة الجزاء.",
       "التدريب يبدأ الساعة ستة.",
       "فين الكورة؟"
      ],
      "answer": 1,
      "why": "This is a box. = دي منطقة الجزاء."
     },
     {
      "type": "listen",
      "audio": "Hello, coach.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "شمس",
       "خلينا نعمل مراجعة.",
       "أهلاً",
       "اتحرك"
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
      "q": "«resilience» معناها إيه؟",
      "options": [
       "كلام",
       "مرونة نفسية",
       "بتاعه",
       "غالبًا"
      ],
      "answer": 1,
      "why": "resilience = مرونة نفسية"
     },
     {
      "q": "«metro» معناها إيه؟",
      "options": [
       "يومي",
       "أساسي",
       "مترو",
       "عن"
      ],
      "answer": 2,
      "why": "metro = مترو"
     },
     {
      "q": "«assign» معناها إيه؟",
      "options": [
       "فوق",
       "سريع",
       "سعر",
       "يوزّع/يكلف"
      ],
      "answer": 3,
      "why": "assign = يوزّع/يكلف"
     },
     {
      "q": "«fish» معناها إيه؟",
      "options": [
       "سمك",
       "مدرب",
       "تشرب حاجة؟",
       "تحديث"
      ],
      "answer": 0,
      "why": "fish = سمك"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Mini Goal» معناها إيه؟",
      "options": [
       "يرأس الاجتماع",
       "مرمى صغير",
       "بنشتغل على",
       "يمرر (هو)"
      ],
      "answer": 1,
      "why": "Mini Goal = مرمى صغير"
     },
     {
      "q": "«Gate» معناها إيه؟",
      "options": [
       "العودة المتوقعة",
       "غيّرها للجهة التانية",
       "باب",
       "المرحلة الثانية"
      ],
      "answer": 2,
      "why": "Gate = باب"
     },
     {
      "q": "«set an example» معناها إيه؟",
      "options": [
       "خطة تطوير فردية",
       "خريطة الحرارة",
       "خروج سريع",
       "يكون قدوة"
      ],
      "answer": 3,
      "why": "set an example = يكون قدوة"
     },
     {
      "q": "«Start» معناها إيه؟",
      "options": [
       "يبدأ",
       "بالنيابة عن",
       "تشنج",
       "الإعداد البدني"
      ],
      "answer": 0,
      "why": "Start = يبدأ"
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
       "مرّر الكورة",
       "مين الكابتن؟",
       "ضهري بيوجعني."
      ],
      "answer": 0,
      "why": "Good progress today. = تقدم كويس النهاردة"
     },
     {
      "type": "listen",
      "audio": "Mark the number 9.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "فيه كورة هنا.",
       "راقب رقم 9",
       "عادة بخطّط يوم الأحد",
       "أكاديميتنا جديدة"
      ],
      "answer": 1,
      "why": "Mark the number 9. = راقب رقم 9"
     },
     {
      "type": "listen",
      "audio": "Two touches max.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "مراجعة يومية",
       "الإداري بيحجز الملعب",
       "لمستين بالكتير",
       "ده أمر."
      ],
      "answer": 2,
      "why": "Two touches max. = لمستين بالكتير"
     },
     {
      "type": "listen",
      "audio": "Sunday is a rest day.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "التنظيم: خطين",
       "فريقك صغير",
       "دي قائمة.",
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
      "q": "«heating» معناها إيه؟",
      "options": [
       "يدفع",
       "مستحق",
       "تدفئة",
       "الأسبوع اللي فات"
      ],
      "answer": 2,
      "why": "heating = تدفئة"
     },
     {
      "q": "«first name» معناها إيه؟",
      "options": [
       "إداري",
       "راية الركنية",
       "محلل",
       "الاسم الأول"
      ],
      "answer": 3,
      "why": "first name = الاسم الأول"
     },
     {
      "q": "«didn't go» معناها إيه؟",
      "options": [
       "ماروحتش",
       "في الملخص",
       "كاب",
       "عيلة"
      ],
      "answer": 0,
      "why": "didn't go = ماروحتش"
     },
     {
      "q": "«noticed» معناها إيه؟",
      "options": [
       "فرق",
       "لاحظ",
       "رقم غلط",
       "تسجيل خروج"
      ],
      "answer": 1,
      "why": "noticed = لاحظ"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Watch Me» معناها إيه؟",
      "options": [
       "تمنتاشر",
       "تجاوز خارجي",
       "انظر إليّ",
       "العضلة الأمامية للفخذ"
      ],
      "answer": 2,
      "why": "Watch Me = انظر إليّ"
     },
     {
      "q": "«Quadriceps» معناها إيه؟",
      "options": [
       "الترطيب",
       "الاستكشاف / الكشافة",
       "الرباعي الدفاعي",
       "العضلة الأمامية للفخذ"
      ],
      "answer": 3,
      "why": "Quadriceps = العضلة الأمامية للفخذ"
     },
     {
      "q": "«between» معناها إيه؟",
      "options": [
       "بين",
       "تسعتاشر",
       "يستعجل",
       "تمريرة كاسرة للخط"
      ],
      "answer": 0,
      "why": "between = بين"
     },
     {
      "q": "«pathway» معناها إيه؟",
      "options": [
       "الاستشفاء",
       "مسار",
       "كورة المباراة",
       "اتجه لقدام"
      ],
      "answer": 1,
      "why": "pathway = مسار"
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
       "ممكن أسيب رسالة؟",
       "الكبير كويس",
       "سدد على المرمى!",
       "الدور التاني"
      ],
      "answer": 1,
      "why": "Large is good. = الكبير كويس"
     },
     {
      "type": "listen",
      "audio": "Calf cramp.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "دي خطة.",
       "غيّر سرعتك عشان تعديه",
       "تشنج في السمانة",
       "رأسية دفاعية بعيد"
      ],
      "answer": 2,
      "why": "Calf cramp. = تشنج في السمانة"
     },
     {
      "type": "listen",
      "audio": "I like swimming.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الخبرة مطلوبة",
       "غالي أوي",
       "كرر ورايا",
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
       "اكتب قائمة",
       "اتأكد من الأدوات",
       "تشرب حاجة؟"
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
      "q": "«server» معناها إيه؟",
      "options": [
       "يقيس",
       "بدري",
       "يعني",
       "لاعب يمرر"
      ],
      "answer": 3,
      "why": "server = لاعب يمرر"
     },
     {
      "q": "«dessert» معناها إيه؟",
      "options": [
       "حلو",
       "لمدة سنتين",
       "شوية",
       "تسجيل"
      ],
      "answer": 0,
      "why": "dessert = حلو"
     },
     {
      "q": "«next to» معناها إيه؟",
      "options": [
       "مرتب",
       "جنب",
       "كلام",
       "اشتغلت (خبرة)"
      ],
      "answer": 1,
      "why": "next to = جنب"
     },
     {
      "q": "«sorry for» معناها إيه؟",
      "options": [
       "خد بالك",
       "مشوار",
       "آسف على",
       "قال"
      ],
      "answer": 2,
      "why": "sorry for = آسف على"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«apply» معناها إيه؟",
      "options": [
       "يجري (هو)",
       "ساعده",
       "شبكة / تقسيم المساحة",
       "يتقدم"
      ],
      "answer": 3,
      "why": "apply = يتقدم"
     },
     {
      "q": "«to sum up» معناها إيه؟",
      "options": [
       "خلاصة القول",
       "عمل جماعي",
       "تصريح طبي",
       "شد عضلي"
      ],
      "answer": 0,
      "why": "to sum up = خلاصة القول"
     },
     {
      "q": "«strength work» معناها إيه؟",
      "options": [
       "هدف",
       "شغل قوة",
       "العضلات المبعدة",
       "عمود"
      ],
      "answer": 1,
      "why": "strength work = شغل قوة"
     },
     {
      "q": "«Stabilization» معناها إيه؟",
      "options": [
       "تحكم فيها",
       "شكل الفريق",
       "التثبيت",
       "مرحلة البناء"
      ],
      "answer": 2,
      "why": "Stabilization = التثبيت"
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
       "400 تمريرة",
       "اتدربنا إمبارح",
       "قف",
       "النتيجة 2-1"
      ],
      "answer": 2,
      "why": "Stop. = قف"
     },
     {
      "type": "listen",
      "audio": "Repeat the drill.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "عايز أتكلم عن عمر",
       "كلكم هنا لو سمحت",
       "اختبار قصير",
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
       "بنضغط لأنهم بيمرروا لورا",
       "عشان كده غيّرت التمرين",
       "أولًا اتحسن في لمساته"
      ],
      "answer": 0,
      "why": "A simple drill. = تمرين بسيط"
     },
     {
      "type": "listen",
      "audio": "One problem: first touch.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "جهز الخطة",
       "مشكلة واحدة: اللمسة الأولى",
       "شكرًا لمجيئك",
       "ابدأ بدون مقاومة"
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
      "model": "Yes, he is improving. Of course he will play. He can practise at home.",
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
      "q": "«I hear you» معناها إيه؟",
      "options": [
       "أنا سامعك",
       "النتيجة / يسجل",
       "مرافق",
       "يفهم"
      ],
      "answer": 0,
      "why": "I hear you = أنا سامعك"
     },
     {
      "q": "«statement» معناها إيه؟",
      "options": [
       "عربية",
       "كشف حساب",
       "إصلاح",
       "يوم الاتنين"
      ],
      "answer": 1,
      "why": "statement = كشف حساب"
     },
     {
      "q": "«passport» معناها إيه؟",
      "options": [
       "اتحرك",
       "فايدة",
       "جواز سفر",
       "مرافق"
      ],
      "answer": 2,
      "why": "passport = جواز سفر"
     },
     {
      "q": "«days» معناها إيه؟",
      "options": [
       "أسبوع",
       "إجابة/يرد",
       "يتأكد",
       "أيام"
      ],
      "answer": 3,
      "why": "days = أيام"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«chest» معناها إيه؟",
      "options": [
       "صدر",
       "التوزيع",
       "خطة الوحدة التدريبية",
       "كتف"
      ],
      "answer": 0,
      "why": "chest = صدر"
     },
     {
      "q": "«anticipate» معناها إيه؟",
      "options": [
       "إصابة الرباط الصليبي",
       "يتوقع",
       "بدني",
       "حداشر"
      ],
      "answer": 1,
      "why": "anticipate = يتوقع"
     },
     {
      "q": "«sample» معناها إيه؟",
      "options": [
       "يستقبل هدف",
       "يملك / لديه",
       "عينة",
       "يفسر"
      ],
      "answer": 2,
      "why": "sample = عينة"
     },
     {
      "q": "«Discipline» معناها إيه؟",
      "options": [
       "مرن",
       "كرة ثابتة",
       "يأخر",
       "الانضباط"
      ],
      "answer": 3,
      "why": "Discipline = الانضباط"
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
       "هو ما بيتدربش",
       "نادي هو الممول",
       "كلمت المالك",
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
       "اتجنبوا الفاولات قريب من المنطقة",
       "هو ما بيتدربش",
       "الخطة مرفقة"
      ],
      "answer": 0,
      "why": "He was injured in training. = اتصاب في التدريب"
     },
     {
      "type": "listen",
      "audio": "I will follow up with the physio.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الموعد النهائي الجمعة",
       "هتابع مع العلاج الطبيعي",
       "اختبار نصفي B1",
       "لازم نفضل قريبين"
      ],
      "answer": 1,
      "why": "I will follow up with the physio. = هتابع مع العلاج الطبيعي"
     },
     {
      "type": "listen",
      "audio": "Speaking section.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "التأمين اتدفع",
       "المعسكر بيتنظم بواسطة الأكاديمية",
       "قسم الكلام",
       "اتخاذ القرار تحت الضغط"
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
      "q": "«softly» معناها إيه؟",
      "options": [
       "شوية",
       "بهدوء",
       "يسدد",
       "مثال"
      ],
      "answer": 1,
      "why": "softly = بهدوء"
     },
     {
      "q": "«my» معناها إيه؟",
      "options": [
       "لو عملت ده",
       "صحيت",
       "بتاعي",
       "نادي"
      ],
      "answer": 2,
      "why": "my = بتاعي"
     },
     {
      "q": "«Captain» معناها إيه؟",
      "options": [
       "محاضرة",
       "ناحية",
       "حرّاق",
       "قائد الفريق"
      ],
      "answer": 3,
      "why": "Captain = قائد الفريق"
     },
     {
      "q": "«early» معناها إيه؟",
      "options": [
       "بدري",
       "مستمر/خفيف",
       "النهاردة",
       "عمل"
      ],
      "answer": 0,
      "why": "early = بدري"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«opponent» معناها إيه؟",
      "options": [
       "نجيلة",
       "الخصم",
       "التسارع",
       "لمسة واحدة"
      ],
      "answer": 1,
      "why": "opponent = الخصم"
     },
     {
      "q": "«Adductors» معناها إيه؟",
      "options": [
       "نقيس الأثر",
       "حديث الفريق",
       "العضلات الضامة",
       "ابعد بيدك"
      ],
      "answer": 2,
      "why": "Adductors = العضلات الضامة"
     },
     {
      "q": "«deadline» معناها إيه؟",
      "options": [
       "عرض تقديمي",
       "يقطع/يستر",
       "معايير",
       "موعد نهائي"
      ],
      "answer": 3,
      "why": "deadline = موعد نهائي"
     },
     {
      "q": "«issue» معناها إيه؟",
      "options": [
       "مشكلة",
       "بعيد عن الملعب",
       "يتواصل",
       "شد بسيط"
      ],
      "answer": 0,
      "why": "issue = مشكلة"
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
       "اتمرن كل يوم",
       "القرار بيتبع البيانات",
       "خلينا نراجع الوحدة"
      ],
      "answer": 0,
      "why": "Children must be under supervision. = الأطفال لازم يكونوا تحت إشراف"
     },
     {
      "type": "listen",
      "audio": "A cover letter.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الرسالة الأساسية بسيطة",
       "خطاب تقديم",
       "التقارب بيكسب الكور التانية",
       "لاعبين مستنداتهم ناقصة"
      ],
      "answer": 1,
      "why": "A cover letter. = خطاب تقديم"
     },
     {
      "type": "listen",
      "audio": "A short test.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "الجواز ساري",
       "خطأ واحد أدى لتسديدة",
       "اختبار قصير",
       "المدربين لازم يكون معاهم رخصة"
      ],
      "answer": 2,
      "why": "A short test. = اختبار قصير"
     },
     {
      "type": "listen",
      "audio": "We concede from corners.",
      "q": "اسمع الجملة واختار معناها",
      "options": [
       "تقرير قصير",
       "معايا رخصة UEFA C",
       "نرجو التكرم باجتماع",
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
      "q": "«is it» معناها إيه؟",
      "options": [
       "منطقة المدرب",
       "يقدم حجة",
       "هل هو",
       "إصلاح"
      ],
      "answer": 2,
      "why": "is it = هل هو"
     },
     {
      "q": "«young players» معناها إيه؟",
      "options": [
       "يستمتع",
       "تاكسي",
       "إدّى",
       "لاعبين صغيرين"
      ],
      "answer": 3,
      "why": "young players = لاعبين صغيرين"
     },
     {
      "q": "«brother» معناها إيه؟",
      "options": [
       "أخ",
       "تقدم",
       "يتكلم",
       "جدول"
      ],
      "answer": 0,
      "why": "brother = أخ"
     },
     {
      "q": "«resilience» معناها إيه؟",
      "options": [
       "مقال",
       "مرونة نفسية",
       "روشتة",
       "هيتحسن"
      ],
      "answer": 1,
      "why": "resilience = مرونة نفسية"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Principle» معناها إيه؟",
      "options": [
       "شغل قوة",
       "رباط",
       "مبدأ",
       "يستطيع"
      ],
      "answer": 2,
      "why": "Principle = مبدأ"
     },
     {
      "q": "«decrease» معناها إيه؟",
      "options": [
       "الجيب",
       "الفاعلية",
       "اقترب منه",
       "يقل"
      ],
      "answer": 3,
      "why": "decrease = يقل"
     },
     {
      "q": "«Turning» معناها إيه؟",
      "options": [
       "الاستدارة",
       "سبعتاشر",
       "يتمرن",
       "تمنين"
      ],
      "answer": 0,
      "why": "Turning = الاستدارة"
     },
     {
      "q": "«Message» معناها إيه؟",
      "options": [
       "فخ",
       "رسالة",
       "أثر",
       "التحول الهجومي"
      ],
      "answer": 1,
      "why": "Message = رسالة"
     }
    ]
   }
  ]
 }
];
