/* دروس a1 — 14 درسًا مكتوبًا */
window.LESSONS = Object.assign(window.LESSONS || {}, {
 "U1-1-L01": {
  "id": "U1-1-L01",
  "titleEn": "Verb be: identity and job",
  "goal": "تستخدم am / is / are صح في التعريف بنفسك وبزمايلك.",
  "minutes": 22,
  "explain": [
   "الفعل be بيتغيّر مع الفاعل: I am · you are · he/she/it is · we/they are.",
   "قبل الوظيفة بتحتاج a: I am a coach. وقبل الصفة مش بتحتاج: I am ready.",
   "أهم 3 جمل في شغلك: I am a coach. He is my assistant. They are the players."
  ],
  "words": [
   {
    "en": "I am",
    "ar": "أنا",
    "pron": "آي آم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I am a coach.",
     "a": "أنا مدرب."
    },
    "pitch": "I am the head coach."
   },
   {
    "en": "you are",
    "ar": "إنت/أنتم",
    "pron": "يو آر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "You are ready.",
     "a": "إنت جاهز."
    },
    "pitch": "You are the captain."
   },
   {
    "en": "he is",
    "ar": "هو",
    "pron": "هي إز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is my assistant.",
     "a": "هو مساعدي."
    },
    "pitch": "He is the goalkeeper."
   },
   {
    "en": "she is",
    "ar": "هي",
    "pron": "شي إز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "She is the physio.",
     "a": "هي أخصائية التأهيل."
    },
    "pitch": "She is the team manager."
   },
   {
    "en": "we are",
    "ar": "إحنا",
    "pron": "وي آر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "We are a team.",
     "a": "إحنا فريق."
    },
    "pitch": "We are ready for the match."
   },
   {
    "en": "they are",
    "ar": "هم",
    "pron": "ذيه آر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "They are the players.",
     "a": "هم اللاعيبة."
    },
    "pitch": "They are young players."
   }
  ],
  "sounds": [],
  "rule": {
   "title": "am / is / are",
   "body": "I am · you/we/they are · he/she/it is. ومع الوظيفة بنحط a: I am a coach.",
   "examples": [
    {
     "e": "He is a coach.",
     "a": "هو مدرب."
    },
    {
     "e": "We are ready.",
     "a": "إحنا جاهزين."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I am from Egypt.",
     "a": "أنا من مصر."
    },
    {
     "e": "She is my sister.",
     "a": "دي أختي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He is the captain.",
     "a": "هو الكابتن."
    },
    {
     "e": "They are ready.",
     "a": "هم جاهزين."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل: أنا مدرب، هو مساعدي، هم اللاعيبة",
    "model": "I am a coach. He is my assistant. They are the players."
   },
   {
    "type": "say",
    "prompt": "عرّف نفسك وزميلك",
    "model": "I am Mohamed. He is my assistant."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «I am»؟",
    "options": [
     "أنا",
     "إنت/أنتم",
     "هو",
     "هي"
    ],
    "answer": 0,
    "why": "I am = أنا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إنت/أنتم» — أنهي كلمة إنجليزية؟",
    "options": [
     "I am",
     "you are",
     "he is",
     "she is"
    ],
    "answer": 1,
    "why": "إنت/أنتم = you are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "is",
     "the",
     "captain."
    ],
    "answer": "He is the captain.",
    "ar": "هو الكابتن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He is the captain.» — إيه اللي بيطلبه؟",
    "options": [
     "هو",
     "هي",
     "هو الكابتن.",
     "أنا من مصر."
    ],
    "answer": 2,
    "why": "الجملة معناها: هو الكابتن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «هو» — تقول إيه في الملعب؟",
    "options": [
     "I am",
     "you are",
     "she is",
     "he is"
    ],
    "answer": 3,
    "why": "هو = he is"
   }
  ],
  "quiz": [
   {
    "q": "«هو مدرب» =؟",
    "options": [
     "He is a coach.",
     "He are a coach.",
     "He am a coach."
    ],
    "answer": 0,
    "why": "he + is."
   },
   {
    "q": "«إحنا جاهزين» =؟",
    "options": [
     "We are ready.",
     "We is ready.",
     "We am ready."
    ],
    "answer": 0,
    "why": "we + are."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "I am",
     "back": "أنا"
    },
    {
     "front": "you are",
     "back": "إنت/أنتم"
    },
    {
     "front": "he is",
     "back": "هو"
    },
    {
     "front": "she is",
     "back": "هي"
    },
    {
     "front": "we are",
     "back": "إحنا"
    },
    {
     "front": "they are",
     "back": "هم"
    }
   ],
   "prev": [
    "U0-4-L10"
   ]
  },
  "simpler": {
   "intro": "3 صيغ بس: I am · he is · they are.",
   "bullets": [
    "I am a coach.",
    "He is a coach.",
    "They are coaches."
   ],
   "examples": [
    {
     "e": "I am a coach.",
     "a": "أنا مدرب."
    }
   ]
  },
  "altExamples": [
   {
    "e": "You are the captain.",
    "a": "إنت الكابتن."
   }
  ]
 },
 "U1-1-L02": {
  "id": "U1-1-L02",
  "titleEn": "This is / these are with pitch objects",
  "goal": "تفرّق بين this is (واحد) و these are (أكتر من واحد).",
  "minutes": 22,
  "explain": [
   "this is للواحد القريب: This is a cone. و these are للجمع: These are cones.",
   "دي أول قاعدة بتفرّق بين المفرد والجمع في الكلام.",
   "في الملعب هتقولها وإنت بتشاور: This is the box. These are the bibs."
  ],
  "words": [
   {
    "en": "this is",
    "ar": "ده/دي",
    "pron": "ذيس إز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "This is a ball.",
     "a": "دي كورة."
    },
    "pitch": "This is the penalty box."
   },
   {
    "en": "these are",
    "ar": "دول",
    "pron": "ذيز آر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "These are cones.",
     "a": "دول مخاريط."
    },
    "pitch": "These are the new bibs."
   },
   {
    "en": "object",
    "ar": "أداة/شيء",
    "pron": "أوبجيكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Name the object.",
     "a": "سمّي الأداة."
    },
    "pitch": "These objects are for the drill."
   },
   {
    "en": "new",
    "ar": "جديد",
    "pron": "نيو",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "This is a new ball.",
     "a": "دي كورة جديدة."
    },
    "pitch": "These are new cones."
   },
   {
    "en": "old",
    "ar": "قديم",
    "pron": "أولد",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "This is an old net.",
     "a": "دي شبكة قديمة."
    },
    "pitch": "These are old bibs."
   },
   {
    "en": "bibs",
    "ar": "فستات",
    "pron": "بيز",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "These are bibs.",
     "a": "دول فستات."
    },
    "pitch": "Take these bibs."
   }
  ],
  "sounds": [],
  "rule": {
   "title": "this / these",
   "body": "this is + واحد · these are + جمع. ولاحظ: a ball (واحد) / balls (جمع).",
   "examples": [
    {
     "e": "This is a cone.",
     "a": "ده مخروط."
    },
    {
     "e": "These are cones.",
     "a": "دول مخاريط."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "This is my bag.",
     "a": "دي شنطتي."
    },
    {
     "e": "These are my shoes.",
     "a": "دول جزماني."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "This is the box.",
     "a": "دي منطقة الجزاء."
    },
    {
     "e": "These are the bibs.",
     "a": "دول الفستات."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب جملتين: ده مخروط / دول مخاريط",
    "model": "This is a cone. These are cones."
   },
   {
    "type": "say",
    "prompt": "شاور على 3 أدوات وقولهم",
    "model": "This is a ball. These are cones. These are bibs."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «this is»؟",
    "options": [
     "ده/دي",
     "دول",
     "أداة/شيء",
     "جديد"
    ],
    "answer": 0,
    "why": "this is = ده/دي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «دول» — أنهي كلمة إنجليزية؟",
    "options": [
     "this is",
     "these are",
     "object",
     "new"
    ],
    "answer": 1,
    "why": "دول = these are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "the",
     "This",
     "box."
    ],
    "answer": "This is the box.",
    "ar": "دي منطقة الجزاء."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «This is the box.» — إيه اللي بيطلبه؟",
    "options": [
     "أداة/شيء",
     "جديد",
     "دي منطقة الجزاء.",
     "دي شنطتي."
    ],
    "answer": 2,
    "why": "الجملة معناها: دي منطقة الجزاء."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أداة/شيء» — تقول إيه في الملعب؟",
    "options": [
     "this is",
     "these are",
     "new",
     "object"
    ],
    "answer": 3,
    "why": "أداة/شيء = object"
   }
  ],
  "quiz": [
   {
    "q": "«دول مخاريط» =؟",
    "options": [
     "These are cones.",
     "This is cones.",
     "These is cones."
    ],
    "answer": 0,
    "why": "الجمع + these are."
   },
   {
    "q": "«دي كورة» =؟",
    "options": [
     "This is a ball.",
     "These are a ball.",
     "This are ball."
    ],
    "answer": 0,
    "why": "الواحد + this is."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "this is",
     "back": "ده/دي"
    },
    {
     "front": "these are",
     "back": "دول"
    },
    {
     "front": "object",
     "back": "أداة/شيء"
    },
    {
     "front": "new",
     "back": "جديد"
    },
    {
     "front": "old",
     "back": "قديم"
    },
    {
     "front": "bibs",
     "back": "فستات"
    }
   ],
   "prev": [
    "U1-1-L01"
   ]
  },
  "simpler": {
   "intro": "واحد = this is · جمع = these are.",
   "bullets": [
    "This is a ball.",
    "These are balls."
   ],
   "examples": [
    {
     "e": "This is a bib.",
     "a": "ده فيست."
    }
   ]
  },
  "altExamples": [
   {
    "e": "These are old cones.",
    "a": "دول مخاريط قديمة."
   }
  ]
 },
 "U1-1-L03": {
  "id": "U1-1-L03",
  "titleEn": "Possessive adjectives",
  "goal": "تستخدم my / your / his / her / our / their مع الفريق.",
  "minutes": 20,
  "explain": [
   "كل ضمير له صفة ملكية: I → my · you → your · he → his · she → her · we → our · they → their.",
   "الصفة بتيجي قبل الاسم: my team، مش team my.",
   "دي اللي هتخليك تقول «لاعبي» و«فريقي» من غير ما تتلخبط."
  ],
  "words": [
   {
    "en": "my",
    "ar": "بتاعي",
    "pron": "ماي",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "This is my ball.",
     "a": "دي كورتي."
    },
    "pitch": "My team is ready."
   },
   {
    "en": "your",
    "ar": "بتاعك",
    "pron": "يور",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "Is this your bag?",
     "a": "دي شنطتك؟"
    },
    "pitch": "Your position is here."
   },
   {
    "en": "his",
    "ar": "بتاعه",
    "pron": "هيز",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "His name is Ali.",
     "a": "اسمه علي."
    },
    "pitch": "His first touch is good."
   },
   {
    "en": "her",
    "ar": "بتاعها",
    "pron": "هير",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "Her team is strong.",
     "a": "فريقها قوي."
    },
    "pitch": "Her position is midfield."
   },
   {
    "en": "our",
    "ar": "بتاعنا",
    "pron": "آور",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "Our academy is new.",
     "a": "أكاديميتنا جديدة."
    },
    "pitch": "Our plan is simple."
   },
   {
    "en": "their",
    "ar": "بتاعهم",
    "pron": "ذير",
    "pos": "صفة ملكية",
    "ipa": "",
    "ex": {
     "e": "Their coach is here.",
     "a": "مدربهم هنا."
    },
    "pitch": "Their shape is 4-4-2."
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الصفة قبل الاسم",
   "body": "my team · your ball · his position · our plan. الصفة مش بتاخد s ولا a.",
   "examples": [
    {
     "e": "my players",
     "a": "لاعيبتي"
    },
    {
     "e": "their coach",
     "a": "مدربهم"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "This is my phone.",
     "a": "ده تليفوني."
    },
    {
     "e": "Her car is new.",
     "a": "عربيتها جديدة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "My team is ready.",
     "a": "فريقي جاهز."
    },
    {
     "e": "His position is midfield.",
     "a": "مركزه في الوسط."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: فريقي، مركزه، خطة أكاديميتنا",
    "model": "my team, his position, our academy plan"
   },
   {
    "type": "say",
    "prompt": "قول 4 جمل بالصفات دي",
    "model": "My team is ready. Your position is here. Our plan is simple. Their coach is here."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «my»؟",
    "options": [
     "بتاعي",
     "بتاعك",
     "بتاعه",
     "بتاعها"
    ],
    "answer": 0,
    "why": "my = بتاعي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بتاعك» — أنهي كلمة إنجليزية؟",
    "options": [
     "my",
     "your",
     "his",
     "her"
    ],
    "answer": 1,
    "why": "بتاعك = your"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "My",
     "is",
     "team",
     "ready."
    ],
    "answer": "My team is ready.",
    "ar": "فريقي جاهز."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My team is ready.» — إيه اللي بيطلبه؟",
    "options": [
     "بتاعه",
     "بتاعها",
     "فريقي جاهز.",
     "ده تليفوني."
    ],
    "answer": 2,
    "why": "الجملة معناها: فريقي جاهز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بتاعه» — تقول إيه في الملعب؟",
    "options": [
     "my",
     "your",
     "her",
     "his"
    ],
    "answer": 3,
    "why": "بتاعه = his"
   }
  ],
  "quiz": [
   {
    "q": "«لاعيبتي» =؟",
    "options": [
     "my players",
     "players my",
     "me players"
    ],
    "answer": 0,
    "why": "الصفة قبل الاسم."
   },
   {
    "q": "she → ؟",
    "options": [
     "her",
     "his",
     "their"
    ],
    "answer": 0,
    "why": "she → her."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "my",
     "back": "بتاعي"
    },
    {
     "front": "your",
     "back": "بتاعك"
    },
    {
     "front": "his",
     "back": "بتاعه"
    },
    {
     "front": "her",
     "back": "بتاعها"
    },
    {
     "front": "our",
     "back": "بتاعنا"
    },
    {
     "front": "their",
     "back": "بتاعهم"
    }
   ],
   "prev": [
    "U1-1-L02"
   ]
  },
  "simpler": {
   "intro": "3 صفات: my · your · his.",
   "bullets": [
    "my team فريقي",
    "your ball كورتك",
    "his name اسمه"
   ],
   "examples": [
    {
     "e": "my team",
     "a": "فريقي"
    }
   ]
  },
  "altExamples": [
   {
    "e": "our session",
    "a": "حصتنا"
   }
  ]
 },
 "U1-1-L04": {
  "id": "U1-1-L04",
  "titleEn": "Adjective before noun",
  "goal": "توصف لاعب أو أداة بصفة قبل الاسم، صح.",
  "minutes": 20,
  "explain": [
   "في الإنجليزي الصفة قبل الاسم: a fast player · a tall goalkeeper · a new ball.",
   "الصفة مش بتاخد s ولا بتتغير مع الجمع: fast players.",
   "دي أهم قاعدة لوصف اللاعيبة في التقرير أو في الكلام."
  ],
  "words": [
   {
    "en": "fast",
    "ar": "سريع",
    "pron": "فاست",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is fast.",
     "a": "هو سريع."
    },
    "pitch": "a fast winger"
   },
   {
    "en": "strong",
    "ar": "قوي",
    "pron": "سترونج",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "She is strong.",
     "a": "هي قوية."
    },
    "pitch": "a strong defender"
   },
   {
    "en": "tall",
    "ar": "طويل",
    "pron": "تول",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is tall.",
     "a": "هو طويل."
    },
    "pitch": "a tall goalkeeper"
   },
   {
    "en": "short",
    "ar": "قصير",
    "pron": "شورت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is short.",
     "a": "هو قصير."
    },
    "pitch": "a short pass"
   },
   {
    "en": "young",
    "ar": "صغير",
    "pron": "ينج",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "They are young.",
     "a": "هم صغيرين."
    },
    "pitch": "young players"
   },
   {
    "en": "quick",
    "ar": "سريع (حركة)",
    "pron": "كويك",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is quick.",
     "a": "هو سريع."
    },
    "pitch": "quick feet"
   }
  ],
  "sounds": [],
  "rule": {
   "title": "صفة + اسم",
   "body": "الصفة قبل الاسم ومش بتاخد s: a fast player / fast players. والوصف بـ be: He is fast.",
   "examples": [
    {
     "e": "a strong defender",
     "a": "مدافع قوي"
    },
    {
     "e": "young players",
     "a": "لاعبين صغيرين"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "a big house",
     "a": "بيت كبير"
    },
    {
     "e": "a short film",
     "a": "فيلم قصير"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "a fast winger",
     "a": "جناح سريع"
    },
    {
     "e": "a tall goalkeeper",
     "a": "حارس طويل"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: مدافع قوي، جناح سريع، حارس طويل",
    "model": "a strong defender, a fast winger, a tall goalkeeper"
   },
   {
    "type": "say",
    "prompt": "وصف لاعب في جملتين",
    "model": "He is fast and strong. He is a good winger."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «fast»؟",
    "options": [
     "سريع",
     "قوي",
     "طويل",
     "قصير"
    ],
    "answer": 0,
    "why": "fast = سريع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «قوي» — أنهي كلمة إنجليزية؟",
    "options": [
     "fast",
     "strong",
     "tall",
     "short"
    ],
    "answer": 1,
    "why": "قوي = strong"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "fast",
     "winger"
    ],
    "answer": "a fast winger",
    "ar": "جناح سريع"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «a fast winger» — إيه اللي بيطلبه؟",
    "options": [
     "طويل",
     "قصير",
     "جناح سريع",
     "بيت كبير"
    ],
    "answer": 2,
    "why": "الجملة معناها: جناح سريع"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «طويل» — تقول إيه في الملعب؟",
    "options": [
     "fast",
     "strong",
     "short",
     "tall"
    ],
    "answer": 3,
    "why": "طويل = tall"
   }
  ],
  "quiz": [
   {
    "q": "الصح: «جناح سريع» =؟",
    "options": [
     "a fast winger",
     "a winger fast",
     "fast a winger"
    ],
    "answer": 0,
    "why": "الصفة قبل الاسم."
   },
   {
    "q": "«لاعبين صغيرين» =؟",
    "options": [
     "young players",
     "youngs players",
     "players youngs"
    ],
    "answer": 0,
    "why": "الصفة مش بتاخد s."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "fast",
     "back": "سريع"
    },
    {
     "front": "strong",
     "back": "قوي"
    },
    {
     "front": "tall",
     "back": "طويل"
    },
    {
     "front": "short",
     "back": "قصير"
    },
    {
     "front": "young",
     "back": "صغير"
    },
    {
     "front": "quick",
     "back": "سريع (حركة)"
    }
   ],
   "prev": [
    "U1-1-L03"
   ]
  },
  "simpler": {
   "intro": "صفة + اسم بس.",
   "bullets": [
    "a fast player",
    "a tall goalkeeper"
   ],
   "examples": [
    {
     "e": "a strong defender",
     "a": "مدافع قوي"
    }
   ]
  },
  "altExamples": [
   {
    "e": "a quick turn",
    "a": "لفة سريعة"
   }
  ]
 },
 "U1-1-L05": {
  "id": "U1-1-L05",
  "titleEn": "there is / there are",
  "goal": "تقول فيه إيه في الملعب: there is / there are.",
  "minutes": 20,
  "explain": [
   "there is للواحد: There is a ball. و there are للجمع: There are ten cones.",
   "دي الصيغة اللي بتستخدمها في وصف الملعب أو تنظيم التمرين.",
   "السؤال: Is there a ball? / Are there cones?"
  ],
  "words": [
   {
    "en": "there is",
    "ar": "فيه (واحد)",
    "pron": "ذير إز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "There is a ball here.",
     "a": "فيه كورة هنا."
    },
    "pitch": "There is a goal at the end."
   },
   {
    "en": "there are",
    "ar": "فيه (جمع)",
    "pron": "ذير آر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "There are ten cones.",
     "a": "فيه عشر مخاريط."
    },
    "pitch": "There are two teams."
   },
   {
    "en": "empty",
    "ar": "فاضي",
    "pron": "إمپتي",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The box is empty.",
     "a": "الصندوق فاضي."
    },
    "pitch": "The pitch is empty."
   },
   {
    "en": "full",
    "ar": "مليان",
    "pron": "فول",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The bag is full.",
     "a": "الشنطة مليانة."
    },
    "pitch": "The session is full."
   },
   {
    "en": "near",
    "ar": "قريب",
    "pron": "نير",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "The shop is near.",
     "a": "المحل قريب."
    },
    "pitch": "There is a cone near the line."
   },
   {
    "en": "far",
    "ar": "بعيد",
    "pron": "فار",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The pitch is far.",
     "a": "الملعب بعيد."
    },
    "pitch": "There are goals far from here."
   }
  ],
  "sounds": [],
  "rule": {
   "title": "there is / there are",
   "body": "there is + واحد · there are + جمع. السؤال: Is there…? / Are there…?",
   "examples": [
    {
     "e": "There is a whistle.",
     "a": "فيه صافرة."
    },
    {
     "e": "There are two goals.",
     "a": "فيه مرميين."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "There is a shop near my house.",
     "a": "فيه محل قريب من بيتي."
    },
    {
     "e": "There are two buses.",
     "a": "فيه أتوبيسين."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "There are ten cones.",
     "a": "فيه عشر مخاريط."
    },
    {
     "e": "Is there a ball?",
     "a": "فيه كورة؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: فيه كورة، وفيه عشر مخاريط",
    "model": "There is a ball. There are ten cones."
   },
   {
    "type": "say",
    "prompt": "وصف الملعب بجملتين",
    "model": "There is a goal. There are two teams."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «there is»؟",
    "options": [
     "فيه (واحد)",
     "فيه (جمع)",
     "فاضي",
     "مليان"
    ],
    "answer": 0,
    "why": "there is = فيه (واحد)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «فيه (جمع)» — أنهي كلمة إنجليزية؟",
    "options": [
     "there is",
     "there are",
     "empty",
     "full"
    ],
    "answer": 1,
    "why": "فيه (جمع) = there are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "are",
     "ten",
     "There",
     "cones."
    ],
    "answer": "There are ten cones.",
    "ar": "فيه عشر مخاريط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «There are ten cones.» — إيه اللي بيطلبه؟",
    "options": [
     "فاضي",
     "مليان",
     "فيه عشر مخاريط.",
     "فيه محل قريب من بيتي."
    ],
    "answer": 2,
    "why": "الجملة معناها: فيه عشر مخاريط."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «فاضي» — تقول إيه في الملعب؟",
    "options": [
     "there is",
     "there are",
     "full",
     "empty"
    ],
    "answer": 3,
    "why": "فاضي = empty"
   }
  ],
  "quiz": [
   {
    "q": "«فيه عشر مخاريط» =؟",
    "options": [
     "There are ten cones.",
     "There is ten cones.",
     "There ten cones."
    ],
    "answer": 0,
    "why": "الجمع + there are."
   },
   {
    "q": "السؤال الصح:",
    "options": [
     "Is there a ball?",
     "There is a ball?",
     "Is a ball there?"
    ],
    "answer": 0,
    "why": "Is there…?"
   }
  ],
  "review": {
   "cards": [
    {
     "front": "there is",
     "back": "فيه (واحد)"
    },
    {
     "front": "there are",
     "back": "فيه (جمع)"
    },
    {
     "front": "empty",
     "back": "فاضي"
    },
    {
     "front": "full",
     "back": "مليان"
    },
    {
     "front": "near",
     "back": "قريب"
    },
    {
     "front": "far",
     "back": "بعيد"
    }
   ],
   "prev": [
    "U1-1-L04"
   ]
  },
  "simpler": {
   "intro": "واحد = there is · جمع = there are.",
   "bullets": [
    "There is a ball.",
    "There are cones."
   ],
   "examples": [
    {
     "e": "There is a goal.",
     "a": "فيه مرمى."
    }
   ]
  },
  "altExamples": [
   {
    "e": "There are no cones.",
    "a": "مفيش مخاريط."
   }
  ]
 },
 "U1-1-L06": {
  "id": "U1-1-L06",
  "titleEn": "Basic body parts",
  "goal": "تسمّي أجزاء الجسم اللي بتتكلم عنها في التدريب والإصابة.",
  "minutes": 22,
  "explain": [
   "في الملعب هتقول: knee, ankle, thigh, hamstring, shoulder, head.",
   "أجزاء الجسم أساس أي كلام عن إصابة أو إحماء.",
   "الجمع شاذ في بعضها: foot → feet، و calf → calves."
  ],
  "words": [
   {
    "en": "head",
    "ar": "راس",
    "pron": "هيد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My head hurts.",
     "a": "راسي بيوجعني."
    },
    "pitch": "Head up when you run."
   },
   {
    "en": "shoulder",
    "ar": "كتف",
    "pron": "شولدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My shoulder is fine.",
     "a": "كتفي كويس."
    },
    "pitch": "Shoulder check before the duel."
   },
   {
    "en": "knee",
    "ar": "ركبة",
    "pron": "ني",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My knee hurts.",
     "a": "ركبتي بتوجعني."
    },
    "pitch": "Bend your knees."
   },
   {
    "en": "ankle",
    "ar": "كاحل",
    "pron": "أنكل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My ankle is weak.",
     "a": "كاحلي ضعيف."
    },
    "pitch": "Strong ankles, quick feet."
   },
   {
    "en": "thigh",
    "ar": "فخذ",
    "pron": "ثاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My thigh is tight.",
     "a": "فخذي مشدود."
    },
    "pitch": "Stretch the thigh."
   },
   {
    "en": "hamstring",
    "ar": "العضلة الخلفية للفخذ",
    "pron": "هامسترينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "His hamstring is tight.",
     "a": "العضلة الخلفية عنده مشدودة."
    },
    "pitch": "Warm up the hamstring."
   },
   {
    "en": "foot",
    "ar": "قدم",
    "pron": "فوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My foot is cold.",
     "a": "قدمي باردة."
    },
    "pitch": "Pass with your left foot."
   },
   {
    "en": "back",
    "ar": "ضهر",
    "pron": "باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My back is sore.",
     "a": "ضهري بيوجعني."
    },
    "pitch": "Straight back, eyes up."
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "My head hurts.",
     "a": "راسي بيوجعني."
    },
    {
     "e": "My foot is cold.",
     "a": "قدمي باردة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Bend your knees.",
     "a": "اثني ركبك."
    },
    {
     "e": "Pass with your left foot.",
     "a": "مرّر بقدمك الشمال."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 6 أجزاء من الجسم",
    "model": "head, shoulder, knee, ankle, thigh, foot"
   },
   {
    "type": "write",
    "prompt": "اكتب: ركبتي بتوجعني",
    "model": "My knee hurts."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «head»؟",
    "options": [
     "راس",
     "كتف",
     "ركبة",
     "كاحل"
    ],
    "answer": 0,
    "why": "head = راس"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كتف» — أنهي كلمة إنجليزية؟",
    "options": [
     "head",
     "shoulder",
     "knee",
     "ankle"
    ],
    "answer": 1,
    "why": "كتف = shoulder"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Bend",
     "your",
     "knees."
    ],
    "answer": "Bend your knees.",
    "ar": "اثني ركبك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Bend your knees.» — إيه اللي بيطلبه؟",
    "options": [
     "ركبة",
     "كاحل",
     "اثني ركبك.",
     "راسي بيوجعني."
    ],
    "answer": 2,
    "why": "الجملة معناها: اثني ركبك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ركبة» — تقول إيه في الملعب؟",
    "options": [
     "head",
     "shoulder",
     "ankle",
     "knee"
    ],
    "answer": 3,
    "why": "ركبة = knee"
   }
  ],
  "quiz": [
   {
    "q": "knee معناها؟",
    "options": [
     "ركبة",
     "كاحل",
     "كتف"
    ],
    "answer": 0,
    "why": "knee = ركبة."
   },
   {
    "q": "«قدمي» بالجمع foot → ؟",
    "options": [
     "feet",
     "foots",
     "footes"
    ],
    "answer": 0,
    "why": "foot → feet."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "head",
     "back": "راس"
    },
    {
     "front": "shoulder",
     "back": "كتف"
    },
    {
     "front": "knee",
     "back": "ركبة"
    },
    {
     "front": "ankle",
     "back": "كاحل"
    },
    {
     "front": "thigh",
     "back": "فخذ"
    },
    {
     "front": "hamstring",
     "back": "العضلة الخلفية للفخذ"
    },
    {
     "front": "foot",
     "back": "قدم"
    },
    {
     "front": "back",
     "back": "ضهر"
    }
   ],
   "prev": [
    "U1-1-L05"
   ]
  },
  "simpler": {
   "intro": "3 أجزاء: head, knee, foot.",
   "bullets": [
    "راس · ركبة · قدم"
   ],
   "examples": [
    {
     "e": "My knee hurts.",
     "a": "ركبتي بتوجعني."
    }
   ]
  },
  "altExamples": [
   {
    "e": "My hamstring is tight.",
    "a": "العضلة الخلفية مشدودة."
   }
  ]
 },
 "U1-1-L07": {
  "id": "U1-1-L07",
  "titleEn": "Saying what hurts",
  "goal": "تسأل اللاعب فين بيوجعه وتفهم إجابته.",
  "minutes": 20,
  "explain": [
   "السؤال: Where does it hurt? والإجابة: My knee hurts. / My ankle hurts.",
   "لما تلاقي لاعب واقف بيمسك رجله، ده أول سؤال تسأله.",
   "الفرق: hurt = بيوجع، pain = وجع (اسم)، sore = متوجع."
  ],
  "words": [
   {
    "en": "hurt",
    "ar": "يوجع",
    "pron": "هيرت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "My knee hurts.",
     "a": "ركبتي بتوجعني."
    },
    "pitch": "Does it hurt when you run?"
   },
   {
    "en": "pain",
    "ar": "وجع",
    "pron": "پين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have pain here.",
     "a": "عندي وجع هنا."
    },
    "pitch": "Any pain in the hamstring?"
   },
   {
    "en": "sore",
    "ar": "متوجع/ملتهب",
    "pron": "سور",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "My back is sore.",
     "a": "ضهري متوجع."
    },
    "pitch": "Sore ankle, no training today."
   },
   {
    "en": "better",
    "ar": "أحسن",
    "pron": "بيتر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I feel better.",
     "a": "أنا أحسن."
    },
    "pitch": "Is it better today?"
   },
   {
    "en": "worse",
    "ar": "أوحش",
    "pron": "وورس",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "It is worse.",
     "a": "بقى أوحش."
    },
    "pitch": "Worse after the session?"
   },
   {
    "en": "physio",
    "ar": "أخصائي تأهيل",
    "pron": "فيزيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Go to the physio.",
     "a": "روح لأخصائي التأهيل."
    },
    "pitch": "The physio will check your knee."
   }
  ],
  "sounds": [],
  "rule": {
   "title": "My … hurts",
   "body": "الجزء + hurts: My knee hurts. وللسؤال: Does it hurt? / Where does it hurt?",
   "examples": [
    {
     "e": "My ankle hurts.",
     "a": "كاحلي بيوجعني."
    },
    {
     "e": "Where does it hurt?",
     "a": "فين بيوجعك؟"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "My head hurts.",
     "a": "راسي بيوجعني."
    },
    {
     "e": "I feel better today.",
     "a": "أنا أحسن النهاردة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Where does it hurt?",
     "a": "فين بيوجعك؟"
    },
    {
     "e": "Go to the physio.",
     "a": "روح لأخصائي التأهيل."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: كاحلي بيوجعني",
    "model": "My ankle hurts."
   },
   {
    "type": "say",
    "prompt": "اسأل لاعب تعبان فين بيوجعه",
    "model": "Where does it hurt? Is it better or worse?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «hurt»؟",
    "options": [
     "يوجع",
     "وجع",
     "متوجع/ملتهب",
     "أحسن"
    ],
    "answer": 0,
    "why": "hurt = يوجع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «وجع» — أنهي كلمة إنجليزية؟",
    "options": [
     "hurt",
     "pain",
     "sore",
     "better"
    ],
    "answer": 1,
    "why": "وجع = pain"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "it",
     "does",
     "Where",
     "hurt?"
    ],
    "answer": "Where does it hurt?",
    "ar": "فين بيوجعك؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Where does it hurt?» — إيه اللي بيطلبه؟",
    "options": [
     "متوجع/ملتهب",
     "أحسن",
     "فين بيوجعك؟",
     "راسي بيوجعني."
    ],
    "answer": 2,
    "why": "الجملة معناها: فين بيوجعك؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «متوجع/ملتهب» — تقول إيه في الملعب؟",
    "options": [
     "hurt",
     "pain",
     "better",
     "sore"
    ],
    "answer": 3,
    "why": "متوجع/ملتهب = sore"
   }
  ],
  "quiz": [
   {
    "q": "«ركبتي بتوجعني» =؟",
    "options": [
     "My knee hurts.",
     "My knee hurt.",
     "Knee my hurts."
    ],
    "answer": 0,
    "why": "الجزء + hurts."
   },
   {
    "q": "physio معناها؟",
    "options": [
     "أخصائي تأهيل",
     "مدرب",
     "حكم"
    ],
    "answer": 0,
    "why": "physio = أخصائي العلاج الطبيعي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "hurt",
     "back": "يوجع"
    },
    {
     "front": "pain",
     "back": "وجع"
    },
    {
     "front": "sore",
     "back": "متوجع/ملتهب"
    },
    {
     "front": "better",
     "back": "أحسن"
    },
    {
     "front": "worse",
     "back": "أوحش"
    },
    {
     "front": "physio",
     "back": "أخصائي تأهيل"
    }
   ],
   "prev": [
    "U1-1-L06"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: My knee hurts.",
   "bullets": [
    "My + الجزء + hurts"
   ],
   "examples": [
    {
     "e": "My ankle hurts.",
     "a": "كاحلي بيوجعني."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It is worse today.",
    "a": "بقى أوحش النهاردة."
   }
  ]
 },
 "U1-1-L08": {
  "id": "U1-1-L08",
  "titleEn": "Daily life: at the shop",
  "goal": "تشتري من محل بالإنجليزي: تسأل عن السعر وتختار.",
  "minutes": 20,
  "explain": [
   "في المحل تحتاج 3 جمل: How much is this? / This one, please. / Thank you.",
   "لما تسأل عن حاجة بعيدة: How much is that?",
   "الأرقام اللي اتعلمتها في S0 هي اللي هتستخدمها هنا."
  ],
  "words": [
   {
    "en": "how much",
    "ar": "بكام",
    "pron": "هاو ماتش",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "How much is this?",
     "a": "ده بكام؟"
    },
    "pitch": ""
   },
   {
    "en": "this one",
    "ar": "ده/دي",
    "pron": "ذيس وَن",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "This one, please.",
     "a": "ده لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "that one",
    "ar": "ده هناك",
    "pron": "ذات وَن",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "That one is cheap.",
     "a": "ده هناك رخيص"
    },
    "pitch": ""
   },
   {
    "en": "expensive",
    "ar": "غالي",
    "pron": "إكسپنسيڤ",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It is expensive.",
     "a": "ده غالي"
    },
    "pitch": ""
   },
   {
    "en": "cheap",
    "ar": "رخيص",
    "pron": "تشيپ",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "This is cheap.",
     "a": "ده رخيص"
    },
    "pitch": ""
   },
   {
    "en": "money",
    "ar": "فلوس",
    "pron": "مَني",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I have money.",
     "a": "عندي فلوس"
    },
    "pitch": ""
   },
   {
    "en": "price",
    "ar": "سعر",
    "pron": "برايس",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "What is the price?",
     "a": "السعر كام؟"
    },
    "pitch": ""
   },
   {
    "en": "change",
    "ar": "فكة/باقي",
    "pron": "تشينج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Keep the change.",
     "a": "خلي الباقي"
    },
    "pitch": ""
   },
   {
    "en": "size",
    "ar": "مقاس",
    "pron": "سايز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "What size?",
     "a": "مقاس إيه؟"
    },
    "pitch": ""
   },
   {
    "en": "big",
    "ar": "كبير",
    "pron": "بيج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It is big.",
     "a": "ده كبير"
    },
    "pitch": ""
   },
   {
    "en": "small",
    "ar": "صغير",
    "pron": "سمول",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "A small one.",
     "a": "واحد صغير"
    },
    "pitch": ""
   },
   {
    "en": "buy",
    "ar": "يشتري",
    "pron": "باي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I buy water.",
     "a": "بشتري مية"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "How much is this?",
     "a": "ده بكام؟"
    },
    {
     "e": "This one, please. Thank you.",
     "a": "ده لو سمحت. شكرًا."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "How much is the ball?",
     "a": "الكورة بكام؟"
    },
    {
     "e": "This one is cheap.",
     "a": "ده رخيص."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اسأل عن سعر كورة",
    "model": "How much is this ball?"
   },
   {
    "type": "say",
    "prompt": "اشترِ حاجة بجملتين",
    "model": "How much is this? This one, please."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «how much»؟",
    "options": [
     "بكام",
     "ده/دي",
     "ده هناك",
     "غالي"
    ],
    "answer": 0,
    "why": "how much = بكام"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ده/دي» — أنهي كلمة إنجليزية؟",
    "options": [
     "how much",
     "this one",
     "that one",
     "expensive"
    ],
    "answer": 1,
    "why": "ده/دي = this one"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "How",
     "the",
     "much",
     "ball?"
    ],
    "answer": "How much is the ball?",
    "ar": "الكورة بكام؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «How much is the ball?» — إيه اللي بيطلبه؟",
    "options": [
     "ده هناك",
     "غالي",
     "الكورة بكام؟",
     "ده بكام؟"
    ],
    "answer": 2,
    "why": "الجملة معناها: الكورة بكام؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ده هناك» — تقول إيه في الملعب؟",
    "options": [
     "how much",
     "this one",
     "expensive",
     "that one"
    ],
    "answer": 3,
    "why": "ده هناك = that one"
   }
  ],
  "quiz": [
   {
    "q": "«بكام؟» =؟",
    "options": [
     "How much?",
     "How many?",
     "Where?"
    ],
    "answer": 0,
    "why": "السعر بـ how much."
   },
   {
    "q": "cheap معناها؟",
    "options": [
     "رخيص",
     "غالي",
     "كبير"
    ],
    "answer": 0,
    "why": "cheap = رخيص."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "how much",
     "back": "بكام"
    },
    {
     "front": "this one",
     "back": "ده/دي"
    },
    {
     "front": "that one",
     "back": "ده هناك"
    },
    {
     "front": "expensive",
     "back": "غالي"
    },
    {
     "front": "cheap",
     "back": "رخيص"
    },
    {
     "front": "money",
     "back": "فلوس"
    },
    {
     "front": "price",
     "back": "سعر"
    },
    {
     "front": "change",
     "back": "فكة/باقي"
    }
   ],
   "prev": [
    "U1-1-L07"
   ]
  },
  "simpler": {
   "intro": "جملتين: How much? / This one.",
   "bullets": [
    "بكام؟ · ده لو سمحت"
   ],
   "examples": [
    {
     "e": "How much is this?",
     "a": "ده بكام؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "That one is expensive.",
    "a": "ده هناك غالي."
   }
  ]
 },
 "U1-1-L09": {
  "id": "U1-1-L09",
  "titleEn": "Listening: describing a player",
  "goal": "تسمع وصف لاعب في 5 جمل وتطلع منه المعلومات المهمة.",
  "minutes": 20,
  "explain": [
   "الوصف بيبدأ بالاسم والمركز، وبعدها الصفات: fast, strong, good first touch.",
   "ركز على: المركز (position)، القوة (strength)، ونقطة التحسين (needs work).",
   "دي نفس الكلمات اللي هتكتبها في تقرير اللاعب بعدين."
  ],
  "words": [
   {
    "en": "describe",
    "ar": "يوصف",
    "pron": "دِسكرايب",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Describe the player.",
     "a": "اوصف اللاعب"
    },
    "pitch": ""
   },
   {
    "en": "good",
    "ar": "كويس",
    "pron": "جود",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is good.",
     "a": "هو كويس"
    },
    "pitch": ""
   },
   {
    "en": "needs work",
    "ar": "محتاج شغل",
    "pron": "نيدز وورك",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "His left foot needs work.",
     "a": "قدمه الشمال محتاجة شغل"
    },
    "pitch": ""
   },
   {
    "en": "very",
    "ar": "جدًا",
    "pron": "ڤيري",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is very fast.",
     "a": "هو سريع جدًا"
    },
    "pitch": ""
   },
   {
    "en": "best",
    "ar": "أحسن",
    "pron": "بيست",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "His best skill is passing.",
     "a": "أحسن مهارة عنده التمرير"
    },
    "pitch": ""
   },
   {
    "en": "weak",
    "ar": "ضعيف",
    "pron": "ويك",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Left foot is weak.",
     "a": "القدم الشمال ضعيفة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "He is very good.",
     "a": "هو كويس جدًا."
    },
    {
     "e": "This needs work.",
     "a": "ده محتاج شغل."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He is fast and strong.",
     "a": "هو سريع وقوي."
    },
    {
     "e": "His left foot needs work.",
     "a": "قدمه الشمال محتاجة شغل."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اوصف لاعب في 3 جمل",
    "model": "He is fast and strong. His best skill is passing. His left foot needs work."
   },
   {
    "type": "say",
    "prompt": "قول الوصف بصوت عالي",
    "model": "He is a fast winger. He is good in duels. His left foot needs work."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «describe»؟",
    "options": [
     "يوصف",
     "كويس",
     "محتاج شغل",
     "جدًا"
    ],
    "answer": 0,
    "why": "describe = يوصف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كويس» — أنهي كلمة إنجليزية؟",
    "options": [
     "describe",
     "good",
     "needs work",
     "very"
    ],
    "answer": 1,
    "why": "كويس = good"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "is",
     "and",
     "fast",
     "strong."
    ],
    "answer": "He is fast and strong.",
    "ar": "هو سريع وقوي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He is fast and strong.» — إيه اللي بيطلبه؟",
    "options": [
     "محتاج شغل",
     "جدًا",
     "هو سريع وقوي.",
     "هو كويس جدًا."
    ],
    "answer": 2,
    "why": "الجملة معناها: هو سريع وقوي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «محتاج شغل» — تقول إيه في الملعب؟",
    "options": [
     "describe",
     "good",
     "very",
     "needs work"
    ],
    "answer": 3,
    "why": "محتاج شغل = needs work"
   }
  ],
  "quiz": [
   {
    "q": "needs work معناها؟",
    "options": [
     "محتاج شغل",
     "شغال",
     "تمام"
    ],
    "answer": 0,
    "why": "needs work = محتاج تحسين."
   },
   {
    "q": "weak معناها؟",
    "options": [
     "ضعيف",
     "قوي",
     "سريع"
    ],
    "answer": 0,
    "why": "weak = ضعيف."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "describe",
     "back": "يوصف"
    },
    {
     "front": "good",
     "back": "كويس"
    },
    {
     "front": "needs work",
     "back": "محتاج شغل"
    },
    {
     "front": "very",
     "back": "جدًا"
    },
    {
     "front": "best",
     "back": "أحسن"
    },
    {
     "front": "weak",
     "back": "ضعيف"
    }
   ],
   "prev": [
    "U1-1-L08"
   ]
  },
  "simpler": {
   "intro": "3 صفات: fast, strong, good.",
   "bullets": [
    "سريع · قوي · كويس"
   ],
   "examples": [
    {
     "e": "He is fast.",
     "a": "هو سريع."
    }
   ]
  },
  "altExamples": [
   {
    "e": "His best skill is passing.",
    "a": "أحسن مهارة عنده التمرير."
   }
  ]
 },
 "U1-1-L10": {
  "id": "U1-1-L10",
  "titleEn": "Review and test 1",
  "goal": "مراجعة أول وحدة A1.1 واختبار قصير على be والملكية والوصف.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت: am/is/are، this/these، الملكية، الصفة قبل الاسم، there is/are، أجزاء الجسم، الألم، المحل، والوصف.",
   "المراجعة دي اختبار مش قراءة. لو غلطت، ارجع للدرس."
  ],
  "words": [
   {
    "en": "review",
    "ar": "مراجعة",
    "pron": "رِڤيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is review.",
     "a": "مراجعة"
    },
    "pitch": ""
   },
   {
    "en": "test",
    "ar": "اختبار",
    "pron": "تيست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is test.",
     "a": "اختبار"
    },
    "pitch": ""
   },
   {
    "en": "question",
    "ar": "سؤال",
    "pron": "كويستشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is question.",
     "a": "سؤال"
    },
    "pitch": ""
   },
   {
    "en": "answer",
    "ar": "إجابة",
    "pron": "أنسر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is answer.",
     "a": "إجابة"
    },
    "pitch": ""
   },
   {
    "en": "remember",
    "ar": "يتذكر",
    "pron": "رِمِمبر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is remember.",
     "a": "يتذكر"
    },
    "pitch": ""
   },
   {
    "en": "practice",
    "ar": "تدريب",
    "pron": "پراكتیس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is practice.",
     "a": "تدريب"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Good question.",
     "a": "سؤال كويس."
    },
    {
     "e": "I remember now.",
     "a": "افتكرت دلوقتي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Practice every day.",
     "a": "اتدرب كل يوم."
    },
    {
     "e": "Answer the question.",
     "a": "جاوب على السؤال."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل: أنا مدرب، هو مساعدي، فيه عشر مخاريط",
    "model": "I am a coach. He is my assistant. There are ten cones."
   },
   {
    "type": "say",
    "prompt": "وصف لاعب في جملتين",
    "model": "He is fast and strong. His position is midfield."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «review»؟",
    "options": [
     "مراجعة",
     "اختبار",
     "سؤال",
     "إجابة"
    ],
    "answer": 0,
    "why": "review = مراجعة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «اختبار» — أنهي كلمة إنجليزية؟",
    "options": [
     "review",
     "test",
     "question",
     "answer"
    ],
    "answer": 1,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "day.",
     "every",
     "Practice"
    ],
    "answer": "Practice every day.",
    "ar": "اتدرب كل يوم."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Practice every day.» — إيه اللي بيطلبه؟",
    "options": [
     "سؤال",
     "إجابة",
     "اتدرب كل يوم.",
     "سؤال كويس."
    ],
    "answer": 2,
    "why": "الجملة معناها: اتدرب كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «سؤال» — تقول إيه في الملعب؟",
    "options": [
     "review",
     "test",
     "answer",
     "question"
    ],
    "answer": 3,
    "why": "سؤال = question"
   }
  ],
  "quiz": [
   {
    "q": "«فيه عشر مخاريط» =؟",
    "options": [
     "There are ten cones.",
     "There is ten cones.",
     "Ten cones there."
    ],
    "answer": 0,
    "why": "الجمع + there are."
   },
   {
    "q": "الصح: «جناح سريع»",
    "options": [
     "a fast winger",
     "a winger fast",
     "fast winger a"
    ],
    "answer": 0,
    "why": "الصفة قبل الاسم."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "review",
     "back": "مراجعة"
    },
    {
     "front": "test",
     "back": "اختبار"
    },
    {
     "front": "question",
     "back": "سؤال"
    },
    {
     "front": "answer",
     "back": "إجابة"
    },
    {
     "front": "remember",
     "back": "يتذكر"
    },
    {
     "front": "practice",
     "back": "تدريب"
    }
   ],
   "prev": [
    "U1-1-L01",
    "U1-1-L02",
    "U1-1-L03",
    "U1-1-L04",
    "U1-1-L05",
    "U1-1-L06",
    "U1-1-L07",
    "U1-1-L08",
    "U1-1-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 5 حاجات بس.",
   "bullets": [
    "I am a coach.",
    "He is my assistant.",
    "There are ten cones.",
    "My team is ready.",
    "My knee hurts."
   ],
   "examples": [
    {
     "e": "My team is ready.",
     "a": "فريقي جاهز."
    }
   ]
  },
  "altExamples": [
   {
    "e": "This is my ball.",
    "a": "دي كورتي."
   }
  ]
 },
 "U1-2-L01": {
  "id": "U1-2-L01",
  "titleEn": "30 new pitch commands",
  "goal": "تضيف 30 أمر جديد لأوامر الملعب اللي عندك.",
  "minutes": 28,
  "explain": [
   "دي أوامر المستوى التاني: close down, drop back, hold the line, switch play, overlap.",
   "كل أمر بيوصف حركة جماعية مش فردية — دي لغة التكتيك الأولى.",
   "استخدمها في التمرين: «Drop back!» «Hold the line!»"
  ],
  "words": [
   {
    "en": "close down",
    "ar": "اضغط/اقفل المساحة",
    "pron": "كلوز داون",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Close down the space!",
     "a": "اقفل المساحة!"
    },
    "pitch": ""
   },
   {
    "en": "drop back",
    "ar": "ارجع لورا",
    "pron": "دراپ باك",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Drop back, defence!",
     "a": "ارجعوا لورا يا دفاع!"
    },
    "pitch": ""
   },
   {
    "en": "hold the line",
    "ar": "حافظ على الخط",
    "pron": "هولد ذَ لاين",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Hold the line!",
     "a": "حافظوا على الخط!"
    },
    "pitch": ""
   },
   {
    "en": "switch play",
    "ar": "غيّر اتجاه اللعب",
    "pron": "سويتش پلاي",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Switch play to the left.",
     "a": "غيّر اللعب للشمال"
    },
    "pitch": ""
   },
   {
    "en": "overlap",
    "ar": "يجري من ورا",
    "pron": "أوڤرلاپ",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "The full-back overlaps.",
     "a": "الظهير بيجري من ورا"
    },
    "pitch": ""
   },
   {
    "en": "press",
    "ar": "يضغط",
    "pron": "پريس",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Press high!",
     "a": "اضغطوا عالي"
    },
    "pitch": ""
   },
   {
    "en": "cover",
    "ar": "يغطي",
    "pron": "كَوَر",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Cover the centre.",
     "a": "غطي الوسط"
    },
    "pitch": ""
   },
   {
    "en": "mark",
    "ar": "يراقب لاعب",
    "pron": "مارك",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Mark the number 9.",
     "a": "راقب رقم 9"
    },
    "pitch": ""
   },
   {
    "en": "track back",
    "ar": "يرجع يدافع",
    "pron": "تراك باك",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Track back, winger!",
     "a": "ارجع يا جناح!"
    },
    "pitch": ""
   },
   {
    "en": "step up",
    "ar": "يطلع الخط",
    "pron": "ستيپ أپ",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Step up together!",
     "a": "اطلعوا مع بعض!"
    },
    "pitch": ""
   },
   {
    "en": "spread out",
    "ar": "افتح اللعب",
    "pron": "سپرِد آوت",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Spread out wide!",
     "a": "افتحوا على الجناب!"
    },
    "pitch": ""
   },
   {
    "en": "keep shape",
    "ar": "حافظ على الشكل",
    "pron": "كيپ شيپ",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Keep your shape.",
     "a": "حافظ على شكلكم"
    },
    "pitch": ""
   },
   {
    "en": "one touch",
    "ar": "لمسة واحدة",
    "pron": "وَن تاتش",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "One touch, quick!",
     "a": "لمسة واحدة، بسرعة!"
    },
    "pitch": ""
   },
   {
    "en": "two touches",
    "ar": "لمستين",
    "pron": "تو تاتشز",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Two touches max.",
     "a": "لمستين بالكتير"
    },
    "pitch": ""
   },
   {
    "en": "face forward",
    "ar": "اتجه لقدام",
    "pron": "فيس فورورد",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Face forward when you receive.",
     "a": "اتجه لقدام وإنت بتستلم"
    },
    "pitch": ""
   },
   {
    "en": "scan",
    "ar": "يبص حواليه",
    "pron": "سكان",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Scan before the ball.",
     "a": "ابص حواليك قبل الكورة"
    },
    "pitch": ""
   },
   {
    "en": "anticipate",
    "ar": "يتوقع",
    "pron": "أنتيسيپيت",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Anticipate the pass.",
     "a": "توقع التمريرة"
    },
    "pitch": ""
   },
   {
    "en": "delay",
    "ar": "يأخر",
    "pron": "ديلاي",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Delay the attack.",
     "a": "أخر الهجمة"
    },
    "pitch": ""
   },
   {
    "en": "recover",
    "ar": "يرجع/يستعيد",
    "pron": "ريكَڤر",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Recover your position!",
     "a": "ارجع لمركزك!"
    },
    "pitch": ""
   },
   {
    "en": "counter",
    "ar": "هجمة مرتدة",
    "pron": "كاونتر",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Counter fast!",
     "a": "اهجم مرتدة بسرعة!"
    },
    "pitch": ""
   },
   {
    "en": "set piece",
    "ar": "كرة ثابتة",
    "pron": "سِت پيس",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Set piece practice.",
     "a": "تدريب الكرات الثابتة"
    },
    "pitch": ""
   },
   {
    "en": "second ball",
    "ar": "الكرة الثانية",
    "pron": "سيكند بول",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Win the second ball!",
     "a": "اكسب الكورة التانية!"
    },
    "pitch": ""
   },
   {
    "en": "stay compact",
    "ar": "خليكوا قريبين",
    "pron": "ستيه كومپاكت",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Stay compact!",
     "a": "خليكوا قريبين!"
    },
    "pitch": ""
   },
   {
    "en": "show inside",
    "ar": "وجّهه لجوه",
    "pron": "شو إنسايد",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Show him inside.",
     "a": "وجّهه لجوه"
    },
    "pitch": ""
   },
   {
    "en": "show outside",
    "ar": "وجّهه لبره",
    "pron": "شو آوتسايد",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Show him outside.",
     "a": "وجّهه لبره"
    },
    "pitch": ""
   },
   {
    "en": "win the duel",
    "ar": "اكسب الالتحام",
    "pron": "وين ذَ ديوَل",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Win your duels!",
     "a": "اكسبوا الالتحامات!"
    },
    "pitch": ""
   },
   {
    "en": "find space",
    "ar": "لاقي مساحة",
    "pron": "فايند سپيس",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Find space between the lines.",
     "a": "لاقي مساحة بين الخطوط"
    },
    "pitch": ""
   },
   {
    "en": "play out",
    "ar": "اطلع بالكورة",
    "pron": "پلاي آوت",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Play out from the back.",
     "a": "اطلعوا بالكورة من ورا"
    },
    "pitch": ""
   },
   {
    "en": "clear the ball",
    "ar": "شيل الكورة",
    "pron": "كلير ذَ بول",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Clear the ball!",
     "a": "شيل الكورة!"
    },
    "pitch": ""
   },
   {
    "en": "slow it down",
    "ar": "هدّي اللعب",
    "pron": "سلو إت داون",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Slow it down, keep the ball.",
     "a": "هدّي اللعب، حافظ على الكورة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Slow down, please.",
     "a": "هدّي لو سمحت."
    },
    {
     "e": "Keep going!",
     "a": "كمّل!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Press high and win the second ball!",
     "a": "اضغطوا عالي واكسبوا الكورة التانية!"
    },
    {
     "e": "Hold the line, don't drop!",
     "a": "حافظوا على الخط، مترجعوش!"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 10 أوامر من الجداد بسرعة",
    "model": "Close down! Drop back! Hold the line! Switch play! Press! Cover! Mark! Track back! Stay compact! Win the duel!"
   },
   {
    "type": "write",
    "prompt": "اكتب «حافظ على الخط»",
    "model": "Hold the line."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «close down»؟",
    "options": [
     "اضغط/اقفل المساحة",
     "ارجع لورا",
     "حافظ على الخط",
     "غيّر اتجاه اللعب"
    ],
    "answer": 0,
    "why": "close down = اضغط/اقفل المساحة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ارجع لورا» — أنهي كلمة إنجليزية؟",
    "options": [
     "close down",
     "drop back",
     "hold the line",
     "switch play"
    ],
    "answer": 1,
    "why": "ارجع لورا = drop back"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "win",
     "the",
     "high",
     "Press",
     "ball!",
     "second"
    ],
    "answer": "Press high and win the second ball!",
    "ar": "اضغطوا عالي واكسبوا الكورة التانية!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Press high and win the second ball!» — إيه اللي بيطلبه؟",
    "options": [
     "حافظ على الخط",
     "غيّر اتجاه اللعب",
     "اضغطوا عالي واكسبوا الكورة التانية!",
     "هدّي لو سمحت."
    ],
    "answer": 2,
    "why": "الجملة معناها: اضغطوا عالي واكسبوا الكورة التانية!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «حافظ على الخط» — تقول إيه في الملعب؟",
    "options": [
     "close down",
     "drop back",
     "switch play",
     "hold the line"
    ],
    "answer": 3,
    "why": "حافظ على الخط = hold the line"
   }
  ],
  "quiz": [
   {
    "q": "hold the line معناها؟",
    "options": [
     "حافظ على الخط",
     "اطلع الخط",
     "ارجع لورا"
    ],
    "answer": 0,
    "why": "hold = حافظ."
   },
   {
    "q": "overlap معناها؟",
    "options": [
     "يجري من ورا",
     "يغطي",
     "يضغط"
    ],
    "answer": 0,
    "why": "overlap = الجري من خلف الزميل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "close down",
     "back": "اضغط/اقفل المساحة"
    },
    {
     "front": "drop back",
     "back": "ارجع لورا"
    },
    {
     "front": "hold the line",
     "back": "حافظ على الخط"
    },
    {
     "front": "switch play",
     "back": "غيّر اتجاه اللعب"
    },
    {
     "front": "overlap",
     "back": "يجري من ورا"
    },
    {
     "front": "press",
     "back": "يضغط"
    },
    {
     "front": "cover",
     "back": "يغطي"
    },
    {
     "front": "mark",
     "back": "يراقب لاعب"
    }
   ],
   "prev": [
    "U1-1-L10"
   ]
  },
  "simpler": {
   "intro": "5 أوامر بس: press, cover, mark, drop back, hold the line.",
   "bullets": [
    "اضغط · غطي · راقب · ارجع · حافظ على الخط"
   ],
   "examples": [
    {
     "e": "Press!",
     "a": "اضغط!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Switch play to the right.",
    "a": "غيّر اللعب لليمين."
   }
  ]
 },
 "U1-2-L02": {
  "id": "U1-2-L02",
  "titleEn": "Negative imperatives",
  "goal": "تنهى لاعب عن حاجة: Don't + فعل.",
  "minutes": 18,
  "explain": [
   "النهي في الإنجليزي: Don't + الفعل. Don't stop! = متوقفش.",
   "مهم جدًا في الملعب: Don't dive in! Don't rush! Don't leave space!",
   "الفرق بين Stop! (قف) و Don't stop! (متوقفش) — حرف واحد يقلب المعنى."
  ],
  "words": [
   {
    "en": "don't",
    "ar": "لا / متـ",
    "pron": "دونت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Don't stop!",
     "a": "متوقفش!"
    },
    "pitch": ""
   },
   {
    "en": "never",
    "ar": "عمرك ما",
    "pron": "نيڤر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Never give up.",
     "a": "متستسلمش أبدًا"
    },
    "pitch": ""
   },
   {
    "en": "rush",
    "ar": "يستعجل",
    "pron": "رَش",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Don't rush the pass.",
     "a": "متستعجلش التمريرة"
    },
    "pitch": ""
   },
   {
    "en": "dive in",
    "ar": "يتدخل بسرعة",
    "pron": "دايڤ إن",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Don't dive in!",
     "a": "متدخلش بسرعة!"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "Don't + فعل",
   "body": "النهي = Don't + الفعل. Don't run · Don't stop · Don't leave space.",
   "examples": [
    {
     "e": "Don't rush.",
     "a": "متستعجلش."
    },
    {
     "e": "Don't leave space.",
     "a": "متسيبش مساحة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Don't worry.",
     "a": "متقلقش."
    },
    {
     "e": "Don't be late.",
     "a": "متتأخرش."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Don't dive in!",
     "a": "متدخلش بسرعة!"
    },
    {
     "e": "Don't leave space!",
     "a": "متسيبش مساحة!"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: متوقفش، متستعجلش",
    "model": "Don't stop. Don't rush."
   },
   {
    "type": "say",
    "prompt": "قول 3 أوامر نهي في الملعب",
    "model": "Don't stop! Don't dive in! Don't leave space!"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «don't»؟",
    "options": [
     "لا / متـ",
     "عمرك ما",
     "يستعجل",
     "يتدخل بسرعة"
    ],
    "answer": 0,
    "why": "don't = لا / متـ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عمرك ما» — أنهي كلمة إنجليزية؟",
    "options": [
     "don't",
     "never",
     "rush",
     "dive in"
    ],
    "answer": 1,
    "why": "عمرك ما = never"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "in!",
     "dive",
     "Don't"
    ],
    "answer": "Don't dive in!",
    "ar": "متدخلش بسرعة!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Don't dive in!» — إيه اللي بيطلبه؟",
    "options": [
     "يستعجل",
     "يتدخل بسرعة",
     "متدخلش بسرعة!",
     "متقلقش."
    ],
    "answer": 2,
    "why": "الجملة معناها: متدخلش بسرعة!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يستعجل» — تقول إيه في الملعب؟",
    "options": [
     "don't",
     "never",
     "dive in",
     "rush"
    ],
    "answer": 3,
    "why": "يستعجل = rush"
   }
  ],
  "quiz": [
   {
    "q": "«متجريش» =؟",
    "options": [
     "Don't run.",
     "No run.",
     "Not run."
    ],
    "answer": 0,
    "why": "Don't + فعل."
   },
   {
    "q": "Don't stop معناها؟",
    "options": [
     "متوقفش",
     "قف",
     "استنى"
    ],
    "answer": 0,
    "why": "النهي = متوقفش."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "don't",
     "back": "لا / متـ"
    },
    {
     "front": "never",
     "back": "عمرك ما"
    },
    {
     "front": "rush",
     "back": "يستعجل"
    },
    {
     "front": "dive in",
     "back": "يتدخل بسرعة"
    }
   ],
   "prev": [
    "U1-2-L01"
   ]
  },
  "simpler": {
   "intro": "قاعدة واحدة: Don't + فعل.",
   "bullets": [
    "Don't run = متجريش"
   ],
   "examples": [
    {
     "e": "Don't worry.",
     "a": "متقلقش."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Never give up.",
    "a": "متستسلمش أبدًا."
   }
  ]
 },
 "U1-2-L03": {
  "id": "U1-2-L03",
  "titleEn": "Sequencing words",
  "goal": "ترتّب الكلام: first, then, next, after that, finally.",
  "minutes": 20,
  "explain": [
   "لما تشرح تمرين، الترتيب هو اللي بيخلي اللاعب يفهم: First… then… after that… finally…",
   "أربع كلمات بسيطة بتنظّم أي شرح.",
   "جرّبها في التمرين: «First, pass. Then, move. After that, shoot.»"
  ],
  "words": [
   {
    "en": "first",
    "ar": "أولًا",
    "pron": "فيرست",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "First, pass the ball.",
     "a": "أولًا، مرّر الكورة"
    },
    "pitch": ""
   },
   {
    "en": "then",
    "ar": "بعدها",
    "pron": "ذِن",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Then, move.",
     "a": "بعدها، اتحرك"
    },
    "pitch": ""
   },
   {
    "en": "next",
    "ar": "بعد كده",
    "pron": "نيكست",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Next, shoot.",
     "a": "بعد كده، شوط"
    },
    "pitch": ""
   },
   {
    "en": "after that",
    "ar": "بعد ده",
    "pron": "آفتر ذات",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "After that, rest.",
     "a": "بعد ده، ارتاح"
    },
    "pitch": ""
   },
   {
    "en": "finally",
    "ar": "في الآخر",
    "pron": "فاينالي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Finally, cool down.",
     "a": "في الآخر، تهدئة"
    },
    "pitch": ""
   },
   {
    "en": "step",
    "ar": "خطوة",
    "pron": "ستيپ",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Step one: pass.",
     "a": "الخطوة الأولى: مرّر"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "ترتيب الشرح",
   "body": "First → then → after that → finally. وكلمة step بتساعد: Step one, step two.",
   "examples": [
    {
     "e": "First, warm up. Then, pass.",
     "a": "أولًا إحماء. بعدها تمرير."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "First, coffee. Then, work.",
     "a": "أولًا قهوة. بعدها شغل."
    },
    {
     "e": "Finally, I go home.",
     "a": "في الآخر، بروح البيت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "First, pass. Then, move.",
     "a": "أولًا مرّر. بعدها اتحرك."
    },
    {
     "e": "Finally, cool down.",
     "a": "في الآخر، تهدئة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب شرح تمرين بـ first / then / finally",
    "model": "First, pass the ball. Then, move to the cone. Finally, shoot."
   },
   {
    "type": "say",
    "prompt": "اشرح 3 خطوات بصوت عالي",
    "model": "First, warm up. Then, do the drill. Finally, cool down."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «first»؟",
    "options": [
     "أولًا",
     "بعدها",
     "بعد كده",
     "بعد ده"
    ],
    "answer": 0,
    "why": "first = أولًا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بعدها» — أنهي كلمة إنجليزية؟",
    "options": [
     "first",
     "then",
     "next",
     "after that"
    ],
    "answer": 1,
    "why": "بعدها = then"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "pass.",
     "Then,",
     "move.",
     "First,"
    ],
    "answer": "First, pass. Then, move.",
    "ar": "أولًا مرّر. بعدها اتحرك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «First, pass. Then, move.» — إيه اللي بيطلبه؟",
    "options": [
     "بعد كده",
     "بعد ده",
     "أولًا مرّر. بعدها اتحرك.",
     "أولًا قهوة. بعدها شغل."
    ],
    "answer": 2,
    "why": "الجملة معناها: أولًا مرّر. بعدها اتحرك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بعد كده» — تقول إيه في الملعب؟",
    "options": [
     "first",
     "then",
     "after that",
     "next"
    ],
    "answer": 3,
    "why": "بعد كده = next"
   }
  ],
  "quiz": [
   {
    "q": "«بعدها» =؟",
    "options": [
     "then",
     "first",
     "finally"
    ],
    "answer": 0,
    "why": "then = بعدها."
   },
   {
    "q": "آخر خطوة بتبدأ بـ؟",
    "options": [
     "finally",
     "first",
     "next"
    ],
    "answer": 0,
    "why": "finally = في الآخر."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "first",
     "back": "أولًا"
    },
    {
     "front": "then",
     "back": "بعدها"
    },
    {
     "front": "next",
     "back": "بعد كده"
    },
    {
     "front": "after that",
     "back": "بعد ده"
    },
    {
     "front": "finally",
     "back": "في الآخر"
    },
    {
     "front": "step",
     "back": "خطوة"
    }
   ],
   "prev": [
    "U1-2-L02"
   ]
  },
  "simpler": {
   "intro": "كلمتين: first / then.",
   "bullets": [
    "First, pass. Then, move."
   ],
   "examples": [
    {
     "e": "First, pass.",
     "a": "أولًا، مرّر."
    }
   ]
  },
  "altExamples": [
   {
    "e": "After that, we rest.",
    "a": "بعد ده بنرتاح."
   }
  ]
 },
 "U1-2-L04": {
  "id": "U1-2-L04",
  "titleEn": "Three-step drill instructions",
  "goal": "تشرح تمرين في 3 خطوات واضحة وتتأكد إن اللاعيبة فهموا.",
  "minutes": 22,
  "explain": [
   "الشرح المثالي 3 خطوات: التنظيم، الحركة، الشرط.",
   "مثال: «Two lines. Pass and follow. Ten minutes.»",
   "وفي الآخر سؤال واحد: Any questions? — ده بيوفر وقت كبير."
  ],
  "words": [
   {
    "en": "drill",
    "ar": "تمرين",
    "pron": "دريل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This drill is for passing.",
     "a": "التمرين ده للتمرير"
    },
    "pitch": ""
   },
   {
    "en": "line",
    "ar": "خط",
    "pron": "لاين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two lines, please.",
     "a": "خطين لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "follow",
    "ar": "اتبع",
    "pron": "فولو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Follow your pass.",
     "a": "اتبع تمريرتك"
    },
    "pitch": ""
   },
   {
    "en": "minutes",
    "ar": "دقايق",
    "pron": "مينتس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten minutes.",
     "a": "عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "any questions",
    "ar": "في أسئلة؟",
    "pron": "إني كويستشنز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Any questions?",
     "a": "في أي أسئلة؟"
    },
    "pitch": ""
   },
   {
    "en": "again",
    "ar": "تاني",
    "pron": "أجين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Again, please.",
     "a": "تاني لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "ready",
    "ar": "جاهز",
    "pron": "ريدي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ready? Go!",
     "a": "جاهز؟ ابدأ!"
    },
    "pitch": ""
   },
   {
    "en": "demonstrate",
    "ar": "يوضّح بالعمل",
    "pron": "دِمونستريت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I will demonstrate.",
     "a": "هوضّح بالعمل"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Any questions?",
     "a": "في أي أسئلة؟"
    },
    {
     "e": "Again, please.",
     "a": "تاني لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Two lines. Pass and follow.",
     "a": "خطين. مرّر واتبع."
    },
    {
     "e": "Ten minutes, then we change.",
     "a": "عشر دقايق، وبعدها بنغيّر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب شرح تمرين في 3 خطوات",
    "model": "Two lines. Pass and follow. Ten minutes."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرينك بصوت عالي زي ما هتقوله في الملعب",
    "model": "Listen. Two lines. Pass and follow. Ten minutes. Any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «drill»؟",
    "options": [
     "تمرين",
     "خط",
     "اتبع",
     "دقايق"
    ],
    "answer": 0,
    "why": "drill = تمرين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خط» — أنهي كلمة إنجليزية؟",
    "options": [
     "drill",
     "line",
     "follow",
     "minutes"
    ],
    "answer": 1,
    "why": "خط = line"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Two",
     "and",
     "Pass",
     "lines.",
     "follow."
    ],
    "answer": "Two lines. Pass and follow.",
    "ar": "خطين. مرّر واتبع."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Two lines. Pass and follow.» — إيه اللي بيطلبه؟",
    "options": [
     "اتبع",
     "دقايق",
     "خطين. مرّر واتبع.",
     "في أي أسئلة؟"
    ],
    "answer": 2,
    "why": "الجملة معناها: خطين. مرّر واتبع."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «اتبع» — تقول إيه في الملعب؟",
    "options": [
     "drill",
     "line",
     "minutes",
     "follow"
    ],
    "answer": 3,
    "why": "اتبع = follow"
   }
  ],
  "quiz": [
   {
    "q": "أهم سؤال بعد الشرح؟",
    "options": [
     "Any questions?",
     "Where is the ball?",
     "Who is he?"
    ],
    "answer": 0,
    "why": "بيوفر وقت وبيتأكد من الفهم."
   },
   {
    "q": "«اتبع تمريرتك» =؟",
    "options": [
     "Follow your pass.",
     "Pass your follow.",
     "Run your pass."
    ],
    "answer": 0,
    "why": "follow = اتبع."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "drill",
     "back": "تمرين"
    },
    {
     "front": "line",
     "back": "خط"
    },
    {
     "front": "follow",
     "back": "اتبع"
    },
    {
     "front": "minutes",
     "back": "دقايق"
    },
    {
     "front": "any questions",
     "back": "في أسئلة؟"
    },
    {
     "front": "again",
     "back": "تاني"
    },
    {
     "front": "ready",
     "back": "جاهز"
    },
    {
     "front": "demonstrate",
     "back": "يوضّح بالعمل"
    }
   ],
   "prev": [
    "U1-2-L03"
   ]
  },
  "simpler": {
   "intro": "3 خطوات بس.",
   "bullets": [
    "التنظيم · الحركة · الوقت"
   ],
   "examples": [
    {
     "e": "Two lines. Pass. Ten minutes.",
     "a": "خطين. مرّر. عشر دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I will demonstrate first.",
    "a": "هوضّح بالعمل الأول."
   }
  ]
 }
});
