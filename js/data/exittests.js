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
      "q": "«conditional» معناها إيه؟",
      "options": [
       "يتفاوض",
       "شرطية",
       "سؤال",
       "صحفي"
      ],
      "answer": 1,
      "why": "conditional = شرطية"
     },
     {
      "q": "«twice a week» معناها إيه؟",
      "options": [
       "كل يوم",
       "أتوبيس",
       "مرتين في الأسبوع",
       "فاضي"
      ],
      "answer": 2,
      "why": "twice a week = مرتين في الأسبوع"
     },
     {
      "q": "«fluency» معناها إيه؟",
      "options": [
       "فين",
       "دولارات",
       "ارجع تاني",
       "طلاقة"
      ],
      "answer": 3,
      "why": "fluency = طلاقة"
     },
     {
      "q": "«steps out» معناها إيه؟",
      "options": [
       "يطلع (بره)",
       "بسرعة",
       "هدف (الكورة في الشبكة)",
       "الفريق الضيف"
      ],
      "answer": 0,
      "why": "steps out = يطلع (بره)"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«hurt» معناها إيه؟",
      "options": [
       "نهاية المباراة",
       "يوجع",
       "علاج طبيعي",
       "ابقَ في مكانك"
      ],
      "answer": 1,
      "why": "hurt = يوجع"
     },
     {
      "q": "«Pulling Wide» معناها إيه؟",
      "options": [
       "فرق (الاختلاف)",
       "يحلل",
       "الفتح للطرف",
       "حارس متقدم"
      ],
      "answer": 2,
      "why": "Pulling Wide = الفتح للطرف"
     },
     {
      "q": "«Overload» معناها إيه؟",
      "options": [
       "قطط",
       "النطق",
       "بين",
       "تكثيف عددي"
      ],
      "answer": 3,
      "why": "Overload = تكثيف عددي"
     },
     {
      "q": "«Color» معناها إيه؟",
      "options": [
       "لون",
       "حرف A",
       "بعد ده",
       "مبادئ الهجوم"
      ],
      "answer": 0,
      "why": "Color = لون"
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
      "q": "«was postponed» معناها إيه؟",
      "options": [
       "عادةً (ظرف)",
       "دايمًا",
       "نقاط",
       "اتأجل"
      ],
      "answer": 3,
      "why": "was postponed = اتأجل"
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
     },
     {
      "q": "«insurance» معناها إيه؟",
      "options": [
       "امشي على طول",
       "تأمين (بوليصة)",
       "وسط",
       "أخت"
      ],
      "answer": 1,
      "why": "insurance = تأمين (بوليصة)"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
     {
      "q": "«Overload» معناها إيه؟",
      "options": [
       "الحصة الجاية",
       "يجري",
       "تكثيف عددي",
       "وقف (ماضي)"
      ],
      "answer": 2,
      "why": "Overload = تكثيف عددي"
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
     },
     {
      "q": "«Session Plan» معناها إيه؟",
      "options": [
       "خطة الوحدة التدريبية",
       "أربعة",
       "حرف O",
       "نبذة"
      ],
      "answer": 0,
      "why": "Session Plan = خطة الوحدة التدريبية"
     },
     {
      "q": "«Ligament» معناها إيه؟",
      "options": [
       "الثلث الدفاعي",
       "رباط (في الجسم)",
       "مكمل",
       "خبرة"
      ],
      "answer": 1,
      "why": "Ligament = رباط (في الجسم)"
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
     },
     {
      "q": "«side» معناها إيه؟",
      "options": [
       "اشتراك",
       "مدرب",
       "ناحية",
       "التلات"
      ],
      "answer": 2,
      "why": "side = ناحية"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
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
     },
     {
      "q": "«prevent» معناها إيه؟",
      "options": [
       "يمنع",
       "اجري جري خفيف",
       "التحول",
       "في البيت"
      ],
      "answer": 0,
      "why": "prevent = يمنع"
     },
     {
      "q": "«Responsibility» معناها إيه؟",
      "options": [
       "خطأ / عرقلة",
       "المسؤولية",
       "مرتبط باللعبة",
       "طويل المدى"
      ],
      "answer": 1,
      "why": "Responsibility = المسؤولية"
     },
     {
      "q": "«Close Him Down» معناها إيه؟",
      "options": [
       "الثلث الدفاعي",
       "الخط التاني",
       "اقترب منه",
       "رد الفعل"
      ],
      "answer": 2,
      "why": "Close Him Down = اقترب منه"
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
     },
     {
      "q": "«Good Question, Let Us Look» معناها إيه؟",
      "options": [
       "كرة القدم (أمريكي)",
       "أطفال",
       "سؤال جيد، لننظر",
       "مشوار"
      ],
      "answer": 2,
      "why": "Good Question, Let Us Look = سؤال جيد، لننظر"
     },
     {
      "q": "«proof of address» معناها إيه؟",
      "options": [
       "مؤخرًا",
       "شامل",
       "منافسة / مسابقة",
       "إثبات سكن"
      ],
      "answer": 3,
      "why": "proof of address = إثبات سكن"
     }
    ]
   },
   {
    "id": "football",
    "ar": "إنجليزي كروي",
    "hint": "مصطلحات التدريب والملعب.",
    "items": [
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
      "q": "«one-to-one» معناها إيه؟",
      "options": [
       "اللعب الموضعي",
       "محادثة فردية",
       "التحول للدفاع",
       "يحضّر"
      ],
      "answer": 1,
      "why": "one-to-one = محادثة فردية"
     },
     {
      "q": "«skills» معناها إيه؟",
      "options": [
       "شد عضلي",
       "اللعب المباشر",
       "مهارات",
       "مساحة (منطقة)"
      ],
      "answer": 2,
      "why": "skills = مهارات"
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
      "q": "«Scouting» معناها إيه؟",
      "options": [
       "إيدين أمينة",
       "الاستكشاف / الكشافة",
       "أنهِ الهجمة",
       "مسؤول عن"
      ],
      "answer": 1,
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
     },
     {
      "q": "«finding» معناها إيه؟",
      "options": [
       "نتيجة/استنتاج",
       "قطع التمريرة",
       "القدرة الانفجارية",
       "محدد"
      ],
      "answer": 0,
      "why": "finding = نتيجة/استنتاج"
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
   }
  ]
 }
];
