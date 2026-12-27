/* دروس a1 — 7 درسًا مكتوبًا */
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
 }
});
