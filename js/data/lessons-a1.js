/* دروس a1 — 100 درسًا مكتوبًا */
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
     "إنت/أنتم",
     "أنا",
     "هو",
     "هي"
    ],
    "answer": 1,
    "why": "I am = أنا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إنت/أنتم» — أنهي كلمة إنجليزية؟",
    "options": [
     "I am",
     "he is",
     "you are",
     "she is"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «I am from Egypt.» — إيه اللي بيطلبه؟",
    "options": [
     "هو الكابتن.",
     "هم جاهزين.",
     "دي أختي.",
     "أنا من مصر."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا من مصر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «هو» — تقول إيه في الملعب؟",
    "options": [
     "he is",
     "I am",
     "you are",
     "she is"
    ],
    "answer": 0,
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
     "We am ready.",
     "We are ready.",
     "We is ready."
    ],
    "answer": 1,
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
     "دول",
     "ده/دي",
     "أداة/شيء",
     "جديد"
    ],
    "answer": 1,
    "why": "this is = ده/دي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «دول» — أنهي كلمة إنجليزية؟",
    "options": [
     "this is",
     "object",
     "these are",
     "new"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «This is my bag.» — إيه اللي بيطلبه؟",
    "options": [
     "دي منطقة الجزاء.",
     "دول الفستات.",
     "دول جزماني.",
     "دي شنطتي."
    ],
    "answer": 3,
    "why": "الجملة معناها: دي شنطتي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أداة/شيء» — تقول إيه في الملعب؟",
    "options": [
     "object",
     "this is",
     "these are",
     "new"
    ],
    "answer": 0,
    "why": "أداة/شيء = object"
   }
  ],
  "quiz": [
   {
    "q": "«دول مخاريط» =؟",
    "options": [
     "This is cones.",
     "These is cones.",
     "These are cones."
    ],
    "answer": 2,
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
     "بتاعك",
     "بتاعي",
     "بتاعه",
     "بتاعها"
    ],
    "answer": 1,
    "why": "my = بتاعي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بتاعك» — أنهي كلمة إنجليزية؟",
    "options": [
     "my",
     "his",
     "your",
     "her"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «This is my phone.» — إيه اللي بيطلبه؟",
    "options": [
     "فريقي جاهز.",
     "مركزه في الوسط.",
     "عربيتها جديدة.",
     "ده تليفوني."
    ],
    "answer": 3,
    "why": "الجملة معناها: ده تليفوني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بتاعه» — تقول إيه في الملعب؟",
    "options": [
     "his",
     "my",
     "your",
     "her"
    ],
    "answer": 0,
    "why": "بتاعه = his"
   }
  ],
  "quiz": [
   {
    "q": "«لاعيبتي» =؟",
    "options": [
     "me players",
     "my players",
     "players my"
    ],
    "answer": 1,
    "why": "الصفة قبل الاسم."
   },
   {
    "q": "she → ؟",
    "options": [
     "his",
     "their",
     "her"
    ],
    "answer": 2,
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
     "قوي",
     "سريع",
     "طويل",
     "قصير"
    ],
    "answer": 1,
    "why": "fast = سريع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «قوي» — أنهي كلمة إنجليزية؟",
    "options": [
     "fast",
     "tall",
     "strong",
     "short"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «a big house» — إيه اللي بيطلبه؟",
    "options": [
     "جناح سريع",
     "حارس طويل",
     "فيلم قصير",
     "بيت كبير"
    ],
    "answer": 3,
    "why": "الجملة معناها: بيت كبير"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «طويل» — تقول إيه في الملعب؟",
    "options": [
     "tall",
     "fast",
     "strong",
     "short"
    ],
    "answer": 0,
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
     "players youngs",
     "young players",
     "youngs players"
    ],
    "answer": 1,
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
     "فيه (جمع)",
     "فيه (واحد)",
     "فاضي",
     "مليان"
    ],
    "answer": 1,
    "why": "there is = فيه (واحد)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «فيه (جمع)» — أنهي كلمة إنجليزية؟",
    "options": [
     "there is",
     "empty",
     "there are",
     "full"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «There is a shop near my house.» — إيه اللي بيطلبه؟",
    "options": [
     "فيه عشر مخاريط.",
     "فيه كورة؟",
     "فيه أتوبيسين.",
     "فيه محل قريب من بيتي."
    ],
    "answer": 3,
    "why": "الجملة معناها: فيه محل قريب من بيتي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «فاضي» — تقول إيه في الملعب؟",
    "options": [
     "empty",
     "there is",
     "there are",
     "full"
    ],
    "answer": 0,
    "why": "فاضي = empty"
   }
  ],
  "quiz": [
   {
    "q": "«فيه عشر مخاريط» =؟",
    "options": [
     "There is ten cones.",
     "There ten cones.",
     "There are ten cones."
    ],
    "answer": 2,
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
     "كتف",
     "راس",
     "ركبة",
     "كاحل"
    ],
    "answer": 1,
    "why": "head = راس"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كتف» — أنهي كلمة إنجليزية؟",
    "options": [
     "head",
     "knee",
     "shoulder",
     "ankle"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «My head hurts.» — إيه اللي بيطلبه؟",
    "options": [
     "اثني ركبك.",
     "مرّر بقدمك الشمال.",
     "قدمي باردة.",
     "راسي بيوجعني."
    ],
    "answer": 3,
    "why": "الجملة معناها: راسي بيوجعني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ركبة» — تقول إيه في الملعب؟",
    "options": [
     "knee",
     "head",
     "shoulder",
     "ankle"
    ],
    "answer": 0,
    "why": "ركبة = knee"
   }
  ],
  "quiz": [
   {
    "q": "knee معناها؟",
    "options": [
     "كتف",
     "ركبة",
     "كاحل"
    ],
    "answer": 1,
    "why": "knee = ركبة."
   },
   {
    "q": "«قدمي» بالجمع foot → ؟",
    "options": [
     "foots",
     "footes",
     "feet"
    ],
    "answer": 2,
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
     "وجع",
     "يوجع",
     "متوجع/ملتهب",
     "أحسن"
    ],
    "answer": 1,
    "why": "hurt = يوجع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «وجع» — أنهي كلمة إنجليزية؟",
    "options": [
     "hurt",
     "sore",
     "pain",
     "better"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «My head hurts.» — إيه اللي بيطلبه؟",
    "options": [
     "فين بيوجعك؟",
     "روح لأخصائي التأهيل.",
     "أنا أحسن النهاردة.",
     "راسي بيوجعني."
    ],
    "answer": 3,
    "why": "الجملة معناها: راسي بيوجعني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «متوجع/ملتهب» — تقول إيه في الملعب؟",
    "options": [
     "sore",
     "hurt",
     "pain",
     "better"
    ],
    "answer": 0,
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
     "حكم",
     "أخصائي تأهيل",
     "مدرب"
    ],
    "answer": 1,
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
     "e": "This ball is cheap.",
     "a": "الكورة دي رخيصة."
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
     "ده/دي",
     "بكام",
     "ده هناك",
     "غالي"
    ],
    "answer": 1,
    "why": "how much = بكام"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ده/دي» — أنهي كلمة إنجليزية؟",
    "options": [
     "how much",
     "that one",
     "this one",
     "expensive"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «How much is this?» — إيه اللي بيطلبه؟",
    "options": [
     "الكورة بكام؟",
     "ده رخيص.",
     "ده لو سمحت. شكرًا.",
     "ده بكام؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: ده بكام؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ده هناك» — تقول إيه في الملعب؟",
    "options": [
     "that one",
     "how much",
     "this one",
     "expensive"
    ],
    "answer": 0,
    "why": "ده هناك = that one"
   }
  ],
  "quiz": [
   {
    "q": "«بكام؟» =؟",
    "options": [
     "How many?",
     "Where?",
     "How much?"
    ],
    "answer": 2,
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
     "كويس",
     "يوصف",
     "محتاج شغل",
     "جدًا"
    ],
    "answer": 1,
    "why": "describe = يوصف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كويس» — أنهي كلمة إنجليزية؟",
    "options": [
     "describe",
     "needs work",
     "good",
     "very"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «He is very good.» — إيه اللي بيطلبه؟",
    "options": [
     "هو سريع وقوي.",
     "قدمه الشمال محتاجة شغل.",
     "ده محتاج شغل.",
     "هو كويس جدًا."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو كويس جدًا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «محتاج شغل» — تقول إيه في الملعب؟",
    "options": [
     "needs work",
     "describe",
     "good",
     "very"
    ],
    "answer": 0,
    "why": "محتاج شغل = needs work"
   }
  ],
  "quiz": [
   {
    "q": "needs work معناها؟",
    "options": [
     "تمام",
     "محتاج شغل",
     "شغال"
    ],
    "answer": 1,
    "why": "needs work = محتاج تحسين."
   },
   {
    "q": "weak معناها؟",
    "options": [
     "قوي",
     "سريع",
     "ضعيف"
    ],
    "answer": 2,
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
     "e": "This is a review.",
     "a": "دي مراجعة."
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
     "e": "This is a test.",
     "a": "ده اختبار."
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
     "e": "This is a question.",
     "a": "ده سؤال."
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
     "e": "This is an answer.",
     "a": "دي إجابة."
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
     "e": "This is a remember.",
     "a": "ده يتذكر."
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
     "a": "ده تدريب."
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
     "اختبار",
     "مراجعة",
     "سؤال",
     "إجابة"
    ],
    "answer": 1,
    "why": "review = مراجعة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «اختبار» — أنهي كلمة إنجليزية؟",
    "options": [
     "review",
     "question",
     "test",
     "answer"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «Good question.» — إيه اللي بيطلبه؟",
    "options": [
     "اتدرب كل يوم.",
     "جاوب على السؤال.",
     "افتكرت دلوقتي.",
     "سؤال كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: سؤال كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «سؤال» — تقول إيه في الملعب؟",
    "options": [
     "question",
     "review",
     "test",
     "answer"
    ],
    "answer": 0,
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
     "fast winger a",
     "a fast winger",
     "a winger fast"
    ],
    "answer": 1,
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
     "e": "Drop back, defense!",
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
     "e": "Cover the center.",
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
    "ar": "الكورة التانية",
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
    "ar": "اكسب التحام",
    "pron": "وين ذَ ديوَل",
    "pos": "فعل أمر",
    "ipa": "",
    "ex": {
     "e": "Win your duels!",
     "a": "اكسبوا التحامات"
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
     "ارجع لورا",
     "اضغط/اقفل المساحة",
     "حافظ على الخط",
     "غيّر اتجاه اللعب"
    ],
    "answer": 1,
    "why": "close down = اضغط/اقفل المساحة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ارجع لورا» — أنهي كلمة إنجليزية؟",
    "options": [
     "close down",
     "hold the line",
     "drop back",
     "switch play"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «Slow down, please.» — إيه اللي بيطلبه؟",
    "options": [
     "اضغطوا عالي واكسبوا الكورة التانية!",
     "حافظوا على الخط، مترجعوش!",
     "غيّر اللعب لليمين.",
     "هدّي لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: هدّي لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «حافظ على الخط» — تقول إيه في الملعب؟",
    "options": [
     "hold the line",
     "close down",
     "drop back",
     "switch play"
    ],
    "answer": 0,
    "why": "حافظ على الخط = hold the line"
   }
  ],
  "quiz": [
   {
    "q": "hold the line معناها؟",
    "options": [
     "اطلع الخط",
     "ارجع لورا",
     "حافظ على الخط"
    ],
    "answer": 2,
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
     "عمرك ما",
     "لا / متـ",
     "يستعجل",
     "يتدخل بسرعة"
    ],
    "answer": 1,
    "why": "don't = لا / متـ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عمرك ما» — أنهي كلمة إنجليزية؟",
    "options": [
     "don't",
     "rush",
     "never",
     "dive in"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «Don't worry.» — إيه اللي بيطلبه؟",
    "options": [
     "متدخلش بسرعة!",
     "متسيبش مساحة!",
     "متستسلمش أبدًا.",
     "متقلقش."
    ],
    "answer": 3,
    "why": "الجملة معناها: متقلقش."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يستعجل» — تقول إيه في الملعب؟",
    "options": [
     "rush",
     "don't",
     "never",
     "dive in"
    ],
    "answer": 0,
    "why": "يستعجل = rush"
   }
  ],
  "quiz": [
   {
    "q": "«متجريش» =؟",
    "options": [
     "Not run.",
     "Don't run.",
     "No run."
    ],
    "answer": 1,
    "why": "Don't + فعل."
   },
   {
    "q": "Don't stop معناها؟",
    "options": [
     "قف",
     "استنى",
     "متوقفش"
    ],
    "answer": 2,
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
     "بعدها",
     "أولًا",
     "بعد كده",
     "بعد ده"
    ],
    "answer": 1,
    "why": "first = أولًا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بعدها» — أنهي كلمة إنجليزية؟",
    "options": [
     "first",
     "next",
     "then",
     "after that"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «First, coffee. Then, work.» — إيه اللي بيطلبه؟",
    "options": [
     "أولًا مرّر. بعدها اتحرك.",
     "في الآخر، تهدئة.",
     "في الآخر، بروح البيت.",
     "أولًا قهوة. بعدها شغل."
    ],
    "answer": 3,
    "why": "الجملة معناها: أولًا قهوة. بعدها شغل."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بعد كده» — تقول إيه في الملعب؟",
    "options": [
     "next",
     "first",
     "then",
     "after that"
    ],
    "answer": 0,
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
     "next",
     "finally",
     "first"
    ],
    "answer": 1,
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
     "خط",
     "تمرين",
     "اتبع",
     "دقايق"
    ],
    "answer": 1,
    "why": "drill = تمرين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خط» — أنهي كلمة إنجليزية؟",
    "options": [
     "drill",
     "follow",
     "line",
     "minutes"
    ],
    "answer": 2,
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
    "q": "المدرب قال: «Any questions?» — إيه اللي بيطلبه؟",
    "options": [
     "خطين. مرّر واتبع.",
     "عشر دقايق، وبعدها بنغيّر.",
     "تاني لو سمحت.",
     "في أي أسئلة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: في أي أسئلة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «اتبع» — تقول إيه في الملعب؟",
    "options": [
     "follow",
     "drill",
     "line",
     "minutes"
    ],
    "answer": 0,
    "why": "اتبع = follow"
   }
  ],
  "quiz": [
   {
    "q": "أهم سؤال بعد الشرح؟",
    "options": [
     "Where is the ball?",
     "Who is he?",
     "Any questions?"
    ],
    "answer": 2,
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
 },
 "U1-2-L05": {
  "id": "U1-2-L05",
  "titleEn": "Coach voice: stress and rhythm",
  "goal": "تخلّي صوتك في الملعب واضح: نبرة قوية على الكلمة المهمة.",
  "minutes": 20,
  "explain": [
   "في الملعب مش محتاج جمل طويلة — محتاج كلمة واحدة بنبرة قوية: «PRESS!».",
   "النبرة بتيجي على الفعل أو الاتجاه: «PASS the ball» مش «pass the BALL».",
   "صوتك أداة تدريب: عالي في اللحظة الحاسمة، هادي في الشرح."
  ],
  "words": [
   {
    "en": "loud",
    "ar": "عالي",
    "pron": "لاود",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Be loud!",
     "a": "اتكلم بصوت عالي"
    },
    "pitch": ""
   },
   {
    "en": "clear",
    "ar": "واضح",
    "pron": "كلير",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Clear voice, please.",
     "a": "صوت واضح لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "slow",
    "ar": "بطيء",
    "pron": "سلو",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Slow and clear.",
     "a": "بطيء وواضح"
    },
    "pitch": ""
   },
   {
    "en": "fast",
    "ar": "سريع",
    "pron": "فاست",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Not too fast.",
     "a": "مش سريع أوي"
    },
    "pitch": ""
   },
   {
    "en": "voice",
    "ar": "صوت",
    "pron": "ڤويس",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Use your voice.",
     "a": "استخدم صوتك"
    },
    "pitch": ""
   },
   {
    "en": "quiet",
    "ar": "هادي",
    "pron": "كوايت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Quiet, please.",
     "a": "هدوء لو سمحت"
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
     "e": "Speak slowly, please.",
     "a": "اتكلم ببطء لو سمحت."
    },
    {
     "e": "Be clear.",
     "a": "خليك واضح."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Loud and clear!",
     "a": "عالي وواضح!"
    },
    {
     "e": "Quiet, listen to me.",
     "a": "هدوء، اسمعوا كلامي."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 5 أوامر بصوت عالي وواضح",
    "model": "Press! Pass! Shoot! Drop back! Hold the line!"
   },
   {
    "type": "write",
    "prompt": "اكتب «عالي وواضح»",
    "model": "loud and clear"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «loud»؟",
    "options": [
     "واضح",
     "عالي",
     "بطيء",
     "سريع"
    ],
    "answer": 1,
    "why": "loud = عالي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «واضح» — أنهي كلمة إنجليزية؟",
    "options": [
     "loud",
     "slow",
     "clear",
     "fast"
    ],
    "answer": 2,
    "why": "واضح = clear"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "Loud",
     "clear!"
    ],
    "answer": "Loud and clear!",
    "ar": "عالي وواضح!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Speak slowly, please.» — إيه اللي بيطلبه؟",
    "options": [
     "عالي وواضح!",
     "هدوء، اسمعوا كلامي.",
     "خليك واضح.",
     "اتكلم ببطء لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتكلم ببطء لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بطيء» — تقول إيه في الملعب؟",
    "options": [
     "slow",
     "loud",
     "clear",
     "fast"
    ],
    "answer": 0,
    "why": "بطيء = slow"
   }
  ],
  "quiz": [
   {
    "q": "أهم كلمة في الأمر بتاخد؟",
    "options": [
     "مفيش نبرة",
     "نبرة أقوى",
     "نبرة أهدى"
    ],
    "answer": 1,
    "why": "النبرة على الكلمة المهمة."
   },
   {
    "q": "في الشرح الصوت بيبقى؟",
    "options": [
     "عالي جدًا",
     "سريع",
     "هادي وواضح"
    ],
    "answer": 2,
    "why": "الشرح هادي، الأوامر عالية."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "loud",
     "back": "عالي"
    },
    {
     "front": "clear",
     "back": "واضح"
    },
    {
     "front": "slow",
     "back": "بطيء"
    },
    {
     "front": "fast",
     "back": "سريع"
    },
    {
     "front": "voice",
     "back": "صوت"
    },
    {
     "front": "quiet",
     "back": "هادي"
    }
   ],
   "prev": [
    "U1-2-L04"
   ]
  },
  "simpler": {
   "intro": "حاجة واحدة: النبرة على الفعل.",
   "bullets": [
    "PASS! مش pass."
   ],
   "examples": [
    {
     "e": "PRESS!",
     "a": "اضغط!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Slow and clear.",
    "a": "بطيء وواضح."
   }
  ]
 },
 "U1-2-L06": {
  "id": "U1-2-L06",
  "titleEn": "Calling players by name",
  "goal": "تنادي اللاعب باسمه وتوجّه الأمر له شخصيًا.",
  "minutes": 18,
  "explain": [
   "الاسم في أول الجملة بيخلّي اللاعب يعرف إن الكلام ليه: «Ahmed, drop back!»",
   "الفاصلة بعد الاسم مهمة في الكتابة، وفي الكلام وقفة صغيرة.",
   "استخدم الأسماء دايمًا في التصحيح — بيفرق كتير في العلاقة."
  ],
  "words": [
   {
    "en": "come here",
    "ar": "تعالى هنا",
    "pron": "كَم هير",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Ahmed, come here.",
     "a": "أحمد، تعالى هنا"
    },
    "pitch": ""
   },
   {
    "en": "well done",
    "ar": "برافو",
    "pron": "ويل دَن",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Well done, Omar!",
     "a": "برافو يا عمر!"
    },
    "pitch": ""
   },
   {
    "en": "your turn",
    "ar": "دورك",
    "pron": "يور تيرن",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Your turn, Ali.",
     "a": "دورك يا علي"
    },
    "pitch": ""
   },
   {
    "en": "listen to me",
    "ar": "اسمعني",
    "pron": "ليسن تو مي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Listen to me, boys.",
     "a": "اسمعوني يا ولاد"
    },
    "pitch": ""
   },
   {
    "en": "look at me",
    "ar": "بص عليّ",
    "pron": "لوك آت مي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Look at me, please.",
     "a": "بص عليّ لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "good job",
    "ar": "شغل كويس",
    "pron": "جود جوب",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Good job, team!",
     "a": "شغل كويس يا فريق!"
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
     "e": "Ahmed, come here, please.",
     "a": "أحمد، تعالى هنا لو سمحت."
    },
    {
     "e": "Good job!",
     "a": "شغل كويس!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Omar, track back!",
     "a": "عمر، ارجع دافع!"
    },
    {
     "e": "Well done, Ali!",
     "a": "برافو يا علي!"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "نادي 3 لاعيبة بأسمائهم وأوامر مختلفة",
    "model": "Ahmed, press! Omar, drop back! Ali, hold the line!"
   },
   {
    "type": "write",
    "prompt": "اكتب أمر لاسم لاعب",
    "model": "Ahmed, press the ball!"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «come here»؟",
    "options": [
     "برافو",
     "تعالى هنا",
     "دورك",
     "اسمعني"
    ],
    "answer": 1,
    "why": "come here = تعالى هنا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «برافو» — أنهي كلمة إنجليزية؟",
    "options": [
     "come here",
     "your turn",
     "well done",
     "listen to me"
    ],
    "answer": 2,
    "why": "برافو = well done"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Omar,",
     "track",
     "back!"
    ],
    "answer": "Omar, track back!",
    "ar": "عمر، ارجع دافع!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Ahmed, come here, please.» — إيه اللي بيطلبه؟",
    "options": [
     "عمر، ارجع دافع!",
     "برافو يا علي!",
     "شغل كويس!",
     "أحمد، تعالى هنا لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: أحمد، تعالى هنا لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «دورك» — تقول إيه في الملعب؟",
    "options": [
     "your turn",
     "come here",
     "well done",
     "listen to me"
    ],
    "answer": 0,
    "why": "دورك = your turn"
   }
  ],
  "quiz": [
   {
    "q": "الاسم بيجي فين؟",
    "options": [
     "أول الجملة",
     "آخر الجملة",
     "مش مهم"
    ],
    "answer": 0,
    "why": "الاسم الأول بيجذب الانتباه."
   },
   {
    "q": "well done معناها؟",
    "options": [
     "استنى",
     "برافو",
     "غلط"
    ],
    "answer": 1,
    "why": "well done = أحسنت."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "come here",
     "back": "تعالى هنا"
    },
    {
     "front": "well done",
     "back": "برافو"
    },
    {
     "front": "your turn",
     "back": "دورك"
    },
    {
     "front": "listen to me",
     "back": "اسمعني"
    },
    {
     "front": "look at me",
     "back": "بص عليّ"
    },
    {
     "front": "good job",
     "back": "شغل كويس"
    }
   ],
   "prev": [
    "U1-2-L05"
   ]
  },
  "simpler": {
   "intro": "اسم + أمر.",
   "bullets": [
    "Ahmed, press!"
   ],
   "examples": [
    {
     "e": "Omar, pass!",
     "a": "عمر، مرّر!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Good job, boys!",
    "a": "شغل كويس يا ولاد!"
   }
  ]
 },
 "U1-2-L07": {
  "id": "U1-2-L07",
  "titleEn": "First goalkeeper commands",
  "goal": "تعطي أوامر لحارس المرمى وتفهم احتياجه.",
  "minutes": 20,
  "explain": [
   "الحارس له أوامر خاصة: come out (اطلع), stay (خليك), catch (امسك), clear (شيل).",
   "الحارس بيشوف الملعب كله — فبيتكلم أكتر من أي لاعب.",
   "أوامر الحارس قصيرة جدًا: «Keeper, come!» «Stay!»"
  ],
  "words": [
   {
    "en": "goalkeeper",
    "ar": "حارس مرمى",
    "pron": "جولكيپر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The goalkeeper is ready.",
     "a": "الحارس جاهز"
    },
    "pitch": ""
   },
   {
    "en": "come out",
    "ar": "اطلع",
    "pron": "كَم آوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Come out, keeper!",
     "a": "اطلع يا حارس!"
    },
    "pitch": ""
   },
   {
    "en": "stay",
    "ar": "خليك",
    "pron": "ستيه",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Stay on your line.",
     "a": "خليك على خطك"
    },
    "pitch": ""
   },
   {
    "en": "catch",
    "ar": "امسك",
    "pron": "كاتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Catch the ball!",
     "a": "امسك الكورة!"
    },
    "pitch": ""
   },
   {
    "en": "throw",
    "ar": "ارمِ",
    "pron": "ثرو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Throw it long.",
     "a": "ارميها بعيد"
    },
    "pitch": ""
   },
   {
    "en": "punch",
    "ar": "ابعد بيدك",
    "pron": "پَنش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Punch it away!",
     "a": "ابعدها بيدك!"
    },
    "pitch": ""
   },
   {
    "en": "safe hands",
    "ar": "إيدين أمينة",
    "pron": "سيف هاندز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Safe hands, keeper.",
     "a": "إيدين أمينة يا حارس"
    },
    "pitch": ""
   },
   {
    "en": "quick restart",
    "ar": "بداية سريعة",
    "pron": "كويك ريستارت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Quick restart!",
     "a": "ابدأ بسرعة!"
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
     "e": "Catch this, please.",
     "a": "امسك ده لو سمحت."
    },
    {
     "e": "Throw it to me.",
     "a": "ارميها لي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Come out, keeper!",
     "a": "اطلع يا حارس!"
    },
    {
     "e": "Quick restart!",
     "a": "ابدأ بسرعة!"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 4 أوامر للحارس",
    "model": "Come out! Stay! Catch! Throw it long!"
   },
   {
    "type": "write",
    "prompt": "اكتب «خليك على خطك»",
    "model": "Stay on your line."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «goalkeeper»؟",
    "options": [
     "اطلع",
     "حارس مرمى",
     "خليك",
     "امسك"
    ],
    "answer": 1,
    "why": "goalkeeper = حارس مرمى"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «اطلع» — أنهي كلمة إنجليزية؟",
    "options": [
     "goalkeeper",
     "stay",
     "come out",
     "catch"
    ],
    "answer": 2,
    "why": "اطلع = come out"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Come",
     "out,",
     "keeper!"
    ],
    "answer": "Come out, keeper!",
    "ar": "اطلع يا حارس!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Catch this, please.» — إيه اللي بيطلبه؟",
    "options": [
     "اطلع يا حارس!",
     "ابدأ بسرعة!",
     "ارميها لي.",
     "امسك ده لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: امسك ده لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خليك» — تقول إيه في الملعب؟",
    "options": [
     "stay",
     "goalkeeper",
     "come out",
     "catch"
    ],
    "answer": 0,
    "why": "خليك = stay"
   }
  ],
  "quiz": [
   {
    "q": "come out معناها للحارس؟",
    "options": [
     "ارجع",
     "اقف",
     "اطلع من المرمى"
    ],
    "answer": 2,
    "why": "come out = يطلع للمهاجم."
   },
   {
    "q": "safe hands معناها؟",
    "options": [
     "إيدين أمينة",
     "مرمى كبير",
     "قفاز"
    ],
    "answer": 0,
    "why": "مدح للحارس."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "goalkeeper",
     "back": "حارس مرمى"
    },
    {
     "front": "come out",
     "back": "اطلع"
    },
    {
     "front": "stay",
     "back": "خليك"
    },
    {
     "front": "catch",
     "back": "امسك"
    },
    {
     "front": "throw",
     "back": "ارمِ"
    },
    {
     "front": "punch",
     "back": "ابعد بيدك"
    },
    {
     "front": "safe hands",
     "back": "إيدين أمينة"
    },
    {
     "front": "quick restart",
     "back": "بداية سريعة"
    }
   ],
   "prev": [
    "U1-2-L06"
   ]
  },
  "simpler": {
   "intro": "3 أوامر: come out, stay, catch.",
   "bullets": [
    "اطلع · خليك · امسك"
   ],
   "examples": [
    {
     "e": "Stay!",
     "a": "خليك!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Catch it with two hands.",
    "a": "امسكها بإيديك الاتنين."
   }
  ]
 },
 "U1-2-L08": {
  "id": "U1-2-L08",
  "titleEn": "Daily life: transport",
  "goal": "تتكلم عن المواصلات وتفهم الاتجاهات الأساسية.",
  "minutes": 20,
  "explain": [
   "المواصلات: bus, car, taxi, metro, train, walk.",
   "أسئلة مهمة: How do I get to…? / Is it far?",
   "في مصر بتقول «مشوار» — بالإنجليزي trip أو journey."
  ],
  "words": [
   {
    "en": "bus",
    "ar": "أتوبيس",
    "pron": "بَس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I take the bus.",
     "a": "بركب الأتوبيس"
    },
    "pitch": ""
   },
   {
    "en": "car",
    "ar": "عربية",
    "pron": "كار",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My car is old.",
     "a": "عربيتي قديمة"
    },
    "pitch": ""
   },
   {
    "en": "taxi",
    "ar": "تاكسي",
    "pron": "تاكسي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Take a taxi.",
     "a": "خد تاكسي"
    },
    "pitch": ""
   },
   {
    "en": "metro",
    "ar": "مترو",
    "pron": "ميترو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The metro is fast.",
     "a": "المترو سريع"
    },
    "pitch": ""
   },
   {
    "en": "train",
    "ar": "قطر (اسم) / يتدرّب (فعل)",
    "pron": "ترين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The train is late.",
     "a": "القطر متأخر"
    },
    "pitch": ""
   },
   {
    "en": "walk",
    "ar": "يمشي",
    "pron": "ووك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I walk to the pitch.",
     "a": "بروح الملعب مشي"
    },
    "pitch": ""
   },
   {
    "en": "trip",
    "ar": "مشوار",
    "pron": "تريپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It is a short trip.",
     "a": "ده مشوار قصير"
    },
    "pitch": ""
   },
   {
    "en": "station",
    "ar": "محطة",
    "pron": "ستيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the station?",
     "a": "فين المحطة؟"
    },
    "pitch": ""
   },
   {
    "en": "ticket",
    "ar": "تذكرة",
    "pron": "تيكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One ticket, please.",
     "a": "تذكرة لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "time",
    "ar": "وقت",
    "pron": "تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "What time is the bus?",
     "a": "الأتوبيس الساعة كام؟"
    },
    "pitch": ""
   },
   {
    "en": "late",
    "ar": "متأخر",
    "pron": "ليت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I am late.",
     "a": "أنا متأخر"
    },
    "pitch": ""
   },
   {
    "en": "early",
    "ar": "بدري",
    "pron": "إيرلي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I am early.",
     "a": "أنا بدري"
    },
    "pitch": ""
   },
   {
    "en": "how do I get to",
    "ar": "أوصل إزاي لـ",
    "pron": "هاو دو آي جيت تو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "How do I get to the pitch?",
     "a": "أوصل للملعب إزاي؟"
    },
    "pitch": ""
   },
   {
    "en": "far",
    "ar": "بعيد",
    "pron": "فار",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Is it far?",
     "a": "هو بعيد؟"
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
     "e": "How do I get to the station?",
     "a": "أوصل للمحطة إزاي؟"
    },
    {
     "e": "I take the metro.",
     "a": "بركب المترو."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I walk to the pitch.",
     "a": "بروح الملعب مشي."
    },
    {
     "e": "The bus is late.",
     "a": "الأتوبيس متأخر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: أوصل للأكاديمية إزاي؟",
    "model": "How do I get to the academy?"
   },
   {
    "type": "say",
    "prompt": "احكي إزاي بتروح التمرين",
    "model": "I take the bus, then I walk to the pitch."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «bus»؟",
    "options": [
     "عربية",
     "أتوبيس",
     "تاكسي",
     "مترو"
    ],
    "answer": 1,
    "why": "bus = أتوبيس"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عربية» — أنهي كلمة إنجليزية؟",
    "options": [
     "bus",
     "taxi",
     "car",
     "metro"
    ],
    "answer": 2,
    "why": "عربية = car"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "to",
     "the",
     "walk",
     "pitch."
    ],
    "answer": "I walk to the pitch.",
    "ar": "بروح الملعب مشي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «How do I get to the station?» — إيه اللي بيطلبه؟",
    "options": [
     "بروح الملعب مشي.",
     "الأتوبيس متأخر.",
     "بركب المترو.",
     "أوصل للمحطة إزاي؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: أوصل للمحطة إزاي؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تاكسي» — تقول إيه في الملعب؟",
    "options": [
     "taxi",
     "bus",
     "car",
     "metro"
    ],
    "answer": 0,
    "why": "تاكسي = taxi"
   }
  ],
  "quiz": [
   {
    "q": "«أوصل إزاي؟» =؟",
    "options": [
     "What time?",
     "How do I get to…?",
     "Where do I go?"
    ],
    "answer": 1,
    "why": "How do I get to = أوصل إزاي."
   },
   {
    "q": "late معناها؟",
    "options": [
     "بدري",
     "سريع",
     "متأخر"
    ],
    "answer": 2,
    "why": "late = متأخر."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "bus",
     "back": "أتوبيس"
    },
    {
     "front": "car",
     "back": "عربية"
    },
    {
     "front": "taxi",
     "back": "تاكسي"
    },
    {
     "front": "metro",
     "back": "مترو"
    },
    {
     "front": "train",
     "back": "قطر (اسم) / يتدرّب (فعل)"
    },
    {
     "front": "walk",
     "back": "يمشي"
    },
    {
     "front": "trip",
     "back": "مشوار"
    },
    {
     "front": "station",
     "back": "محطة"
    }
   ],
   "prev": [
    "U1-2-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: bus, car, walk.",
   "bullets": [
    "أتوبيس · عربية · مشي"
   ],
   "examples": [
    {
     "e": "I take the bus.",
     "a": "بركب الأتوبيس."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Is it far?",
    "a": "هو بعيد؟"
   }
  ]
 },
 "U1-2-L09": {
  "id": "U1-2-L09",
  "titleEn": "Recording myself giving commands",
  "goal": "تسجّل نفسك وإنت بتدي أوامر، وتسمع نفسك زي ما اللاعيبة بيسمعوك.",
  "minutes": 20,
  "explain": [
   "أفضل تدريب للنطق: سجّل نفسك 30 ثانية، واسمعه.",
   "هتلاحظ حاجتين: السرعة، والحركة اللي بتضيفها بين الساكنين.",
   "التطبيق مش بيسجّل صوت (مفيش تسجيل في النسخة دي)، بس تقدر تستخدم مسجّل التليفون.",
   "كل مرة تسجل، قارن بنفسك مش بحد تاني."
  ],
  "words": [
   {
    "en": "record",
    "ar": "يسجّل",
    "pron": "ريكورد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Record your voice.",
     "a": "سجّل صوتك"
    },
    "pitch": ""
   },
   {
    "en": "voice",
    "ar": "صوت",
    "pron": "ڤويس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Your voice is clear.",
     "a": "صوتك واضح"
    },
    "pitch": ""
   },
   {
    "en": "listen",
    "ar": "يسمع",
    "pron": "ليسن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Listen to yourself.",
     "a": "اسمع نفسك"
    },
    "pitch": ""
   },
   {
    "en": "again",
    "ar": "تاني",
    "pron": "أجين",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Try again.",
     "a": "حاول تاني"
    },
    "pitch": ""
   },
   {
    "en": "better",
    "ar": "أحسن",
    "pron": "بيتر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Better this time.",
     "a": "أحسن المرة دي"
    },
    "pitch": ""
   },
   {
    "en": "practice",
    "ar": "تدريب",
    "pron": "پراكتیس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Practice at home.",
     "a": "اتدرب في البيت"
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
     "e": "Listen to yourself.",
     "a": "اسمع نفسك."
    },
    {
     "e": "Try again, please.",
     "a": "حاول تاني لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Record your commands.",
     "a": "سجّل أوامرك."
    },
    {
     "e": "Better this time!",
     "a": "أحسن المرة دي!"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "سجّل 30 ثانية: 10 أوامر بصوت واضح",
    "model": "Pass! Shoot! Press! Drop back! Hold the line! Cover! Mark! Track back! Stay compact! Win the duel!"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 حاجات لاحظتها في تسجيلك",
    "model": "I speak too fast. I add a vowel between consonants. My voice is clear."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «record»؟",
    "options": [
     "صوت",
     "يسجّل",
     "يسمع",
     "تاني"
    ],
    "answer": 1,
    "why": "record = يسجّل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «صوت» — أنهي كلمة إنجليزية؟",
    "options": [
     "record",
     "listen",
     "voice",
     "again"
    ],
    "answer": 2,
    "why": "صوت = voice"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "your",
     "Record",
     "commands."
    ],
    "answer": "Record your commands.",
    "ar": "سجّل أوامرك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Listen to yourself.» — إيه اللي بيطلبه؟",
    "options": [
     "سجّل أوامرك.",
     "أحسن المرة دي!",
     "حاول تاني لو سمحت.",
     "اسمع نفسك."
    ],
    "answer": 3,
    "why": "الجملة معناها: اسمع نفسك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يسمع» — تقول إيه في الملعب؟",
    "options": [
     "listen",
     "record",
     "voice",
     "again"
    ],
    "answer": 0,
    "why": "يسمع = listen"
   }
  ],
  "quiz": [
   {
    "q": "أهم حاجة في التسجيل؟",
    "options": [
     "تسمع نفسك وتقارن بنفسك",
     "تقارن بأجنبي",
     "متسمعش"
    ],
    "answer": 0,
    "why": "المقارنة بنفسك هي اللي بتحسّن."
   },
   {
    "q": "التطبيق بيسجّل صوت؟",
    "options": [
     "أيوه بس مدفوع",
     "لأ، بس بتقدر تسجل بمسجل التليفون",
     "أيوه"
    ],
    "answer": 1,
    "why": "مفيش تسجيل في النسخة دي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "record",
     "back": "يسجّل"
    },
    {
     "front": "voice",
     "back": "صوت"
    },
    {
     "front": "listen",
     "back": "يسمع"
    },
    {
     "front": "again",
     "back": "تاني"
    },
    {
     "front": "better",
     "back": "أحسن"
    },
    {
     "front": "practice",
     "back": "تدريب"
    }
   ],
   "prev": [
    "U1-2-L08"
   ]
  },
  "simpler": {
   "intro": "سجّل 10 ثواني بس.",
   "bullets": [
    "قول 3 أوامر واسمعلهم."
   ],
   "examples": [
    {
     "e": "Pass! Shoot! Run!",
     "a": "مرّر! شوط! اجري!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Listen and repeat.",
    "a": "اسمع وكرر."
   }
  ]
 },
 "U1-2-L10": {
  "id": "U1-2-L10",
  "titleEn": "Review; commands test",
  "goal": "مراجعة وحدة الأوامر واختبار: 30 أمر + النهي + التسلسل.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت 30 أمر تكتيكي، النهي بـ Don't، التسلسل، شرح التمرين، صوت المدرب، نداء الأسماء، أوامر الحارس، والمواصلات.",
   "الاختبار هنا بيقيس فهم الأمر مش حفظه."
  ],
  "words": [
   {
    "en": "command",
    "ar": "أمر",
    "pron": "كوماند",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a command.",
     "a": "ده أمر."
    },
    "pitch": ""
   },
   {
    "en": "instruction",
    "ar": "تعليمات",
    "pron": "إنستراكشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is an instruction.",
     "a": "ده تعليمات."
    },
    "pitch": ""
   },
   {
    "en": "team talk",
    "ar": "كلام الفريق",
    "pron": "تيم توك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The coach gave a team talk.",
     "a": "المدرب عمل كلام للفريق."
    },
    "pitch": ""
   },
   {
    "en": "whistle",
    "ar": "صافرة",
    "pron": "ويسل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a whistle.",
     "a": "دي صافرة."
    },
    "pitch": ""
   },
   {
    "en": "signal",
    "ar": "إشارة",
    "pron": "سيجنال",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a signal.",
     "a": "دي إشارة."
    },
    "pitch": ""
   },
   {
    "en": "half-time",
    "ar": "بين الشوطين",
    "pron": "هاف تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a half-time.",
     "a": "ده بين الشوطين."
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
     "e": "Clear instructions, please.",
     "a": "تعليمات واضحة لو سمحت."
    },
    {
     "e": "One signal, one action.",
     "a": "إشارة واحدة، حركة واحدة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Half-time: two minutes.",
     "a": "بين الشوطين: دقيقتين."
    },
    {
     "e": "Listen to the whistle.",
     "a": "اسمع الصافرة."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 10 أوامر من غير ما تبص",
    "model": "Press! Cover! Mark! Drop back! Hold the line! Switch play! Overlap! Stay compact! Win the duel! Play out!"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 أوامر نهي",
    "model": "Don't stop. Don't rush. Don't dive in."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «command»؟",
    "options": [
     "تعليمات",
     "أمر",
     "كلام الفريق",
     "صافرة"
    ],
    "answer": 1,
    "why": "command = أمر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تعليمات» — أنهي كلمة إنجليزية؟",
    "options": [
     "command",
     "team talk",
     "instruction",
     "whistle"
    ],
    "answer": 2,
    "why": "تعليمات = instruction"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "two",
     "minutes.",
     "Half-time:"
    ],
    "answer": "Half-time: two minutes.",
    "ar": "بين الشوطين: دقيقتين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Clear instructions, please.» — إيه اللي بيطلبه؟",
    "options": [
     "بين الشوطين: دقيقتين.",
     "اسمع الصافرة.",
     "إشارة واحدة، حركة واحدة.",
     "تعليمات واضحة لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: تعليمات واضحة لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «كلام الفريق» — تقول إيه في الملعب؟",
    "options": [
     "team talk",
     "command",
     "instruction",
     "whistle"
    ],
    "answer": 0,
    "why": "كلام الفريق = team talk"
   }
  ],
  "quiz": [
   {
    "q": "«حافظ على الخط» =؟",
    "options": [
     "Keep the ball.",
     "Drop back.",
     "Hold the line."
    ],
    "answer": 2,
    "why": "hold the line."
   },
   {
    "q": "«متدخلش بسرعة» =؟",
    "options": [
     "Don't dive in.",
     "Dive in.",
     "Don't stop."
    ],
    "answer": 0,
    "why": "Don't + dive in."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "command",
     "back": "أمر"
    },
    {
     "front": "instruction",
     "back": "تعليمات"
    },
    {
     "front": "team talk",
     "back": "كلام الفريق"
    },
    {
     "front": "whistle",
     "back": "صافرة"
    },
    {
     "front": "signal",
     "back": "إشارة"
    },
    {
     "front": "half-time",
     "back": "بين الشوطين"
    }
   ],
   "prev": [
    "U1-2-L01",
    "U1-2-L02",
    "U1-2-L03",
    "U1-2-L04",
    "U1-2-L05",
    "U1-2-L06",
    "U1-2-L07",
    "U1-2-L08",
    "U1-2-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 5 أوامر بس.",
   "bullets": [
    "press · cover · mark · drop back · hold the line"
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
    "e": "One whistle, one action.",
    "a": "صافرة واحدة، حركة واحدة."
   }
  ]
 },
 "U1-3-L01": {
  "id": "U1-3-L01",
  "titleEn": "Telling the time",
  "goal": "تقول الوقت بالساعة: o'clock, half past, quarter past.",
  "minutes": 22,
  "explain": [
   "o'clock للساعة الكاملة: six o'clock. و half past للنص: half past six = 6:30.",
   "quarter past = وربع، quarter to = إلا ربع.",
   "في الأكاديمية الوقت مهم: «Training is at six o'clock.»"
  ],
  "words": [
   {
    "en": "o'clock",
    "ar": "الساعة كاملة (بالظبط على الساعة)",
    "pron": "أوكلوك",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "At six o'clock.",
     "a": "الساعة ستة بالظبط"
    },
    "pitch": ""
   },
   {
    "en": "half past",
    "ar": "والنص",
    "pron": "هاف پاست",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Half past six.",
     "a": "ستة والنص"
    },
    "pitch": ""
   },
   {
    "en": "quarter past",
    "ar": "وربع",
    "pron": "كوارتر پاست",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Quarter past six.",
     "a": "ستة وربع"
    },
    "pitch": ""
   },
   {
    "en": "quarter to",
    "ar": "إلا ربع",
    "pron": "كوارتر تو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Quarter to seven.",
     "a": "سبعة إلا ربع"
    },
    "pitch": ""
   },
   {
    "en": "time",
    "ar": "وقت",
    "pron": "تايم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "What time?",
     "a": "الساعة كام؟"
    },
    "pitch": ""
   },
   {
    "en": "what time",
    "ar": "الساعة كام",
    "pron": "وات تايم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "What time is training?",
     "a": "التدريب الساعة كام؟"
    },
    "pitch": ""
   },
   {
    "en": "hour",
    "ar": "ساعة (مدة)",
    "pron": "آور",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "One hour session.",
     "a": "حصة ساعة"
    },
    "pitch": ""
   },
   {
    "en": "half",
    "ar": "نص (وفي الملعب: نص الملعب / الشوط)",
    "pron": "هاف",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Half an hour.",
     "a": "نص ساعة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "قول الوقت",
   "body": "6:00 = six o'clock · 6:15 = quarter past six · 6:30 = half past six · 6:45 = quarter to seven.",
   "examples": [
    {
     "e": "Training is at six o'clock.",
     "a": "التدريب الساعة ستة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "What time is it?",
     "a": "الساعة كام؟"
    },
    {
     "e": "At half past seven.",
     "a": "الساعة سبعة والنص."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Training is at six o'clock.",
     "a": "التدريب الساعة ستة."
    },
    {
     "e": "Half an hour, then we finish.",
     "a": "نص ساعة وبعدها نخلص."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: التدريب الساعة 6:30",
    "model": "Training is at half past six."
   },
   {
    "type": "say",
    "prompt": "قول 3 أوقات",
    "model": "six o'clock, quarter past six, half past seven"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «o'clock»؟",
    "options": [
     "والنص",
     "الساعة كاملة (بالظبط على الساعة)",
     "وربع",
     "إلا ربع"
    ],
    "answer": 1,
    "why": "o'clock = الساعة كاملة (بالظبط على الساعة)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «والنص» — أنهي كلمة إنجليزية؟",
    "options": [
     "o'clock",
     "quarter past",
     "half past",
     "quarter to"
    ],
    "answer": 2,
    "why": "والنص = half past"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "at",
     "six",
     "Training",
     "o'clock."
    ],
    "answer": "Training is at six o'clock.",
    "ar": "التدريب الساعة ستة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «What time is it?» — إيه اللي بيطلبه؟",
    "options": [
     "التدريب الساعة ستة.",
     "نص ساعة وبعدها نخلص.",
     "الساعة سبعة والنص.",
     "الساعة كام؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: الساعة كام؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «وربع» — تقول إيه في الملعب؟",
    "options": [
     "quarter past",
     "o'clock",
     "half past",
     "quarter to"
    ],
    "answer": 0,
    "why": "وربع = quarter past"
   }
  ],
  "quiz": [
   {
    "q": "6:30 =؟",
    "options": [
     "quarter past six",
     "half past six",
     "six thirty past"
    ],
    "answer": 1,
    "why": "half past = والنص."
   },
   {
    "q": "6:45 =؟",
    "options": [
     "quarter past six",
     "half past six",
     "quarter to seven"
    ],
    "answer": 2,
    "why": "quarter to = إلا ربع."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "o'clock",
     "back": "الساعة كاملة (بالظبط على الساعة)"
    },
    {
     "front": "half past",
     "back": "والنص"
    },
    {
     "front": "quarter past",
     "back": "وربع"
    },
    {
     "front": "quarter to",
     "back": "إلا ربع"
    },
    {
     "front": "time",
     "back": "وقت"
    },
    {
     "front": "what time",
     "back": "الساعة كام"
    },
    {
     "front": "hour",
     "back": "ساعة (مدة)"
    },
    {
     "front": "half",
     "back": "نص (وفي الملعب: نص الملعب / الشوط)"
    }
   ],
   "prev": [
    "U1-2-L10"
   ]
  },
  "simpler": {
   "intro": "ساعتين بس: six o'clock / half past six.",
   "bullets": [
    "6:00 · 6:30"
   ],
   "examples": [
    {
     "e": "At six o'clock.",
     "a": "الساعة ستة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Quarter past seven.",
    "a": "سبعة وربع."
   }
  ]
 },
 "U1-3-L02": {
  "id": "U1-3-L02",
  "titleEn": "Duration phrases",
  "goal": "تقول مدة الحاجة: for ten minutes, for half an hour.",
  "minutes": 18,
  "explain": [
   "المدة بتتقال بـ for + الوقت: for ten minutes، for half an hour.",
   "ومن غير for لو مع فعل زي lasts: The session lasts an hour.",
   "دي أهم جملة في تخطيط الحصة."
  ],
  "words": [
   {
    "en": "for",
    "ar": "لمدة",
    "pron": "فور",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "For ten minutes.",
     "a": "لمدة عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "minutes",
    "ar": "دقايق",
    "pron": "مينتس",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Five minutes.",
     "a": "خمس دقايق"
    },
    "pitch": ""
   },
   {
    "en": "hour",
    "ar": "ساعة",
    "pron": "آور",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "One hour.",
     "a": "ساعة"
    },
    "pitch": ""
   },
   {
    "en": "last",
    "ar": "يستمر",
    "pron": "لاست",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It lasts an hour.",
     "a": "بتستمر ساعة"
    },
    "pitch": ""
   },
   {
    "en": "long",
    "ar": "طويل",
    "pron": "لونج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Not too long.",
     "a": "مش طويل أوي"
    },
    "pitch": ""
   },
   {
    "en": "short",
    "ar": "قصير",
    "pron": "شورت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "A short session.",
     "a": "حصة قصيرة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "for + المدة",
   "body": "for ten minutes · for half an hour · for two hours. والسؤال: How long?",
   "examples": [
    {
     "e": "For ten minutes.",
     "a": "لمدة عشر دقايق."
    },
    {
     "e": "How long is the session?",
     "a": "الحصة كام دقيقة؟"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Wait for five minutes.",
     "a": "استنى خمس دقايق."
    },
    {
     "e": "I study for one hour.",
     "a": "بذاكر لمدة ساعة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Warm-up for ten minutes.",
     "a": "إحماء لمدة عشر دقايق."
    },
    {
     "e": "How long is the drill?",
     "a": "التمرين كام دقيقة؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: إحماء لمدة عشر دقايق",
    "model": "Warm-up for ten minutes."
   },
   {
    "type": "say",
    "prompt": "قول مدة 3 أجزاء من الحصة",
    "model": "Warm-up for ten minutes. Main part for half an hour. Cool-down for five minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «for»؟",
    "options": [
     "دقايق",
     "لمدة",
     "ساعة",
     "يستمر"
    ],
    "answer": 1,
    "why": "for = لمدة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «دقايق» — أنهي كلمة إنجليزية؟",
    "options": [
     "for",
     "hour",
     "minutes",
     "last"
    ],
    "answer": 2,
    "why": "دقايق = minutes"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "for",
     "ten",
     "Warm-up",
     "minutes."
    ],
    "answer": "Warm-up for ten minutes.",
    "ar": "إحماء لمدة عشر دقايق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Wait for five minutes.» — إيه اللي بيطلبه؟",
    "options": [
     "إحماء لمدة عشر دقايق.",
     "التمرين كام دقيقة؟",
     "بذاكر لمدة ساعة.",
     "استنى خمس دقايق."
    ],
    "answer": 3,
    "why": "الجملة معناها: استنى خمس دقايق."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ساعة» — تقول إيه في الملعب؟",
    "options": [
     "hour",
     "for",
     "minutes",
     "last"
    ],
    "answer": 0,
    "why": "ساعة = hour"
   }
  ],
  "quiz": [
   {
    "q": "«لمدة عشر دقايق» =؟",
    "options": [
     "for ten minutes",
     "ten minutes for",
     "in ten minutes"
    ],
    "answer": 0,
    "why": "for + المدة."
   },
   {
    "q": "How long بتسأل عن؟",
    "options": [
     "السعر",
     "المدة",
     "المكان"
    ],
    "answer": 1,
    "why": "How long = قد إيه (مدة)."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "for",
     "back": "لمدة"
    },
    {
     "front": "minutes",
     "back": "دقايق"
    },
    {
     "front": "hour",
     "back": "ساعة"
    },
    {
     "front": "last",
     "back": "يستمر"
    },
    {
     "front": "long",
     "back": "طويل"
    },
    {
     "front": "short",
     "back": "قصير"
    }
   ],
   "prev": [
    "U1-3-L01"
   ]
  },
  "simpler": {
   "intro": "for + رقم + minutes.",
   "bullets": [
    "for five minutes"
   ],
   "examples": [
    {
     "e": "For five minutes.",
     "a": "لمدة خمس دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The session lasts one hour.",
    "a": "الحصة ساعة."
   }
  ]
 },
 "U1-3-L03": {
  "id": "U1-3-L03",
  "titleEn": "Session parts",
  "goal": "تسمّي أجزاء الحصة وترتّبها: warm-up, main part, cool-down.",
  "minutes": 20,
  "explain": [
   "كل حصة 3 أجزاء: warm-up (إحماء) → main part (الجزء الأساسي) → cool-down (تهدئة).",
   "الترتيب مش اختياري — ده اللي بيحمي اللاعب من الإصابة.",
   "لما تخطط حصة، ابدأ بالأجزاء دي وبعدها حط التمارين."
  ],
  "words": [
   {
    "en": "warm-up",
    "ar": "إحماء",
    "pron": "وورم أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Warm-up first.",
     "a": "الإحماء الأول"
    },
    "pitch": ""
   },
   {
    "en": "main part",
    "ar": "الجزء الأساسي",
    "pron": "مين پارت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The main part is passing.",
     "a": "الجزء الأساسي تمرير"
    },
    "pitch": ""
   },
   {
    "en": "cool-down",
    "ar": "تهدئة",
    "pron": "كول داون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Cool-down at the end.",
     "a": "التهدئة في الآخر"
    },
    "pitch": ""
   },
   {
    "en": "stretching",
    "ar": "إطالة",
    "pron": "ستريتشينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Stretching after training.",
     "a": "إطالة بعد التدريب"
    },
    "pitch": ""
   },
   {
    "en": "drill",
    "ar": "تمرين",
    "pron": "دريل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One drill, ten minutes.",
     "a": "تمرين واحد، عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "game",
    "ar": "لعبة/مباراة",
    "pron": "جيم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A small game at the end.",
     "a": "لعبة صغيرة في الآخر"
    },
    "pitch": ""
   },
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Plan the session.",
     "a": "خطّط الحصة"
    },
    "pitch": ""
   },
   {
    "en": "start",
    "ar": "بداية",
    "pron": "ستارت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Start with the warm-up.",
     "a": "ابدأ بالإحماء"
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "نهاية",
    "pron": "فينش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Finish with a game.",
     "a": "اخلص بلعبة"
    },
    "pitch": ""
   },
   {
    "en": "break",
    "ar": "راحة",
    "pron": "بريك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A short break.",
     "a": "راحة قصيرة"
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
     "e": "Start with the easy part.",
     "a": "ابدأ بالجزء السهل."
    },
    {
     "e": "Finish early today.",
     "a": "اخلص بدري النهاردة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Warm-up first, then the main part.",
     "a": "الإحماء الأول، وبعدها الجزء الأساسي."
    },
    {
     "e": "Finish with a small game.",
     "a": "اخلص بلعبة صغيرة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة حصة في 3 أجزاء",
    "model": "Warm-up for ten minutes. Main part for thirty minutes. Cool-down for five minutes."
   },
   {
    "type": "say",
    "prompt": "اشرح ترتيب الحصة",
    "model": "First the warm-up, then the main part, finally the cool-down."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «warm-up»؟",
    "options": [
     "الجزء الأساسي",
     "إحماء",
     "تهدئة",
     "إطالة"
    ],
    "answer": 1,
    "why": "warm-up = إحماء"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الجزء الأساسي» — أنهي كلمة إنجليزية؟",
    "options": [
     "warm-up",
     "cool-down",
     "main part",
     "stretching"
    ],
    "answer": 2,
    "why": "الجزء الأساسي = main part"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "then",
     "main",
     "part.",
     "first,",
     "Warm-up"
    ],
    "answer": "Warm-up first, then the main part.",
    "ar": "الإحماء الأول، وبعدها الجزء الأساسي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Start with the easy part.» — إيه اللي بيطلبه؟",
    "options": [
     "الإحماء الأول، وبعدها الجزء الأساسي.",
     "اخلص بلعبة صغيرة.",
     "اخلص بدري النهاردة.",
     "ابدأ بالجزء السهل."
    ],
    "answer": 3,
    "why": "الجملة معناها: ابدأ بالجزء السهل."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تهدئة» — تقول إيه في الملعب؟",
    "options": [
     "cool-down",
     "warm-up",
     "main part",
     "stretching"
    ],
    "answer": 0,
    "why": "تهدئة = cool-down"
   }
  ],
  "quiz": [
   {
    "q": "ترتيب الحصة الصح:",
    "options": [
     "main → warm-up → cool-down",
     "cool-down → main",
     "warm-up → main → cool-down"
    ],
    "answer": 2,
    "why": "الإحماء الأول دايمًا."
   },
   {
    "q": "cool-down معناها؟",
    "options": [
     "تهدئة",
     "إحماء",
     "تمرين"
    ],
    "answer": 0,
    "why": "cool-down = تهدئة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "warm-up",
     "back": "إحماء"
    },
    {
     "front": "main part",
     "back": "الجزء الأساسي"
    },
    {
     "front": "cool-down",
     "back": "تهدئة"
    },
    {
     "front": "stretching",
     "back": "إطالة"
    },
    {
     "front": "drill",
     "back": "تمرين"
    },
    {
     "front": "game",
     "back": "لعبة/مباراة"
    },
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "start",
     "back": "بداية"
    }
   ],
   "prev": [
    "U1-3-L02"
   ]
  },
  "simpler": {
   "intro": "3 أجزاء: warm-up / main / cool-down.",
   "bullets": [
    "إحماء · أساسي · تهدئة"
   ],
   "examples": [
    {
     "e": "Warm-up first.",
     "a": "الإحماء الأول."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Finish with stretching.",
    "a": "اخلص بإطالة."
   }
  ]
 },
 "U1-3-L04": {
  "id": "U1-3-L04",
  "titleEn": "Days and weekly schedule",
  "goal": "تتكلم عن أيام الأسبوع وجدولك الأسبوعي.",
  "minutes": 20,
  "explain": [
   "أيام الأسبوع: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
   "في الإنجليزي الأسبوع بيبدأ Sunday (في الثقافة الأمريكية) — وده بيفرق في الجداول.",
   "on + اليوم: on Monday، و every + اليوم: every Tuesday."
  ],
  "words": [
   {
    "en": "Sunday",
    "ar": "الأحد",
    "pron": "سندي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Today is Sunday.",
     "a": "النهاردة الأحد"
    },
    "pitch": ""
   },
   {
    "en": "Monday",
    "ar": "الاتنين",
    "pron": "مندي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Training is on Monday.",
     "a": "التدريب يوم الاتنين"
    },
    "pitch": ""
   },
   {
    "en": "Tuesday",
    "ar": "التلات",
    "pron": "تيوزدي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We play on Tuesday.",
     "a": "بنلعب يوم التلات"
    },
    "pitch": ""
   },
   {
    "en": "Wednesday",
    "ar": "الأربع",
    "pron": "وينزدي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Wednesday is a rest day.",
     "a": "الأربع يوم راحة"
    },
    "pitch": ""
   },
   {
    "en": "Thursday",
    "ar": "الخميس",
    "pron": "ثيرزدي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We train on Thursday.",
     "a": "بنتدرب يوم الخميس"
    },
    "pitch": ""
   },
   {
    "en": "Friday",
    "ar": "الجمعة",
    "pron": "فرايدي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The match is on Friday.",
     "a": "المباراة يوم الجمعة"
    },
    "pitch": ""
   },
   {
    "en": "Saturday",
    "ar": "السبت",
    "pron": "ساتردي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Saturday is busy.",
     "a": "السبت مشغول"
    },
    "pitch": ""
   },
   {
    "en": "week",
    "ar": "أسبوع",
    "pron": "ويك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This week is busy.",
     "a": "الأسبوع ده مشغول"
    },
    "pitch": ""
   },
   {
    "en": "today",
    "ar": "النهاردة",
    "pron": "تودي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Today is Monday.",
     "a": "النهاردة الاتنين"
    },
    "pitch": ""
   },
   {
    "en": "tomorrow",
    "ar": "بكرة",
    "pron": "تومورو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Tomorrow is a rest day.",
     "a": "بكرة يوم راحة"
    },
    "pitch": ""
   },
   {
    "en": "every",
    "ar": "كل",
    "pron": "إڤري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I train every day.",
     "a": "بتدرب كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "schedule",
    "ar": "جدول",
    "pron": "سكيدجول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The schedule is on the wall.",
     "a": "الجدول على الحيطة"
    },
    "pitch": ""
   },
   {
    "en": "training day",
    "ar": "يوم تدريب",
    "pron": "ترينينج داي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Tuesday is a training day.",
     "a": "التلات يوم تدريب"
    },
    "pitch": ""
   },
   {
    "en": "rest day",
    "ar": "يوم راحة",
    "pron": "رست داي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sunday is a rest day.",
     "a": "الأحد يوم راحة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "on + اليوم",
   "body": "on Monday · on Tuesday · every Wednesday. والسؤال: When is training?",
   "examples": [
    {
     "e": "Training is on Tuesday.",
     "a": "التدريب يوم التلات."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "See you on Friday.",
     "a": "أشوفك يوم الجمعة."
    },
    {
     "e": "I work every day.",
     "a": "بشتغل كل يوم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Training is on Tuesday and Thursday.",
     "a": "التدريب يوم التلات والخميس."
    },
    {
     "e": "Sunday is a rest day.",
     "a": "الأحد يوم راحة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب جدولك: تدريب يومين وراحة يوم",
    "model": "Training is on Tuesday and Thursday. Sunday is a rest day."
   },
   {
    "type": "say",
    "prompt": "قول أيام الأسبوع بالترتيب",
    "model": "Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «Sunday»؟",
    "options": [
     "الاتنين",
     "الأحد",
     "التلات",
     "الأربع"
    ],
    "answer": 1,
    "why": "Sunday = الأحد"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الاتنين» — أنهي كلمة إنجليزية؟",
    "options": [
     "Sunday",
     "Tuesday",
     "Monday",
     "Wednesday"
    ],
    "answer": 2,
    "why": "الاتنين = Monday"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "on",
     "and",
     "Tuesday",
     "Training",
     "Thursday."
    ],
    "answer": "Training is on Tuesday and Thursday.",
    "ar": "التدريب يوم التلات والخميس."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «See you on Friday.» — إيه اللي بيطلبه؟",
    "options": [
     "التدريب يوم التلات والخميس.",
     "الأحد يوم راحة.",
     "بشتغل كل يوم.",
     "أشوفك يوم الجمعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: أشوفك يوم الجمعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «التلات» — تقول إيه في الملعب؟",
    "options": [
     "Tuesday",
     "Sunday",
     "Monday",
     "Wednesday"
    ],
    "answer": 0,
    "why": "التلات = Tuesday"
   }
  ],
  "quiz": [
   {
    "q": "«التدريب يوم التلات» =؟",
    "options": [
     "Training Tuesday is.",
     "Training is on Tuesday.",
     "Training is in Tuesday."
    ],
    "answer": 1,
    "why": "on + اليوم."
   },
   {
    "q": "tomorrow معناها؟",
    "options": [
     "النهاردة",
     "أمس",
     "بكرة"
    ],
    "answer": 2,
    "why": "tomorrow = بكرة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "Sunday",
     "back": "الأحد"
    },
    {
     "front": "Monday",
     "back": "الاتنين"
    },
    {
     "front": "Tuesday",
     "back": "التلات"
    },
    {
     "front": "Wednesday",
     "back": "الأربع"
    },
    {
     "front": "Thursday",
     "back": "الخميس"
    },
    {
     "front": "Friday",
     "back": "الجمعة"
    },
    {
     "front": "Saturday",
     "back": "السبت"
    },
    {
     "front": "week",
     "back": "أسبوع"
    }
   ],
   "prev": [
    "U1-3-L03"
   ]
  },
  "simpler": {
   "intro": "3 أيام: Monday, Tuesday, Friday.",
   "bullets": [
    "الاتنين · التلات · الجمعة"
   ],
   "examples": [
    {
     "e": "On Monday.",
     "a": "يوم الاتنين."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Every Thursday.",
    "a": "كل خميس."
   }
  ]
 },
 "U1-3-L05": {
  "id": "U1-3-L05",
  "titleEn": "Present simple",
  "goal": "تحكي عن شغلك اليومي بالحاضر البسيط.",
  "minutes": 22,
  "explain": [
   "الحاضر البسيط للروتين: I coach, we train, they play.",
   "مع he/she/it الفعل بياخد s: he coaches, she trains.",
   "النفي: I don't coach on Sunday. والسؤال: Do you coach every day?"
  ],
  "words": [
   {
    "en": "coach",
    "ar": "يدرّب",
    "pron": "كوتش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I coach young players.",
     "a": "بدرّب لاعبين صغيرين"
    },
    "pitch": ""
   },
   {
    "en": "train",
    "ar": "يتدرب",
    "pron": "ترين",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع"
    },
    "pitch": ""
   },
   {
    "en": "play",
    "ar": "يلعب",
    "pron": "پلاي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They play on Saturday.",
     "a": "بيلعبوا يوم السبت"
    },
    "pitch": ""
   },
   {
    "en": "work",
    "ar": "يشتغل",
    "pron": "وورك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I work at the academy.",
     "a": "بشتغل في الأكاديمية"
    },
    "pitch": ""
   },
   {
    "en": "teach",
    "ar": "يعلّم",
    "pron": "تيش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I teach passing.",
     "a": "بعلّم التمرير"
    },
    "pitch": ""
   },
   {
    "en": "watch",
    "ar": "يتفرج",
    "pron": "واتش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We watch the video.",
     "a": "بتفرج على الفيديو"
    },
    "pitch": ""
   },
   {
    "en": "usually",
    "ar": "عادة",
    "pron": "يوجوالي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I usually arrive early.",
     "a": "عادة بوصل بدري"
    },
    "pitch": ""
   },
   {
    "en": "twice",
    "ar": "مرتين",
    "pron": "توايس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Twice a week.",
     "a": "مرتين في الأسبوع"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الحاضر البسيط",
   "body": "I/we/they + فعل · he/she/it + فعل + s. النفي: don't/doesn't + فعل.",
   "examples": [
    {
     "e": "I coach. He coaches.",
     "a": "أنا بدرّب. هو بيدرّب."
    },
    {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I work every day.",
     "a": "بشتغل كل يوم."
    },
    {
     "e": "She teaches English.",
     "a": "هي بتعلّم إنجليزي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع."
    },
    {
     "e": "He coaches the under-12 team.",
     "a": "هو بيدرّب فريق تحت 12."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن روتينك",
    "model": "I coach young players. We train twice a week. I usually arrive early."
   },
   {
    "type": "say",
    "prompt": "احكي عن يومك في الأكاديمية",
    "model": "I arrive at five. We train for one hour. I watch the video after."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «coach»؟",
    "options": [
     "يتدرب",
     "يدرّب",
     "يلعب",
     "يشتغل"
    ],
    "answer": 1,
    "why": "coach = يدرّب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يتدرب» — أنهي كلمة إنجليزية؟",
    "options": [
     "coach",
     "play",
     "train",
     "work"
    ],
    "answer": 2,
    "why": "يتدرب = train"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "We",
     "train",
     "twice",
     "week."
    ],
    "answer": "We train twice a week.",
    "ar": "بنتدرب مرتين في الأسبوع."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I work every day.» — إيه اللي بيطلبه؟",
    "options": [
     "بنتدرب مرتين في الأسبوع.",
     "هو بيدرّب فريق تحت 12.",
     "هي بتعلّم إنجليزي.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يلعب» — تقول إيه في الملعب؟",
    "options": [
     "play",
     "coach",
     "train",
     "work"
    ],
    "answer": 0,
    "why": "يلعب = play"
   }
  ],
  "quiz": [
   {
    "q": "he + coach =؟",
    "options": [
     "he coaches",
     "he coach",
     "he coaching"
    ],
    "answer": 0,
    "why": "مع he الفعل بياخد s/es."
   },
   {
    "q": "«بنتدرب مرتين في الأسبوع» =؟",
    "options": [
     "We trains twice a week.",
     "We train twice a week.",
     "We training twice a week."
    ],
    "answer": 1,
    "why": "we + فعل مجرد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "coach",
     "back": "يدرّب"
    },
    {
     "front": "train",
     "back": "يتدرب"
    },
    {
     "front": "play",
     "back": "يلعب"
    },
    {
     "front": "work",
     "back": "يشتغل"
    },
    {
     "front": "teach",
     "back": "يعلّم"
    },
    {
     "front": "watch",
     "back": "يتفرج"
    },
    {
     "front": "usually",
     "back": "عادة"
    },
    {
     "front": "twice",
     "back": "مرتين"
    }
   ],
   "prev": [
    "U1-3-L04"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: I coach.",
   "bullets": [
    "I coach · he coaches"
   ],
   "examples": [
    {
     "e": "I coach every day.",
     "a": "بدرّب كل يوم."
    }
   ]
  },
  "altExamples": [
   {
    "e": "They play on Saturday.",
    "a": "بيلعبوا السبت."
   }
  ]
 },
 "U1-3-L06": {
  "id": "U1-3-L06",
  "titleEn": "Adverbs of frequency",
  "goal": "تقول بتعمل الحاجة قد إيه: always, usually, sometimes, never.",
  "minutes": 20,
  "explain": [
   "الظروف دي بتيجي قبل الفعل الأساسي: I always arrive early. وبعد be: He is always late.",
   "الترتيب من الأكتر للأقل: always → usually → sometimes → never.",
   "دي اللي بتخلي كلامك عن الروتين دقيق."
  ],
  "words": [
   {
    "en": "always",
    "ar": "دايمًا",
    "pron": "ألويز",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I always arrive early.",
     "a": "دايمًا بوصل بدري"
    },
    "pitch": ""
   },
   {
    "en": "usually",
    "ar": "عادة",
    "pron": "يوجوالي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I usually plan on Sunday.",
     "a": "عادة بخطّط يوم الأحد"
    },
    "pitch": ""
   },
   {
    "en": "sometimes",
    "ar": "أحيانًا",
    "pron": "سَمتايمز",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Sometimes we train late.",
     "a": "أحيانًا بنتدرب متأخر"
    },
    "pitch": ""
   },
   {
    "en": "never",
    "ar": "أبدًا",
    "pron": "نيڤر",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I never cancel training.",
     "a": "عمري ما ألغي تدريب"
    },
    "pitch": ""
   },
   {
    "en": "often",
    "ar": "كتير",
    "pron": "أوفن",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We often watch video.",
     "a": "كتير بتفرج على فيديو"
    },
    "pitch": ""
   },
   {
    "en": "late",
    "ar": "متأخر",
    "pron": "ليت",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "He is always late.",
     "a": "هو دايمًا متأخر"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "مكان الظرف",
   "body": "قبل الفعل: I always arrive early. بعد be: He is always late.",
   "examples": [
    {
     "e": "I usually plan on Sunday.",
     "a": "عادة بخطّط يوم الأحد."
    },
    {
     "e": "They are never late.",
     "a": "هم عمرو ما بيتأخروا."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I always drink coffee.",
     "a": "دايمًا بشرب قهوة."
    },
    {
     "e": "I never eat late.",
     "a": "عمري ما باكل متأخر."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I always start with a warm-up.",
     "a": "دايمًا ببدأ بإحماء."
    },
    {
     "e": "We sometimes play small games.",
     "a": "أحيانًا بنلعب ألعاب صغيرة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن روتينك بالظروف دي",
    "model": "I always arrive early. I usually plan on Sunday. I never cancel training."
   },
   {
    "type": "say",
    "prompt": "احكي روتينك الأسبوعي",
    "model": "I usually train on Tuesday. I sometimes watch video. I never train on Friday."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «always»؟",
    "options": [
     "عادة",
     "دايمًا",
     "أحيانًا",
     "أبدًا"
    ],
    "answer": 1,
    "why": "always = دايمًا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عادة» — أنهي كلمة إنجليزية؟",
    "options": [
     "always",
     "sometimes",
     "usually",
     "never"
    ],
    "answer": 2,
    "why": "عادة = usually"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "a",
     "with",
     "start",
     "always",
     "warm-up."
    ],
    "answer": "I always start with a warm-up.",
    "ar": "دايمًا ببدأ بإحماء."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I always drink coffee.» — إيه اللي بيطلبه؟",
    "options": [
     "دايمًا ببدأ بإحماء.",
     "أحيانًا بنلعب ألعاب صغيرة.",
     "عمري ما باكل متأخر.",
     "دايمًا بشرب قهوة."
    ],
    "answer": 3,
    "why": "الجملة معناها: دايمًا بشرب قهوة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أحيانًا» — تقول إيه في الملعب؟",
    "options": [
     "sometimes",
     "always",
     "usually",
     "never"
    ],
    "answer": 0,
    "why": "أحيانًا = sometimes"
   }
  ],
  "quiz": [
   {
    "q": "مكان الظرف الصح:",
    "options": [
     "I arrive always early.",
     "Always I arrive early.",
     "I always arrive early."
    ],
    "answer": 2,
    "why": "قبل الفعل الأساسي."
   },
   {
    "q": "never معناها؟",
    "options": [
     "أبدًا",
     "دايمًا",
     "أحيانًا"
    ],
    "answer": 0,
    "why": "never = أبدًا."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "always",
     "back": "دايمًا"
    },
    {
     "front": "usually",
     "back": "عادة"
    },
    {
     "front": "sometimes",
     "back": "أحيانًا"
    },
    {
     "front": "never",
     "back": "أبدًا"
    },
    {
     "front": "often",
     "back": "كتير"
    },
    {
     "front": "late",
     "back": "متأخر"
    }
   ],
   "prev": [
    "U1-3-L05"
   ]
  },
  "simpler": {
   "intro": "ظرفين: always / never.",
   "bullets": [
    "I always arrive early.",
    "I never cancel."
   ],
   "examples": [
    {
     "e": "I always arrive early.",
     "a": "دايمًا بوصل بدري."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Sometimes we train late.",
    "a": "أحيانًا بنتدرب متأخر."
   }
  ]
 },
 "U1-3-L07": {
  "id": "U1-3-L07",
  "titleEn": "Sets, reps and rest",
  "goal": "تكتب وتشرح الحمل في التمرين: sets × reps + rest.",
  "minutes": 20,
  "explain": [
   "الصيغة اللي بتتقال: three sets of ten reps, with one minute rest.",
   "sets = مجموعات، reps = تكرارات، rest = راحة.",
   "دي أهم صيغة في الإعداد البدني، وبتتكتب في خطة الحصة."
  ],
  "words": [
   {
    "en": "sets",
    "ar": "مجموعات",
    "pron": "سِتس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Three sets.",
     "a": "تلات مجموعات"
    },
    "pitch": ""
   },
   {
    "en": "reps",
    "ar": "تكرارات",
    "pron": "رِيپس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten reps.",
     "a": "عشر تكرارات"
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "راحة",
    "pron": "رِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One minute rest.",
     "a": "راحة دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "load",
    "ar": "حمل",
    "pron": "لود",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Low load today.",
     "a": "حمل خفيف النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "intensity",
    "ar": "شدة",
    "pron": "إنتنسِتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "High intensity.",
     "a": "شدة عالية"
    },
    "pitch": ""
   },
   {
    "en": "recovery",
    "ar": "استشفاء",
    "pron": "ريكَڤري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recovery day.",
     "a": "يوم استشفاء"
    },
    "pitch": ""
   },
   {
    "en": "set of",
    "ar": "مجموعة من",
    "pron": "سِت أوف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two sets of eight.",
     "a": "مجموعتين من تمانية"
    },
    "pitch": ""
   },
   {
    "en": "between",
    "ar": "بين",
    "pron": "بتويين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Rest between sets.",
     "a": "راحة بين المجموعات"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "sets of reps",
   "body": "3 sets of 10 reps = 3 مجموعات × 10 تكرارات. والراحة: one minute rest between sets.",
   "examples": [
    {
     "e": "Three sets of ten reps.",
     "a": "تلات مجموعات من عشر تكرارات."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Two sets, then rest.",
     "a": "مجموعتين، وبعدها راحة."
    },
    {
     "e": "I need a rest day.",
     "a": "محتاج يوم راحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Three sets of ten, one minute rest.",
     "a": "تلات مجموعات من عشرة، راحة دقيقة."
    },
    {
     "e": "Low intensity today.",
     "a": "شدة خفيفة النهاردة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب: 4 مجموعات × 8 تكرارات، راحة دقيقة",
    "model": "Four sets of eight reps, one minute rest."
   },
   {
    "type": "say",
    "prompt": "اشرح الحمل لتمرين بدني",
    "model": "Three sets of ten reps. One minute rest between sets."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «sets»؟",
    "options": [
     "تكرارات",
     "مجموعات",
     "راحة",
     "حمل"
    ],
    "answer": 1,
    "why": "sets = مجموعات"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تكرارات» — أنهي كلمة إنجليزية؟",
    "options": [
     "sets",
     "rest",
     "reps",
     "load"
    ],
    "answer": 2,
    "why": "تكرارات = reps"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "of",
     "one",
     "sets",
     "ten,",
     "Three",
     "rest.",
     "minute"
    ],
    "answer": "Three sets of ten, one minute rest.",
    "ar": "تلات مجموعات من عشرة، راحة دقيقة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Two sets, then rest.» — إيه اللي بيطلبه؟",
    "options": [
     "تلات مجموعات من عشرة، راحة دقيقة.",
     "شدة خفيفة النهاردة.",
     "محتاج يوم راحة.",
     "مجموعتين، وبعدها راحة."
    ],
    "answer": 3,
    "why": "الجملة معناها: مجموعتين، وبعدها راحة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «راحة» — تقول إيه في الملعب؟",
    "options": [
     "rest",
     "sets",
     "reps",
     "load"
    ],
    "answer": 0,
    "why": "راحة = rest"
   }
  ],
  "quiz": [
   {
    "q": "«تلات مجموعات من عشرة» =؟",
    "options": [
     "Ten sets of three.",
     "Three sets of ten reps.",
     "Three reps of ten sets."
    ],
    "answer": 1,
    "why": "sets of reps."
   },
   {
    "q": "recovery معناها؟",
    "options": [
     "شدة",
     "حمل",
     "استشفاء"
    ],
    "answer": 2,
    "why": "recovery = استشفاء."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "sets",
     "back": "مجموعات"
    },
    {
     "front": "reps",
     "back": "تكرارات"
    },
    {
     "front": "rest",
     "back": "راحة"
    },
    {
     "front": "load",
     "back": "حمل"
    },
    {
     "front": "intensity",
     "back": "شدة"
    },
    {
     "front": "recovery",
     "back": "استشفاء"
    },
    {
     "front": "set of",
     "back": "مجموعة من"
    },
    {
     "front": "between",
     "back": "بين"
    }
   ],
   "prev": [
    "U1-3-L06"
   ]
  },
  "simpler": {
   "intro": "صيغة واحدة: 3 sets of 10.",
   "bullets": [
    "تلات مجموعات من عشرة"
   ],
   "examples": [
    {
     "e": "Three sets of ten.",
     "a": "تلات مجموعات من عشرة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Rest between sets.",
    "a": "راحة بين المجموعات."
   }
  ]
 },
 "U1-3-L08": {
  "id": "U1-3-L08",
  "titleEn": "Daily life: restaurant and coffee",
  "goal": "تطلب أكل وشرب في مطعم أو كافيه بجمل قصيرة.",
  "minutes": 20,
  "explain": [
   "الطلب: Can I have a coffee, please? / I would like a sandwich.",
   "الحساب: The bill, please. و«على حسابي» = It's on me.",
   "الخدمة: water, bread, chicken, rice, salad."
  ],
  "words": [
   {
    "en": "menu",
    "ar": "قائمة",
    "pron": "مينيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The menu, please.",
     "a": "القائمة لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "order",
    "ar": "يطلب",
    "pron": "أوردر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I want to order.",
     "a": "عايز أطلب"
    },
    "pitch": ""
   },
   {
    "en": "bill",
    "ar": "الحساب",
    "pron": "بيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The bill, please.",
     "a": "الحساب لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "coffee",
    "ar": "قهوة",
    "pron": "كوفي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One coffee.",
     "a": "قهوة واحدة"
    },
    "pitch": ""
   },
   {
    "en": "tea",
    "ar": "شاي",
    "pron": "تي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Tea with milk.",
     "a": "شاي بلبن"
    },
    "pitch": ""
   },
   {
    "en": "sandwich",
    "ar": "ساندويتش",
    "pron": "ساندويتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A chicken sandwich.",
     "a": "ساندويتش فراخ"
    },
    "pitch": ""
   },
   {
    "en": "salad",
    "ar": "سلطة",
    "pron": "سالاد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A small salad.",
     "a": "سلطة صغيرة"
    },
    "pitch": ""
   },
   {
    "en": "water",
    "ar": "مية",
    "pron": "ووتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Water, please.",
     "a": "مية لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "waiter",
    "ar": "جرسون",
    "pron": "ويتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Excuse me, waiter.",
     "a": "لو سمحت يا جرسون"
    },
    "pitch": ""
   },
   {
    "en": "table",
    "ar": "ترابيزة",
    "pron": "تيبل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A table for two.",
     "a": "ترابيزة لاتنين"
    },
    "pitch": ""
   },
   {
    "en": "tip",
    "ar": "بقشيش",
    "pron": "تيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep the tip.",
     "a": "خلي البقشيش"
    },
    "pitch": ""
   },
   {
    "en": "delicious",
    "ar": "لذيذ",
    "pron": "دِليشس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It is delicious.",
     "a": "ده لذيذ"
    },
    "pitch": ""
   },
   {
    "en": "hot",
    "ar": "سخن",
    "pron": "هوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hot tea.",
     "a": "شاي سخن"
    },
    "pitch": ""
   },
   {
    "en": "cold",
    "ar": "بارد",
    "pron": "كولد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Cold water.",
     "a": "مية باردة"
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
     "e": "Can I have a coffee, please?",
     "a": "ممكن قهوة لو سمحت؟"
    },
    {
     "e": "The bill, please.",
     "a": "الحساب لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Water for the players, please.",
     "a": "مية للاعيبة لو سمحت."
    },
    {
     "e": "A table for the staff.",
     "a": "ترابيزة للجهاز."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اطلب قهوة وساندويتش",
    "model": "Can I have a coffee and a chicken sandwich, please?"
   },
   {
    "type": "say",
    "prompt": "اطلب الحساب بأدب",
    "model": "Excuse me, the bill, please."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «menu»؟",
    "options": [
     "يطلب",
     "قائمة",
     "الحساب",
     "قهوة"
    ],
    "answer": 1,
    "why": "menu = قائمة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يطلب» — أنهي كلمة إنجليزية؟",
    "options": [
     "menu",
     "bill",
     "order",
     "coffee"
    ],
    "answer": 2,
    "why": "يطلب = order"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "for",
     "the",
     "Water",
     "please.",
     "players,"
    ],
    "answer": "Water for the players, please.",
    "ar": "مية للاعيبة لو سمحت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Can I have a coffee, please?» — إيه اللي بيطلبه؟",
    "options": [
     "مية للاعيبة لو سمحت.",
     "ترابيزة للجهاز.",
     "الحساب لو سمحت.",
     "ممكن قهوة لو سمحت؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: ممكن قهوة لو سمحت؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «الحساب» — تقول إيه في الملعب؟",
    "options": [
     "bill",
     "menu",
     "order",
     "coffee"
    ],
    "answer": 0,
    "why": "الحساب = bill"
   }
  ],
  "quiz": [
   {
    "q": "«الحساب لو سمحت» =؟",
    "options": [
     "The bill, please.",
     "The menu, please.",
     "The table, please."
    ],
    "answer": 0,
    "why": "bill = الحساب."
   },
   {
    "q": "delicious معناها؟",
    "options": [
     "غالي",
     "لذيذ",
     "سخن"
    ],
    "answer": 1,
    "why": "delicious = لذيذ."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "menu",
     "back": "قائمة"
    },
    {
     "front": "order",
     "back": "يطلب"
    },
    {
     "front": "bill",
     "back": "الحساب"
    },
    {
     "front": "coffee",
     "back": "قهوة"
    },
    {
     "front": "tea",
     "back": "شاي"
    },
    {
     "front": "sandwich",
     "back": "ساندويتش"
    },
    {
     "front": "salad",
     "back": "سلطة"
    },
    {
     "front": "water",
     "back": "مية"
    }
   ],
   "prev": [
    "U1-3-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: coffee, water, bill.",
   "bullets": [
    "قهوة · مية · حساب"
   ],
   "examples": [
    {
     "e": "Coffee, please.",
     "a": "قهوة لو سمحت."
    }
   ]
  },
  "altExamples": [
   {
    "e": "A table for two, please.",
    "a": "ترابيزة لاتنين لو سمحت."
   }
  ]
 },
 "U1-3-L09": {
  "id": "U1-3-L09",
  "titleEn": "Listening: a recorded session plan",
  "goal": "تسمع خطة حصة مسجلة وتطلع منها الأجزاء والوقت.",
  "minutes": 20,
  "explain": [
   "خطة الحصة بتتقال بالترتيب: warm-up, main part, cool-down + الوقت.",
   "خد بالك من الأرقام: ten minutes, half an hour.",
   "ده نفس اللي هتعمله لما تخطط حصتك بنفسك."
  ],
  "words": [
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Here is the plan.",
     "a": "دي الخطة"
    },
    "pitch": ""
   },
   {
    "en": "first",
    "ar": "أول",
    "pron": "فيرست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "First, warm-up.",
     "a": "أولًا إحماء"
    },
    "pitch": ""
   },
   {
    "en": "then",
    "ar": "بعدها",
    "pron": "ذِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Then, passing.",
     "a": "بعدها تمرير"
    },
    "pitch": ""
   },
   {
    "en": "after",
    "ar": "بعد",
    "pron": "آفتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "After that, a game.",
     "a": "بعد ده لعبة"
    },
    "pitch": ""
   },
   {
    "en": "total",
    "ar": "الإجمالي",
    "pron": "توتال",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Total: one hour.",
     "a": "الإجمالي: ساعة"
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
   }
  ],
  "sounds": [],
  "rule": null,
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "First, then, after that.",
     "a": "أولًا، بعدها، بعد ده."
    },
    {
     "e": "Total one hour.",
     "a": "الإجمالي ساعة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "First, warm-up for ten minutes.",
     "a": "أولًا إحماء عشر دقايق."
    },
    {
     "e": "Total: one hour.",
     "a": "الإجمالي: ساعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة حصة بالوقت",
    "model": "First, warm-up for ten minutes. Then, passing for twenty minutes. After that, a game for twenty minutes. Total: fifty minutes."
   },
   {
    "type": "say",
    "prompt": "اقرا خطتك بصوت عالي",
    "model": "First, warm-up. Then, passing. After that, a game. Total: fifty minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «plan»؟",
    "options": [
     "أول",
     "خطة",
     "بعدها",
     "بعد"
    ],
    "answer": 1,
    "why": "plan = خطة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أول» — أنهي كلمة إنجليزية؟",
    "options": [
     "plan",
     "then",
     "first",
     "after"
    ],
    "answer": 2,
    "why": "أول = first"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "for",
     "ten",
     "First,",
     "warm-up",
     "minutes."
    ],
    "answer": "First, warm-up for ten minutes.",
    "ar": "أولًا إحماء عشر دقايق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «First, then, after that.» — إيه اللي بيطلبه؟",
    "options": [
     "أولًا إحماء عشر دقايق.",
     "الإجمالي: ساعة.",
     "الإجمالي ساعة.",
     "أولًا، بعدها، بعد ده."
    ],
    "answer": 3,
    "why": "الجملة معناها: أولًا، بعدها، بعد ده."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بعدها» — تقول إيه في الملعب؟",
    "options": [
     "then",
     "plan",
     "first",
     "after"
    ],
    "answer": 0,
    "why": "بعدها = then"
   }
  ],
  "quiz": [
   {
    "q": "أول جزء في الحصة؟",
    "options": [
     "game",
     "cool-down",
     "warm-up"
    ],
    "answer": 2,
    "why": "الإحماء الأول."
   },
   {
    "q": "total معناها؟",
    "options": [
     "الإجمالي",
     "البداية",
     "النهاية"
    ],
    "answer": 0,
    "why": "total = الإجمالي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "first",
     "back": "أول"
    },
    {
     "front": "then",
     "back": "بعدها"
    },
    {
     "front": "after",
     "back": "بعد"
    },
    {
     "front": "total",
     "back": "الإجمالي"
    },
    {
     "front": "minutes",
     "back": "دقايق"
    }
   ],
   "prev": [
    "U1-3-L08"
   ]
  },
  "simpler": {
   "intro": "3 خطوات بالوقت.",
   "bullets": [
    "warm-up 10 · main 20 · game 20"
   ],
   "examples": [
    {
     "e": "Warm-up for ten minutes.",
     "a": "إحماء عشر دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Total: one hour.",
    "a": "الإجمالي: ساعة."
   }
  ]
 },
 "U1-3-L10": {
  "id": "U1-3-L10",
  "titleEn": "Review and test",
  "goal": "مراجعة وحدة الوقت والحصة: الساعة، المدة، الأجزاء، الأيام، الحاضر البسيط، الحمل.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت تنظيم الحصة بالكامل: امتى، قد إيه، إيه الأجزاء، وإيه الحمل.",
   "الاختبار بيقيس اللي هتحتاجه فعليًا في تخطيط حصة. "
  ],
  "words": [
   {
    "en": "session plan",
    "ar": "خطة الحصة",
    "pron": "سيشن پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The session plan is ready.",
     "a": "خطة الحصة جاهزة"
    },
    "pitch": ""
   },
   {
    "en": "duration",
    "ar": "مدة",
    "pron": "ديوريشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The duration is sixty minutes.",
     "a": "المدة ستين دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "weekly",
    "ar": "أسبوعي",
    "pron": "ويكلي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My weekly routine is simple.",
     "a": "روتيني الأسبوعي بسيط"
    },
    "pitch": ""
   },
   {
    "en": "routine",
    "ar": "روتين",
    "pron": "روتين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is routine.",
     "a": "ده روتين."
    },
    "pitch": ""
   },
   {
    "en": "organize",
    "ar": "ينظّم",
    "pron": "أورجنايز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Organize the session.",
     "a": "نظّم الحصة"
    },
    "pitch": ""
   },
   {
    "en": "check",
    "ar": "يتأكد",
    "pron": "تشيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check the time.",
     "a": "اتأكد من الوقت"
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
     "e": "My weekly routine.",
     "a": "روتيني الأسبوعي."
    },
    {
     "e": "Check the time.",
     "a": "اتأكد من الوقت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session plan is ready.",
     "a": "خطة الحصة جاهزة."
    },
    {
     "e": "Check the duration.",
     "a": "اتأكد من المدة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة حصة كاملة في 4 جمل",
    "model": "Training is on Tuesday at six o'clock. Warm-up for ten minutes. Main part for thirty minutes. Cool-down for five minutes."
   },
   {
    "type": "say",
    "prompt": "اشرح خطتك زي ما هتقولها للجهاز",
    "model": "The session is one hour. Warm-up ten minutes, main part thirty minutes, cool-down five minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «session plan»؟",
    "options": [
     "مدة",
     "خطة الحصة",
     "أسبوعي",
     "روتين"
    ],
    "answer": 1,
    "why": "session plan = خطة الحصة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مدة» — أنهي كلمة إنجليزية؟",
    "options": [
     "session plan",
     "weekly",
     "duration",
     "routine"
    ],
    "answer": 2,
    "why": "مدة = duration"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "plan",
     "ready.",
     "session"
    ],
    "answer": "The session plan is ready.",
    "ar": "خطة الحصة جاهزة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My weekly routine.» — إيه اللي بيطلبه؟",
    "options": [
     "خطة الحصة جاهزة.",
     "اتأكد من المدة.",
     "اتأكد من الوقت.",
     "روتيني الأسبوعي."
    ],
    "answer": 3,
    "why": "الجملة معناها: روتيني الأسبوعي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أسبوعي» — تقول إيه في الملعب؟",
    "options": [
     "weekly",
     "session plan",
     "duration",
     "routine"
    ],
    "answer": 0,
    "why": "أسبوعي = weekly"
   }
  ],
  "quiz": [
   {
    "q": "«التدريب الساعة 6:30» =؟",
    "options": [
     "Training half past.",
     "Training is at half past six.",
     "Training is at six half."
    ],
    "answer": 1,
    "why": "half past six = 6:30."
   },
   {
    "q": "«تلات مجموعات من عشرة» =؟",
    "options": [
     "Ten sets of three.",
     "Three of ten sets.",
     "Three sets of ten."
    ],
    "answer": 2,
    "why": "sets of reps."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "session plan",
     "back": "خطة الحصة"
    },
    {
     "front": "duration",
     "back": "مدة"
    },
    {
     "front": "weekly",
     "back": "أسبوعي"
    },
    {
     "front": "routine",
     "back": "روتين"
    },
    {
     "front": "organize",
     "back": "ينظّم"
    },
    {
     "front": "check",
     "back": "يتأكد"
    }
   ],
   "prev": [
    "U1-3-L01",
    "U1-3-L02",
    "U1-3-L03",
    "U1-3-L04",
    "U1-3-L05",
    "U1-3-L06",
    "U1-3-L07",
    "U1-3-L08",
    "U1-3-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 5 حاجات.",
   "bullets": [
    "6:30 = half past six",
    "for ten minutes",
    "warm-up first",
    "3 sets of 10",
    "I always arrive early"
   ],
   "examples": [
    {
     "e": "For ten minutes.",
     "a": "لمدة عشر دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Training is on Tuesday.",
    "a": "التدريب يوم التلات."
   }
  ]
 },
 "U1-4-L01": {
  "id": "U1-4-L01",
  "titleEn": "Academy roles",
  "goal": "تعرف وتسمّي كل وظيفة في الأكاديمية وتتكلم مع صاحبها صح.",
  "minutes": 22,
  "explain": [
   "الأكاديمية فيها وظايف: head coach, assistant coach, physio, director, team manager, scout.",
   "كل وظيفة ليها مسؤولية: المدير بيدير، الأخصائي بيعالج، الكشاف بيدوّر على لاعيبة.",
   "معرفة الوظايف بتخليك تعرف تكلم مين في إيه."
  ],
  "words": [
   {
    "en": "head coach",
    "ar": "المدرب الرئيسي",
    "pron": "هيد كوتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The head coach is here.",
     "a": "المدرب الرئيسي هنا"
    },
    "pitch": ""
   },
   {
    "en": "assistant coach",
    "ar": "مدرب مساعد",
    "pron": "أسِستنت كوتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My assistant coach is Ali.",
     "a": "المدرب المساعد بتاعي علي"
    },
    "pitch": ""
   },
   {
    "en": "physio",
    "ar": "أخصائي تأهيل",
    "pron": "فيزيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The physio checks injuries.",
     "a": "الأخصائي بيكشف الإصابات"
    },
    "pitch": ""
   },
   {
    "en": "director",
    "ar": "مدير الأكاديمية",
    "pron": "دايركتور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The director wants a report.",
     "a": "المدير عايز تقرير"
    },
    "pitch": ""
   },
   {
    "en": "team manager",
    "ar": "إداري الفريق",
    "pron": "تيم مانجر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The team manager books the pitch.",
     "a": "الإداري بيحجز الملعب"
    },
    "pitch": ""
   },
   {
    "en": "scout",
    "ar": "كشاف مواهب",
    "pron": "سكاوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The scout watches the match.",
     "a": "الكشاف بيتفرج على المباراة"
    },
    "pitch": ""
   },
   {
    "en": "coach",
    "ar": "مدرب",
    "pron": "كوتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I am a coach.",
     "a": "أنا مدرب"
    },
    "pitch": ""
   },
   {
    "en": "staff",
    "ar": "جهاز فني",
    "pron": "ستاف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The staff meeting is at five.",
     "a": "اجتماع الجهاز الساعة خمسة"
    },
    "pitch": ""
   },
   {
    "en": "academy",
    "ar": "أكاديمية",
    "pron": "أكاديمي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Our academy is new.",
     "a": "أكاديميتنا جديدة"
    },
    "pitch": ""
   },
   {
    "en": "club",
    "ar": "نادي",
    "pron": "كلَب",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The club has two teams.",
     "a": "النادي عنده فريقين"
    },
    "pitch": ""
   },
   {
    "en": "manager",
    "ar": "المدير (مدير الفريق)",
    "pron": "مانجر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The manager is busy.",
     "a": "المدير مشغول"
    },
    "pitch": ""
   },
   {
    "en": "volunteer",
    "ar": "متطوع",
    "pron": "ڤولنتير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A volunteer helps us.",
     "a": "متطوع بيساعدنا"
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
     "e": "The manager is busy.",
     "a": "المدير مشغول."
    },
    {
     "e": "I work with a good team.",
     "a": "بشتغل مع فريق كويس."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The physio checks the player.",
     "a": "الأخصائي بيكشف اللاعب."
    },
    {
     "e": "The staff meeting is at five.",
     "a": "اجتماع الجهاز الساعة خمسة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 وظايف في الأكاديمية",
    "model": "head coach, assistant coach, physio, director"
   },
   {
    "type": "say",
    "prompt": "عرّف دورك وزميلك",
    "model": "I am the head coach. He is my assistant."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «head coach»؟",
    "options": [
     "مدرب مساعد",
     "المدرب الرئيسي",
     "أخصائي تأهيل",
     "مدير الأكاديمية"
    ],
    "answer": 1,
    "why": "head coach = المدرب الرئيسي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مدرب مساعد» — أنهي كلمة إنجليزية؟",
    "options": [
     "head coach",
     "physio",
     "assistant coach",
     "director"
    ],
    "answer": 2,
    "why": "مدرب مساعد = assistant coach"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "the",
     "physio",
     "checks",
     "player."
    ],
    "answer": "The physio checks the player.",
    "ar": "الأخصائي بيكشف اللاعب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The manager is busy.» — إيه اللي بيطلبه؟",
    "options": [
     "الأخصائي بيكشف اللاعب.",
     "اجتماع الجهاز الساعة خمسة.",
     "بشتغل مع فريق كويس.",
     "المدير مشغول."
    ],
    "answer": 3,
    "why": "الجملة معناها: المدير مشغول."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أخصائي تأهيل» — تقول إيه في الملعب؟",
    "options": [
     "physio",
     "head coach",
     "assistant coach",
     "director"
    ],
    "answer": 0,
    "why": "أخصائي تأهيل = physio"
   }
  ],
  "quiz": [
   {
    "q": "physio بيعمل إيه؟",
    "options": [
     "بيعالج ويشيك الإصابات",
     "بيدرّب",
     "بيحجز الملعب"
    ],
    "answer": 0,
    "why": "physio = أخصائي تأهيل."
   },
   {
    "q": "scout معناها؟",
    "options": [
     "إداري",
     "كشاف مواهب",
     "مدير"
    ],
    "answer": 1,
    "why": "scout = كشاف."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "head coach",
     "back": "المدرب الرئيسي"
    },
    {
     "front": "assistant coach",
     "back": "مدرب مساعد"
    },
    {
     "front": "physio",
     "back": "أخصائي تأهيل"
    },
    {
     "front": "director",
     "back": "مدير الأكاديمية"
    },
    {
     "front": "team manager",
     "back": "إداري الفريق"
    },
    {
     "front": "scout",
     "back": "كشاف مواهب"
    },
    {
     "front": "coach",
     "back": "مدرب"
    },
    {
     "front": "staff",
     "back": "جهاز فني"
    }
   ],
   "prev": [
    "U1-3-L10"
   ]
  },
  "simpler": {
   "intro": "3 وظايف: coach, physio, director.",
   "bullets": [
    "مدرب · أخصائي · مدير"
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
    "e": "The team manager books the pitch.",
    "a": "الإداري بيحجز الملعب."
   }
  ]
 },
 "U1-4-L02": {
  "id": "U1-4-L02",
  "titleEn": "Age and numbers",
  "goal": "تسأل عن العمر وتقول عمر اللاعبين.",
  "minutes": 18,
  "explain": [
   "السؤال: How old is he? والرد: He is twelve. أو He is twelve years old.",
   "للاعبين الصغيرين العمر مهم جدًا في التصنيف: under 12, under 14.",
   "الأرقام من S0 هي الأساس."
  ],
  "words": [
   {
    "en": "how old",
    "ar": "كام سنة",
    "pron": "هاو أولد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "How old is he?",
     "a": "هو عنده كام سنة؟"
    },
    "pitch": ""
   },
   {
    "en": "years old",
    "ar": "سنة (عمر)",
    "pron": "ييرز أولد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is twelve years old.",
     "a": "عنده 12 سنة"
    },
    "pitch": ""
   },
   {
    "en": "age",
    "ar": "عمر",
    "pron": "إيج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "What is his age?",
     "a": "عمره كام؟"
    },
    "pitch": ""
   },
   {
    "en": "young",
    "ar": "صغير",
    "pron": "ينج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is young.",
     "a": "هو صغير"
    },
    "pitch": ""
   },
   {
    "en": "old",
    "ar": "كبير في السن (وفي سياق تاني: قديم)",
    "pron": "أولد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is old for this group.",
     "a": "هو كبير على المجموعة دي"
    },
    "pitch": ""
   },
   {
    "en": "under",
    "ar": "تحت",
    "pron": "أندر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Under 12 team.",
     "a": "فريق تحت 12"
    },
    "pitch": ""
   },
   {
    "en": "group",
    "ar": "مجموعة",
    "pron": "جروب",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "This group is under 14.",
     "a": "المجموعة دي تحت 14"
    },
    "pitch": ""
   },
   {
    "en": "year",
    "ar": "سنة",
    "pron": "يير",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "One year with the team.",
     "a": "سنة مع الفريق"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "How old + be",
   "body": "How old is he? → He is twelve (years old).",
   "examples": [
    {
     "e": "How old are you?",
     "a": "عندك كام سنة؟"
    },
    {
     "e": "I am eighteen.",
     "a": "عندي 18 سنة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "How old is your son?",
     "a": "ابنك عنده كام سنة؟"
    },
    {
     "e": "He is eight years old.",
     "a": "عنده تمانية سنين."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "This is the under-12 group.",
     "a": "دي مجموعة تحت 12."
    },
    {
     "e": "How old is the new player?",
     "a": "اللاعب الجديد عنده كام سنة؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اسأل عن عمر لاعب ورد",
    "model": "How old is he? He is twelve years old."
   },
   {
    "type": "say",
    "prompt": "قول أعمار مجموعتك",
    "model": "The under-12 group is eleven to twelve years old."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «how old»؟",
    "options": [
     "سنة (عمر)",
     "كام سنة",
     "عمر",
     "صغير"
    ],
    "answer": 1,
    "why": "how old = كام سنة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «سنة (عمر)» — أنهي كلمة إنجليزية؟",
    "options": [
     "how old",
     "age",
     "years old",
     "young"
    ],
    "answer": 2,
    "why": "سنة (عمر) = years old"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "the",
     "This",
     "group.",
     "under-12"
    ],
    "answer": "This is the under-12 group.",
    "ar": "دي مجموعة تحت 12."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «How old is your son?» — إيه اللي بيطلبه؟",
    "options": [
     "دي مجموعة تحت 12.",
     "اللاعب الجديد عنده كام سنة؟",
     "عنده تمانية سنين.",
     "ابنك عنده كام سنة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: ابنك عنده كام سنة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «عمر» — تقول إيه في الملعب؟",
    "options": [
     "age",
     "how old",
     "years old",
     "young"
    ],
    "answer": 0,
    "why": "عمر = age"
   }
  ],
  "quiz": [
   {
    "q": "«عنده كام سنة؟» =؟",
    "options": [
     "How much is he?",
     "What old is he?",
     "How old is he?"
    ],
    "answer": 2,
    "why": "How old = كام سنة."
   },
   {
    "q": "under 14 معناها؟",
    "options": [
     "تحت 14",
     "فوق 14",
     "14 بالظبط"
    ],
    "answer": 0,
    "why": "under = تحت."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "how old",
     "back": "كام سنة"
    },
    {
     "front": "years old",
     "back": "سنة (عمر)"
    },
    {
     "front": "age",
     "back": "عمر"
    },
    {
     "front": "young",
     "back": "صغير"
    },
    {
     "front": "old",
     "back": "كبير في السن (وفي سياق تاني: قديم)"
    },
    {
     "front": "under",
     "back": "تحت"
    },
    {
     "front": "group",
     "back": "مجموعة"
    },
    {
     "front": "year",
     "back": "سنة"
    }
   ],
   "prev": [
    "U1-4-L01"
   ]
  },
  "simpler": {
   "intro": "سؤال وجواب.",
   "bullets": [
    "How old is he? He is twelve."
   ],
   "examples": [
    {
     "e": "He is twelve.",
     "a": "عنده 12 سنة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I am eighteen years old.",
    "a": "عندي 18 سنة."
   }
  ]
 },
 "U1-4-L03": {
  "id": "U1-4-L03",
  "titleEn": "Possessives in context",
  "goal": "تستخدم his / her / our / their في الكلام عن الفريق والأكاديمية.",
  "minutes": 20,
  "explain": [
   "رجّعنا الملكية هنا في سياق حقيقي: his team, our academy, their coach.",
   "الملكية بتتفق مع صاحب الحاجة مش مع الحاجة: Ali → his team، Sara → her team.",
   "الفرق بين my وour: my team = فريقي، our team = فريقنا (أنا + غيري)."
  ],
  "words": [
   {
    "en": "his team",
    "ar": "فريقه",
    "pron": "هيز تيم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "His team is strong.",
     "a": "فريقه قوي"
    },
    "pitch": ""
   },
   {
    "en": "her team",
    "ar": "فريقها",
    "pron": "هير تيم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Her team plays well.",
     "a": "فريقها بيلعب كويس"
    },
    "pitch": ""
   },
   {
    "en": "our academy",
    "ar": "أكاديميتنا",
    "pron": "آور أكاديمي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Our academy has two pitches.",
     "a": "أكاديميتنا فيها ملعبين"
    },
    "pitch": ""
   },
   {
    "en": "their coach",
    "ar": "مدربهم",
    "pron": "ذير كوتش",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Their coach is new.",
     "a": "مدربهم جديد"
    },
    "pitch": ""
   },
   {
    "en": "my player",
    "ar": "لاعبي",
    "pron": "ماي پلاير",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "My player is ready.",
     "a": "لاعبي جاهز"
    },
    "pitch": ""
   },
   {
    "en": "your team",
    "ar": "فريقك",
    "pron": "يور تيم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Your team is young.",
     "a": "فريقك صغير"
    },
    "pitch": ""
   },
   {
    "en": "own",
    "ar": "بتاع نفسه",
    "pron": "أون",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He has his own plan.",
     "a": "عنده خطته الخاصة"
    },
    "pitch": ""
   },
   {
    "en": "together",
    "ar": "مع بعض",
    "pron": "تُجاذر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "We work together.",
     "a": "بنشتغل مع بعض"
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
     "e": "My brother and his wife.",
     "a": "أخويا ومراته."
    },
    {
     "e": "Our house is near.",
     "a": "بيتنا قريب."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "His team is strong.",
     "a": "فريقه قوي."
    },
    {
     "e": "We work together.",
     "a": "بنشتغل مع بعض."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل بالملكية",
    "model": "His team is strong. Our academy has two pitches. Their coach is new."
   },
   {
    "type": "say",
    "prompt": "احكي عن فريقك وأكاديميتك",
    "model": "My team is young. Our academy has two pitches. We work together."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «his team»؟",
    "options": [
     "فريقها",
     "فريقه",
     "أكاديميتنا",
     "مدربهم"
    ],
    "answer": 1,
    "why": "his team = فريقه"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «فريقها» — أنهي كلمة إنجليزية؟",
    "options": [
     "his team",
     "our academy",
     "her team",
     "their coach"
    ],
    "answer": 2,
    "why": "فريقها = her team"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "His",
     "team",
     "strong."
    ],
    "answer": "His team is strong.",
    "ar": "فريقه قوي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My brother and his wife.» — إيه اللي بيطلبه؟",
    "options": [
     "فريقه قوي.",
     "بنشتغل مع بعض.",
     "بيتنا قريب.",
     "أخويا ومراته."
    ],
    "answer": 3,
    "why": "الجملة معناها: أخويا ومراته."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أكاديميتنا» — تقول إيه في الملعب؟",
    "options": [
     "our academy",
     "his team",
     "her team",
     "their coach"
    ],
    "answer": 0,
    "why": "أكاديميتنا = our academy"
   }
  ],
  "quiz": [
   {
    "q": "Ali → ؟",
    "options": [
     "their team",
     "his team",
     "her team"
    ],
    "answer": 1,
    "why": "Ali مذكر → his."
   },
   {
    "q": "«أكاديميتنا» =؟",
    "options": [
     "your academy",
     "their academy",
     "our academy"
    ],
    "answer": 2,
    "why": "our = بتاعنا."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "his team",
     "back": "فريقه"
    },
    {
     "front": "her team",
     "back": "فريقها"
    },
    {
     "front": "our academy",
     "back": "أكاديميتنا"
    },
    {
     "front": "their coach",
     "back": "مدربهم"
    },
    {
     "front": "my player",
     "back": "لاعبي"
    },
    {
     "front": "your team",
     "back": "فريقك"
    },
    {
     "front": "own",
     "back": "بتاع نفسه"
    },
    {
     "front": "together",
     "back": "مع بعض"
    }
   ],
   "prev": [
    "U1-4-L02"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: his / her / our.",
   "bullets": [
    "فريقه · فريقها · أكاديميتنا"
   ],
   "examples": [
    {
     "e": "our academy",
     "a": "أكاديميتنا"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Their coach is new.",
    "a": "مدربهم جديد."
   }
  ]
 },
 "U1-4-L04": {
  "id": "U1-4-L04",
  "titleEn": "Regular and irregular plurals",
  "goal": "تجمع الأسماء صح، وتفرّق بين الجمع المنتظم والشاذ.",
  "minutes": 20,
  "explain": [
   "المنتظم: + s (balls) أو + es بعد s/x/ch/sh (boxes, matches).",
   "الشاذ: foot → feet · man → men · child → children · person → people.",
   "في الملعب: players, cones, matches, children, people."
  ],
  "words": [
   {
    "en": "players",
    "ar": "لاعيبة",
    "pron": "پلايرز",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Ten players.",
     "a": "عشر لاعيبة"
    },
    "pitch": ""
   },
   {
    "en": "matches",
    "ar": "مباريات",
    "pron": "ماتشز",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Two matches this week.",
     "a": "ماتشين الأسبوع ده"
    },
    "pitch": ""
   },
   {
    "en": "boxes",
    "ar": "صناديق/مناطق",
    "pron": "بوكسز",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Two boxes on the pitch.",
     "a": "منطقتين على الملعب"
    },
    "pitch": ""
   },
   {
    "en": "children",
    "ar": "أطفال",
    "pron": "تشيلدرن",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "The children are ready.",
     "a": "الأطفال جاهزين"
    },
    "pitch": ""
   },
   {
    "en": "people",
    "ar": "ناس",
    "pron": "پيپل",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Many people here.",
     "a": "ناس كتير هنا"
    },
    "pitch": ""
   },
   {
    "en": "feet",
    "ar": "أقدام",
    "pron": "فيت",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Quick feet.",
     "a": "أقدام سريعة"
    },
    "pitch": ""
   },
   {
    "en": "men",
    "ar": "رجال",
    "pron": "مِن",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Two men are waiting.",
     "a": "اتنين رجالة مستنيين"
    },
    "pitch": ""
   },
   {
    "en": "teams",
    "ar": "فرق",
    "pron": "تيمز",
    "pos": "اسم جمع",
    "ipa": "",
    "ex": {
     "e": "Four teams.",
     "a": "أربع فرق"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الجمع",
   "body": "+s أو +es بعد s/x/ch/sh. والشاذ: foot→feet · man→men · child→children · person→people.",
   "examples": [
    {
     "e": "two boxes",
     "a": "صندوقين"
    },
    {
     "e": "three children",
     "a": "تلات أطفال"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Two children, one adult.",
     "a": "طفلين وكبير."
    },
    {
     "e": "Many people here.",
     "a": "ناس كتير هنا."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Ten players, two teams.",
     "a": "عشر لاعيبة، فريقين."
    },
    {
     "e": "Quick feet, quick passes.",
     "a": "أقدام سريعة، تمريرات سريعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب جمع: child, foot, match, player",
    "model": "children, feet, matches, players"
   },
   {
    "type": "say",
    "prompt": "قول 5 جموع في الملعب",
    "model": "players, teams, cones, matches, children"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «players»؟",
    "options": [
     "مباريات",
     "لاعيبة",
     "صناديق/مناطق",
     "أطفال"
    ],
    "answer": 1,
    "why": "players = لاعيبة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مباريات» — أنهي كلمة إنجليزية؟",
    "options": [
     "players",
     "boxes",
     "matches",
     "children"
    ],
    "answer": 2,
    "why": "مباريات = matches"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Ten",
     "two",
     "teams.",
     "players,"
    ],
    "answer": "Ten players, two teams.",
    "ar": "عشر لاعيبة، فريقين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Two children, one adult.» — إيه اللي بيطلبه؟",
    "options": [
     "عشر لاعيبة، فريقين.",
     "أقدام سريعة، تمريرات سريعة.",
     "ناس كتير هنا.",
     "طفلين وكبير."
    ],
    "answer": 3,
    "why": "الجملة معناها: طفلين وكبير."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «صناديق/مناطق» — تقول إيه في الملعب؟",
    "options": [
     "boxes",
     "players",
     "matches",
     "children"
    ],
    "answer": 0,
    "why": "صناديق/مناطق = boxes"
   }
  ],
  "quiz": [
   {
    "q": "جمع child؟",
    "options": [
     "children",
     "childs",
     "childes"
    ],
    "answer": 0,
    "why": "شاذ: children."
   },
   {
    "q": "جمع match؟",
    "options": [
     "matchies",
     "matches",
     "matchs"
    ],
    "answer": 1,
    "why": "+es بعد ch."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "players",
     "back": "لاعيبة"
    },
    {
     "front": "matches",
     "back": "مباريات"
    },
    {
     "front": "boxes",
     "back": "صناديق/مناطق"
    },
    {
     "front": "children",
     "back": "أطفال"
    },
    {
     "front": "people",
     "back": "ناس"
    },
    {
     "front": "feet",
     "back": "أقدام"
    },
    {
     "front": "men",
     "back": "رجال"
    },
    {
     "front": "teams",
     "back": "فرق"
    }
   ],
   "prev": [
    "U1-4-L03"
   ]
  },
  "simpler": {
   "intro": "جمعين: players / children.",
   "bullets": [
    "+s · وشاذ children"
   ],
   "examples": [
    {
     "e": "ten players",
     "a": "عشر لاعيبة"
    }
   ]
  },
  "altExamples": [
   {
    "e": "two boxes",
    "a": "صندوقين"
   }
  ]
 },
 "U1-4-L05": {
  "id": "U1-4-L05",
  "titleEn": "Polite requests",
  "goal": "تطلب حاجة بأدب: Can I have…? / Could you…?",
  "minutes": 20,
  "explain": [
   "Can I have…? = ممكن آخد…؟ و Could you…? = ممكن تعمل…؟ (أكتر أدبًا).",
   "في الأكاديمية هتطلب حاجات كتير: ملعب، أدوات، وقت.",
   "أضف please في الآخر دايمًا — فرق كبير في العلاقة."
  ],
  "words": [
   {
    "en": "can I have",
    "ar": "ممكن آخد",
    "pron": "كان آي هاڤ",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Can I have the ball?",
     "a": "ممكن آخد الكورة؟"
    },
    "pitch": ""
   },
   {
    "en": "could you",
    "ar": "ممكن تعمل",
    "pron": "كود يو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Could you help me?",
     "a": "ممكن تساعدني؟"
    },
    "pitch": ""
   },
   {
    "en": "please",
    "ar": "لو سمحت",
    "pron": "پليز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Please, sit down.",
     "a": "اقعد لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "thank you",
    "ar": "شكرًا",
    "pron": "ثانك يو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Thank you for your help.",
     "a": "شكرًا على مساعدتك"
    },
    "pitch": ""
   },
   {
    "en": "excuse me",
    "ar": "عن إذنك",
    "pron": "إكسكيوز مي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Excuse me, can I ask?",
     "a": "عن إذنك، ممكن أسأل؟"
    },
    "pitch": ""
   },
   {
    "en": "of course",
    "ar": "طبعًا",
    "pron": "أوف كورس",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Of course, no problem.",
     "a": "طبعًا، مفيش مشكلة"
    },
    "pitch": ""
   },
   {
    "en": "sorry",
    "ar": "آسف",
    "pron": "سوري",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Sorry to bother you.",
     "a": "آسف على الإزعاج"
    },
    "pitch": ""
   },
   {
    "en": "help",
    "ar": "يساعد",
    "pron": "هيلپ",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Can you help me?",
     "a": "تقدر تساعدني؟"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الطلب المهذب",
   "body": "Can I have…? / Could you…? + please. والرد: Of course / Sure / No problem.",
   "examples": [
    {
     "e": "Can I have the pitch at six?",
     "a": "ممكن آخد الملعب الساعة ستة؟"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Could you help me, please?",
     "a": "ممكن تساعدني لو سمحت؟"
    },
    {
     "e": "Of course.",
     "a": "طبعًا."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Can I have the cones, please?",
     "a": "ممكن المخاريط لو سمحت؟"
    },
    {
     "e": "Could you bring the bibs?",
     "a": "ممكن تجيب الفستات؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اطلب الملعب الساعة 6 بأدب",
    "model": "Can I have the pitch at six o'clock, please?"
   },
   {
    "type": "say",
    "prompt": "اطلب مساعدة من مدير الأكاديمية",
    "model": "Excuse me, could you help me, please?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «can I have»؟",
    "options": [
     "ممكن تعمل",
     "ممكن آخد",
     "لو سمحت",
     "شكرًا"
    ],
    "answer": 1,
    "why": "can I have = ممكن آخد"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ممكن تعمل» — أنهي كلمة إنجليزية؟",
    "options": [
     "can I have",
     "please",
     "could you",
     "thank you"
    ],
    "answer": 2,
    "why": "ممكن تعمل = could you"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "Can",
     "the",
     "have",
     "cones,",
     "please?"
    ],
    "answer": "Can I have the cones, please?",
    "ar": "ممكن المخاريط لو سمحت؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Could you help me, please?» — إيه اللي بيطلبه؟",
    "options": [
     "ممكن المخاريط لو سمحت؟",
     "ممكن تجيب الفستات؟",
     "طبعًا، مفيش مشكلة.",
     "ممكن تساعدني لو سمحت؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: ممكن تساعدني لو سمحت؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «لو سمحت» — تقول إيه في الملعب؟",
    "options": [
     "please",
     "can I have",
     "could you",
     "thank you"
    ],
    "answer": 0,
    "why": "لو سمحت = please"
   }
  ],
  "quiz": [
   {
    "q": "أكتر أدبًا؟",
    "options": [
     "Help me!",
     "You help.",
     "Could you help me, please?"
    ],
    "answer": 2,
    "why": "Could you + please = ألطف."
   },
   {
    "q": "«ممكن آخد» =؟",
    "options": [
     "Can I have…?",
     "Can I go…?",
     "Can I be…?"
    ],
    "answer": 0,
    "why": "Can I have = ممكن آخد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "can I have",
     "back": "ممكن آخد"
    },
    {
     "front": "could you",
     "back": "ممكن تعمل"
    },
    {
     "front": "please",
     "back": "لو سمحت"
    },
    {
     "front": "thank you",
     "back": "شكرًا"
    },
    {
     "front": "excuse me",
     "back": "عن إذنك"
    },
    {
     "front": "of course",
     "back": "طبعًا"
    },
    {
     "front": "sorry",
     "back": "آسف"
    },
    {
     "front": "help",
     "back": "يساعد"
    }
   ],
   "prev": [
    "U1-4-L04"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: Can I have…, please?",
   "bullets": [
    "ممكن آخد… لو سمحت؟"
   ],
   "examples": [
    {
     "e": "Can I have water, please?",
     "a": "ممكن مية لو سمحت؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Of course, no problem.",
    "a": "طبعًا، مفيش مشكلة."
   }
  ]
 },
 "U1-4-L06": {
  "id": "U1-4-L06",
  "titleEn": "Question words",
  "goal": "تسأل بـ who / what / where / when صح.",
  "minutes": 20,
  "explain": [
   "who = مين (شخص) · what = إيه (حاجة) · where = فين (مكان) · when = إمتى (وقت).",
   "الترتيب: كلمة السؤال + is/are/do + الباقي: Where is the pitch? When is training?",
   "ده أهم 4 كلمات في أي محادثة شغل."
  ],
  "words": [
   {
    "en": "who",
    "ar": "مين",
    "pron": "هو",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "Who is the captain?",
     "a": "مين الكابتن؟"
    },
    "pitch": ""
   },
   {
    "en": "what",
    "ar": "إيه",
    "pron": "وات",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "What is this?",
     "a": "ده إيه؟"
    },
    "pitch": ""
   },
   {
    "en": "where",
    "ar": "فين",
    "pron": "وير",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "Where is the ball?",
     "a": "فين الكورة؟"
    },
    "pitch": ""
   },
   {
    "en": "when",
    "ar": "إمتى",
    "pron": "وين",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "When is training?",
     "a": "التدريب إمتى؟"
    },
    "pitch": ""
   },
   {
    "en": "why",
    "ar": "ليه",
    "pron": "واي",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "Why did you stop?",
     "a": "ليه وقفت؟"
    },
    "pitch": ""
   },
   {
    "en": "how",
    "ar": "إزاي",
    "pron": "هاو",
    "pos": "أداة سؤال",
    "ipa": "",
    "ex": {
     "e": "How do you spell it?",
     "a": "بتهجيه إزاي؟"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "كلمة السؤال الأول",
   "body": "Who (شخص) · What (حاجة) · Where (مكان) · When (وقت) · Why (سبب) · How (طريقة).",
   "examples": [
    {
     "e": "Where is the pitch?",
     "a": "فين الملعب؟"
    },
    {
     "e": "When is the match?",
     "a": "المباراة إمتى؟"
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Where is the station?",
     "a": "فين المحطة؟"
    },
    {
     "e": "When is the bus?",
     "a": "الأتوبيس إمتى؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Who is the captain?",
     "a": "مين الكابتن؟"
    },
    {
     "e": "Why did you stop?",
     "a": "ليه وقفت؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 أسئلة بكلمات مختلفة",
    "model": "Who is the coach? What is this? Where is the ball? When is training?"
   },
   {
    "type": "say",
    "prompt": "اسأل 4 أسئلة عن الملعب",
    "model": "Where is the goal? Who is the goalkeeper? When is the match? What is the plan?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «who»؟",
    "options": [
     "إيه",
     "مين",
     "فين",
     "إمتى"
    ],
    "answer": 1,
    "why": "who = مين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إيه» — أنهي كلمة إنجليزية؟",
    "options": [
     "who",
     "where",
     "what",
     "when"
    ],
    "answer": 2,
    "why": "إيه = what"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "Who",
     "the",
     "captain?"
    ],
    "answer": "Who is the captain?",
    "ar": "مين الكابتن؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Where is the station?» — إيه اللي بيطلبه؟",
    "options": [
     "مين الكابتن؟",
     "ليه وقفت؟",
     "الأتوبيس إمتى؟",
     "فين المحطة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: فين المحطة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «فين» — تقول إيه في الملعب؟",
    "options": [
     "where",
     "who",
     "what",
     "when"
    ],
    "answer": 0,
    "why": "فين = where"
   }
  ],
  "quiz": [
   {
    "q": "«مين» =؟",
    "options": [
     "where",
     "who",
     "what"
    ],
    "answer": 1,
    "why": "who = مين."
   },
   {
    "q": "«إمتى» =؟",
    "options": [
     "where",
     "why",
     "when"
    ],
    "answer": 2,
    "why": "when = إمتى."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "who",
     "back": "مين"
    },
    {
     "front": "what",
     "back": "إيه"
    },
    {
     "front": "where",
     "back": "فين"
    },
    {
     "front": "when",
     "back": "إمتى"
    },
    {
     "front": "why",
     "back": "ليه"
    },
    {
     "front": "how",
     "back": "إزاي"
    }
   ],
   "prev": [
    "U1-4-L05"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: who / what / where.",
   "bullets": [
    "مين · إيه · فين"
   ],
   "examples": [
    {
     "e": "Where is the ball?",
     "a": "فين الكورة؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Why did you stop?",
    "a": "ليه وقفت؟"
   }
  ]
 },
 "U1-4-L07": {
  "id": "U1-4-L07",
  "titleEn": "Daily life: pharmacy and doctor",
  "goal": "تشرح وجعك في الصيدلية أو عند الدكتور بالإنجليزي.",
  "minutes": 20,
  "explain": [
   "الصيدلية: pharmacy أو chemist. الدكتور: doctor.",
   "الجمل المهمة: I have a headache. / My knee hurts. / I need medicine.",
   "دي جمل بسيطة لكنها بتنقذك في أي سفر."
  ],
  "words": [
   {
    "en": "pharmacy",
    "ar": "صيدلية",
    "pron": "فارمسي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the pharmacy?",
     "a": "فين الصيدلية؟"
    },
    "pitch": ""
   },
   {
    "en": "doctor",
    "ar": "دكتور",
    "pron": "داكتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I need a doctor.",
     "a": "محتاج دكتور"
    },
    "pitch": ""
   },
   {
    "en": "medicine",
    "ar": "دوا",
    "pron": "مِدِسِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I need medicine.",
     "a": "محتاج دوا"
    },
    "pitch": ""
   },
   {
    "en": "headache",
    "ar": "صداع",
    "pron": "هيديك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have a headache.",
     "a": "عندي صداع"
    },
    "pitch": ""
   },
   {
    "en": "fever",
    "ar": "سخونية",
    "pron": "فيڤر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He has a fever.",
     "a": "عنده سخونية"
    },
    "pitch": ""
   },
   {
    "en": "pain",
    "ar": "وجع",
    "pron": "پين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have pain here.",
     "a": "عندي وجع هنا"
    },
    "pitch": ""
   },
   {
    "en": "appointment",
    "ar": "ميعاد",
    "pron": "أپوينتمنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have an appointment.",
     "a": "عندي ميعاد"
    },
    "pitch": ""
   },
   {
    "en": "emergency",
    "ar": "طوارئ",
    "pron": "إميرجنسي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It is an emergency.",
     "a": "دي حالة طوارئ"
    },
    "pitch": ""
   },
   {
    "en": "hurt",
    "ar": "يوجع",
    "pron": "هيرت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My back hurts.",
     "a": "ضهري بيوجعني"
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "راحة",
    "pron": "رِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "You need rest.",
     "a": "محتاج راحة"
    },
    "pitch": ""
   },
   {
    "en": "sleep",
    "ar": "ينام",
    "pron": "سليپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sleep early.",
     "a": "نام بدري"
    },
    "pitch": ""
   },
   {
    "en": "healthy",
    "ar": "صحي",
    "pron": "هيلثي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Eat healthy food.",
     "a": "كل أكل صحي"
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
     "e": "I have a headache.",
     "a": "عندي صداع."
    },
    {
     "e": "Where is the pharmacy?",
     "a": "فين الصيدلية؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "My knee hurts, I need a rest.",
     "a": "ركبتي بتوجعني، محتاج راحة."
    },
    {
     "e": "The player has a fever.",
     "a": "اللاعب عنده سخونية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اشرح وجعك في 3 جمل",
    "model": "My knee hurts. I have pain here. I need medicine."
   },
   {
    "type": "say",
    "prompt": "اطلب دكتور بجملتين",
    "model": "I need a doctor, please. It is an emergency."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «pharmacy»؟",
    "options": [
     "دكتور",
     "صيدلية",
     "دوا",
     "صداع"
    ],
    "answer": 1,
    "why": "pharmacy = صيدلية"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «دكتور» — أنهي كلمة إنجليزية؟",
    "options": [
     "pharmacy",
     "medicine",
     "doctor",
     "headache"
    ],
    "answer": 2,
    "why": "دكتور = doctor"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "a",
     "My",
     "knee",
     "need",
     "rest.",
     "hurts,"
    ],
    "answer": "My knee hurts, I need a rest.",
    "ar": "ركبتي بتوجعني، محتاج راحة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I have a headache.» — إيه اللي بيطلبه؟",
    "options": [
     "ركبتي بتوجعني، محتاج راحة.",
     "اللاعب عنده سخونية.",
     "فين الصيدلية؟",
     "عندي صداع."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي صداع."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «دوا» — تقول إيه في الملعب؟",
    "options": [
     "medicine",
     "pharmacy",
     "doctor",
     "headache"
    ],
    "answer": 0,
    "why": "دوا = medicine"
   }
  ],
  "quiz": [
   {
    "q": "«عندي صداع» =؟",
    "options": [
     "I have a headache.",
     "I am headache.",
     "My head is headache."
    ],
    "answer": 0,
    "why": "I have a headache."
   },
   {
    "q": "medicine معناها؟",
    "options": [
     "ميعاد",
     "دوا",
     "دكتور"
    ],
    "answer": 1,
    "why": "medicine = دوا."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "pharmacy",
     "back": "صيدلية"
    },
    {
     "front": "doctor",
     "back": "دكتور"
    },
    {
     "front": "medicine",
     "back": "دوا"
    },
    {
     "front": "headache",
     "back": "صداع"
    },
    {
     "front": "fever",
     "back": "سخونية"
    },
    {
     "front": "pain",
     "back": "وجع"
    },
    {
     "front": "appointment",
     "back": "ميعاد"
    },
    {
     "front": "emergency",
     "back": "طوارئ"
    }
   ],
   "prev": [
    "U1-4-L06"
   ]
  },
  "simpler": {
   "intro": "3 جمل: pain, medicine, doctor.",
   "bullets": [
    "My back hurts. I need medicine. I need a doctor."
   ],
   "examples": [
    {
     "e": "I need a doctor.",
     "a": "محتاج دكتور."
    }
   ]
  },
  "altExamples": [
   {
    "e": "You need rest.",
    "a": "محتاج راحة."
   }
  ]
 },
 "U1-4-L08": {
  "id": "U1-4-L08",
  "titleEn": "Directions and position",
  "goal": "توصف المكان والاتجاه: next to, behind, in front of, left, right.",
  "minutes": 20,
  "explain": [
   "الاتجاهات: turn left, turn right, go straight, next to, behind, in front of.",
   "في الملعب: «The winger is next to the striker.»",
   "دي كلمات بتستخدمها في التحليل وفي الحياة."
  ],
  "words": [
   {
    "en": "turn left",
    "ar": "لُف شمال",
    "pron": "تورن ليفت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Turn left at the corner.",
     "a": "لُف شمال عند الركن"
    },
    "pitch": ""
   },
   {
    "en": "turn right",
    "ar": "لُف يمين",
    "pron": "تورن رايت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Turn right, please.",
     "a": "لُف يمين لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "straight",
    "ar": "على طول",
    "pron": "ستريت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Go straight.",
     "a": "روح على طول"
    },
    "pitch": ""
   },
   {
    "en": "next to",
    "ar": "جنب",
    "pron": "نيكست تو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "The winger is next to him.",
     "a": "الجناح جنبه"
    },
    "pitch": ""
   },
   {
    "en": "behind",
    "ar": "ورا",
    "pron": "بِهايند",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is behind the defense.",
     "a": "هو ورا الدفاع"
    },
    "pitch": ""
   },
   {
    "en": "in front of",
    "ar": "قدام",
    "pron": "إن فرونت أوف",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Stand in front of the goal.",
     "a": "قف قدام المرمى"
    },
    "pitch": ""
   },
   {
    "en": "between",
    "ar": "بين",
    "pron": "بتويين",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Between the lines.",
     "a": "بين الخطوط"
    },
    "pitch": ""
   },
   {
    "en": "near",
    "ar": "قريب",
    "pron": "نير",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Near the box.",
     "a": "قريب من منطقة الجزاء"
    },
    "pitch": ""
   },
   {
    "en": "far",
    "ar": "بعيد",
    "pron": "فار",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "The winger is far.",
     "a": "الجناح بعيد"
    },
    "pitch": ""
   },
   {
    "en": "inside",
    "ar": "جوه",
    "pron": "إنسايد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Inside the box.",
     "a": "جوه منطقة الجزاء"
    },
    "pitch": ""
   },
   {
    "en": "outside",
    "ar": "بره",
    "pron": "آوتسايد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Outside the box.",
     "a": "بره منطقة الجزاء"
    },
    "pitch": ""
   },
   {
    "en": "over",
    "ar": "فوق",
    "pron": "أوڤر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "The ball is over the bar.",
     "a": "الكورة فوق العارضة"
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
     "e": "Turn left, then straight.",
     "a": "لُف شمال، وبعدها على طول."
    },
    {
     "e": "The pharmacy is next to the bank.",
     "a": "الصيدلية جنب البنك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Stand in front of the goal.",
     "a": "قف قدام المرمى."
    },
    {
     "e": "Play between the lines.",
     "a": "العب بين الخطوط."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اوصف مكان لاعب في جملتين",
    "model": "The winger is next to the striker. The defender is behind him."
   },
   {
    "type": "say",
    "prompt": "اشرح اتجاهات من الأكاديمية للملعب",
    "model": "Turn left, go straight, the pitch is next to the club."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «turn left»؟",
    "options": [
     "لُف يمين",
     "لُف شمال",
     "على طول",
     "جنب"
    ],
    "answer": 1,
    "why": "turn left = لُف شمال"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «لُف يمين» — أنهي كلمة إنجليزية؟",
    "options": [
     "turn left",
     "straight",
     "turn right",
     "next to"
    ],
    "answer": 2,
    "why": "لُف يمين = turn right"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "in",
     "of",
     "the",
     "Stand",
     "front",
     "goal."
    ],
    "answer": "Stand in front of the goal.",
    "ar": "قف قدام المرمى."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Turn left, then straight.» — إيه اللي بيطلبه؟",
    "options": [
     "قف قدام المرمى.",
     "العب بين الخطوط.",
     "الصيدلية جنب البنك.",
     "لُف شمال، وبعدها على طول."
    ],
    "answer": 3,
    "why": "الجملة معناها: لُف شمال، وبعدها على طول."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «على طول» — تقول إيه في الملعب؟",
    "options": [
     "straight",
     "turn left",
     "turn right",
     "next to"
    ],
    "answer": 0,
    "why": "على طول = straight"
   }
  ],
  "quiz": [
   {
    "q": "«جنب» =؟",
    "options": [
     "behind",
     "inside",
     "next to"
    ],
    "answer": 2,
    "why": "next to = جنب."
   },
   {
    "q": "«بين الخطوط» =؟",
    "options": [
     "between the lines",
     "behind the lines",
     "over the lines"
    ],
    "answer": 0,
    "why": "between = بين."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "turn left",
     "back": "لُف شمال"
    },
    {
     "front": "turn right",
     "back": "لُف يمين"
    },
    {
     "front": "straight",
     "back": "على طول"
    },
    {
     "front": "next to",
     "back": "جنب"
    },
    {
     "front": "behind",
     "back": "ورا"
    },
    {
     "front": "in front of",
     "back": "قدام"
    },
    {
     "front": "between",
     "back": "بين"
    },
    {
     "front": "near",
     "back": "قريب"
    }
   ],
   "prev": [
    "U1-4-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: left, right, next to.",
   "bullets": [
    "شمال · يمين · جنب"
   ],
   "examples": [
    {
     "e": "Turn left.",
     "a": "لُف شمال."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Inside the box.",
    "a": "جوه منطقة الجزاء."
   }
  ]
 },
 "U1-4-L09": {
  "id": "U1-4-L09",
  "titleEn": "Listening: meeting the staff",
  "goal": "تسمع تعريف بجهاز فني وتطلع الأسماء والوظايف.",
  "minutes": 20,
  "explain": [
   "التعريف في الجهاز الفني: «This is Ali, my assistant.» «He is the physio.»",
   "خد بالك من: الاسم، الوظيفة، ومين بيشتغل مع مين.",
   "ده اللي هتعمله في أول اجتماع جهاز."
  ],
  "words": [
   {
    "en": "meet",
    "ar": "يقابل",
    "pron": "ميت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Nice to meet you.",
     "a": "فرصة سعيدة"
    },
    "pitch": ""
   },
   {
    "en": "staff",
    "ar": "جهاز فني",
    "pron": "ستاف",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The staff meeting is at five.",
     "a": "اجتماع الجهاز الساعة خمسة."
    },
    "pitch": ""
   },
   {
    "en": "works with",
    "ar": "بيشتغل مع",
    "pron": "ووركس ويذ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He works with the under-12 team.",
     "a": "بيشتغل مع فريق تحت 12"
    },
    "pitch": ""
   },
   {
    "en": "new",
    "ar": "جديد",
    "pron": "نيو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He is new here.",
     "a": "هو جديد هنا"
    },
    "pitch": ""
   },
   {
    "en": "team",
    "ar": "فريق",
    "pron": "تيم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "My team is ready.",
     "a": "فريقي جاهز."
    },
    "pitch": ""
   },
   {
    "en": "welcome",
    "ar": "أهلاً",
    "pron": "ويلكَم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Welcome to the academy.",
     "a": "أهلاً بيك في الأكاديمية"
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
     "e": "Nice to meet you.",
     "a": "فرصة سعيدة."
    },
    {
     "e": "Welcome!",
     "a": "أهلاً!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "This is Ali, my assistant.",
     "a": "ده علي، مساعدي."
    },
    {
     "e": "He works with the under-12 team.",
     "a": "بيشتغل مع تحت 12."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "عرّف زميلك في جملتين",
    "model": "This is Ali. He is my assistant."
   },
   {
    "type": "say",
    "prompt": "عرّف جهازك الفني",
    "model": "This is the staff. Ali is my assistant. Omar is the physio."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «meet»؟",
    "options": [
     "جهاز فني",
     "يقابل",
     "بيشتغل مع",
     "جديد"
    ],
    "answer": 1,
    "why": "meet = يقابل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «جهاز فني» — أنهي كلمة إنجليزية؟",
    "options": [
     "meet",
     "works with",
     "staff",
     "new"
    ],
    "answer": 2,
    "why": "جهاز فني = staff"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "my",
     "This",
     "Ali,",
     "assistant."
    ],
    "answer": "This is Ali, my assistant.",
    "ar": "ده علي، مساعدي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Nice to meet you.» — إيه اللي بيطلبه؟",
    "options": [
     "ده علي، مساعدي.",
     "بيشتغل مع تحت 12.",
     "أهلاً بيك في الأكاديمية.",
     "فرصة سعيدة."
    ],
    "answer": 3,
    "why": "الجملة معناها: فرصة سعيدة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بيشتغل مع» — تقول إيه في الملعب؟",
    "options": [
     "works with",
     "meet",
     "staff",
     "new"
    ],
    "answer": 0,
    "why": "بيشتغل مع = works with"
   }
  ],
  "quiz": [
   {
    "q": "«ده علي، مساعدي» =؟",
    "options": [
     "Ali is this my assistant.",
     "This is Ali, my assistant.",
     "This Ali my assistant."
    ],
    "answer": 1,
    "why": "This is + الاسم."
   },
   {
    "q": "works with معناها؟",
    "options": [
     "بيلعب مع",
     "بيسكن مع",
     "بيشتغل مع"
    ],
    "answer": 2,
    "why": "works with = بيشتغل مع."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "meet",
     "back": "يقابل"
    },
    {
     "front": "staff",
     "back": "جهاز فني"
    },
    {
     "front": "works with",
     "back": "بيشتغل مع"
    },
    {
     "front": "new",
     "back": "جديد"
    },
    {
     "front": "team",
     "back": "فريق"
    },
    {
     "front": "welcome",
     "back": "أهلاً"
    }
   ],
   "prev": [
    "U1-4-L08"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: This is Ali.",
   "bullets": [
    "This is + اسم"
   ],
   "examples": [
    {
     "e": "This is Omar.",
     "a": "ده عمر."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Welcome to the academy.",
    "a": "أهلاً بيك في الأكاديمية."
   }
  ]
 },
 "U1-4-L10": {
  "id": "U1-4-L10",
  "titleEn": "Review and test 2",
  "goal": "مراجعة الوحدة واختبار: الوظايف، العمر، الملكية، الجمع، الطلب، الأسئلة، الصحة، الاتجاهات.",
  "minutes": 22,
  "explain": [
   "الوحدة دي خلّت الكلام عن الأكاديمية ممكن: مين فيها، أعمار اللاعيبة، وإزاي تطلب حاجة.",
   "الاختبار بيقيس الفهم والاستخدام مش الحفظ."
  ],
  "words": [
   {
    "en": "staff meeting",
    "ar": "اجتماع الجهاز",
    "pron": "ستاف ميتينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The staff meeting is at five.",
     "a": "اجتماع الجهاز الساعة خمسة"
    },
    "pitch": ""
   },
   {
    "en": "report",
    "ar": "تقرير",
    "pron": "ريبورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write a short report.",
     "a": "اكتب تقرير قصير"
    },
    "pitch": ""
   },
   {
    "en": "note",
    "ar": "ملاحظة",
    "pron": "نوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write a note.",
     "a": "اكتب ملاحظة"
    },
    "pitch": ""
   },
   {
    "en": "list",
    "ar": "قائمة",
    "pron": "ليست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a list.",
     "a": "دي قائمة."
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
     "e": "I am ready.",
     "a": "أنا جاهز"
    },
    "pitch": ""
   },
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "See you next week.",
     "a": "أشوفك الأسبوع الجاي"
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
     "e": "I have a list.",
     "a": "عندي قائمة."
    },
    {
     "e": "See you next week.",
     "a": "أشوفك الأسبوع الجاي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Staff meeting at five.",
     "a": "اجتماع الجهاز الساعة خمسة."
    },
    {
     "e": "Write a short report.",
     "a": "اكتب تقرير قصير."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل عن الأكاديمية",
    "model": "Our academy has two pitches. The head coach is Ali. The physio works with the under-12 team. The staff meeting is at five."
   },
   {
    "type": "say",
    "prompt": "عرّف أكاديميتك بصوت عالي",
    "model": "This is our academy. We have two teams. Our coach is Ali."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «staff meeting»؟",
    "options": [
     "تقرير",
     "اجتماع الجهاز",
     "ملاحظة",
     "قائمة"
    ],
    "answer": 1,
    "why": "staff meeting = اجتماع الجهاز"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تقرير» — أنهي كلمة إنجليزية؟",
    "options": [
     "staff meeting",
     "note",
     "report",
     "list"
    ],
    "answer": 2,
    "why": "تقرير = report"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "at",
     "Staff",
     "five.",
     "meeting"
    ],
    "answer": "Staff meeting at five.",
    "ar": "اجتماع الجهاز الساعة خمسة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I have a list.» — إيه اللي بيطلبه؟",
    "options": [
     "اجتماع الجهاز الساعة خمسة.",
     "اكتب تقرير قصير.",
     "أشوفك الأسبوع الجاي.",
     "عندي قائمة."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي قائمة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ملاحظة» — تقول إيه في الملعب؟",
    "options": [
     "note",
     "staff meeting",
     "report",
     "list"
    ],
    "answer": 0,
    "why": "ملاحظة = note"
   }
  ],
  "quiz": [
   {
    "q": "«مين المدرب؟» =؟",
    "options": [
     "Who is the coach?",
     "Where is the coach?",
     "What is the coach?"
    ],
    "answer": 0,
    "why": "who = مين."
   },
   {
    "q": "«ممكن آخد الملعب؟» =؟",
    "options": [
     "I have pitch?",
     "Can I have the pitch?",
     "Can I go the pitch?"
    ],
    "answer": 1,
    "why": "Can I have = ممكن آخد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "staff meeting",
     "back": "اجتماع الجهاز"
    },
    {
     "front": "report",
     "back": "تقرير"
    },
    {
     "front": "note",
     "back": "ملاحظة"
    },
    {
     "front": "list",
     "back": "قائمة"
    },
    {
     "front": "ready",
     "back": "جاهز"
    },
    {
     "front": "next week",
     "back": "الأسبوع الجاي"
    }
   ],
   "prev": [
    "U1-4-L01",
    "U1-4-L02",
    "U1-4-L03",
    "U1-4-L04",
    "U1-4-L05",
    "U1-4-L06",
    "U1-4-L07",
    "U1-4-L08",
    "U1-4-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 5 حاجات.",
   "bullets": [
    "Who is…? · How old is…? · his team · children · Can I have…?"
   ],
   "examples": [
    {
     "e": "Who is the coach?",
     "a": "مين المدرب؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "The staff meeting is at five.",
    "a": "اجتماع الجهاز الساعة خمسة."
   }
  ]
 },
 "U1-5-L01": {
  "id": "U1-5-L01",
  "titleEn": "Vocabulary review 1–150",
  "goal": "تراجع أهم 150 كلمة اتعلمتها من أول التطبيق لحد هنا.",
  "minutes": 25,
  "explain": [
   "المراجعة دي مش درس جديد — دي فرصة تتأكد إن الكلمات الأساسية ثابتة.",
   "الكلمات اللي هتلاقيها هنا هي الأكتر تكرارًا في شغلك اليومي.",
   "أي كلمة مش فاكرها، افتح درسها من الخريطة."
  ],
  "words": [
   {
    "en": "coach",
    "ar": "مدرب",
    "pron": "كوتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a coach.",
     "a": "ده مدرب."
    },
    "pitch": ""
   },
   {
    "en": "player",
    "ar": "لاعب",
    "pron": "پلاير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a player.",
     "a": "ده لاعب."
    },
    "pitch": ""
   },
   {
    "en": "team",
    "ar": "فريق",
    "pron": "تيم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The team is ready.",
     "a": "الفريق جاهز"
    },
    "pitch": ""
   },
   {
    "en": "match",
    "ar": "مباراة",
    "pron": "ماتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a match.",
     "a": "دي مباراة."
    },
    "pitch": ""
   },
   {
    "en": "pitch",
    "ar": "ملعب",
    "pron": "پيتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The pitch is dry.",
     "a": "الملعب ناشف"
    },
    "pitch": ""
   },
   {
    "en": "ball",
    "ar": "كورة",
    "pron": "بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass the ball.",
     "a": "مرّر الكورة"
    },
    "pitch": ""
   },
   {
    "en": "pass",
    "ar": "تمرير",
    "pron": "پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass the ball.",
     "a": "مرّر الكورة."
    },
    "pitch": ""
   },
   {
    "en": "shoot",
    "ar": "يسدد",
    "pron": "شوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoot first time!",
     "a": "سدد من أول لمسة"
    },
    "pitch": ""
   },
   {
    "en": "goal",
    "ar": "هدف/مرمى",
    "pron": "جول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He scored a goal.",
     "a": "سجل هدف"
    },
    "pitch": ""
   },
   {
    "en": "training",
    "ar": "تدريب",
    "pron": "ترينينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Training starts at six.",
     "a": "التدريب بيبدأ الساعة ستة"
    },
    "pitch": ""
   },
   {
    "en": "session",
    "ar": "حصة",
    "pron": "سيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The session is 60 minutes.",
     "a": "الحصة 60 دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "drill",
    "ar": "تمرين",
    "pron": "دريل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a drill.",
     "a": "ده تمرين."
    },
    "pitch": ""
   },
   {
    "en": "warm-up",
    "ar": "إحماء",
    "pron": "وورم أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We start with a warm-up.",
     "a": "بنبدأ بإحماء"
    },
    "pitch": ""
   },
   {
    "en": "player position",
    "ar": "مركز اللاعب",
    "pron": "پوزيشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "His position is central midfield.",
     "a": "مركزه وسط الملعب."
    },
    "pitch": ""
   },
   {
    "en": "fitness",
    "ar": "لياقة",
    "pron": "فيتنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Fitness is important.",
     "a": "اللياقة مهمة"
    },
    "pitch": ""
   },
   {
    "en": "speed",
    "ar": "سرعة",
    "pron": "سپيد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Speed wins duels.",
     "a": "السرعة بتكسب الالتحامات"
    },
    "pitch": ""
   },
   {
    "en": "strength",
    "ar": "قوة",
    "pron": "سترينجث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Strength training is on Monday.",
     "a": "تدريب القوة يوم الاتنين"
    },
    "pitch": ""
   },
   {
    "en": "recovery",
    "ar": "استشفاء",
    "pron": "ريكَڤري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recovery takes two days.",
     "a": "الاستشفاء بياخد يومين"
    },
    "pitch": ""
   },
   {
    "en": "injury",
    "ar": "إصابة",
    "pron": "إنجري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He has a small injury.",
     "a": "عنده إصابة صغيرة"
    },
    "pitch": ""
   },
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a plan.",
     "a": "دي خطة."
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
     "e": "I work every day.",
     "a": "بشتغل كل يوم."
    },
    {
     "e": "I need water.",
     "a": "محتاج مية."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The team is ready for the match.",
     "a": "الفريق جاهز للمباراة."
    },
    {
     "e": "Plan the session before training.",
     "a": "خطّط الحصة قبل التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 15 كلمة من غير ما تبص",
    "model": "coach, player, team, match, pitch, ball, pass, shoot, goal, training, session, drill, warm-up, fitness, plan"
   },
   {
    "type": "write",
    "prompt": "اكتب 10 كلمات كورة",
    "model": "ball, pitch, goal, team, coach, player, match, pass, shoot, drill"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «coach»؟",
    "options": [
     "لاعب",
     "مدرب",
     "فريق",
     "مباراة"
    ],
    "answer": 1,
    "why": "coach = مدرب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «لاعب» — أنهي كلمة إنجليزية؟",
    "options": [
     "coach",
     "team",
     "player",
     "match"
    ],
    "answer": 2,
    "why": "لاعب = player"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "for",
     "the",
     "team",
     "ready",
     "match."
    ],
    "answer": "The team is ready for the match.",
    "ar": "الفريق جاهز للمباراة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I work every day.» — إيه اللي بيطلبه؟",
    "options": [
     "الفريق جاهز للمباراة.",
     "خطّط الحصة قبل التدريب.",
     "محتاج مية.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «فريق» — تقول إيه في الملعب؟",
    "options": [
     "team",
     "coach",
     "player",
     "match"
    ],
    "answer": 0,
    "why": "فريق = team"
   }
  ],
  "quiz": [
   {
    "q": "session معناها؟",
    "options": [
     "مباراة",
     "ملعب",
     "حصة تدريب"
    ],
    "answer": 2,
    "why": "session = حصة."
   },
   {
    "q": "recovery معناها؟",
    "options": [
     "استشفاء",
     "إصابة",
     "سرعة"
    ],
    "answer": 0,
    "why": "recovery = استشفاء."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "coach",
     "back": "مدرب"
    },
    {
     "front": "player",
     "back": "لاعب"
    },
    {
     "front": "team",
     "back": "فريق"
    },
    {
     "front": "match",
     "back": "مباراة"
    },
    {
     "front": "pitch",
     "back": "ملعب"
    },
    {
     "front": "ball",
     "back": "كورة"
    },
    {
     "front": "pass",
     "back": "تمرير"
    },
    {
     "front": "shoot",
     "back": "يسدد"
    }
   ],
   "prev": [
    "U1-4-L10"
   ]
  },
  "simpler": {
   "intro": "10 كلمات بس.",
   "bullets": [
    "coach · player · team · ball · pass · shoot · goal · pitch · match · plan"
   ],
   "examples": [
    {
     "e": "coach",
     "a": "مدرب"
    }
   ]
  },
  "altExamples": [
   {
    "e": "The drill is ten minutes.",
    "a": "التمرين عشر دقايق."
   }
  ]
 },
 "U1-5-L02": {
  "id": "U1-5-L02",
  "titleEn": "Review of hard sounds",
  "goal": "تراجع الأصوات الصعبة P / V / TH / NG وتسمع نفسك.",
  "minutes": 20,
  "explain": [
   "الأصوات دي هي اللي بتفرّق بين مدرب مفهوم ومدرب مش مفهوم.",
   "P = پ (نفخة)، V = ڤ (صوت)، TH = ث/ذ (لسان بين الأسنان)، NG = صوت أنفي.",
   "دي مراجعة عملية: قول الأزواج واسمع نفسك."
  ],
  "words": [
   {
    "en": "pass",
    "ar": "يمرر",
    "pron": "پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass the ball.",
     "a": "مرّر الكورة"
    },
    "pitch": ""
   },
   {
    "en": "bass",
    "ar": "طبقة صوت غليظة",
    "pron": "باس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Not a football word.",
     "a": "مش كلمة كورة"
    },
    "pitch": ""
   },
   {
    "en": "voice",
    "ar": "صوت",
    "pron": "ڤويس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use your voice.",
     "a": "استخدم صوتك"
    },
    "pitch": ""
   },
   {
    "en": "face",
    "ar": "وش",
    "pron": "فيس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Face the ball.",
     "a": "اتجه للكورة"
    },
    "pitch": ""
   },
   {
    "en": "three",
    "ar": "تلاتة",
    "pron": "ثري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Three laps.",
     "a": "تلات لفات"
    },
    "pitch": ""
   },
   {
    "en": "tree",
    "ar": "شجرة",
    "pron": "تري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A tree near the pitch.",
     "a": "شجرة جنب الملعب"
    },
    "pitch": ""
   },
   {
    "en": "thing",
    "ar": "حاجة",
    "pron": "ثينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One thing at a time.",
     "a": "حاجة واحدة في المرة"
    },
    "pitch": ""
   },
   {
    "en": "running",
    "ar": "جري",
    "pron": "رَنينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Running drill.",
     "a": "تمرين جري"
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
     "e": "Very good, thank you.",
     "a": "كويس جدًا، شكرًا."
    },
    {
     "e": "Three tickets, please.",
     "a": "تلات تذاكر لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Pass with your left foot.",
     "a": "مرّر بقدمك الشمال."
    },
    {
     "e": "Use your voice on the pitch.",
     "a": "استخدم صوتك في الملعب."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول الأزواج: pass/bass · voice/face · three/tree",
    "model": "pass, bass, voice, face, three, tree"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 كلمات فيها p",
    "model": "pass, pitch, player"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «pass»؟",
    "options": [
     "طبقة صوت غليظة",
     "يمرر",
     "صوت",
     "وش"
    ],
    "answer": 1,
    "why": "pass = يمرر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «طبقة صوت غليظة» — أنهي كلمة إنجليزية؟",
    "options": [
     "pass",
     "voice",
     "bass",
     "face"
    ],
    "answer": 2,
    "why": "طبقة صوت غليظة = bass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Pass",
     "with",
     "your",
     "left",
     "foot."
    ],
    "answer": "Pass with your left foot.",
    "ar": "مرّر بقدمك الشمال."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Very good, thank you.» — إيه اللي بيطلبه؟",
    "options": [
     "مرّر بقدمك الشمال.",
     "استخدم صوتك في الملعب.",
     "تلات تذاكر لو سمحت.",
     "كويس جدًا، شكرًا."
    ],
    "answer": 3,
    "why": "الجملة معناها: كويس جدًا، شكرًا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «صوت» — تقول إيه في الملعب؟",
    "options": [
     "voice",
     "pass",
     "bass",
     "face"
    ],
    "answer": 0,
    "why": "صوت = voice"
   }
  ],
  "quiz": [
   {
    "q": "V بتتنطق؟",
    "options": [
     "ب",
     "ڤ",
     "ف"
    ],
    "answer": 1,
    "why": "V = ڤ."
   },
   {
    "q": "TH في three؟",
    "options": [
     "ت",
     "س",
     "ث"
    ],
    "answer": 2,
    "why": "اللسان بين الأسنان."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "pass",
     "back": "يمرر"
    },
    {
     "front": "bass",
     "back": "طبقة صوت غليظة"
    },
    {
     "front": "voice",
     "back": "صوت"
    },
    {
     "front": "face",
     "back": "وش"
    },
    {
     "front": "three",
     "back": "تلاتة"
    },
    {
     "front": "tree",
     "back": "شجرة"
    },
    {
     "front": "thing",
     "back": "حاجة"
    },
    {
     "front": "running",
     "back": "جري"
    }
   ],
   "prev": [
    "U1-5-L01"
   ]
  },
  "simpler": {
   "intro": "صوت واحد: P.",
   "bullets": [
    "pass = پاس مش باس"
   ],
   "examples": [
    {
     "e": "pass",
     "a": "پاس"
    }
   ]
  },
  "altExamples": [
   {
    "e": "voice",
    "a": "ڤويس"
   }
  ]
 },
 "U1-5-L03": {
  "id": "U1-5-L03",
  "titleEn": "Reading: a short player card",
  "goal": "تقرأ بطاقة لاعب قصيرة وتطلع منها المعلومات.",
  "minutes": 20,
  "explain": [
   "بطاقة اللاعب فيها: الاسم، العمر، المركز، نقاط القوة، ونقطة التحسين.",
   "القراءة هنا مش ترجمة كلمة بكلمة — دور على المعلومة.",
   "ده نفس الشكل اللي هتكتبه في التقرير."
  ],
  "words": [
   {
    "en": "name",
    "ar": "اسم",
    "pron": "نيم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "His name is Ali.",
     "a": "اسمه علي"
    },
    "pitch": ""
   },
   {
    "en": "age",
    "ar": "عمر",
    "pron": "إيج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Age: twelve.",
     "a": "العمر: 12"
    },
    "pitch": ""
   },
   {
    "en": "position",
    "ar": "مركز",
    "pron": "پوزيشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Position: winger.",
     "a": "المركز: جناح"
    },
    "pitch": ""
   },
   {
    "en": "strength",
    "ar": "قوة",
    "pron": "سترينجث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Strength: speed.",
     "a": "القوة: السرعة"
    },
    "pitch": ""
   },
   {
    "en": "weakness",
    "ar": "ضعف",
    "pron": "ويكنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Weakness: left foot.",
     "a": "الضعف: القدم الشمال"
    },
    "pitch": ""
   },
   {
    "en": "card",
    "ar": "بطاقة",
    "pron": "كارد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Player card.",
     "a": "بطاقة لاعب"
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
     "e": "Write your name and age.",
     "a": "اكتب اسمك وعمرك."
    },
    {
     "e": "What is your position?",
     "a": "مركزك إيه؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Position: central midfielder.",
     "a": "المركز: وسط ملعب."
    },
    {
     "e": "Strength: passing and vision.",
     "a": "القوة: التمرير والرؤية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب بطاقة لاعب في 4 سطور",
    "model": "Name: Ali. Age: twelve. Position: winger. Strength: speed. Weakness: left foot."
   },
   {
    "type": "say",
    "prompt": "اقرا بطاقة لاعب بصوت عالي",
    "model": "Name: Omar. Age: thirteen. Position: defender. Strength: duels."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «name»؟",
    "options": [
     "عمر",
     "اسم",
     "مركز",
     "قوة"
    ],
    "answer": 1,
    "why": "name = اسم"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عمر» — أنهي كلمة إنجليزية؟",
    "options": [
     "name",
     "position",
     "age",
     "strength"
    ],
    "answer": 2,
    "why": "عمر = age"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "central",
     "Position:",
     "midfielder."
    ],
    "answer": "Position: central midfielder.",
    "ar": "المركز: وسط ملعب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Write your name and age.» — إيه اللي بيطلبه؟",
    "options": [
     "المركز: وسط ملعب.",
     "القوة: التمرير والرؤية.",
     "مركزك إيه؟",
     "اكتب اسمك وعمرك."
    ],
    "answer": 3,
    "why": "الجملة معناها: اكتب اسمك وعمرك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مركز» — تقول إيه في الملعب؟",
    "options": [
     "position",
     "name",
     "age",
     "strength"
    ],
    "answer": 0,
    "why": "مركز = position"
   }
  ],
  "quiz": [
   {
    "q": "strength معناها في البطاقة؟",
    "options": [
     "نقطة قوة",
     "طول",
     "سرعة"
    ],
    "answer": 0,
    "why": "strength = نقطة القوة."
   },
   {
    "q": "weakness معناها؟",
    "options": [
     "مركز",
     "نقطة ضعف",
     "قوة"
    ],
    "answer": 1,
    "why": "weakness = نقطة ضعف."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "name",
     "back": "اسم"
    },
    {
     "front": "age",
     "back": "عمر"
    },
    {
     "front": "position",
     "back": "مركز"
    },
    {
     "front": "strength",
     "back": "قوة"
    },
    {
     "front": "weakness",
     "back": "ضعف"
    },
    {
     "front": "card",
     "back": "بطاقة"
    }
   ],
   "prev": [
    "U1-5-L02"
   ]
  },
  "simpler": {
   "intro": "4 حقول بس.",
   "bullets": [
    "name · age · position · strength"
   ],
   "examples": [
    {
     "e": "Position: winger.",
     "a": "المركز: جناح."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Weakness: left foot.",
    "a": "الضعف: القدم الشمال."
   }
  ]
 },
 "U1-5-L04": {
  "id": "U1-5-L04",
  "titleEn": "Writing: five sentences about me",
  "goal": "تكتب 5 جمل عن نفسك وشغلك صح.",
  "minutes": 22,
  "explain": [
   "الخمس جمل: اسمك، شغلك، مكانك، فريقك، وحاجة بتحبها في شغلك.",
   "استخدم اللي اتعلمته: I am · I work · my team · I usually.",
   "اكتب وبعدها اقرا بصوت عالي — ده بيثبّت الجمل."
  ],
  "words": [
   {
    "en": "write",
    "ar": "يكتب",
    "pron": "رايت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Write five sentences.",
     "a": "اكتب خمس جمل"
    },
    "pitch": ""
   },
   {
    "en": "sentence",
    "ar": "جملة",
    "pron": "سنتنس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "One sentence, please.",
     "a": "جملة واحدة لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "about",
    "ar": "عن",
    "pron": "أباوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "About me.",
     "a": "عني"
    },
    "pitch": ""
   },
   {
    "en": "favorite",
    "ar": "المفضل",
    "pron": "فيڤرت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "My favorite drill.",
     "a": "تمريني المفضل"
    },
    "pitch": ""
   },
   {
    "en": "because",
    "ar": "لأن",
    "pron": "بيكوز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Because I like passing.",
     "a": "لأني بحب التمرير"
    },
    "pitch": ""
   },
   {
    "en": "enjoy",
    "ar": "يستمتع",
    "pron": "إنجوي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I enjoy training.",
     "a": "بستمتع بالتدريب"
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
     "e": "I enjoy my work.",
     "a": "بستمتع بشغلي."
    },
    {
     "e": "My favorite food is rice.",
     "a": "أكلي المفضل الرز."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I enjoy training young players.",
     "a": "بستمتع بتدريب الصغيرين."
    },
    {
     "e": "My favorite drill is passing.",
     "a": "تمريني المفضل التمرير."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل عن نفسك",
    "model": "My name is Mohamed. I am a football coach. I work in Cairo. My team is under 12. I enjoy training young players."
   },
   {
    "type": "say",
    "prompt": "اقرا الخمس جمل بصوت عالي",
    "model": "My name is Mohamed. I am a coach. I work with young players. My team is under 12. I enjoy my work."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «write»؟",
    "options": [
     "جملة",
     "يكتب",
     "عن",
     "المفضل"
    ],
    "answer": 1,
    "why": "write = يكتب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «جملة» — أنهي كلمة إنجليزية؟",
    "options": [
     "write",
     "about",
     "sentence",
     "favorite"
    ],
    "answer": 2,
    "why": "جملة = sentence"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "enjoy",
     "young",
     "training",
     "players."
    ],
    "answer": "I enjoy training young players.",
    "ar": "بستمتع بتدريب الصغيرين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I enjoy my work.» — إيه اللي بيطلبه؟",
    "options": [
     "بستمتع بتدريب الصغيرين.",
     "تمريني المفضل التمرير.",
     "أكلي المفضل الرز.",
     "بستمتع بشغلي."
    ],
    "answer": 3,
    "why": "الجملة معناها: بستمتع بشغلي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «عن» — تقول إيه في الملعب؟",
    "options": [
     "about",
     "write",
     "sentence",
     "favorite"
    ],
    "answer": 0,
    "why": "عن = about"
   }
  ],
  "quiz": [
   {
    "q": "«أنا بستمتع» =؟",
    "options": [
     "I like it much",
     "I am enjoy",
     "I enjoy"
    ],
    "answer": 2,
    "why": "I enjoy + اسم/فعل+ing."
   },
   {
    "q": "because بتوضح؟",
    "options": [
     "السبب",
     "المكان",
     "الوقت"
    ],
    "answer": 0,
    "why": "because = لأن."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "write",
     "back": "يكتب"
    },
    {
     "front": "sentence",
     "back": "جملة"
    },
    {
     "front": "about",
     "back": "عن"
    },
    {
     "front": "favorite",
     "back": "المفضل"
    },
    {
     "front": "because",
     "back": "لأن"
    },
    {
     "front": "enjoy",
     "back": "يستمتع"
    }
   ],
   "prev": [
    "U1-5-L03"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس.",
   "bullets": [
    "My name is… · I am a coach · I work with…"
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
    "e": "I enjoy my work because I love football.",
    "a": "بستمتع بشغلي لأني بحب الكورة."
   }
  ]
 },
 "U1-5-L05": {
  "id": "U1-5-L05",
  "titleEn": "Speaking: 60 seconds about my job",
  "goal": "تتكلم 60 ثانية عن شغلك من غير توقف.",
  "minutes": 20,
  "explain": [
   "الـ60 ثانية دي هي أول اختبار حقيقي: تقدر تتكلم عن شغلك؟",
   "الترتيب: مين إنت → بتشتغل فين → مع مين → إيه أصعب حاجة → إيه اللي بتحبه.",
   "متقلقش من الغلط — قف بس متسكتش."
  ],
  "words": [
   {
    "en": "speak",
    "ar": "يتكلم",
    "pron": "سپيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Speak slowly.",
     "a": "اتكلم ببطء"
    },
    "pitch": ""
   },
   {
    "en": "job",
    "ar": "شغل",
    "pron": "جوب",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My job is coaching.",
     "a": "شغلي التدريب"
    },
    "pitch": ""
   },
   {
    "en": "hard",
    "ar": "صعب",
    "pron": "هارد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The hardest part is planning.",
     "a": "أصعب حاجة التخطيط"
    },
    "pitch": ""
   },
   {
    "en": "easy",
    "ar": "سهل",
    "pron": "إيزي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Passing is easy for him.",
     "a": "التمرير سهل عليه"
    },
    "pitch": ""
   },
   {
    "en": "challenge",
    "ar": "تحدي",
    "pron": "تشالنج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My challenge is English.",
     "a": "تحديي الإنجليزي"
    },
    "pitch": ""
   },
   {
    "en": "goal",
    "ar": "هدف",
    "pron": "جول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My goal is B1.",
     "a": "هدفي B1"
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
     "e": "My job is good.",
     "a": "شغلي كويس."
    },
    {
     "e": "The hard part is English.",
     "a": "الجزء الصعب الإنجليزي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "My goal is to coach in English.",
     "a": "هدفي أدرب بالإنجليزي."
    },
    {
     "e": "The challenge is the language.",
     "a": "التحدي هو اللغة."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "اتكلم 60 ثانية عن شغلك",
    "model": "My name is Mohamed. I am a football coach in Cairo. I work with young players, under 12. The hardest part is planning every session. I enjoy training and I want to coach in English."
   },
   {
    "type": "write",
    "prompt": "اكتب نفس الكلام في 4 جمل",
    "model": "I am a coach in Cairo. I work with young players. Planning is the hard part. I want to coach in English."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «speak»؟",
    "options": [
     "شغل",
     "يتكلم",
     "صعب",
     "سهل"
    ],
    "answer": 1,
    "why": "speak = يتكلم"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شغل» — أنهي كلمة إنجليزية؟",
    "options": [
     "speak",
     "hard",
     "job",
     "easy"
    ],
    "answer": 2,
    "why": "شغل = job"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "My",
     "is",
     "to",
     "in",
     "goal",
     "coach",
     "English."
    ],
    "answer": "My goal is to coach in English.",
    "ar": "هدفي أدرب بالإنجليزي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My job is good.» — إيه اللي بيطلبه؟",
    "options": [
     "هدفي أدرب بالإنجليزي.",
     "التحدي هو اللغة.",
     "الجزء الصعب الإنجليزي.",
     "شغلي كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: شغلي كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «صعب» — تقول إيه في الملعب؟",
    "options": [
     "hard",
     "speak",
     "job",
     "easy"
    ],
    "answer": 0,
    "why": "صعب = hard"
   }
  ],
  "quiz": [
   {
    "q": "أهم حاجة في الكلام 60 ثانية؟",
    "options": [
     "تستخدم كلمات صعبة",
     "متسكتش",
     "تتكلم بسرعة"
    ],
    "answer": 1,
    "why": "الاستمرار أهم من الكمال."
   },
   {
    "q": "challenge معناها؟",
    "options": [
     "سهل",
     "هدف",
     "تحدي"
    ],
    "answer": 2,
    "why": "challenge = تحدي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "speak",
     "back": "يتكلم"
    },
    {
     "front": "job",
     "back": "شغل"
    },
    {
     "front": "hard",
     "back": "صعب"
    },
    {
     "front": "easy",
     "back": "سهل"
    },
    {
     "front": "challenge",
     "back": "تحدي"
    },
    {
     "front": "goal",
     "back": "هدف"
    }
   ],
   "prev": [
    "U1-5-L04"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس في 20 ثانية.",
   "bullets": [
    "اسمك · شغلك · فريقك"
   ],
   "examples": [
    {
     "e": "I am a coach. I work with young players.",
     "a": "أنا مدرب. بشتغل مع صغيرين."
    }
   ]
  },
  "altExamples": [
   {
    "e": "My goal is B1.",
    "a": "هدفي B1."
   }
  ]
 },
 "U1-5-L06": {
  "id": "U1-5-L06",
  "titleEn": "Listening: three short exchanges",
  "goal": "تفهم 3 محادثات قصيرة وتطلع منها المعلومة.",
  "minutes": 20,
  "explain": [
   "المحادثات القصيرة هي الواقع: سؤال ورد، في الملعب أو المكتب.",
   "اسمع: مين بيسأل، عن إيه، والإجابة إيه.",
   "لو مفهمتش كلمة، كمّل — المعنى بيوضح من الباقي."
  ],
  "words": [
   {
    "en": "hear",
    "ar": "يسمع",
    "pron": "هير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I can't hear you.",
     "a": "مش سامعك"
    },
    "pitch": ""
   },
   {
    "en": "say",
    "ar": "يقول",
    "pron": "سيه",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "What did you say?",
     "a": "قلت إيه؟"
    },
    "pitch": ""
   },
   {
    "en": "mean",
    "ar": "يعني",
    "pron": "مين",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "What does it mean?",
     "a": "معناها إيه؟"
    },
    "pitch": ""
   },
   {
    "en": "repeat",
    "ar": "يكرر",
    "pron": "ريپيت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Repeat, please.",
     "a": "كرر لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "question",
    "ar": "سؤال",
    "pron": "كويستشن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "One question.",
     "a": "سؤال واحد"
    },
    "pitch": ""
   },
   {
    "en": "understand",
    "ar": "يفهم",
    "pron": "أندرستاند",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I understand now.",
     "a": "فهمت دلوقتي"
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
     "e": "Sorry, what did you say?",
     "a": "معلش، قلت إيه؟"
    },
    {
     "e": "I understand now.",
     "a": "فهمت دلوقتي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Repeat the instruction, please.",
     "a": "كرر التعليمات لو سمحت."
    },
    {
     "e": "Do you understand?",
     "a": "إنت فاهم؟"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول الجمل اللي تستخدمها لما متفهمش",
    "model": "Sorry, what did you say? Can you repeat, please? I don't understand."
   },
   {
    "type": "write",
    "prompt": "اكتب «معناها إيه؟»",
    "model": "What does it mean?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «hear»؟",
    "options": [
     "يقول",
     "يسمع",
     "يعني",
     "يكرر"
    ],
    "answer": 1,
    "why": "hear = يسمع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يقول» — أنهي كلمة إنجليزية؟",
    "options": [
     "hear",
     "mean",
     "say",
     "repeat"
    ],
    "answer": 2,
    "why": "يقول = say"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Repeat",
     "please.",
     "instruction,"
    ],
    "answer": "Repeat the instruction, please.",
    "ar": "كرر التعليمات لو سمحت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Sorry, what did you say?» — إيه اللي بيطلبه؟",
    "options": [
     "كرر التعليمات لو سمحت.",
     "إنت فاهم؟",
     "فهمت دلوقتي.",
     "معلش، قلت إيه؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: معلش، قلت إيه؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يعني» — تقول إيه في الملعب؟",
    "options": [
     "mean",
     "hear",
     "say",
     "repeat"
    ],
    "answer": 0,
    "why": "يعني = mean"
   }
  ],
  "quiz": [
   {
    "q": "«قلت إيه؟» =؟",
    "options": [
     "What did you say?",
     "What you said?",
     "Say what?"
    ],
    "answer": 0,
    "why": "What did you say?"
   },
   {
    "q": "mean معناها؟",
    "options": [
     "يقول",
     "يعني",
     "يسمع"
    ],
    "answer": 1,
    "why": "mean = يعني."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "hear",
     "back": "يسمع"
    },
    {
     "front": "say",
     "back": "يقول"
    },
    {
     "front": "mean",
     "back": "يعني"
    },
    {
     "front": "repeat",
     "back": "يكرر"
    },
    {
     "front": "question",
     "back": "سؤال"
    },
    {
     "front": "understand",
     "back": "يفهم"
    }
   ],
   "prev": [
    "U1-5-L05"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: Sorry?",
   "bullets": [
    "Sorry? = معلش؟"
   ],
   "examples": [
    {
     "e": "Sorry?",
     "a": "معلش؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Can you repeat, please?",
    "a": "ممكن تكرر لو سمحت؟"
   }
  ]
 },
 "U1-5-L07": {
  "id": "U1-5-L07",
  "titleEn": "Common Egyptian-learner errors at A1",
  "goal": "تتجنب أشهر 8 أخطاء بيعملها المصري في A1.",
  "minutes": 22,
  "explain": [
   "الأخطاء دي مش عيب — دي حاجات كلنا بنعملها، وليها سبب واضح.",
   "١) تسيب a: «I am coach» → الصح: I am a coach.",
   "٢) تنطق P زي B. ٣) تضيف حركة بين الساكنين. ٤) تنسى -s مع he/she.",
   "٥) تقول «I have 18 years» → الصح: I am 18. ٦) تخلط his/her.",
   "٧) تقول «I go to home» → الصح: I go home. ٨) تترجم حرفيًا من العربي."
  ],
  "words": [
   {
    "en": "mistake",
    "ar": "غلطة (اسم)",
    "pron": "مِستيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One mistake, no problem.",
     "a": "غلطة واحدة، مفيش مشكلة"
    },
    "pitch": ""
   },
   {
    "en": "correct",
    "ar": "صح",
    "pron": "كوركت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "That is correct.",
     "a": "ده صح"
    },
    "pitch": ""
   },
   {
    "en": "wrong",
    "ar": "غلط (صفة)",
    "pron": "رونج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a wrong.",
     "a": "ده غلط (صفة)."
    },
    "pitch": ""
   },
   {
    "en": "try",
    "ar": "يحاول",
    "pron": "تراي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Try again.",
     "a": "حاول تاني"
    },
    "pitch": ""
   },
   {
    "en": "fix",
    "ar": "يصلّح",
    "pron": "فيكس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Fix the mistake.",
     "a": "صلّح الغلط"
    },
    "pitch": ""
   },
   {
    "en": "careful",
    "ar": "خد بالك",
    "pron": "كيرفول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Be careful with a/an.",
     "a": "خد بالك من a/an"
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
     "e": "I am 18 years old.",
     "a": "عندي 18 سنة."
    },
    {
     "e": "I go home.",
     "a": "بروح البيت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He passes the ball.",
     "a": "هو بيمرر الكورة."
    },
    {
     "e": "Her team is ready.",
     "a": "فريقها جاهز."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "صلّح: I am coach. I have 18 years. He pass the ball.",
    "model": "I am a coach. I am 18 years old. He passes the ball."
   },
   {
    "type": "say",
    "prompt": "قول الجمل الصح 3 مرات",
    "model": "I am a coach. I am eighteen. He passes the ball."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «mistake»؟",
    "options": [
     "صح",
     "غلطة (اسم)",
     "غلط (صفة)",
     "يحاول"
    ],
    "answer": 1,
    "why": "mistake = غلطة (اسم)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «صح» — أنهي كلمة إنجليزية؟",
    "options": [
     "mistake",
     "wrong",
     "correct",
     "try"
    ],
    "answer": 2,
    "why": "صح = correct"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "the",
     "ball.",
     "passes"
    ],
    "answer": "He passes the ball.",
    "ar": "هو بيمرر الكورة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I am 18 years old.» — إيه اللي بيطلبه؟",
    "options": [
     "هو بيمرر الكورة.",
     "فريقها جاهز.",
     "بروح البيت.",
     "عندي 18 سنة."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي 18 سنة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «غلط (صفة)» — تقول إيه في الملعب؟",
    "options": [
     "wrong",
     "mistake",
     "correct",
     "try"
    ],
    "answer": 0,
    "why": "غلط (صفة) = wrong"
   }
  ],
  "quiz": [
   {
    "q": "الصح: «أنا مدرب»",
    "options": [
     "I am coach.",
     "I coach am.",
     "I am a coach."
    ],
    "answer": 2,
    "why": "لازم a قبل الوظيفة."
   },
   {
    "q": "الصح: «عندي 18 سنة»",
    "options": [
     "I am 18 years old.",
     "I have 18 years.",
     "I am 18 years."
    ],
    "answer": 0,
    "why": "العمر بـ be مش have."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "mistake",
     "back": "غلطة (اسم)"
    },
    {
     "front": "correct",
     "back": "صح"
    },
    {
     "front": "wrong",
     "back": "غلط (صفة)"
    },
    {
     "front": "try",
     "back": "يحاول"
    },
    {
     "front": "fix",
     "back": "يصلّح"
    },
    {
     "front": "careful",
     "back": "خد بالك"
    }
   ],
   "prev": [
    "U1-5-L06"
   ]
  },
  "simpler": {
   "intro": "خطأين بس: a + العمر.",
   "bullets": [
    "I am a coach · I am 18 years old"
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
    "e": "He passes the ball.",
    "a": "هو بيمرر الكورة."
   }
  ]
 },
 "U1-5-L08": {
  "id": "U1-5-L08",
  "titleEn": "Project: explaining a simple drill",
  "goal": "تشرح تمرين بسيط بالإنجليزي من أوله لآخره — مشروع الوحدة.",
  "minutes": 25,
  "explain": [
   "ده مشروع الوحدة: تختار تمرين، وتشرحه في 5 جمل.",
   "الهيكل: الهدف → التنظيم → الخطوات → الوقت → سؤال.",
   "ده نفس اللي هتعمله في الملعب بكرة."
  ],
  "words": [
   {
    "en": "project",
    "ar": "مشروع",
    "pron": "پروجيكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a project.",
     "a": "ده مشروع."
    },
    "pitch": ""
   },
   {
    "en": "aim",
    "ar": "هدف",
    "pron": "إيم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The aim is passing.",
     "a": "الهدف التمرير"
    },
    "pitch": ""
   },
   {
    "en": "organisation",
    "ar": "تنظيم",
    "pron": "أورجنايزيشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Organisation: two lines.",
     "a": "التنظيم: خطين"
    },
    "pitch": ""
   },
   {
    "en": "equipment",
    "ar": "أدوات",
    "pron": "إكويپمنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Equipment: balls and cones.",
     "a": "الأدوات: كور ومخاريط"
    },
    "pitch": ""
   },
   {
    "en": "rule",
    "ar": "قاعدة",
    "pron": "رول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One rule: two touches.",
     "a": "قاعدة واحدة: لمستين"
    },
    "pitch": ""
   },
   {
    "en": "progress",
    "ar": "تقدم",
    "pron": "پروجريس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good progress today.",
     "a": "تقدم كويس النهاردة"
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
     "e": "Good progress!",
     "a": "تقدم كويس!"
    },
    {
     "e": "What is the aim?",
     "a": "الهدف إيه؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The aim is passing under pressure.",
     "a": "الهدف التمرير تحت الضغط."
    },
    {
     "e": "Equipment: ten balls, twenty cones.",
     "a": "الأدوات: عشر كور، عشرين مخروط."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب شرح تمرين في 5 جمل",
    "model": "The aim is passing. Organisation: two lines, ten meters. Pass and follow. Ten minutes. Any questions?"
   },
   {
    "type": "say",
    "prompt": "اشرح التمرين بصوت عالي كأنك في الملعب",
    "model": "Listen. The aim is passing. Two lines, ten meters. Pass and follow. Ten minutes. Any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «project»؟",
    "options": [
     "هدف",
     "مشروع",
     "تنظيم",
     "أدوات"
    ],
    "answer": 1,
    "why": "project = مشروع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هدف» — أنهي كلمة إنجليزية؟",
    "options": [
     "project",
     "organisation",
     "aim",
     "equipment"
    ],
    "answer": 2,
    "why": "هدف = aim"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "aim",
     "under",
     "passing",
     "pressure."
    ],
    "answer": "The aim is passing under pressure.",
    "ar": "الهدف التمرير تحت الضغط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Good progress!» — إيه اللي بيطلبه؟",
    "options": [
     "الهدف التمرير تحت الضغط.",
     "الأدوات: عشر كور، عشرين مخروط.",
     "الهدف إيه؟",
     "تقدم كويس!"
    ],
    "answer": 3,
    "why": "الجملة معناها: تقدم كويس!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تنظيم» — تقول إيه في الملعب؟",
    "options": [
     "organisation",
     "project",
     "aim",
     "equipment"
    ],
    "answer": 0,
    "why": "تنظيم = organisation"
   }
  ],
  "quiz": [
   {
    "q": "أول حاجة في الشرح؟",
    "options": [
     "الوقت",
     "الهدف",
     "الأدوات"
    ],
    "answer": 1,
    "why": "الهدف الأول."
   },
   {
    "q": "equipment معناها؟",
    "options": [
     "هدف",
     "قاعدة",
     "أدوات"
    ],
    "answer": 2,
    "why": "equipment = أدوات."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "project",
     "back": "مشروع"
    },
    {
     "front": "aim",
     "back": "هدف"
    },
    {
     "front": "organisation",
     "back": "تنظيم"
    },
    {
     "front": "equipment",
     "back": "أدوات"
    },
    {
     "front": "rule",
     "back": "قاعدة"
    },
    {
     "front": "progress",
     "back": "تقدم"
    }
   ],
   "prev": [
    "U1-5-L07"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس: aim / organisation / time.",
   "bullets": [
    "The aim is passing. Two lines. Ten minutes."
   ],
   "examples": [
    {
     "e": "Ten minutes.",
     "a": "عشر دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "One rule: two touches.",
    "a": "قاعدة واحدة: لمستين."
   }
  ]
 },
 "U1-5-L09": {
  "id": "U1-5-L09",
  "titleEn": "A1.1 mid-test, four skills",
  "goal": "اختبار نصفي على 4 مهارات: استماع، قراءة، كتابة، وكلام.",
  "minutes": 25,
  "explain": [
   "الاختبار ده بيجمع كل حاجة في A1.1: be، الملكية، الأوامر، الوقت، الحصة، الوظايف، الأسئلة.",
   "لو عدّيت، إنت جاهز لـ A1.2 (روتين الحصة ومهارات اللعب).",
   "لو لأ، التطبيق هيرشح لك الدروس اللي محتاجة مراجعة."
  ],
  "words": [
   {
    "en": "exam",
    "ar": "امتحان",
    "pron": "إجزام",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The exam is short.",
     "a": "الامتحان قصير"
    },
    "pitch": ""
   },
   {
    "en": "pass",
    "ar": "ينجح",
    "pron": "پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "You pass the test.",
     "a": "إنت نجحت"
    },
    "pitch": ""
   },
   {
    "en": "fail",
    "ar": "يفشل",
    "pron": "فيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Don't worry if you fail.",
     "a": "متقلقش لو فشلت"
    },
    "pitch": ""
   },
   {
    "en": "score",
    "ar": "درجة",
    "pron": "سكور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good score.",
     "a": "درجة كويسة"
    },
    "pitch": ""
   },
   {
    "en": "skill",
    "ar": "مهارة",
    "pron": "سكيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Four skills.",
     "a": "أربع مهارات"
    },
    "pitch": ""
   },
   {
    "en": "result",
    "ar": "نتيجة",
    "pron": "ريزَلت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The result is good.",
     "a": "النتيجة كويسة"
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
     "e": "The result is good.",
     "a": "النتيجة كويسة."
    },
    {
     "e": "I passed!",
     "a": "نجحت!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Four skills: listening, reading, writing, speaking.",
     "a": "أربع مهارات: استماع، قراءة، كتابة، كلام."
    },
    {
     "e": "Good score, well done.",
     "a": "درجة كويسة، برافو."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل عن شغلك",
    "model": "I am a coach. I work with young players. My team is under 12. We train twice a week. I enjoy my work."
   },
   {
    "type": "say",
    "prompt": "اتكلم 60 ثانية عن شغلك",
    "model": "I am a football coach. I work in Cairo with young players. We train twice a week. My goal is to coach in English."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «exam»؟",
    "options": [
     "ينجح",
     "امتحان",
     "يفشل",
     "درجة"
    ],
    "answer": 1,
    "why": "exam = امتحان"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ينجح» — أنهي كلمة إنجليزية؟",
    "options": [
     "exam",
     "fail",
     "pass",
     "score"
    ],
    "answer": 2,
    "why": "ينجح = pass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Four",
     "skills:",
     "reading,",
     "writing,",
     "speaking.",
     "listening,"
    ],
    "answer": "Four skills: listening, reading, writing, speaking.",
    "ar": "أربع مهارات: استماع، قراءة، كتابة، كلام."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The result is good.» — إيه اللي بيطلبه؟",
    "options": [
     "أربع مهارات: استماع، قراءة، كتابة، كلام.",
     "درجة كويسة، برافو.",
     "أنا مدرب.",
     "النتيجة كويسة."
    ],
    "answer": 3,
    "why": "الجملة معناها: النتيجة كويسة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يفشل» — تقول إيه في الملعب؟",
    "options": [
     "fail",
     "exam",
     "pass",
     "score"
    ],
    "answer": 0,
    "why": "يفشل = fail"
   }
  ],
  "quiz": [
   {
    "q": "«نجحت» =؟",
    "options": [
     "I passed.",
     "I pass.",
     "I am pass."
    ],
    "answer": 0,
    "why": "الماضي: passed."
   },
   {
    "q": "score معناها؟",
    "options": [
     "مهارة",
     "درجة/نتيجة",
     "امتحان"
    ],
    "answer": 1,
    "why": "score = درجة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "exam",
     "back": "امتحان"
    },
    {
     "front": "pass",
     "back": "ينجح"
    },
    {
     "front": "fail",
     "back": "يفشل"
    },
    {
     "front": "score",
     "back": "درجة"
    },
    {
     "front": "skill",
     "back": "مهارة"
    },
    {
     "front": "result",
     "back": "نتيجة"
    }
   ],
   "prev": [
    "U1-5-L08"
   ]
  },
  "simpler": {
   "intro": "راجع 5 حاجات مهمة.",
   "bullets": [
    "I am a coach · my team · he passes · for ten minutes · Can I have…?"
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
    "e": "The result is good.",
    "a": "النتيجة كويسة."
   }
  ]
 },
 "U1-5-L10": {
  "id": "U1-5-L10",
  "titleEn": "Next week plan and error review",
  "goal": "تخطط أسبوعك الجاي وتراجع أخطاءك بنفسك.",
  "minutes": 20,
  "explain": [
   "الخطة: 3 دروس من A1.2 + مراجعة يومية 10 دقايق.",
   "مراجعة الأخطاء: افتح «تقدمي» وشوف أنهي بُعد أقل من 80%.",
   "الخطة المكتوبة بتفرق عن النية — اكتبها في تطبيق الملاحظات."
  ],
  "words": [
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Next week, three lessons.",
     "a": "الأسبوع الجاي، تلات دروس"
    },
    "pitch": ""
   },
   {
    "en": "daily",
    "ar": "يومي",
    "pron": "ديلي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Daily review.",
     "a": "مراجعة يومية"
    },
    "pitch": ""
   },
   {
    "en": "goal",
    "ar": "هدف",
    "pron": "جول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My goal is A1.2.",
     "a": "هدفي A1.2"
    },
    "pitch": ""
   },
   {
    "en": "mistake",
    "ar": "غلط",
    "pron": "مِستيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Review your mistakes.",
     "a": "راجع أخطاءك"
    },
    "pitch": ""
   },
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write the plan.",
     "a": "اكتب الخطة"
    },
    "pitch": ""
   },
   {
    "en": "progress",
    "ar": "تقدم",
    "pron": "پروجريس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check your progress.",
     "a": "شوف تقدمك"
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
     "e": "Next week I start again.",
     "a": "الأسبوع الجاي أبدأ تاني."
    },
    {
     "e": "Daily practice.",
     "a": "تدريب يومي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Plan the week with the staff.",
     "a": "خطّط الأسبوع مع الجهاز."
    },
    {
     "e": "Review the mistakes from the match.",
     "a": "راجع أخطاء المباراة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة أسبوعك الجاي في 3 جمل",
    "model": "Next week I do three lessons. I review every day for ten minutes. My goal is to finish A1.2."
   },
   {
    "type": "say",
    "prompt": "قول خطتك بصوت عالي",
    "model": "Next week, three lessons and daily review. My goal is A1.2."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «next week»؟",
    "options": [
     "يومي",
     "الأسبوع الجاي",
     "هدف",
     "غلط"
    ],
    "answer": 1,
    "why": "next week = الأسبوع الجاي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يومي» — أنهي كلمة إنجليزية؟",
    "options": [
     "next week",
     "goal",
     "daily",
     "mistake"
    ],
    "answer": 2,
    "why": "يومي = daily"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "the",
     "Plan",
     "week",
     "with",
     "staff."
    ],
    "answer": "Plan the week with the staff.",
    "ar": "خطّط الأسبوع مع الجهاز."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Next week I start again.» — إيه اللي بيطلبه؟",
    "options": [
     "خطّط الأسبوع مع الجهاز.",
     "راجع أخطاء المباراة.",
     "تدريب يومي.",
     "الأسبوع الجاي أبدأ تاني."
    ],
    "answer": 3,
    "why": "الجملة معناها: الأسبوع الجاي أبدأ تاني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «هدف» — تقول إيه في الملعب؟",
    "options": [
     "goal",
     "next week",
     "daily",
     "mistake"
    ],
    "answer": 0,
    "why": "هدف = goal"
   }
  ],
  "quiz": [
   {
    "q": "أفضل مراجعة؟",
    "options": [
     "مرة في الشهر طويلة",
     "قبل الاختبار بس",
     "يومية قصيرة"
    ],
    "answer": 2,
    "why": "المراجعة القصيرة اليومية بتثبّت."
   },
   {
    "q": "daily معناها؟",
    "options": [
     "يومي",
     "أسبوعي",
     "شهري"
    ],
    "answer": 0,
    "why": "daily = يومي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "next week",
     "back": "الأسبوع الجاي"
    },
    {
     "front": "daily",
     "back": "يومي"
    },
    {
     "front": "goal",
     "back": "هدف"
    },
    {
     "front": "mistake",
     "back": "غلط"
    },
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "progress",
     "back": "تقدم"
    }
   ],
   "prev": [
    "U1-5-L09"
   ]
  },
  "simpler": {
   "intro": "خطة في جملة.",
   "bullets": [
    "3 دروس + مراجعة 10 دقايق يوميًا"
   ],
   "examples": [
    {
     "e": "Daily review.",
     "a": "مراجعة يومية."
    }
   ]
  },
  "altExamples": [
   {
    "e": "My goal is A1.2.",
    "a": "هدفي A1.2."
   }
  ]
 },
 "U2-1-L01": {
  "id": "U2-1-L01",
  "titleEn": "Present simple forms",
  "goal": "تستخدم المضارع البسيط بكل صيغه في الكلام عن شغل الفريق.",
  "minutes": 22,
  "explain": [
   "المضارع البسيط للروتين والحقائق: I coach, you train, he plays, they run.",
   "مع he/she/it الفعل بياخد s: plays, trains, runs. وممكن es: goes, watches, passes.",
   "دي القاعدة اللي هتستخدمها في 70% من كلامك اليومي."
  ],
  "words": [
   {
    "en": "plays",
    "ar": "يلعب (هو)",
    "pron": "پلايز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He plays every day.",
     "a": "هو بيلعب كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "trains",
    "ar": "يتدرب (هو)",
    "pron": "ترينز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "She trains twice a week.",
     "a": "هي بتتدرب مرتين في الأسبوع"
    },
    "pitch": ""
   },
   {
    "en": "goes",
    "ar": "يروح (هو)",
    "pron": "جوز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He goes to the pitch.",
     "a": "هو بيروح الملعب"
    },
    "pitch": ""
   },
   {
    "en": "watches",
    "ar": "يتفرج (هو)",
    "pron": "واتشز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He watches video.",
     "a": "هو بيتفرج على فيديو"
    },
    "pitch": ""
   },
   {
    "en": "passes",
    "ar": "يمرر (هو)",
    "pron": "پاسز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He passes well.",
     "a": "هو بيمرر كويس"
    },
    "pitch": ""
   },
   {
    "en": "plays",
    "ar": "يلعبوا",
    "pron": "پلايز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They play on Friday.",
     "a": "بيلعبوا يوم الجمعة"
    },
    "pitch": ""
   },
   {
    "en": "go",
    "ar": "يروح",
    "pron": "جو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I go at five.",
     "a": "بروح الساعة خمسة"
    },
    "pitch": ""
   },
   {
    "en": "do",
    "ar": "يعمل",
    "pron": "دو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I do my plan.",
     "a": "بعمل خطتي"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "he/she/it + s",
   "body": "I/we/you/they + فعل مجرد · he/she/it + فعل + s (أو es بعد s/x/ch/sh: passes, watches, goes).",
   "examples": [
    {
     "e": "He plays. They play.",
     "a": "هو بيلعب. هم بيلعبوا."
    },
    {
     "e": "She watches the match.",
     "a": "هي بتتفرج على المباراة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "He works in a bank.",
     "a": "هو بيشتغل في بنك."
    },
    {
     "e": "They play football.",
     "a": "هم بيلعبوا كورة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He passes and moves.",
     "a": "بيمرر ويتحرك."
    },
    {
     "e": "They train on Tuesday.",
     "a": "بيتدربوا يوم التلات."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل: I / he / she / they",
    "model": "I coach. He plays. She trains. They run."
   },
   {
    "type": "say",
    "prompt": "احكي روتين الفريق",
    "model": "They train on Tuesday. He plays on Friday. She watches the video."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «plays»؟",
    "options": [
     "يتدرب (هو)",
     "يلعب (هو)",
     "يروح (هو)",
     "يتفرج (هو)"
    ],
    "answer": 1,
    "why": "plays = يلعب (هو)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يتدرب (هو)» — أنهي كلمة إنجليزية؟",
    "options": [
     "plays",
     "goes",
     "trains",
     "watches"
    ],
    "answer": 2,
    "why": "يتدرب (هو) = trains"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "and",
     "passes",
     "moves."
    ],
    "answer": "He passes and moves.",
    "ar": "بيمرر ويتحرك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He works in a bank.» — إيه اللي بيطلبه؟",
    "options": [
     "بيمرر ويتحرك.",
     "بيتدربوا يوم التلات.",
     "هم بيلعبوا كورة.",
     "هو بيشتغل في بنك."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو بيشتغل في بنك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يروح (هو)» — تقول إيه في الملعب؟",
    "options": [
     "goes",
     "plays",
     "trains",
     "watches"
    ],
    "answer": 0,
    "why": "يروح (هو) = goes"
   }
  ],
  "quiz": [
   {
    "q": "he + pass =؟",
    "options": [
     "he passing",
     "he passes",
     "he pass"
    ],
    "answer": 1,
    "why": "+es بعد s."
   },
   {
    "q": "they + train =؟",
    "options": [
     "they trains",
     "they training",
     "they train"
    ],
    "answer": 2,
    "why": "they + فعل مجرد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "plays",
     "back": "يلعب (هو)"
    },
    {
     "front": "trains",
     "back": "يتدرب (هو)"
    },
    {
     "front": "goes",
     "back": "يروح (هو)"
    },
    {
     "front": "watches",
     "back": "يتفرج (هو)"
    },
    {
     "front": "passes",
     "back": "يمرر (هو)"
    },
    {
     "front": "plays",
     "back": "يلعبوا"
    },
    {
     "front": "go",
     "back": "يروح"
    },
    {
     "front": "do",
     "back": "يعمل"
    }
   ],
   "prev": [
    "U1-5-L10"
   ]
  },
  "simpler": {
   "intro": "جملتين: He plays / They play.",
   "bullets": [
    "he + s · they من غير s"
   ],
   "examples": [
    {
     "e": "He plays.",
     "a": "هو بيلعب."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He goes to the pitch.",
    "a": "هو بيروح الملعب."
   }
  ]
 },
 "U2-1-L02": {
  "id": "U2-1-L02",
  "titleEn": "do/does questions and negatives",
  "goal": "تسأل وتنفي بالمضارع البسيط بـ do/does.",
  "minutes": 22,
  "explain": [
   "السؤال: Do you coach? / Does he play? — والفعل بيرجع مجرد بعد does.",
   "النفي: I don't coach on Sunday. / He doesn't play today.",
   "الفرق المهم: Does he play? مش Does he plays?"
  ],
  "words": [
   {
    "en": "do you",
    "ar": "إنت (سؤال)",
    "pron": "دو يو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Do you coach here?",
     "a": "إنت بتدرب هنا؟"
    },
    "pitch": ""
   },
   {
    "en": "does he",
    "ar": "هو (سؤال)",
    "pron": "دَز هي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Does he play?",
     "a": "هو بيلعب؟"
    },
    "pitch": ""
   },
   {
    "en": "don't",
    "ar": "مش (نفي)",
    "pron": "دونت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I don't work on Friday.",
     "a": "أنا مش بشتغل الجمعة"
    },
    "pitch": ""
   },
   {
    "en": "doesn't",
    "ar": "مش (هو)",
    "pron": "دَزنت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He doesn't train today.",
     "a": "هو مش بيتدرب النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "always",
    "ar": "دايمًا",
    "pron": "ألويز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Do you always arrive early?",
     "a": "بتوصل بدري دايمًا؟"
    },
    "pitch": ""
   },
   {
    "en": "usually",
    "ar": "عادة",
    "pron": "يوجوالي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I usually don't eat late.",
     "a": "عادة مش باكل متأخر"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "do / does",
   "body": "Do I/you/we/they + فعل؟ · Does he/she/it + فعل؟ والنفي: don't / doesn't + فعل.",
   "examples": [
    {
     "e": "Does he play?",
     "a": "هو بيلعب؟"
    },
    {
     "e": "He doesn't play today.",
     "a": "هو مش بيلعب النهاردة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Do you work here?",
     "a": "إنت بتشتغل هنا؟"
    },
    {
     "e": "I don't drink coffee.",
     "a": "أنا مش بشرب قهوة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Does he train today?",
     "a": "هو بيتدرب النهاردة؟"
    },
    {
     "e": "He doesn't pass enough.",
     "a": "هو مش بيمرر كفاية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اسأل وانفي: هل هو يلعب؟ / هو مش يلعب",
    "model": "Does he play? He doesn't play."
   },
   {
    "type": "say",
    "prompt": "اسأل مدرب عن روتينه",
    "model": "Do you coach every day? Does your team train on Friday?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «do you»؟",
    "options": [
     "هو (سؤال)",
     "إنت (سؤال)",
     "مش (نفي)",
     "مش (هو)"
    ],
    "answer": 1,
    "why": "do you = إنت (سؤال)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هو (سؤال)» — أنهي كلمة إنجليزية؟",
    "options": [
     "do you",
     "don't",
     "does he",
     "doesn't"
    ],
    "answer": 2,
    "why": "هو (سؤال) = does he"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "he",
     "Does",
     "train",
     "today?"
    ],
    "answer": "Does he train today?",
    "ar": "هو بيتدرب النهاردة؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Do you work here?» — إيه اللي بيطلبه؟",
    "options": [
     "هو بيتدرب النهاردة؟",
     "هو مش بيمرر كفاية.",
     "أنا مش بشرب قهوة.",
     "إنت بتشتغل هنا؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: إنت بتشتغل هنا؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مش (نفي)» — تقول إيه في الملعب؟",
    "options": [
     "don't",
     "do you",
     "does he",
     "doesn't"
    ],
    "answer": 0,
    "why": "مش (نفي) = don't"
   }
  ],
  "quiz": [
   {
    "q": "السؤال الصح:",
    "options": [
     "Does he play?",
     "Does he plays?",
     "Do he play?"
    ],
    "answer": 0,
    "why": "does + فعل مجرد."
   },
   {
    "q": "«هو مش بيتدرب» =؟",
    "options": [
     "He not train.",
     "He doesn't train.",
     "He don't train."
    ],
    "answer": 1,
    "why": "he → doesn't."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "do you",
     "back": "إنت (سؤال)"
    },
    {
     "front": "does he",
     "back": "هو (سؤال)"
    },
    {
     "front": "don't",
     "back": "مش (نفي)"
    },
    {
     "front": "doesn't",
     "back": "مش (هو)"
    },
    {
     "front": "always",
     "back": "دايمًا"
    },
    {
     "front": "usually",
     "back": "عادة"
    }
   ],
   "prev": [
    "U2-1-L01"
   ]
  },
  "simpler": {
   "intro": "صيغتين: Do you…? / Does he…?",
   "bullets": [
    "Do you coach? · Does he play?"
   ],
   "examples": [
    {
     "e": "Do you coach?",
     "a": "إنت بتدرب؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "I don't work on Friday.",
    "a": "أنا مش بشتغل الجمعة."
   }
  ]
 },
 "U2-1-L03": {
  "id": "U2-1-L03",
  "titleEn": "The coach's daily routine",
  "goal": "تحكي يومك كمدرب من الصبح للليل بجمل مترابطة.",
  "minutes": 22,
  "explain": [
   "الروتين بيتقال بالترتيب: I wake up → I go to the pitch → I plan → I coach → I go home.",
   "استخدم ظروف التكرار: usually, then, after that, finally.",
   "دي أهم حاجة هتقولها في مقابلة أو تعريف بنفسك."
  ],
  "words": [
   {
    "en": "wake up",
    "ar": "يصحى",
    "pron": "ويك أپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I wake up at six.",
     "a": "بصحى الساعة ستة"
    },
    "pitch": ""
   },
   {
    "en": "arrive",
    "ar": "يوصل",
    "pron": "أرايڤ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I arrive at five.",
     "a": "بوصل الساعة خمسة"
    },
    "pitch": ""
   },
   {
    "en": "prepare",
    "ar": "يجهّز",
    "pron": "پريپير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I prepare the session.",
     "a": "بجهّز الحصة"
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "يخلص",
    "pron": "فينش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I finish at nine.",
     "a": "بخلص الساعة تسعة"
    },
    "pitch": ""
   },
   {
    "en": "go home",
    "ar": "يروح البيت",
    "pron": "جو هوم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I go home after training.",
     "a": "بروح البيت بعد التدريب"
    },
    "pitch": ""
   },
   {
    "en": "eat",
    "ar": "ياكل",
    "pron": "إيت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I eat at eight.",
     "a": "باكل الساعة تمانية"
    },
    "pitch": ""
   },
   {
    "en": "sleep",
    "ar": "ينام",
    "pron": "سليپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I sleep at eleven.",
     "a": "بنام الساعة حداشر"
    },
    "pitch": ""
   },
   {
    "en": "early",
    "ar": "بدري",
    "pron": "إيرلي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I wake up early.",
     "a": "بصحى بدري"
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
     "e": "I wake up at six.",
     "a": "بصحى الساعة ستة."
    },
    {
     "e": "I go home at nine.",
     "a": "بروح البيت الساعة تسعة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I arrive before the players.",
     "a": "بوصل قبل اللاعيبة."
    },
    {
     "e": "I prepare the session at four.",
     "a": "بجهّز الحصة الساعة أربعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب روتينك في 5 جمل",
    "model": "I wake up at six. I arrive at the pitch at five. I prepare the session. I coach for one hour. I go home at nine."
   },
   {
    "type": "say",
    "prompt": "احكي يومك بصوت عالي",
    "model": "I wake up early. I arrive at five. I prepare the session. I coach the under-12 team. I go home at nine."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «wake up»؟",
    "options": [
     "يوصل",
     "يصحى",
     "يجهّز",
     "يخلص"
    ],
    "answer": 1,
    "why": "wake up = يصحى"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يوصل» — أنهي كلمة إنجليزية؟",
    "options": [
     "wake up",
     "prepare",
     "arrive",
     "finish"
    ],
    "answer": 2,
    "why": "يوصل = arrive"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "the",
     "arrive",
     "before",
     "players."
    ],
    "answer": "I arrive before the players.",
    "ar": "بوصل قبل اللاعيبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I wake up at six.» — إيه اللي بيطلبه؟",
    "options": [
     "بوصل قبل اللاعيبة.",
     "بجهّز الحصة الساعة أربعة.",
     "بروح البيت الساعة تسعة.",
     "بصحى الساعة ستة."
    ],
    "answer": 3,
    "why": "الجملة معناها: بصحى الساعة ستة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يجهّز» — تقول إيه في الملعب؟",
    "options": [
     "prepare",
     "wake up",
     "arrive",
     "finish"
    ],
    "answer": 0,
    "why": "يجهّز = prepare"
   }
  ],
  "quiz": [
   {
    "q": "«بصحى بدري» =؟",
    "options": [
     "I wake up late.",
     "I go up early.",
     "I wake up early."
    ],
    "answer": 2,
    "why": "wake up = يصحى."
   },
   {
    "q": "«بجهّز الحصة» =؟",
    "options": [
     "I prepare the session.",
     "I finish the session.",
     "I eat the session."
    ],
    "answer": 0,
    "why": "prepare = يجهّز."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "wake up",
     "back": "يصحى"
    },
    {
     "front": "arrive",
     "back": "يوصل"
    },
    {
     "front": "prepare",
     "back": "يجهّز"
    },
    {
     "front": "finish",
     "back": "يخلص"
    },
    {
     "front": "go home",
     "back": "يروح البيت"
    },
    {
     "front": "eat",
     "back": "ياكل"
    },
    {
     "front": "sleep",
     "back": "ينام"
    },
    {
     "front": "early",
     "back": "بدري"
    }
   ],
   "prev": [
    "U2-1-L02"
   ]
  },
  "simpler": {
   "intro": "3 خطوات من يومك.",
   "bullets": [
    "wake up · arrive · go home"
   ],
   "examples": [
    {
     "e": "I wake up at six.",
     "a": "بصحى الساعة ستة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I finish at nine.",
    "a": "بخلص الساعة تسعة."
   }
  ]
 },
 "U2-1-L04": {
  "id": "U2-1-L04",
  "titleEn": "Free time and hobbies",
  "goal": "تتكلم عن وقت فراغك وهواياتك مع زمايلك.",
  "minutes": 20,
  "explain": [
   "الهوايات: I like watching football. / I play football. / I read.",
   "بعد like بنستخدم الفعل + ing: I like watching، مش I like watch.",
   "الكلام عن الهوايات بيكسر الجليد في أي اجتماع."
  ],
  "words": [
   {
    "en": "hobby",
    "ar": "هواية",
    "pron": "هوبي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My hobby is football.",
     "a": "هوايتي الكورة"
    },
    "pitch": ""
   },
   {
    "en": "free time",
    "ar": "وقت فاضي",
    "pron": "فري تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In my free time, I read.",
     "a": "في وقتي الفاضي بقرا"
    },
    "pitch": ""
   },
   {
    "en": "watch",
    "ar": "يتفرج",
    "pron": "واتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I like watching matches.",
     "a": "بحب أتفرج على مباريات"
    },
    "pitch": ""
   },
   {
    "en": "read",
    "ar": "يقرا",
    "pron": "ريد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I read every day.",
     "a": "بقرا كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "listen",
    "ar": "يسمع",
    "pron": "ليسن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I listen to music.",
     "a": "بسمع موسيقى"
    },
    "pitch": ""
   },
   {
    "en": "play",
    "ar": "يلعب",
    "pron": "پلاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I play football.",
     "a": "بلعب كورة"
    },
    "pitch": ""
   },
   {
    "en": "like",
    "ar": "يحب",
    "pron": "لايك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I like swimming.",
     "a": "بحب العوم"
    },
    "pitch": ""
   },
   {
    "en": "family time",
    "ar": "وقت العيلة",
    "pron": "فاميلي تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Family time on Friday.",
     "a": "وقت العيلة يوم الجمعة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "like + فعل + ing",
   "body": "I like watching · I enjoy reading · I love playing. بعد like/enjoy/love الفعل بياخد ing.",
   "examples": [
    {
     "e": "I like watching football.",
     "a": "بحب أتفرج على كورة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I like watching matches.",
     "a": "بحب أتفرج على مباريات."
    },
    {
     "e": "In my free time, I read.",
     "a": "في وقتي الفاضي بقرا."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I enjoy planning sessions.",
     "a": "بستمتع بتخطيط الحصص."
    },
    {
     "e": "I like working with kids.",
     "a": "بحب الشغل مع الأطفال."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 هوايات",
    "model": "I like watching football. I enjoy reading. I play football with my friends."
   },
   {
    "type": "say",
    "prompt": "احكي عن وقت فراغك",
    "model": "In my free time, I watch matches and I read. I like playing football too."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «hobby»؟",
    "options": [
     "وقت فاضي",
     "هواية",
     "يتفرج",
     "يقرا"
    ],
    "answer": 1,
    "why": "hobby = هواية"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «وقت فاضي» — أنهي كلمة إنجليزية؟",
    "options": [
     "hobby",
     "watch",
     "free time",
     "read"
    ],
    "answer": 2,
    "why": "وقت فاضي = free time"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "enjoy",
     "planning",
     "sessions."
    ],
    "answer": "I enjoy planning sessions.",
    "ar": "بستمتع بتخطيط الحصص."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I like watching matches.» — إيه اللي بيطلبه؟",
    "options": [
     "بستمتع بتخطيط الحصص.",
     "بحب الشغل مع الأطفال.",
     "في وقتي الفاضي بقرا.",
     "بحب أتفرج على مباريات."
    ],
    "answer": 3,
    "why": "الجملة معناها: بحب أتفرج على مباريات."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يتفرج» — تقول إيه في الملعب؟",
    "options": [
     "watch",
     "hobby",
     "free time",
     "read"
    ],
    "answer": 0,
    "why": "يتفرج = watch"
   }
  ],
  "quiz": [
   {
    "q": "الصح: «بحب أتفرج»",
    "options": [
     "I like to watching.",
     "I like watching.",
     "I like watch."
    ],
    "answer": 1,
    "why": "like + ing."
   },
   {
    "q": "hobby معناها؟",
    "options": [
     "شغل",
     "وقت",
     "هواية"
    ],
    "answer": 2,
    "why": "hobby = هواية."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "hobby",
     "back": "هواية"
    },
    {
     "front": "free time",
     "back": "وقت فاضي"
    },
    {
     "front": "watch",
     "back": "يتفرج"
    },
    {
     "front": "read",
     "back": "يقرا"
    },
    {
     "front": "listen",
     "back": "يسمع"
    },
    {
     "front": "play",
     "back": "يلعب"
    },
    {
     "front": "like",
     "back": "يحب"
    },
    {
     "front": "family time",
     "back": "وقت العيلة"
    }
   ],
   "prev": [
    "U2-1-L03"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: I like watching football.",
   "bullets": [
    "like + ing"
   ],
   "examples": [
    {
     "e": "I like reading.",
     "a": "بحب القراية."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I enjoy my work.",
    "a": "بستمتع بشغلي."
   }
  ]
 },
 "U2-1-L05": {
  "id": "U2-1-L05",
  "titleEn": "Ordering and frequency",
  "goal": "ترتّب كلامك وتقول كل حاجة بتحصل قد إيه.",
  "minutes": 20,
  "explain": [
   "الترتيب: first, then, after that, finally — وبتستخدمها في الشرح والروتين.",
   "التكرار: every day, twice a week, once a month, never.",
   "الاتنين مع بعض بيخلوا كلامك منظم وواضح."
  ],
  "words": [
   {
    "en": "every day",
    "ar": "كل يوم",
    "pron": "إڤري دي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I train every day.",
     "a": "بتدرب كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "twice a week",
    "ar": "مرتين في الأسبوع",
    "pron": "توايس أ ويك",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع"
    },
    "pitch": ""
   },
   {
    "en": "once a month",
    "ar": "مرة في الشهر",
    "pron": "وَنس أ مَنث",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "One match a month.",
     "a": "مباراة في الشهر"
    },
    "pitch": ""
   },
   {
    "en": "after that",
    "ar": "بعد كده",
    "pron": "آفتر ذات",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "After that, we rest.",
     "a": "بعد كده بنرتاح"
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
     "e": "Finally, we go home.",
     "a": "في الآخر بنروح البيت"
    },
    "pitch": ""
   },
   {
    "en": "before",
    "ar": "قبل",
    "pron": "بيفور",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Before training, we stretch.",
     "a": "قبل التدريب بنطوّل"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الترتيب + التكرار",
   "body": "first → then → after that → finally. والتكرار: every day / twice a week / once a month / never.",
   "examples": [
    {
     "e": "First we warm up, then we train.",
     "a": "أولًا إحماء، بعدها تدريب."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I work every day.",
     "a": "بشتغل كل يوم."
    },
    {
     "e": "We meet once a month.",
     "a": "بنتقابل مرة في الشهر."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Before training, we stretch.",
     "a": "قبل التدريب بنطوّل."
    },
    {
     "e": "Finally, we cool down.",
     "a": "في الآخر بنهدّي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب روتينك بالترتيب والتكرار",
    "model": "First, I warm up. Then we train twice a week. After that, we cool down. Finally, I go home."
   },
   {
    "type": "say",
    "prompt": "اشرح أسبوعك",
    "model": "We train twice a week. Before training we stretch. After that we play a game."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «every day»؟",
    "options": [
     "مرتين في الأسبوع",
     "كل يوم",
     "مرة في الشهر",
     "بعد كده"
    ],
    "answer": 1,
    "why": "every day = كل يوم"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مرتين في الأسبوع» — أنهي كلمة إنجليزية؟",
    "options": [
     "every day",
     "once a month",
     "twice a week",
     "after that"
    ],
    "answer": 2,
    "why": "مرتين في الأسبوع = twice a week"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "we",
     "Before",
     "stretch.",
     "training,"
    ],
    "answer": "Before training, we stretch.",
    "ar": "قبل التدريب بنطوّل."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I work every day.» — إيه اللي بيطلبه؟",
    "options": [
     "قبل التدريب بنطوّل.",
     "في الآخر بنهدّي.",
     "بنتقابل مرة في الشهر.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مرة في الشهر» — تقول إيه في الملعب؟",
    "options": [
     "once a month",
     "every day",
     "twice a week",
     "after that"
    ],
    "answer": 0,
    "why": "مرة في الشهر = once a month"
   }
  ],
  "quiz": [
   {
    "q": "«مرتين في الأسبوع» =؟",
    "options": [
     "twice a week",
     "two week",
     "twice week"
    ],
    "answer": 0,
    "why": "twice a week."
   },
   {
    "q": "before معناها؟",
    "options": [
     "في الآخر",
     "قبل",
     "بعد"
    ],
    "answer": 1,
    "why": "before = قبل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "every day",
     "back": "كل يوم"
    },
    {
     "front": "twice a week",
     "back": "مرتين في الأسبوع"
    },
    {
     "front": "once a month",
     "back": "مرة في الشهر"
    },
    {
     "front": "after that",
     "back": "بعد كده"
    },
    {
     "front": "finally",
     "back": "في الآخر"
    },
    {
     "front": "before",
     "back": "قبل"
    }
   ],
   "prev": [
    "U2-1-L04"
   ]
  },
  "simpler": {
   "intro": "كلمتين: every day / before.",
   "bullets": [
    "كل يوم · قبل"
   ],
   "examples": [
    {
     "e": "I train every day.",
     "a": "بتدرب كل يوم."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Before training, we stretch.",
    "a": "قبل التدريب بنطوّل."
   }
  ]
 },
 "U2-1-L06": {
  "id": "U2-1-L06",
  "titleEn": "Daily life: ordering food",
  "goal": "تطلب أكل كامل في مطعم: من القائمة للحساب.",
  "minutes": 20,
  "explain": [
   "الطلب: I would like… / Can I have…? + please.",
   "أسئلة الجرسون: Are you ready to order? / Anything to drink?",
   "الرد: Yes, please. / No, thank you. / Just water."
  ],
  "words": [
   {
    "en": "order",
    "ar": "يطلب",
    "pron": "أوردر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Are you ready to order?",
     "a": "جاهز تطلب؟"
    },
    "pitch": ""
   },
   {
    "en": "would like",
    "ar": "عايز (بأدب)",
    "pron": "وود لايك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I would like chicken.",
     "a": "عايز فراخ"
    },
    "pitch": ""
   },
   {
    "en": "anything to drink",
    "ar": "تشرب حاجة؟",
    "pron": "إني ثينج تو درينك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Anything to drink?",
     "a": "تشرب حاجة؟"
    },
    "pitch": ""
   },
   {
    "en": "just water",
    "ar": "مية بس",
    "pron": "جَست ووتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Just water, please.",
     "a": "مية بس لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "starter",
    "ar": "مقبلات",
    "pron": "ستارتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A starter, please.",
     "a": "مقبلات لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "main course",
    "ar": "الطبق الرئيسي",
    "pron": "مين كورس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The main course is fish.",
     "a": "الطبق الرئيسي سمك"
    },
    "pitch": ""
   },
   {
    "en": "dessert",
    "ar": "حلو",
    "pron": "ديزرت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "No dessert, thank you.",
     "a": "مفيش حلو، شكرًا"
    },
    "pitch": ""
   },
   {
    "en": "bill",
    "ar": "الحساب",
    "pron": "بيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The bill, please.",
     "a": "الحساب لو سمحت"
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
     "e": "I am ready.",
     "a": "أنا جاهز"
    },
    "pitch": ""
   },
   {
    "en": "drink",
    "ar": "يشرب/مشروب",
    "pron": "درينك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I drink water.",
     "a": "بشرب مية"
    },
    "pitch": ""
   },
   {
    "en": "spicy",
    "ar": "حرّاق",
    "pron": "سپايسي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Not spicy, please.",
     "a": "مش حرّاق لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "enough",
    "ar": "كفاية",
    "pron": "إنَف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "That is enough.",
     "a": "ده كفاية"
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
     "e": "I would like chicken and rice.",
     "a": "عايز فراخ ورز."
    },
    {
     "e": "The bill, please.",
     "a": "الحساب لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Water for the players, please.",
     "a": "مية للاعيبة لو سمحت."
    },
    {
     "e": "That is enough for today.",
     "a": "ده كفاية للنهاردة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اطلب وجبة كاملة",
    "model": "I would like chicken and rice, please. Just water, thank you."
   },
   {
    "type": "say",
    "prompt": "اطلب الحساب بعد الأكل",
    "model": "Excuse me, the bill, please. Thank you."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «order»؟",
    "options": [
     "عايز (بأدب)",
     "يطلب",
     "تشرب حاجة؟",
     "مية بس"
    ],
    "answer": 1,
    "why": "order = يطلب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عايز (بأدب)» — أنهي كلمة إنجليزية؟",
    "options": [
     "order",
     "anything to drink",
     "would like",
     "just water"
    ],
    "answer": 2,
    "why": "عايز (بأدب) = would like"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "for",
     "the",
     "Water",
     "please.",
     "players,"
    ],
    "answer": "Water for the players, please.",
    "ar": "مية للاعيبة لو سمحت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I would like chicken and rice.» — إيه اللي بيطلبه؟",
    "options": [
     "مية للاعيبة لو سمحت.",
     "ده كفاية للنهاردة.",
     "الحساب لو سمحت.",
     "عايز فراخ ورز."
    ],
    "answer": 3,
    "why": "الجملة معناها: عايز فراخ ورز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تشرب حاجة؟» — تقول إيه في الملعب؟",
    "options": [
     "anything to drink",
     "order",
     "would like",
     "just water"
    ],
    "answer": 0,
    "why": "تشرب حاجة؟ = anything to drink"
   }
  ],
  "quiz": [
   {
    "q": "أدب الطلب:",
    "options": [
     "Give me food.",
     "I want now.",
     "I would like…, please."
    ],
    "answer": 2,
    "why": "would like = ألطف من want."
   },
   {
    "q": "anything to drink معناها؟",
    "options": [
     "تشرب حاجة؟",
     "في أكل؟",
     "الحساب؟"
    ],
    "answer": 0,
    "why": "سؤال الجرسون عن المشروب."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "order",
     "back": "يطلب"
    },
    {
     "front": "would like",
     "back": "عايز (بأدب)"
    },
    {
     "front": "anything to drink",
     "back": "تشرب حاجة؟"
    },
    {
     "front": "just water",
     "back": "مية بس"
    },
    {
     "front": "starter",
     "back": "مقبلات"
    },
    {
     "front": "main course",
     "back": "الطبق الرئيسي"
    },
    {
     "front": "dessert",
     "back": "حلو"
    },
    {
     "front": "bill",
     "back": "الحساب"
    }
   ],
   "prev": [
    "U2-1-L05"
   ]
  },
  "simpler": {
   "intro": "جملة واحدة: I would like chicken, please.",
   "bullets": [
    "would like = عايز بأدب"
   ],
   "examples": [
    {
     "e": "I would like water, please.",
     "a": "عايز مية لو سمحت."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Just water, please.",
    "a": "مية بس لو سمحت."
   }
  ]
 },
 "U2-1-L07": {
  "id": "U2-1-L07",
  "titleEn": "Daily life: clothes and shopping",
  "goal": "تشتري هدوم أو أدوات وتتكلم عن المقاس واللون والسعر.",
  "minutes": 20,
  "explain": [
   "الملابس: shirt, shorts, socks, jacket, shoes, cap.",
   "الجمل: Do you have this in a bigger size? / How much is it?",
   "المقاسات: small, medium, large."
  ],
  "words": [
   {
    "en": "shirt",
    "ar": "قميص",
    "pron": "شيرت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A white shirt.",
     "a": "قميص أبيض"
    },
    "pitch": ""
   },
   {
    "en": "shorts",
    "ar": "شورت",
    "pron": "شورتس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Black shorts.",
     "a": "شورت أسود"
    },
    "pitch": ""
   },
   {
    "en": "socks",
    "ar": "شرابات",
    "pron": "سوكس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two pairs of socks.",
     "a": "جوزين شرابات"
    },
    "pitch": ""
   },
   {
    "en": "jacket",
    "ar": "جاكيت",
    "pron": "جاكِت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A warm jacket.",
     "a": "جاكيت دافي"
    },
    "pitch": ""
   },
   {
    "en": "shoes",
    "ar": "جزم",
    "pron": "شوز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "New shoes.",
     "a": "جزم جديد"
    },
    "pitch": ""
   },
   {
    "en": "cap",
    "ar": "كاب",
    "pron": "كاپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A blue cap.",
     "a": "كاب أزرق"
    },
    "pitch": ""
   },
   {
    "en": "size",
    "ar": "مقاس",
    "pron": "سايز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "What size?",
     "a": "مقاس إيه؟"
    },
    "pitch": ""
   },
   {
    "en": "medium",
    "ar": "وسط",
    "pron": "ميديَم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Medium, please.",
     "a": "وسط لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "large",
    "ar": "كبير",
    "pron": "لارج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Large is good.",
     "a": "الكبير كويس"
    },
    "pitch": ""
   },
   {
    "en": "try on",
    "ar": "يقيس",
    "pron": "تراي أون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Can I try it on?",
     "a": "ممكن أقيسه؟"
    },
    "pitch": ""
   },
   {
    "en": "pair",
    "ar": "جوز/زوج",
    "pron": "پير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One pair, please.",
     "a": "جوز واحد لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "wear",
    "ar": "يلبس",
    "pron": "وير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I wear black.",
     "a": "بلبس أسود"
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
     "e": "Do you have this in medium?",
     "a": "فيه منه وسط؟"
    },
    {
     "e": "Can I try it on?",
     "a": "ممكن أقيسه؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Wear the blue bib.",
     "a": "البس الفيست الأزرق."
    },
    {
     "e": "Bring your shoes and socks.",
     "a": "هات جزمتك وشراباتك."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اطلب قميص مقاس وسط",
    "model": "Do you have this shirt in medium, please?"
   },
   {
    "type": "say",
    "prompt": "اشتري جزم جديد",
    "model": "I would like new shoes, size 42, please."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «shirt»؟",
    "options": [
     "شورت",
     "قميص",
     "شرابات",
     "جاكيت"
    ],
    "answer": 1,
    "why": "shirt = قميص"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شورت» — أنهي كلمة إنجليزية؟",
    "options": [
     "shirt",
     "socks",
     "shorts",
     "jacket"
    ],
    "answer": 2,
    "why": "شورت = shorts"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Wear",
     "blue",
     "bib."
    ],
    "answer": "Wear the blue bib.",
    "ar": "البس الفيست الأزرق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Do you have this in medium?» — إيه اللي بيطلبه؟",
    "options": [
     "البس الفيست الأزرق.",
     "هات جزمتك وشراباتك.",
     "ممكن أقيسه؟",
     "فيه منه وسط؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: فيه منه وسط؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «شرابات» — تقول إيه في الملعب؟",
    "options": [
     "socks",
     "shirt",
     "shorts",
     "jacket"
    ],
    "answer": 0,
    "why": "شرابات = socks"
   }
  ],
  "quiz": [
   {
    "q": "«ممكن أقيسه؟» =؟",
    "options": [
     "Can I buy it?",
     "Can I try it on?",
     "Can I wear it?"
    ],
    "answer": 1,
    "why": "try on = يقيس."
   },
   {
    "q": "shorts معناها؟",
    "options": [
     "قميص",
     "جاكيت",
     "شورت"
    ],
    "answer": 2,
    "why": "shorts = شورت."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "shirt",
     "back": "قميص"
    },
    {
     "front": "shorts",
     "back": "شورت"
    },
    {
     "front": "socks",
     "back": "شرابات"
    },
    {
     "front": "jacket",
     "back": "جاكيت"
    },
    {
     "front": "shoes",
     "back": "جزم"
    },
    {
     "front": "cap",
     "back": "كاب"
    },
    {
     "front": "size",
     "back": "مقاس"
    },
    {
     "front": "medium",
     "back": "وسط"
    }
   ],
   "prev": [
    "U2-1-L06"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: shirt, shoes, size.",
   "bullets": [
    "قميص · جزم · مقاس"
   ],
   "examples": [
    {
     "e": "What size?",
     "a": "مقاس إيه؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "One pair of socks, please.",
    "a": "جوز شرابات لو سمحت."
   }
  ]
 },
 "U2-1-L08": {
  "id": "U2-1-L08",
  "titleEn": "Listening: a day in a coach's life",
  "goal": "تسمع وصف يوم مدرب وتطلع منه الترتيب والأوقات.",
  "minutes": 20,
  "explain": [
   "اسمع الأوقات والأفعال: wakes up, arrives, prepares, coaches, goes home.",
   "ركّز على: الصبح إيه، الضهر إيه، بالليل إيه.",
   "ده نفس هيكل روتينك اللي هتحكيه."
  ],
  "words": [
   {
    "en": "morning",
    "ar": "الصبح",
    "pron": "مورنينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In the morning, I run.",
     "a": "الصبح بجري"
    },
    "pitch": ""
   },
   {
    "en": "afternoon",
    "ar": "بعد الضهر",
    "pron": "آفترنون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In the afternoon, I coach.",
     "a": "بعد الضهر بدرب"
    },
    "pitch": ""
   },
   {
    "en": "evening",
    "ar": "بالليل",
    "pron": "إيڤنينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In the evening, I plan.",
     "a": "بالليل بخطّط"
    },
    "pitch": ""
   },
   {
    "en": "day",
    "ar": "يوم",
    "pron": "دي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A long day.",
     "a": "يوم طويل"
    },
    "pitch": ""
   },
   {
    "en": "busy",
    "ar": "مشغول",
    "pron": "بيزي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I am busy today.",
     "a": "أنا مشغول النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "يرتاح",
    "pron": "رِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I rest on Friday.",
     "a": "برتاح يوم الجمعة"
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
     "e": "I am busy in the morning.",
     "a": "أنا مشغول الصبح."
    },
    {
     "e": "I rest in the evening.",
     "a": "برتاح بالليل."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "In the afternoon, I coach.",
     "a": "بعد الضهر بدرب."
    },
    {
     "e": "A long day today.",
     "a": "يوم طويل النهاردة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب يومك: صبح/بعد ضهر/ليل",
    "model": "In the morning, I prepare. In the afternoon, I coach. In the evening, I plan."
   },
   {
    "type": "say",
    "prompt": "احكي يومك بترتيب",
    "model": "In the morning I prepare the session. In the afternoon I coach. In the evening I watch the video."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «morning»؟",
    "options": [
     "بعد الضهر",
     "الصبح",
     "بالليل",
     "يوم"
    ],
    "answer": 1,
    "why": "morning = الصبح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بعد الضهر» — أنهي كلمة إنجليزية؟",
    "options": [
     "morning",
     "evening",
     "afternoon",
     "day"
    ],
    "answer": 2,
    "why": "بعد الضهر = afternoon"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "In",
     "the",
     "coach.",
     "afternoon,"
    ],
    "answer": "In the afternoon, I coach.",
    "ar": "بعد الضهر بدرب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I am busy in the morning.» — إيه اللي بيطلبه؟",
    "options": [
     "بعد الضهر بدرب.",
     "يوم طويل النهاردة.",
     "برتاح بالليل.",
     "أنا مشغول الصبح."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا مشغول الصبح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بالليل» — تقول إيه في الملعب؟",
    "options": [
     "evening",
     "morning",
     "afternoon",
     "day"
    ],
    "answer": 0,
    "why": "بالليل = evening"
   }
  ],
  "quiz": [
   {
    "q": "afternoon معناها؟",
    "options": [
     "بعد الضهر",
     "الصبح",
     "بالليل"
    ],
    "answer": 0,
    "why": "afternoon = بعد الضهر."
   },
   {
    "q": "busy معناها؟",
    "options": [
     "تعبان",
     "مشغول",
     "فاضي"
    ],
    "answer": 1,
    "why": "busy = مشغول."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "morning",
     "back": "الصبح"
    },
    {
     "front": "afternoon",
     "back": "بعد الضهر"
    },
    {
     "front": "evening",
     "back": "بالليل"
    },
    {
     "front": "day",
     "back": "يوم"
    },
    {
     "front": "busy",
     "back": "مشغول"
    },
    {
     "front": "rest",
     "back": "يرتاح"
    }
   ],
   "prev": [
    "U2-1-L07"
   ]
  },
  "simpler": {
   "intro": "3 أوقات: morning, afternoon, evening.",
   "bullets": [
    "صبح · بعد ضهر · ليل"
   ],
   "examples": [
    {
     "e": "In the morning, I run.",
     "a": "الصبح بجري."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I rest on Friday.",
    "a": "برتاح يوم الجمعة."
   }
  ]
 },
 "U2-1-L09": {
  "id": "U2-1-L09",
  "titleEn": "Writing: six sentences about my day",
  "goal": "تكتب 6 جمل عن يومك بترتيب وأوقات.",
  "minutes": 22,
  "explain": [
   "اكتب 6 جمل: 3 عن الشغل، 2 عن العيلة أو الراحة، 1 عن هدفك.",
   "استخدم: I wake up, I arrive, I coach, then, after that, finally.",
   "اكتب بجمل قصيرة — القصير الواضح أحسن من الطويل الغلط."
  ],
  "words": [
   {
    "en": "start",
    "ar": "يبدأ",
    "pron": "ستارت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I start at five.",
     "a": "ببدأ الساعة خمسة"
    },
    "pitch": ""
   },
   {
    "en": "end",
    "ar": "ينتهي",
    "pron": "إند",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It ends at nine.",
     "a": "بينتهي الساعة تسعة"
    },
    "pitch": ""
   },
   {
    "en": "breakfast",
    "ar": "فطار",
    "pron": "بريكفست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I eat breakfast at seven.",
     "a": "بفطر الساعة سبعة"
    },
    "pitch": ""
   },
   {
    "en": "lunch",
    "ar": "غدا",
    "pron": "لَنش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Lunch at two.",
     "a": "غدا الساعة اتنين"
    },
    "pitch": ""
   },
   {
    "en": "dinner",
    "ar": "عشا",
    "pron": "دينَر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Dinner with family.",
     "a": "عشا مع العيلة"
    },
    "pitch": ""
   },
   {
    "en": "routine",
    "ar": "روتين",
    "pron": "روتين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My daily routine.",
     "a": "روتيني اليومي"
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
     "e": "I eat breakfast at seven.",
     "a": "بفطر الساعة سبعة."
    },
    {
     "e": "Dinner with my family.",
     "a": "عشا مع عيلتي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session starts at five.",
     "a": "الحصة بتبدأ الساعة خمسة."
    },
    {
     "e": "It ends at six.",
     "a": "بتنتهي الساعة ستة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 6 جمل عن يومك",
    "model": "I wake up at six. I eat breakfast at seven. I arrive at the pitch at five. I coach the under-12 team. I go home at nine. My goal is to coach in English."
   },
   {
    "type": "say",
    "prompt": "اقرا الست جمل بصوت عالي",
    "model": "I wake up at six. I prepare the session. I coach at five. I finish at nine."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «start»؟",
    "options": [
     "ينتهي",
     "يبدأ",
     "فطار",
     "غدا"
    ],
    "answer": 1,
    "why": "start = يبدأ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ينتهي» — أنهي كلمة إنجليزية؟",
    "options": [
     "start",
     "breakfast",
     "end",
     "lunch"
    ],
    "answer": 2,
    "why": "ينتهي = end"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "at",
     "The",
     "five.",
     "starts",
     "session"
    ],
    "answer": "The session starts at five.",
    "ar": "الحصة بتبدأ الساعة خمسة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I eat breakfast at seven.» — إيه اللي بيطلبه؟",
    "options": [
     "الحصة بتبدأ الساعة خمسة.",
     "بتنتهي الساعة ستة.",
     "عشا مع عيلتي.",
     "بفطر الساعة سبعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: بفطر الساعة سبعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «فطار» — تقول إيه في الملعب؟",
    "options": [
     "breakfast",
     "start",
     "end",
     "lunch"
    ],
    "answer": 0,
    "why": "فطار = breakfast"
   }
  ],
  "quiz": [
   {
    "q": "أفضل جملة؟",
    "options": [
     "I start five o'clock in the morning at the pitch.",
     "Start five.",
     "I start at five."
    ],
    "answer": 2,
    "why": "القصير الواضح أفضل."
   },
   {
    "q": "routine معناها؟",
    "options": [
     "روتين",
     "راحة",
     "مباراة"
    ],
    "answer": 0,
    "why": "routine = روتين."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "start",
     "back": "يبدأ"
    },
    {
     "front": "end",
     "back": "ينتهي"
    },
    {
     "front": "breakfast",
     "back": "فطار"
    },
    {
     "front": "lunch",
     "back": "غدا"
    },
    {
     "front": "dinner",
     "back": "عشا"
    },
    {
     "front": "routine",
     "back": "روتين"
    }
   ],
   "prev": [
    "U2-1-L08"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس.",
   "bullets": [
    "I wake up at six. I coach at five. I go home at nine."
   ],
   "examples": [
    {
     "e": "I start at five.",
     "a": "ببدأ الساعة خمسة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It ends at nine.",
    "a": "بينتهي الساعة تسعة."
   }
  ]
 },
 "U2-1-L10": {
  "id": "U2-1-L10",
  "titleEn": "Review and test",
  "goal": "مراجعة وحدة الروتين: حاضر بسيط، أسئلة، هوايات، ترتيب، مطعم وملابس.",
  "minutes": 22,
  "explain": [
   "الوحدة دي خلّت الكلام عن يومك ممكن: بتعمل إيه، إمتى، وقد إيه.",
   "الاختبار بيقيس الصيغ (he plays / does he play) والترتيب."
  ],
  "words": [
   {
    "en": "routine",
    "ar": "روتين",
    "pron": "روتين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is routine.",
     "a": "ده روتين."
    },
    "pitch": ""
   },
   {
    "en": "daily",
    "ar": "يومي",
    "pron": "ديلي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a daily routine.",
     "a": "ده روتين يومي."
    },
    "pitch": ""
   },
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a plan.",
     "a": "دي خطة."
    },
    "pitch": ""
   },
   {
    "en": "task",
    "ar": "مهمة",
    "pron": "تاسك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a task.",
     "a": "دي مهمة."
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "ينتهي",
    "pron": "فينش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a finish.",
     "a": "ده ينتهي."
    },
    "pitch": ""
   },
   {
    "en": "start",
    "ar": "يبدأ",
    "pron": "ستارت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a start.",
     "a": "ده يبدأ."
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
     "e": "My daily routine.",
     "a": "روتيني اليومي."
    },
    {
     "e": "One task at a time.",
     "a": "مهمة واحدة في المرة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session starts at five.",
     "a": "الحصة بتبدأ خمسة."
    },
    {
     "e": "We finish at six.",
     "a": "بنخلص ستة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل عن روتينك بصيغ مختلفة",
    "model": "I coach every day. He plays on Friday. Does she train today? I don't work on Sunday."
   },
   {
    "type": "say",
    "prompt": "احكي روتينك في 30 ثانية",
    "model": "I wake up at six. I prepare the session. I coach at five. I go home at nine."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «routine»؟",
    "options": [
     "يومي",
     "روتين",
     "خطة",
     "مهمة"
    ],
    "answer": 1,
    "why": "routine = روتين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يومي» — أنهي كلمة إنجليزية؟",
    "options": [
     "routine",
     "plan",
     "daily",
     "task"
    ],
    "answer": 2,
    "why": "يومي = daily"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "at",
     "The",
     "five.",
     "starts",
     "session"
    ],
    "answer": "The session starts at five.",
    "ar": "الحصة بتبدأ خمسة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My daily routine.» — إيه اللي بيطلبه؟",
    "options": [
     "الحصة بتبدأ خمسة.",
     "بنخلص ستة.",
     "مهمة واحدة في المرة.",
     "روتيني اليومي."
    ],
    "answer": 3,
    "why": "الجملة معناها: روتيني اليومي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خطة» — تقول إيه في الملعب؟",
    "options": [
     "plan",
     "routine",
     "daily",
     "task"
    ],
    "answer": 0,
    "why": "خطة = plan"
   }
  ],
  "quiz": [
   {
    "q": "الصح:",
    "options": [
     "Do he plays?",
     "Does he play?",
     "Does he plays?"
    ],
    "answer": 1,
    "why": "does + فعل مجرد."
   },
   {
    "q": "«بحب أتفرج» =؟",
    "options": [
     "I like watch.",
     "I watching like.",
     "I like watching."
    ],
    "answer": 2,
    "why": "like + ing."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "routine",
     "back": "روتين"
    },
    {
     "front": "daily",
     "back": "يومي"
    },
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "task",
     "back": "مهمة"
    },
    {
     "front": "finish",
     "back": "ينتهي"
    },
    {
     "front": "start",
     "back": "يبدأ"
    }
   ],
   "prev": [
    "U2-1-L01",
    "U2-1-L02",
    "U2-1-L03",
    "U2-1-L04",
    "U2-1-L05",
    "U2-1-L06",
    "U2-1-L07",
    "U2-1-L08",
    "U2-1-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 4 صيغ.",
   "bullets": [
    "I coach · he plays · does he play? · I don't work"
   ],
   "examples": [
    {
     "e": "He plays.",
     "a": "هو بيلعب."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I like watching matches.",
    "a": "بحب أتفرج على مباريات."
   }
  ]
 },
 "U2-2-L01": {
  "id": "U2-2-L01",
  "titleEn": "Quantifiers with equipment",
  "goal": "تقول عندك كفاية ولا محتاج أكتر: enough, more, fewer, a lot of.",
  "minutes": 22,
  "explain": [
   "enough = كفاية · more = أكتر · fewer = أقل (للمعدود) · a lot of = كتير.",
   "أمثلة: We have enough balls. We need more cones. We have fewer bibs than players.",
   "دي لغة التجهيز اليومي قبل الحصة."
  ],
  "words": [
   {
    "en": "enough",
    "ar": "كفاية",
    "pron": "إنَف",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "We have enough balls.",
     "a": "عندنا كور كفاية"
    },
    "pitch": ""
   },
   {
    "en": "more",
    "ar": "أكتر",
    "pron": "مور",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "We need more cones.",
     "a": "محتاجين مخاريط أكتر"
    },
    "pitch": ""
   },
   {
    "en": "fewer",
    "ar": "أقل",
    "pron": "فيوَر",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "Fewer bibs than players.",
     "a": "فستات أقل من اللاعيبة"
    },
    "pitch": ""
   },
   {
    "en": "a lot of",
    "ar": "كتير من",
    "pron": "أ لوت أوف",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "A lot of work today.",
     "a": "شغل كتير النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "some",
    "ar": "شوية",
    "pron": "سَم",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "Some balls are old.",
     "a": "شوية كور قديمة"
    },
    "pitch": ""
   },
   {
    "en": "any",
    "ar": "أي",
    "pron": "إني",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "We don't have any cones.",
     "a": "مفيش عندنا أي مخاريط"
    },
    "pitch": ""
   },
   {
    "en": "many",
    "ar": "كتير (معدود)",
    "pron": "ميني",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "How many balls?",
     "a": "كام كورة؟"
    },
    "pitch": ""
   },
   {
    "en": "much",
    "ar": "كتير (غير معدود)",
    "pron": "ماتش",
    "pos": "تحديد كمية",
    "ipa": "",
    "ex": {
     "e": "Not much time.",
     "a": "مش وقت كتير"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "enough / more / fewer",
   "body": "enough + اسم · more + اسم · fewer + جمع معدود · a lot of + اسم.",
   "examples": [
    {
     "e": "We need more balls.",
     "a": "محتاجين كور أكتر."
    },
    {
     "e": "We have enough cones.",
     "a": "عندنا مخاريط كفاية."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I need more time.",
     "a": "محتاج وقت أكتر."
    },
    {
     "e": "We have enough food.",
     "a": "عندنا أكل كفاية."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We need more cones.",
     "a": "محتاجين مخاريط أكتر."
    },
    {
     "e": "We have fewer bibs than players.",
     "a": "الفستات أقل من اللاعيبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن الأدوات",
    "model": "We have enough balls. We need more cones. We have fewer bibs than players."
   },
   {
    "type": "say",
    "prompt": "قول احتياجات الحصة",
    "model": "We need more balls and some cones. We don't have any bibs."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «enough»؟",
    "options": [
     "أكتر",
     "كفاية",
     "أقل",
     "كتير من"
    ],
    "answer": 1,
    "why": "enough = كفاية"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أكتر» — أنهي كلمة إنجليزية؟",
    "options": [
     "enough",
     "fewer",
     "more",
     "a lot of"
    ],
    "answer": 2,
    "why": "أكتر = more"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "need",
     "more",
     "cones."
    ],
    "answer": "We need more cones.",
    "ar": "محتاجين مخاريط أكتر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I need more time.» — إيه اللي بيطلبه؟",
    "options": [
     "محتاجين مخاريط أكتر.",
     "الفستات أقل من اللاعيبة.",
     "عندنا أكل كفاية.",
     "محتاج وقت أكتر."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج وقت أكتر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أقل» — تقول إيه في الملعب؟",
    "options": [
     "fewer",
     "enough",
     "more",
     "a lot of"
    ],
    "answer": 0,
    "why": "أقل = fewer"
   }
  ],
  "quiz": [
   {
    "q": "«محتاجين مخاريط أكتر» =؟",
    "options": [
     "We need more cones.",
     "We need much cones.",
     "We need many cone."
    ],
    "answer": 0,
    "why": "more + اسم."
   },
   {
    "q": "fewer بتستخدم مع؟",
    "options": [
     "أي حاجة",
     "المعدود",
     "غير المعدود"
    ],
    "answer": 1,
    "why": "fewer + جمع معدود."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "enough",
     "back": "كفاية"
    },
    {
     "front": "more",
     "back": "أكتر"
    },
    {
     "front": "fewer",
     "back": "أقل"
    },
    {
     "front": "a lot of",
     "back": "كتير من"
    },
    {
     "front": "some",
     "back": "شوية"
    },
    {
     "front": "any",
     "back": "أي"
    },
    {
     "front": "many",
     "back": "كتير (معدود)"
    },
    {
     "front": "much",
     "back": "كتير (غير معدود)"
    }
   ],
   "prev": [
    "U2-1-L10"
   ]
  },
  "simpler": {
   "intro": "كلمتين: more / enough.",
   "bullets": [
    "more = أكتر · enough = كفاية"
   ],
   "examples": [
    {
     "e": "More balls, please.",
     "a": "كور أكتر لو سمحت."
    }
   ]
  },
  "altExamples": [
   {
    "e": "We don't have any cones.",
    "a": "مفيش عندنا أي مخاريط."
   }
  ]
 },
 "U2-2-L02": {
  "id": "U2-2-L02",
  "titleEn": "Prepositions of place",
  "goal": "تحدد مكان الأدوات واللاعيبة بدقة: in, on, under, between, behind.",
  "minutes": 22,
  "explain": [
   "in = جوه · on = على · under = تحت · between = بين · behind = ورا · next to = جنب.",
   "في التجهيز: Put the cones on the line. The balls are in the bag.",
   "دقة المكان بتوفر وقت كبير في الحصة."
  ],
  "words": [
   {
    "en": "in",
    "ar": "جوه",
    "pron": "إن",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "The balls are in the bag.",
     "a": "الكور في الشنطة"
    },
    "pitch": ""
   },
   {
    "en": "on",
    "ar": "على",
    "pron": "أون",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "Put the cones on the line.",
     "a": "حط المخاريط على الخط"
    },
    "pitch": ""
   },
   {
    "en": "under",
    "ar": "تحت",
    "pron": "أندر",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "The ball is under the bench.",
     "a": "الكورة تحت الدكة"
    },
    "pitch": ""
   },
   {
    "en": "between",
    "ar": "بين",
    "pron": "بتويين",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "Stand between the cones.",
     "a": "قف بين المخاريط"
    },
    "pitch": ""
   },
   {
    "en": "behind",
    "ar": "ورا",
    "pron": "بِهايند",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "He is behind the goal.",
     "a": "هو ورا المرمى"
    },
    "pitch": ""
   },
   {
    "en": "next to",
    "ar": "جنب",
    "pron": "نيكست تو",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "Next to the box.",
     "a": "جنب منطقة الجزاء"
    },
    "pitch": ""
   },
   {
    "en": "inside",
    "ar": "جوه (مساحة)",
    "pron": "إنسايد",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "Inside the box.",
     "a": "جوه المنطقة"
    },
    "pitch": ""
   },
   {
    "en": "outside",
    "ar": "بره",
    "pron": "آوتسايد",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "Outside the box.",
     "a": "بره المنطقة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "in / on / under",
   "body": "in جوه · on على · under تحت · between بين · behind ورا · next to جنب.",
   "examples": [
    {
     "e": "The cones are on the line.",
     "a": "المخاريط على الخط."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "The keys are in the bag.",
     "a": "المفاتيح في الشنطة."
    },
    {
     "e": "The shop is next to the bank.",
     "a": "المحل جنب البنك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Put the cones on the line.",
     "a": "حط المخاريط على الخط."
    },
    {
     "e": "Stand between the cones.",
     "a": "قف بين المخاريط."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب مكان 3 أدوات",
    "model": "The balls are in the bag. The cones are on the line. The bibs are under the bench."
   },
   {
    "type": "say",
    "prompt": "اشرح تجهيز الملعب",
    "model": "Cones on the line, balls in the bag, bibs next to the bench."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «in»؟",
    "options": [
     "على",
     "جوه",
     "تحت",
     "بين"
    ],
    "answer": 1,
    "why": "in = جوه"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «على» — أنهي كلمة إنجليزية؟",
    "options": [
     "in",
     "under",
     "on",
     "between"
    ],
    "answer": 2,
    "why": "على = on"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "Put",
     "the",
     "the",
     "cones",
     "line."
    ],
    "answer": "Put the cones on the line.",
    "ar": "حط المخاريط على الخط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The keys are in the bag.» — إيه اللي بيطلبه؟",
    "options": [
     "حط المخاريط على الخط.",
     "قف بين المخاريط.",
     "المحل جنب البنك.",
     "المفاتيح في الشنطة."
    ],
    "answer": 3,
    "why": "الجملة معناها: المفاتيح في الشنطة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تحت» — تقول إيه في الملعب؟",
    "options": [
     "under",
     "in",
     "on",
     "between"
    ],
    "answer": 0,
    "why": "تحت = under"
   }
  ],
  "quiz": [
   {
    "q": "«تحت» =؟",
    "options": [
     "on",
     "in",
     "under"
    ],
    "answer": 2,
    "why": "under = تحت."
   },
   {
    "q": "«على الخط» =؟",
    "options": [
     "on the line",
     "in the line",
     "under the line"
    ],
    "answer": 0,
    "why": "on = على."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "in",
     "back": "جوه"
    },
    {
     "front": "on",
     "back": "على"
    },
    {
     "front": "under",
     "back": "تحت"
    },
    {
     "front": "between",
     "back": "بين"
    },
    {
     "front": "behind",
     "back": "ورا"
    },
    {
     "front": "next to",
     "back": "جنب"
    },
    {
     "front": "inside",
     "back": "جوه (مساحة)"
    },
    {
     "front": "outside",
     "back": "بره"
    }
   ],
   "prev": [
    "U2-2-L01"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: in, on, under.",
   "bullets": [
    "جوه · على · تحت"
   ],
   "examples": [
    {
     "e": "In the bag.",
     "a": "في الشنطة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Behind the goal.",
    "a": "ورا المرمى."
   }
  ]
 },
 "U2-2-L03": {
  "id": "U2-2-L03",
  "titleEn": "Setting up a pitch step by step",
  "goal": "تجهّز ملعب تمرين في خطوات وتقولها بالإنجليزي.",
  "minutes": 22,
  "explain": [
   "التجهيز بالترتيب: first the area, then the cones, then the balls, finally the bibs.",
   "استخدم أوامر قصيرة: Put… / Make… / Place…",
   "التجهيز المنظم بيوفر 10 دقايق من كل حصة."
  ],
  "words": [
   {
    "en": "set up",
    "ar": "يجهّز",
    "pron": "سِت أپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Set up the pitch.",
     "a": "جهّز الملعب"
    },
    "pitch": ""
   },
   {
    "en": "area",
    "ar": "مساحة",
    "pron": "إيريا",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A 20x20 area.",
     "a": "مساحة 20×20"
    },
    "pitch": ""
   },
   {
    "en": "place",
    "ar": "يحط",
    "pron": "پليس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Place the cones here.",
     "a": "حط المخاريط هنا"
    },
    "pitch": ""
   },
   {
    "en": "mark out",
    "ar": "يحدد",
    "pron": "مارك آوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Mark out the area.",
     "a": "حدد المساحة"
    },
    "pitch": ""
   },
   {
    "en": "corner",
    "ar": "ركن",
    "pron": "كورنر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A cone in each corner.",
     "a": "مخروط في كل ركن"
    },
    "pitch": ""
   },
   {
    "en": "line up",
    "ar": "يصطف",
    "pron": "لاين أپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Line up the balls.",
     "a": "رتّب الكور في صف"
    },
    "pitch": ""
   },
   {
    "en": "equipment",
    "ar": "أدوات",
    "pron": "إكويپمنت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Check the equipment.",
     "a": "اتأكد من الأدوات"
    },
    "pitch": ""
   },
   {
    "en": "ready",
    "ar": "جاهز",
    "pron": "ريدي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The pitch is ready.",
     "a": "الملعب جاهز"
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
     "e": "Set up the table.",
     "a": "جهّز الترابيزة."
    },
    {
     "e": "Everything is ready.",
     "a": "كل حاجة جاهزة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Mark out a 20x20 area.",
     "a": "حدد مساحة 20×20."
    },
    {
     "e": "Place a cone in each corner.",
     "a": "حط مخروط في كل ركن."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطوات تجهيز ملعب",
    "model": "First, mark out a 20x20 area. Then, place a cone in each corner. After that, line up the balls. Finally, put the bibs near the bench."
   },
   {
    "type": "say",
    "prompt": "قول خطوات التجهيز للاعيبة",
    "model": "Mark out the area. Cones in the corners. Balls in the bag. Bibs on the bench."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «set up»؟",
    "options": [
     "مساحة",
     "يجهّز",
     "يحط",
     "يحدد"
    ],
    "answer": 1,
    "why": "set up = يجهّز"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مساحة» — أنهي كلمة إنجليزية؟",
    "options": [
     "set up",
     "place",
     "area",
     "mark out"
    ],
    "answer": 2,
    "why": "مساحة = area"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "out",
     "Mark",
     "20x20",
     "area."
    ],
    "answer": "Mark out a 20x20 area.",
    "ar": "حدد مساحة 20×20."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Set up the table.» — إيه اللي بيطلبه؟",
    "options": [
     "حدد مساحة 20×20.",
     "حط مخروط في كل ركن.",
     "كل حاجة جاهزة.",
     "جهّز الترابيزة."
    ],
    "answer": 3,
    "why": "الجملة معناها: جهّز الترابيزة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يحط» — تقول إيه في الملعب؟",
    "options": [
     "place",
     "set up",
     "area",
     "mark out"
    ],
    "answer": 0,
    "why": "يحط = place"
   }
  ],
  "quiz": [
   {
    "q": "«حدد المساحة» =؟",
    "options": [
     "Put out the area.",
     "Mark out the area.",
     "Make out the area."
    ],
    "answer": 1,
    "why": "mark out = يحدد."
   },
   {
    "q": "set up معناها؟",
    "options": [
     "ينظف",
     "يقفل",
     "يجهّز"
    ],
    "answer": 2,
    "why": "set up = يجهّز."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "set up",
     "back": "يجهّز"
    },
    {
     "front": "area",
     "back": "مساحة"
    },
    {
     "front": "place",
     "back": "يحط"
    },
    {
     "front": "mark out",
     "back": "يحدد"
    },
    {
     "front": "corner",
     "back": "ركن"
    },
    {
     "front": "line up",
     "back": "يصطف"
    },
    {
     "front": "equipment",
     "back": "أدوات"
    },
    {
     "front": "ready",
     "back": "جاهز"
    }
   ],
   "prev": [
    "U2-2-L02"
   ]
  },
  "simpler": {
   "intro": "3 خطوات.",
   "bullets": [
    "Mark out the area · place cones · line up balls"
   ],
   "examples": [
    {
     "e": "Place the cones.",
     "a": "حط المخاريط."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The pitch is ready.",
    "a": "الملعب جاهز."
   }
  ]
 },
 "U2-2-L04": {
  "id": "U2-2-L04",
  "titleEn": "Ball types and uses",
  "goal": "تفرّق بين أنواع الكور وتستخدم كل نوع صح.",
  "minutes": 20,
  "explain": [
   "أنواع: match ball, training ball, futsal ball, size 3/4/5.",
   "الأطفال بيستخدموا كور أصغر: size 3 للصغيرين، size 5 للكبار.",
   "الفرق في الوزن والارتداد بيفرق في التدريب."
  ],
  "words": [
   {
    "en": "match ball",
    "ar": "كورة المباراة",
    "pron": "ماتش بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use the match ball.",
     "a": "استخدم كورة المباراة"
    },
    "pitch": ""
   },
   {
    "en": "training ball",
    "ar": "كورة تدريب",
    "pron": "ترينينج بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Training balls are old.",
     "a": "كور التدريب قديمة"
    },
    "pitch": ""
   },
   {
    "en": "futsal ball",
    "ar": "كورة صالة",
    "pron": "فوتسال بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A futsal ball is heavier.",
     "a": "كورة الصالة أتقل"
    },
    "pitch": ""
   },
   {
    "en": "size",
    "ar": "مقاس",
    "pron": "سايز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Size three for kids.",
     "a": "مقاس تلاتة للصغيرين"
    },
    "pitch": ""
   },
   {
    "en": "weight",
    "ar": "وزن",
    "pron": "ويت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The weight is important.",
     "a": "الوزن مهم"
    },
    "pitch": ""
   },
   {
    "en": "bounce",
    "ar": "ارتداد",
    "pron": "باونس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check the bounce.",
     "a": "اتأكد من الارتداد"
    },
    "pitch": ""
   },
   {
    "en": "pump",
    "ar": "منفاخ",
    "pron": "پَمپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the pump?",
     "a": "فين المنفاخ؟"
    },
    "pitch": ""
   },
   {
    "en": "flat",
    "ar": "مفرغة",
    "pron": "فلات",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This ball is flat.",
     "a": "الكورة دي مفرغة"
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
     "e": "This ball is flat.",
     "a": "الكورة دي مفرغة."
    },
    {
     "e": "Where is the pump?",
     "a": "فين المنفاخ؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Use the match ball for the game.",
     "a": "استخدم كورة المباراة للعبة."
    },
    {
     "e": "Size three for the under-10.",
     "a": "مقاس تلاتة لتحت 10."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 أنواع كور واستخدامها",
    "model": "A match ball is for games. A training ball is for drills. A futsal ball is heavier."
   },
   {
    "type": "say",
    "prompt": "اشرح أنهي كورة تستخدم",
    "model": "For the under-10, use size three. For the match, use the match ball."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «match ball»؟",
    "options": [
     "كورة تدريب",
     "كورة المباراة",
     "كورة صالة",
     "مقاس"
    ],
    "answer": 1,
    "why": "match ball = كورة المباراة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كورة تدريب» — أنهي كلمة إنجليزية؟",
    "options": [
     "match ball",
     "futsal ball",
     "training ball",
     "size"
    ],
    "answer": 2,
    "why": "كورة تدريب = training ball"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Use",
     "the",
     "for",
     "the",
     "ball",
     "match",
     "game."
    ],
    "answer": "Use the match ball for the game.",
    "ar": "استخدم كورة المباراة للعبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «This ball is flat.» — إيه اللي بيطلبه؟",
    "options": [
     "استخدم كورة المباراة للعبة.",
     "مقاس تلاتة لتحت 10.",
     "فين المنفاخ؟",
     "الكورة دي مفرغة."
    ],
    "answer": 3,
    "why": "الجملة معناها: الكورة دي مفرغة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «كورة صالة» — تقول إيه في الملعب؟",
    "options": [
     "futsal ball",
     "match ball",
     "training ball",
     "size"
    ],
    "answer": 0,
    "why": "كورة صالة = futsal ball"
   }
  ],
  "quiz": [
   {
    "q": "flat معناها للكورة؟",
    "options": [
     "مفرغة",
     "جديدة",
     "ثقيلة"
    ],
    "answer": 0,
    "why": "flat = مفرغة."
   },
   {
    "q": "size 3 لمين؟",
    "options": [
     "للحراس بس",
     "للصغيرين",
     "للكبار"
    ],
    "answer": 1,
    "why": "المقاسات الأصغر للصغيرين."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "match ball",
     "back": "كورة المباراة"
    },
    {
     "front": "training ball",
     "back": "كورة تدريب"
    },
    {
     "front": "futsal ball",
     "back": "كورة صالة"
    },
    {
     "front": "size",
     "back": "مقاس"
    },
    {
     "front": "weight",
     "back": "وزن"
    },
    {
     "front": "bounce",
     "back": "ارتداد"
    },
    {
     "front": "pump",
     "back": "منفاخ"
    },
    {
     "front": "flat",
     "back": "مفرغة"
    }
   ],
   "prev": [
    "U2-2-L03"
   ]
  },
  "simpler": {
   "intro": "نوعين: match ball / training ball.",
   "bullets": [
    "كورة مباراة · كورة تدريب"
   ],
   "examples": [
    {
     "e": "Use the match ball.",
     "a": "استخدم كورة المباراة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "This ball is flat.",
    "a": "الكورة دي مفرغة."
   }
  ]
 },
 "U2-2-L05": {
  "id": "U2-2-L05",
  "titleEn": "Safety language",
  "goal": "تتكلم عن الأمان في الملعب: broken, safe, dangerous.",
  "minutes": 20,
  "explain": [
   "كلمات الأمان: safe, dangerous, broken, wet, sharp.",
   "جمل مهمة: The goal is broken. / The pitch is wet. / That is dangerous.",
   "الأمان مسؤوليتك — واللغة دي لازم تكون سريعة وواضحة."
  ],
  "words": [
   {
    "en": "safe",
    "ar": "آمن",
    "pron": "سيف",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The pitch is safe.",
     "a": "الملعب آمن"
    },
    "pitch": ""
   },
   {
    "en": "dangerous",
    "ar": "خطير",
    "pron": "دينجرس",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "That is dangerous.",
     "a": "ده خطير"
    },
    "pitch": ""
   },
   {
    "en": "broken",
    "ar": "مكسور",
    "pron": "بروكِن",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The goal is broken.",
     "a": "المرمى مكسور"
    },
    "pitch": ""
   },
   {
    "en": "wet",
    "ar": "مبلول",
    "pron": "ويت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The pitch is wet.",
     "a": "الملعب مبلول"
    },
    "pitch": ""
   },
   {
    "en": "sharp",
    "ar": "حاد",
    "pron": "شارپ",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Sharp edges, be careful.",
     "a": "حواف حادة، خد بالك"
    },
    "pitch": ""
   },
   {
    "en": "careful",
    "ar": "خد بالك",
    "pron": "كيرفول",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Be careful!",
     "a": "خد بالك!"
    },
    "pitch": ""
   },
   {
    "en": "check",
    "ar": "يتأكد",
    "pron": "تشيك",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Check the goal.",
     "a": "اتأكد من المرمى"
    },
    "pitch": ""
   },
   {
    "en": "fix",
    "ar": "يصلّح",
    "pron": "فيكس",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "We need to fix it.",
     "a": "محتاجين نصلحه"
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
     "e": "Be careful, the road is wet.",
     "a": "خد بالك، الطريق مبلول."
    },
    {
     "e": "That is dangerous.",
     "a": "ده خطير."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Check the goal before the session.",
     "a": "اتأكد من المرمى قبل الحصة."
    },
    {
     "e": "The pitch is wet, be careful.",
     "a": "الملعب مبلول، خد بالك."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل أمان",
    "model": "The goal is broken. The pitch is wet. Be careful, that is dangerous."
   },
   {
    "type": "say",
    "prompt": "حذّر اللاعيبة من خطر",
    "model": "Careful! The ground is wet. Don't run there."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «safe»؟",
    "options": [
     "خطير",
     "آمن",
     "مكسور",
     "مبلول"
    ],
    "answer": 1,
    "why": "safe = آمن"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خطير» — أنهي كلمة إنجليزية؟",
    "options": [
     "safe",
     "broken",
     "dangerous",
     "wet"
    ],
    "answer": 2,
    "why": "خطير = dangerous"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "the",
     "goal",
     "Check",
     "before",
     "session."
    ],
    "answer": "Check the goal before the session.",
    "ar": "اتأكد من المرمى قبل الحصة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Be careful, the road is wet.» — إيه اللي بيطلبه؟",
    "options": [
     "اتأكد من المرمى قبل الحصة.",
     "الملعب مبلول، خد بالك.",
     "ده خطير.",
     "خد بالك، الطريق مبلول."
    ],
    "answer": 3,
    "why": "الجملة معناها: خد بالك، الطريق مبلول."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مكسور» — تقول إيه في الملعب؟",
    "options": [
     "broken",
     "safe",
     "dangerous",
     "wet"
    ],
    "answer": 0,
    "why": "مكسور = broken"
   }
  ],
  "quiz": [
   {
    "q": "«خد بالك» =؟",
    "options": [
     "Be safe.",
     "Be ready.",
     "Be careful."
    ],
    "answer": 2,
    "why": "be careful = خد بالك."
   },
   {
    "q": "broken معناها؟",
    "options": [
     "مكسور",
     "جديد",
     "آمن"
    ],
    "answer": 0,
    "why": "broken = مكسور."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "safe",
     "back": "آمن"
    },
    {
     "front": "dangerous",
     "back": "خطير"
    },
    {
     "front": "broken",
     "back": "مكسور"
    },
    {
     "front": "wet",
     "back": "مبلول"
    },
    {
     "front": "sharp",
     "back": "حاد"
    },
    {
     "front": "careful",
     "back": "خد بالك"
    },
    {
     "front": "check",
     "back": "يتأكد"
    },
    {
     "front": "fix",
     "back": "يصلّح"
    }
   ],
   "prev": [
    "U2-2-L04"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: safe, dangerous, broken.",
   "bullets": [
    "آمن · خطير · مكسور"
   ],
   "examples": [
    {
     "e": "Be careful!",
     "a": "خد بالك!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "The goal is broken.",
    "a": "المرمى مكسور."
   }
  ]
 },
 "U2-2-L06": {
  "id": "U2-2-L06",
  "titleEn": "Daily life: bank and money",
  "goal": "تتعامل مع البنك والفلوس بجمل قصيرة.",
  "minutes": 20,
  "explain": [
   "البنك: account, card, cash, transfer, withdraw.",
   "جمل: I want to open an account. / Can I pay by card? / I need cash.",
   "دي مواقف بتحصل في أي سفر أو شغل مع أكاديمية أجنبية."
  ],
  "words": [
   {
    "en": "bank",
    "ar": "بنك",
    "pron": "بانك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the bank?",
     "a": "فين البنك؟"
    },
    "pitch": ""
   },
   {
    "en": "account",
    "ar": "حساب",
    "pron": "أكاونت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I want an account.",
     "a": "عايز حساب"
    },
    "pitch": ""
   },
   {
    "en": "card",
    "ar": "كارت",
    "pron": "كارد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Can I pay by card?",
     "a": "أقدر أدفع بالكارت؟"
    },
    "pitch": ""
   },
   {
    "en": "cash",
    "ar": "كاش",
    "pron": "كاش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I need cash.",
     "a": "محتاج كاش"
    },
    "pitch": ""
   },
   {
    "en": "transfer",
    "ar": "تحويل",
    "pron": "ترانسفر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A transfer, please.",
     "a": "تحويل لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "withdraw",
    "ar": "يسحب",
    "pron": "ويذدرو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I want to withdraw.",
     "a": "عايز أسحب"
    },
    "pitch": ""
   },
   {
    "en": "pay",
    "ar": "يدفع",
    "pron": "پاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I pay every month.",
     "a": "بدفع كل شهر"
    },
    "pitch": ""
   },
   {
    "en": "salary",
    "ar": "مرتب",
    "pron": "سالاري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My salary is monthly.",
     "a": "مرتبي شهري"
    },
    "pitch": ""
   },
   {
    "en": "receipt",
    "ar": "إيصال",
    "pron": "رِسيپت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep the receipt.",
     "a": "احتفظ بالإيصال"
    },
    "pitch": ""
   },
   {
    "en": "cost",
    "ar": "تكلفة",
    "pron": "كوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "What is the cost?",
     "a": "التكلفة كام؟"
    },
    "pitch": ""
   },
   {
    "en": "cheap",
    "ar": "رخيص",
    "pron": "تشيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It is cheap.",
     "a": "ده رخيص"
    },
    "pitch": ""
   },
   {
    "en": "expensive",
    "ar": "غالي",
    "pron": "إكسپنسيڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Too expensive.",
     "a": "غالي أوي"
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
     "e": "Can I pay by card?",
     "a": "أقدر أدفع بالكارت؟"
    },
    {
     "e": "I need cash, please.",
     "a": "محتاج كاش لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The equipment cost is high.",
     "a": "تكلفة الأدوات عالية."
    },
    {
     "e": "Keep the receipt for the club.",
     "a": "احتفظ بالإيصال للنادي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اطلب تحويل بنكي",
    "model": "I want to make a transfer, please."
   },
   {
    "type": "say",
    "prompt": "اسأل عن الدفع بالكارت",
    "model": "Can I pay by card? I don't have cash."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «bank»؟",
    "options": [
     "حساب",
     "بنك",
     "كارت",
     "كاش"
    ],
    "answer": 1,
    "why": "bank = بنك"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «حساب» — أنهي كلمة إنجليزية؟",
    "options": [
     "bank",
     "card",
     "account",
     "cash"
    ],
    "answer": 2,
    "why": "حساب = account"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "cost",
     "high.",
     "equipment"
    ],
    "answer": "The equipment cost is high.",
    "ar": "تكلفة الأدوات عالية."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Can I pay by card?» — إيه اللي بيطلبه؟",
    "options": [
     "تكلفة الأدوات عالية.",
     "احتفظ بالإيصال للنادي.",
     "محتاج كاش لو سمحت.",
     "أقدر أدفع بالكارت؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: أقدر أدفع بالكارت؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «كارت» — تقول إيه في الملعب؟",
    "options": [
     "card",
     "bank",
     "account",
     "cash"
    ],
    "answer": 0,
    "why": "كارت = card"
   }
  ],
  "quiz": [
   {
    "q": "withdraw معناها؟",
    "options": [
     "يحول",
     "يسحب",
     "يدفع"
    ],
    "answer": 1,
    "why": "withdraw = يسحب فلوس."
   },
   {
    "q": "«أقدر أدفع بالكارت؟» =؟",
    "options": [
     "Can I pay with cash?",
     "Can I pay card?",
     "Can I pay by card?"
    ],
    "answer": 2,
    "why": "pay by card."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "bank",
     "back": "بنك"
    },
    {
     "front": "account",
     "back": "حساب"
    },
    {
     "front": "card",
     "back": "كارت"
    },
    {
     "front": "cash",
     "back": "كاش"
    },
    {
     "front": "transfer",
     "back": "تحويل"
    },
    {
     "front": "withdraw",
     "back": "يسحب"
    },
    {
     "front": "pay",
     "back": "يدفع"
    },
    {
     "front": "salary",
     "back": "مرتب"
    }
   ],
   "prev": [
    "U2-2-L05"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: cash, card, bank.",
   "bullets": [
    "كاش · كارت · بنك"
   ],
   "examples": [
    {
     "e": "I need cash.",
     "a": "محتاج كاش."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Keep the receipt.",
    "a": "احتفظ بالإيصال."
   }
  ]
 },
 "U2-2-L07": {
  "id": "U2-2-L07",
  "titleEn": "Daily life: a short phone call",
  "goal": "تعمل مكالمة قصيرة بالإنجليزي: ترد، تسأل، وتقفل.",
  "minutes": 20,
  "explain": [
   "البداية: Hello, this is Mohamed. / Can I speak to Ali, please?",
   "لو مش موجود: Can I leave a message? / I will call back.",
   "النهاية: Thank you, goodbye."
  ],
  "words": [
   {
    "en": "call",
    "ar": "مكالمة/يتصل",
    "pron": "كول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I will call you.",
     "a": "هتصل بيك"
    },
    "pitch": ""
   },
   {
    "en": "speak to",
    "ar": "يتكلم مع",
    "pron": "سپيك تو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Can I speak to Ali?",
     "a": "ممكن أكلم علي؟"
    },
    "pitch": ""
   },
   {
    "en": "message",
    "ar": "رسالة",
    "pron": "مِسيج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Can I leave a message?",
     "a": "ممكن أسيب رسالة؟"
    },
    "pitch": ""
   },
   {
    "en": "call back",
    "ar": "يعاود الاتصال",
    "pron": "كول باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I will call back.",
     "a": "هعاود الاتصال"
    },
    "pitch": ""
   },
   {
    "en": "hold on",
    "ar": "استنى لحظة",
    "pron": "هولد أون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hold on, please.",
     "a": "استنى لحظة لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "wrong number",
    "ar": "رقم غلط",
    "pron": "رونج نَمبر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sorry, wrong number.",
     "a": "معلش، رقم غلط"
    },
    "pitch": ""
   },
   {
    "en": "available",
    "ar": "متاح",
    "pron": "أڤيلبل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Is he available?",
     "a": "هو متاح؟"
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
     "e": "The line is busy.",
     "a": "الخط مشغول"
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
     "e": "Hello, this is Mohamed.",
     "a": "أهلاً، أنا محمد."
    },
    {
     "e": "Can I leave a message?",
     "a": "ممكن أسيب رسالة؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I will call you after training.",
     "a": "هتصل بيك بعد التدريب."
    },
    {
     "e": "Is the manager available?",
     "a": "المدير متاح؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب مكالمة قصيرة: ترد وتسأل عن حد",
    "model": "Hello, this is Mohamed. Can I speak to Ali, please?"
   },
   {
    "type": "say",
    "prompt": "اعمل مكالمة قصيرة",
    "model": "Hello, this is Mohamed. Can I speak to the manager, please? Thank you. Goodbye."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «call»؟",
    "options": [
     "يتكلم مع",
     "مكالمة/يتصل",
     "رسالة",
     "يعاود الاتصال"
    ],
    "answer": 1,
    "why": "call = مكالمة/يتصل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يتكلم مع» — أنهي كلمة إنجليزية؟",
    "options": [
     "call",
     "message",
     "speak to",
     "call back"
    ],
    "answer": 2,
    "why": "يتكلم مع = speak to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "you",
     "will",
     "call",
     "after",
     "training."
    ],
    "answer": "I will call you after training.",
    "ar": "هتصل بيك بعد التدريب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Hello, this is Mohamed.» — إيه اللي بيطلبه؟",
    "options": [
     "هتصل بيك بعد التدريب.",
     "المدير متاح؟",
     "ممكن أسيب رسالة؟",
     "أهلاً، أنا محمد."
    ],
    "answer": 3,
    "why": "الجملة معناها: أهلاً، أنا محمد."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «رسالة» — تقول إيه في الملعب؟",
    "options": [
     "message",
     "call",
     "speak to",
     "call back"
    ],
    "answer": 0,
    "why": "رسالة = message"
   }
  ],
  "quiz": [
   {
    "q": "«ممكن أكلم علي؟» =؟",
    "options": [
     "Can I speak to Ali?",
     "Can I talk Ali?",
     "Can I speak Ali?"
    ],
    "answer": 0,
    "why": "speak to."
   },
   {
    "q": "hold on معناها؟",
    "options": [
     "اتصل تاني",
     "استنى لحظة",
     "اقفل"
    ],
    "answer": 1,
    "why": "hold on = استنى."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "call",
     "back": "مكالمة/يتصل"
    },
    {
     "front": "speak to",
     "back": "يتكلم مع"
    },
    {
     "front": "message",
     "back": "رسالة"
    },
    {
     "front": "call back",
     "back": "يعاود الاتصال"
    },
    {
     "front": "hold on",
     "back": "استنى لحظة"
    },
    {
     "front": "wrong number",
     "back": "رقم غلط"
    },
    {
     "front": "available",
     "back": "متاح"
    },
    {
     "front": "line",
     "back": "خط"
    }
   ],
   "prev": [
    "U2-2-L06"
   ]
  },
  "simpler": {
   "intro": "3 جمل مكالمة.",
   "bullets": [
    "Hello, this is… · Can I speak to…? · Thank you, goodbye."
   ],
   "examples": [
    {
     "e": "Hello, this is Mohamed.",
     "a": "أهلاً، أنا محمد."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I will call back.",
    "a": "هعاود الاتصال."
   }
  ]
 },
 "U2-2-L08": {
  "id": "U2-2-L08",
  "titleEn": "Listening: pitch set-up instructions",
  "goal": "تسمع تعليمات تجهيز ملعب وتنفّذها بالترتيب.",
  "minutes": 20,
  "explain": [
   "التعليمات بتيجي سريعة: Cones on the line. Balls in the bag. Bibs on the bench.",
   "امسك الأداة + المكان في كل جملة.",
   "لو مفهمتش، اسأل: Sorry, where?"
  ],
  "words": [
   {
    "en": "put",
    "ar": "حط",
    "pron": "پوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Put the cones here.",
     "a": "حط المخاريط هنا"
    },
    "pitch": ""
   },
   {
    "en": "place",
    "ar": "يحط",
    "pron": "پليس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Place the balls there.",
     "a": "حط الكور هناك"
    },
    "pitch": ""
   },
   {
    "en": "bring",
    "ar": "يجيب",
    "pron": "برينج",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Bring the bibs.",
     "a": "هات الفستات"
    },
    "pitch": ""
   },
   {
    "en": "take",
    "ar": "خد",
    "pron": "تيك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Take the bag.",
     "a": "خد الشنطة"
    },
    "pitch": ""
   },
   {
    "en": "where",
    "ar": "فين",
    "pron": "وير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Where?",
     "a": "فين؟"
    },
    "pitch": ""
   },
   {
    "en": "here",
    "ar": "هنا",
    "pron": "هير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Here, please.",
     "a": "هنا لو سمحت"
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
     "e": "Put it here.",
     "a": "حطه هنا."
    },
    {
     "e": "Bring it, please.",
     "a": "هاته لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Cones on the line.",
     "a": "المخاريط على الخط."
    },
    {
     "e": "Bibs on the bench.",
     "a": "الفستات على الدكة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 تعليمات تجهيز",
    "model": "Put the cones on the line. Balls in the bag. Bring the bibs. Bibs on the bench."
   },
   {
    "type": "say",
    "prompt": "ادي تعليمات تجهيز لزميلك",
    "model": "Put the cones here. Bring the balls. Bibs on the bench, please."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «put»؟",
    "options": [
     "يحط",
     "حط",
     "يجيب",
     "خد"
    ],
    "answer": 1,
    "why": "put = حط"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يحط» — أنهي كلمة إنجليزية؟",
    "options": [
     "put",
     "bring",
     "place",
     "take"
    ],
    "answer": 2,
    "why": "يحط = place"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "the",
     "Cones",
     "line."
    ],
    "answer": "Cones on the line.",
    "ar": "المخاريط على الخط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Put it here.» — إيه اللي بيطلبه؟",
    "options": [
     "المخاريط على الخط.",
     "الفستات على الدكة.",
     "هاته لو سمحت.",
     "حطه هنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: حطه هنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يجيب» — تقول إيه في الملعب؟",
    "options": [
     "bring",
     "put",
     "place",
     "take"
    ],
    "answer": 0,
    "why": "يجيب = bring"
   }
  ],
  "quiz": [
   {
    "q": "«هات الفستات» =؟",
    "options": [
     "Take the bibs.",
     "Put the bibs.",
     "Bring the bibs."
    ],
    "answer": 2,
    "why": "bring = هات."
   },
   {
    "q": "where معناها؟",
    "options": [
     "فين",
     "إمتى",
     "ليه"
    ],
    "answer": 0,
    "why": "where = فين."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "put",
     "back": "حط"
    },
    {
     "front": "place",
     "back": "يحط"
    },
    {
     "front": "bring",
     "back": "يجيب"
    },
    {
     "front": "take",
     "back": "خد"
    },
    {
     "front": "where",
     "back": "فين"
    },
    {
     "front": "here",
     "back": "هنا"
    }
   ],
   "prev": [
    "U2-2-L07"
   ]
  },
  "simpler": {
   "intro": "أمرين: put / bring.",
   "bullets": [
    "حط · هات"
   ],
   "examples": [
    {
     "e": "Put the cones here.",
     "a": "حط المخاريط هنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Bring the balls, please.",
    "a": "هات الكور لو سمحت."
   }
  ]
 },
 "U2-2-L09": {
  "id": "U2-2-L09",
  "titleEn": "Writing: equipment list",
  "goal": "تكتب قائمة معدات لحصة كاملة.",
  "minutes": 22,
  "explain": [
   "القائمة فيها: الأداة + العدد: 10 balls, 20 cones, 12 bibs.",
   "اكتب كمان الغرض: for the passing drill.",
   "القائمة المكتوبة بتوفر عليك نسيان حاجة."
  ],
  "words": [
   {
    "en": "list",
    "ar": "قائمة",
    "pron": "ليست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write a list.",
     "a": "اكتب قائمة"
    },
    "pitch": ""
   },
   {
    "en": "need",
    "ar": "يحتاج",
    "pron": "نيد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We need 10 balls.",
     "a": "محتاجين 10 كور"
    },
    "pitch": ""
   },
   {
    "en": "for",
    "ar": "لـ",
    "pron": "فور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "For the passing drill.",
     "a": "لتمرين التمرير"
    },
    "pitch": ""
   },
   {
    "en": "total",
    "ar": "الإجمالي",
    "pron": "توتال",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Total: 42 items.",
     "a": "الإجمالي: 42 أداة"
    },
    "pitch": ""
   },
   {
    "en": "item",
    "ar": "بند/أداة",
    "pron": "آيتِم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check every item.",
     "a": "اتأكد من كل بند"
    },
    "pitch": ""
   },
   {
    "en": "enough",
    "ar": "كفاية",
    "pron": "إنَف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We have enough balls.",
     "a": "عندنا كور كفاية."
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
     "e": "Write a shopping list.",
     "a": "اكتب قائمة مشتريات."
    },
    {
     "e": "We need more.",
     "a": "محتاجين أكتر."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We need ten balls and twenty cones.",
     "a": "محتاجين عشر كور وعشرين مخروط."
    },
    {
     "e": "Check the list before training.",
     "a": "اتأكد من القائمة قبل التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب قائمة معدات لحصة تمرير",
    "model": "For the passing drill: 10 balls, 20 cones, 12 bibs, 1 whistle. Total: 43 items."
   },
   {
    "type": "say",
    "prompt": "اقرا القائمة بصوت عالي",
    "model": "We need ten balls, twenty cones and twelve bibs."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «list»؟",
    "options": [
     "يحتاج",
     "قائمة",
     "لـ",
     "الإجمالي"
    ],
    "answer": 1,
    "why": "list = قائمة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يحتاج» — أنهي كلمة إنجليزية؟",
    "options": [
     "list",
     "for",
     "need",
     "total"
    ],
    "answer": 2,
    "why": "يحتاج = need"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "ten",
     "and",
     "need",
     "balls",
     "twenty",
     "cones."
    ],
    "answer": "We need ten balls and twenty cones.",
    "ar": "محتاجين عشر كور وعشرين مخروط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Write a shopping list.» — إيه اللي بيطلبه؟",
    "options": [
     "محتاجين عشر كور وعشرين مخروط.",
     "اتأكد من القائمة قبل التدريب.",
     "محتاجين أكتر.",
     "اكتب قائمة مشتريات."
    ],
    "answer": 3,
    "why": "الجملة معناها: اكتب قائمة مشتريات."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «لـ» — تقول إيه في الملعب؟",
    "options": [
     "for",
     "list",
     "need",
     "total"
    ],
    "answer": 0,
    "why": "لـ = for"
   }
  ],
  "quiz": [
   {
    "q": "«محتاجين 10 كور» =؟",
    "options": [
     "We needing 10 balls.",
     "We need 10 balls.",
     "We need 10 ball."
    ],
    "answer": 1,
    "why": "need + اسم جمع."
   },
   {
    "q": "item معناها؟",
    "options": [
     "قائمة",
     "عدد",
     "بند/أداة"
    ],
    "answer": 2,
    "why": "item = بند."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "list",
     "back": "قائمة"
    },
    {
     "front": "need",
     "back": "يحتاج"
    },
    {
     "front": "for",
     "back": "لـ"
    },
    {
     "front": "total",
     "back": "الإجمالي"
    },
    {
     "front": "item",
     "back": "بند/أداة"
    },
    {
     "front": "enough",
     "back": "كفاية"
    }
   ],
   "prev": [
    "U2-2-L08"
   ]
  },
  "simpler": {
   "intro": "3 سطور بس.",
   "bullets": [
    "10 balls · 20 cones · 12 bibs"
   ],
   "examples": [
    {
     "e": "We need 10 balls.",
     "a": "محتاجين 10 كور."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Check the list.",
    "a": "اتأكد من القائمة."
   }
  ]
 },
 "U2-2-L10": {
  "id": "U2-2-L10",
  "titleEn": "Review and test",
  "goal": "مراجعة وحدة التجهيز: كميات، مكان، خطوات، أنواع كور، أمان، بنك، مكالمة، قائمة.",
  "minutes": 22,
  "explain": [
   "الوحدة دي خلّتك تجهّز حصة كاملة بالإنجليزي: من الأدوات للأمان.",
   "الاختبار بيقيس المكان والكميات والخطوات."
  ],
  "words": [
   {
    "en": "equipment list",
    "ar": "قائمة معدات",
    "pron": "إكويپمنت ليست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I wrote the equipment list.",
     "a": "كتبت قائمة المعدات."
    },
    "pitch": ""
   },
   {
    "en": "set-up",
    "ar": "تجهيز",
    "pron": "سِت أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a set-up.",
     "a": "ده تجهيز."
    },
    "pitch": ""
   },
   {
    "en": "check",
    "ar": "يتأكد",
    "pron": "تشيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a check.",
     "a": "ده يتأكد."
    },
    "pitch": ""
   },
   {
    "en": "safe",
    "ar": "آمن",
    "pron": "سيف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The area is safe.",
     "a": "المساحة آمنة."
    },
    "pitch": ""
   },
   {
    "en": "enough",
    "ar": "كفاية",
    "pron": "إنَف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We have enough balls.",
     "a": "عندنا كور كفاية."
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
     "e": "The team is ready.",
     "a": "الفريق جاهز."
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
     "e": "Everything is ready.",
     "a": "كل حاجة جاهزة."
    },
    {
     "e": "Check it again.",
     "a": "اتأكد تاني."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The set-up takes ten minutes.",
     "a": "التجهيز بياخد عشر دقايق."
    },
    {
     "e": "We have enough equipment.",
     "a": "عندنا أدوات كفاية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل عن تجهيز الحصة",
    "model": "We need twenty cones. Put them on the line. Check the goal, it is not safe. We have enough balls."
   },
   {
    "type": "say",
    "prompt": "اشرح تجهيز الحصة",
    "model": "We need cones and balls. We mark out the area. We check the goal. Everything is ready."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «equipment list»؟",
    "options": [
     "تجهيز",
     "قائمة معدات",
     "يتأكد",
     "آمن"
    ],
    "answer": 1,
    "why": "equipment list = قائمة معدات"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تجهيز» — أنهي كلمة إنجليزية؟",
    "options": [
     "equipment list",
     "check",
     "set-up",
     "safe"
    ],
    "answer": 2,
    "why": "تجهيز = set-up"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "ten",
     "takes",
     "set-up",
     "minutes."
    ],
    "answer": "The set-up takes ten minutes.",
    "ar": "التجهيز بياخد عشر دقايق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Everything is ready.» — إيه اللي بيطلبه؟",
    "options": [
     "التجهيز بياخد عشر دقايق.",
     "عندنا أدوات كفاية.",
     "اتأكد تاني.",
     "كل حاجة جاهزة."
    ],
    "answer": 3,
    "why": "الجملة معناها: كل حاجة جاهزة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يتأكد» — تقول إيه في الملعب؟",
    "options": [
     "check",
     "equipment list",
     "set-up",
     "safe"
    ],
    "answer": 0,
    "why": "يتأكد = check"
   }
  ],
  "quiz": [
   {
    "q": "«حط المخاريط على الخط» =؟",
    "options": [
     "Put the cones on the line.",
     "Put the cones in the line.",
     "Put cones the line."
    ],
    "answer": 0,
    "why": "on the line."
   },
   {
    "q": "«محتاجين مخاريط أكتر» =؟",
    "options": [
     "We need many cone.",
     "We need more cones.",
     "We need much cones."
    ],
    "answer": 1,
    "why": "more + اسم."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "equipment list",
     "back": "قائمة معدات"
    },
    {
     "front": "set-up",
     "back": "تجهيز"
    },
    {
     "front": "check",
     "back": "يتأكد"
    },
    {
     "front": "safe",
     "back": "آمن"
    },
    {
     "front": "enough",
     "back": "كفاية"
    },
    {
     "front": "ready",
     "back": "جاهز"
    }
   ],
   "prev": [
    "U2-2-L01",
    "U2-2-L02",
    "U2-2-L03",
    "U2-2-L04",
    "U2-2-L05",
    "U2-2-L06",
    "U2-2-L07",
    "U2-2-L08",
    "U2-2-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 4 حاجات.",
   "bullets": [
    "more cones · on the line · safe · ready"
   ],
   "examples": [
    {
     "e": "We need more cones.",
     "a": "محتاجين مخاريط أكتر."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Everything is ready.",
    "a": "كل حاجة جاهزة."
   }
  ]
 },
 "U2-3-L01": {
  "id": "U2-3-L01",
  "titleEn": "Passing and receiving",
  "goal": "تشرح تمرير واستقبال الكورة بمصطلحات دقيقة.",
  "minutes": 22,
  "explain": [
   "التمرير مش كلمة واحدة: pass (يمرر), receive (يستقبل), control (يتحكم).",
   "أنواع: short pass, long pass, through ball, one-two.",
   "أوامر: Pass with your inside foot. Control it first."
  ],
  "words": [
   {
    "en": "pass",
    "ar": "يمرر",
    "pron": "پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass with your inside foot.",
     "a": "مرّر بباطن قدمك"
    },
    "pitch": ""
   },
   {
    "en": "receive",
    "ar": "يستقبل",
    "pron": "رِسيڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Receive on the half-turn.",
     "a": "استقبل بنص لفة"
    },
    "pitch": ""
   },
   {
    "en": "control",
    "ar": "يتحكم",
    "pron": "كنترول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Control it first.",
     "a": "تحكم فيها الأول"
    },
    "pitch": ""
   },
   {
    "en": "short pass",
    "ar": "تمريرة قصيرة",
    "pron": "شورت پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Short passes, quick.",
     "a": "تمريرات قصيرة، بسرعة"
    },
    "pitch": ""
   },
   {
    "en": "long pass",
    "ar": "تمريرة طويلة",
    "pron": "لونج پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Long pass to the winger.",
     "a": "تمريرة طويلة للجناح"
    },
    "pitch": ""
   },
   {
    "en": "through ball",
    "ar": "بينية",
    "pron": "ثرو بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A through ball behind the defense.",
     "a": "بينية ورا الدفاع"
    },
    "pitch": ""
   },
   {
    "en": "one-two",
    "ar": "واحد-اتنين",
    "pron": "وَن تو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Play a one-two.",
     "a": "العب واحد-اتنين"
    },
    "pitch": ""
   },
   {
    "en": "inside foot",
    "ar": "باطن القدم",
    "pron": "إنسايد فوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use your inside foot.",
     "a": "استخدم باطن قدمك"
    },
    "pitch": ""
   },
   {
    "en": "first touch",
    "ar": "لمسة أولى",
    "pron": "فيرست تاتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good first touch.",
     "a": "لمسة أولى كويسة"
    },
    "pitch": ""
   },
   {
    "en": "weight of pass",
    "ar": "قوة التمريرة",
    "pron": "ويت أوف پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The weight of pass is wrong.",
     "a": "قوة التمريرة غلط"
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
     "e": "Pass me the salt.",
     "a": "مرّرلي الملح."
    },
    {
     "e": "Control your speed.",
     "a": "تحكم في سرعتك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Pass with your inside foot.",
     "a": "مرّر بباطن قدمك."
    },
    {
     "e": "Receive, control, pass.",
     "a": "استقبل، تحكم، مرّر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات تمرير",
    "model": "Pass with your inside foot. Control it first. Play a one-two."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرين تمرير",
    "model": "Pass with your inside foot. Control it first. Short passes, quick."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «pass»؟",
    "options": [
     "يستقبل",
     "يمرر",
     "يتحكم",
     "تمريرة قصيرة"
    ],
    "answer": 1,
    "why": "pass = يمرر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يستقبل» — أنهي كلمة إنجليزية؟",
    "options": [
     "pass",
     "control",
     "receive",
     "short pass"
    ],
    "answer": 2,
    "why": "يستقبل = receive"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Pass",
     "with",
     "your",
     "foot.",
     "inside"
    ],
    "answer": "Pass with your inside foot.",
    "ar": "مرّر بباطن قدمك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Pass me the salt.» — إيه اللي بيطلبه؟",
    "options": [
     "مرّر بباطن قدمك.",
     "استقبل، تحكم، مرّر.",
     "تحكم في سرعتك.",
     "مرّرلي الملح."
    ],
    "answer": 3,
    "why": "الجملة معناها: مرّرلي الملح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يتحكم» — تقول إيه في الملعب؟",
    "options": [
     "control",
     "pass",
     "receive",
     "short pass"
    ],
    "answer": 0,
    "why": "يتحكم = control"
   }
  ],
  "quiz": [
   {
    "q": "receive معناها؟",
    "options": [
     "يمرر",
     "يسدد",
     "يستقبل"
    ],
    "answer": 2,
    "why": "receive = يستقبل."
   },
   {
    "q": "«بينية» =؟",
    "options": [
     "through ball",
     "long pass",
     "one-two"
    ],
    "answer": 0,
    "why": "through ball = بينية."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "pass",
     "back": "يمرر"
    },
    {
     "front": "receive",
     "back": "يستقبل"
    },
    {
     "front": "control",
     "back": "يتحكم"
    },
    {
     "front": "short pass",
     "back": "تمريرة قصيرة"
    },
    {
     "front": "long pass",
     "back": "تمريرة طويلة"
    },
    {
     "front": "through ball",
     "back": "بينية"
    },
    {
     "front": "one-two",
     "back": "واحد-اتنين"
    },
    {
     "front": "inside foot",
     "back": "باطن القدم"
    }
   ],
   "prev": [
    "U2-2-L10"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: pass, receive, control.",
   "bullets": [
    "مرّر · استقبل · تحكم"
   ],
   "examples": [
    {
     "e": "Control it first.",
     "a": "تحكم فيها الأول."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Short passes, quick.",
    "a": "تمريرات قصيرة، بسرعة."
   }
  ]
 },
 "U2-3-L02": {
  "id": "U2-3-L02",
  "titleEn": "Shooting and finishing",
  "goal": "تشرح التسديد والإنهاء بمصطلحات صح.",
  "minutes": 22,
  "explain": [
   "shoot = يسدد · strike = يضرب الكورة · finish = ينهي الهجمة.",
   "أنواع: first-time shot, one-on-one, volley, header.",
   "أوامر: Shoot first time! / Hit the target! / Finish with your laces!"
  ],
  "words": [
   {
    "en": "shoot",
    "ar": "يسدد",
    "pron": "شوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoot first time!",
     "a": "سدد من أول لمسة!"
    },
    "pitch": ""
   },
   {
    "en": "strike",
    "ar": "يضرب الكورة",
    "pron": "سترايك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Strike it hard.",
     "a": "اضربها جامد"
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "ينهي",
    "pron": "فينش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Finish the move.",
     "a": "انهي الهجمة"
    },
    "pitch": ""
   },
   {
    "en": "first-time shot",
    "ar": "تسديدة من أول لمسة",
    "pron": "فيرست تايم شوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A first-time shot.",
     "a": "تسديدة من أول لمسة"
    },
    "pitch": ""
   },
   {
    "en": "one-on-one",
    "ar": "واحد ضد واحد",
    "pron": "وَن أون وَن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One-on-one with the keeper.",
     "a": "واحد ضد واحد مع الحارس"
    },
    "pitch": ""
   },
   {
    "en": "volley",
    "ar": "تسديدة طايرة",
    "pron": "ڤولي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A volley from the edge.",
     "a": "تسديدة طايرة من الحد"
    },
    "pitch": ""
   },
   {
    "en": "target",
    "ar": "الهدف/المرمى",
    "pron": "تارجت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hit the target!",
     "a": "سدد على المرمى!"
    },
    "pitch": ""
   },
   {
    "en": "laces",
    "ar": "وش القدم",
    "pron": "ليسز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoot with your laces.",
     "a": "سدد بوش قدمك"
    },
    "pitch": ""
   },
   {
    "en": "near post",
    "ar": "القريب",
    "pron": "نير پوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoot at the near post.",
     "a": "سدد على القريب"
    },
    "pitch": ""
   },
   {
    "en": "far post",
    "ar": "البعيد",
    "pron": "فار پوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Look at the far post.",
     "a": "بص على البعيد"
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
     "e": "Hit the target.",
     "a": "اضرب الهدف."
    },
    {
     "e": "Finish the work.",
     "a": "خلّص الشغل."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Shoot with your laces.",
     "a": "سدد بوش قدمك."
    },
    {
     "e": "Aim for the far post.",
     "a": "استهدف البعيد."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات تسديد",
    "model": "Shoot first time. Hit the target. Aim for the far post."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرين تسديد",
    "model": "Receive, control, shoot first time. Aim for the far post."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «shoot»؟",
    "options": [
     "يضرب الكورة",
     "يسدد",
     "ينهي",
     "تسديدة من أول لمسة"
    ],
    "answer": 1,
    "why": "shoot = يسدد"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يضرب الكورة» — أنهي كلمة إنجليزية؟",
    "options": [
     "shoot",
     "finish",
     "strike",
     "first-time shot"
    ],
    "answer": 2,
    "why": "يضرب الكورة = strike"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "with",
     "your",
     "Shoot",
     "laces."
    ],
    "answer": "Shoot with your laces.",
    "ar": "سدد بوش قدمك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Hit the target.» — إيه اللي بيطلبه؟",
    "options": [
     "سدد بوش قدمك.",
     "استهدف البعيد.",
     "خلّص الشغل.",
     "اضرب الهدف."
    ],
    "answer": 3,
    "why": "الجملة معناها: اضرب الهدف."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ينهي» — تقول إيه في الملعب؟",
    "options": [
     "finish",
     "shoot",
     "strike",
     "first-time shot"
    ],
    "answer": 0,
    "why": "ينهي = finish"
   }
  ],
  "quiz": [
   {
    "q": "volley معناها؟",
    "options": [
     "بينية",
     "تسديدة طايرة",
     "رأسية"
    ],
    "answer": 1,
    "why": "volley = تسديدة قبل ما تنزل."
   },
   {
    "q": "«سدد على المرمى» =؟",
    "options": [
     "Hit the ball.",
     "Hit the post.",
     "Hit the target."
    ],
    "answer": 2,
    "why": "target = المرمى."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "shoot",
     "back": "يسدد"
    },
    {
     "front": "strike",
     "back": "يضرب الكورة"
    },
    {
     "front": "finish",
     "back": "ينهي"
    },
    {
     "front": "first-time shot",
     "back": "تسديدة من أول لمسة"
    },
    {
     "front": "one-on-one",
     "back": "واحد ضد واحد"
    },
    {
     "front": "volley",
     "back": "تسديدة طايرة"
    },
    {
     "front": "target",
     "back": "الهدف/المرمى"
    },
    {
     "front": "laces",
     "back": "وش القدم"
    }
   ],
   "prev": [
    "U2-3-L01"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: shoot, target, finish.",
   "bullets": [
    "سدد · المرمى · ينهي"
   ],
   "examples": [
    {
     "e": "Shoot!",
     "a": "سدد!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Aim for the far post.",
    "a": "استهدف البعيد."
   }
  ]
 },
 "U2-3-L03": {
  "id": "U2-3-L03",
  "titleEn": "Dribbling and turning",
  "goal": "تشرح المراوغة واللف بالمصطلحات الصح.",
  "minutes": 22,
  "explain": [
   "dribble = يراوغ · feint = يعمل حركة تمثيلية · turn = يلف.",
   "أنواع: take on (يواجه), cut inside (يدخل لجوه), go wide (يخرج للجنب).",
   "أوامر: Take him on! / Cut inside! / Turn and face!"
  ],
  "words": [
   {
    "en": "dribble",
    "ar": "يراوغ",
    "pron": "دريبِل",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Dribble at speed.",
     "a": "راوغ بسرعة"
    },
    "pitch": ""
   },
   {
    "en": "feint",
    "ar": "حركة تمثيلية",
    "pron": "فينت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A quick feint.",
     "a": "حركة تمثيلية سريعة"
    },
    "pitch": ""
   },
   {
    "en": "turn",
    "ar": "يلف",
    "pron": "تورن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Turn with the ball.",
     "a": "لُف بالكورة"
    },
    "pitch": ""
   },
   {
    "en": "take on",
    "ar": "يواجه لاعب",
    "pron": "تيك أون",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Take him on!",
     "a": "واجهه في واحد ضد واحد!"
    },
    "pitch": ""
   },
   {
    "en": "cut inside",
    "ar": "يدخل لجوه",
    "pron": "كَت إنسايد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Cut inside and shoot.",
     "a": "ادخل لجوه وسدد"
    },
    "pitch": ""
   },
   {
    "en": "go wide",
    "ar": "يخرج للجنب",
    "pron": "جو وايد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Go wide, winger!",
     "a": "اخرج للجنب يا جناح!"
    },
    "pitch": ""
   },
   {
    "en": "close control",
    "ar": "تحكم قريب",
    "pron": "كلوز كنترول",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Close control in small spaces.",
     "a": "تحكم قريب في مساحات صغيرة"
    },
    "pitch": ""
   },
   {
    "en": "change of pace",
    "ar": "تغيير سرعة",
    "pron": "تشينج أوف پيس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Change of pace to beat him.",
     "a": "غيّر سرعتك عشان تعديه"
    },
    "pitch": ""
   },
   {
    "en": "beat the player",
    "ar": "يعدي اللاعب",
    "pron": "بيت ذَ پلاير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Beat the player first.",
     "a": "عدّي اللاعب الأول"
    },
    "pitch": ""
   },
   {
    "en": "face up",
    "ar": "يواجه",
    "pron": "فيس أپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Face up to the defender.",
     "a": "واجه المدافع"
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
     "e": "Change of pace.",
     "a": "تغيير سرعة."
    },
    {
     "e": "Turn left here.",
     "a": "لُف شمال هنا."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Take him on and cut inside.",
     "a": "واجهه وادخل لجوه."
    },
    {
     "e": "Close control, quick feet.",
     "a": "تحكم قريب، أقدام سريعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات مراوغة",
    "model": "Dribble at speed. Take him on. Cut inside and shoot."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرين مراوغة",
    "model": "Face up, take him on, change of pace, cut inside."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «dribble»؟",
    "options": [
     "حركة تمثيلية",
     "يراوغ",
     "يلف",
     "يواجه لاعب"
    ],
    "answer": 1,
    "why": "dribble = يراوغ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «حركة تمثيلية» — أنهي كلمة إنجليزية؟",
    "options": [
     "dribble",
     "turn",
     "feint",
     "take on"
    ],
    "answer": 2,
    "why": "حركة تمثيلية = feint"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "him",
     "and",
     "cut",
     "Take",
     "inside."
    ],
    "answer": "Take him on and cut inside.",
    "ar": "واجهه وادخل لجوه."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Change of pace.» — إيه اللي بيطلبه؟",
    "options": [
     "واجهه وادخل لجوه.",
     "تحكم قريب، أقدام سريعة.",
     "لُف شمال هنا.",
     "تغيير سرعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: تغيير سرعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يلف» — تقول إيه في الملعب؟",
    "options": [
     "turn",
     "dribble",
     "feint",
     "take on"
    ],
    "answer": 0,
    "why": "يلف = turn"
   }
  ],
  "quiz": [
   {
    "q": "feint معناها؟",
    "options": [
     "حركة تمثيلية",
     "تمريرة",
     "تسديدة"
    ],
    "answer": 0,
    "why": "feint = حركة تمثيلية."
   },
   {
    "q": "«ادخل لجوه» =؟",
    "options": [
     "Turn back.",
     "Cut inside.",
     "Go wide."
    ],
    "answer": 1,
    "why": "cut inside = يدخل لجوه."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "dribble",
     "back": "يراوغ"
    },
    {
     "front": "feint",
     "back": "حركة تمثيلية"
    },
    {
     "front": "turn",
     "back": "يلف"
    },
    {
     "front": "take on",
     "back": "يواجه لاعب"
    },
    {
     "front": "cut inside",
     "back": "يدخل لجوه"
    },
    {
     "front": "go wide",
     "back": "يخرج للجنب"
    },
    {
     "front": "close control",
     "back": "تحكم قريب"
    },
    {
     "front": "change of pace",
     "back": "تغيير سرعة"
    }
   ],
   "prev": [
    "U2-3-L02"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: dribble, turn, take on.",
   "bullets": [
    "راوغ · لُف · واجه"
   ],
   "examples": [
    {
     "e": "Dribble!",
     "a": "راوغ!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Cut inside and shoot.",
    "a": "ادخل لجوه وسدد."
   }
  ]
 },
 "U2-3-L04": {
  "id": "U2-3-L04",
  "titleEn": "Heading",
  "goal": "تشرح الضرب بالراس بأمان وبمصطلحات صح.",
  "minutes": 20,
  "explain": [
   "header = ضربة رأس · head = يضرب بالراس · jump = ينط.",
   "أنواع: defensive header, attacking header, flick-on.",
   "أوامر: Jump early! / Head it down! / Head it away!"
  ],
  "words": [
   {
    "en": "head",
    "ar": "يضرب بالراس",
    "pron": "هيد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Head it down.",
     "a": "اضربها بالراس لتحت"
    },
    "pitch": ""
   },
   {
    "en": "header",
    "ar": "ضربة رأس",
    "pron": "هيدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A strong header.",
     "a": "ضربة رأس قوية"
    },
    "pitch": ""
   },
   {
    "en": "jump",
    "ar": "ينط",
    "pron": "جامپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Jump early.",
     "a": "انط بدري"
    },
    "pitch": ""
   },
   {
    "en": "flick-on",
    "ar": "تمريرة بالراس",
    "pron": "فليك أون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A flick-on at the near post.",
     "a": "تمريرة بالراس عند القريب"
    },
    "pitch": ""
   },
   {
    "en": "defensive header",
    "ar": "رأسية دفاعية",
    "pron": "ديفنسيڤ هيدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A defensive header away.",
     "a": "رأسية دفاعية بعيد"
    },
    "pitch": ""
   },
   {
    "en": "attacking header",
    "ar": "رأسية هجومية",
    "pron": "أتاكينج هيدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "An attacking header on goal.",
     "a": "رأسية هجومية على المرمى"
    },
    "pitch": ""
   },
   {
    "en": "timing",
    "ar": "توقيت",
    "pron": "تايمينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Timing is everything.",
     "a": "التوقيت هو كل حاجة"
    },
    "pitch": ""
   },
   {
    "en": "eyes open",
    "ar": "عيون مفتوحة",
    "pron": "آيز أوبن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep your eyes open.",
     "a": "خلي عينك مفتوحة"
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
     "e": "Jump and catch.",
     "a": "انط وامسك."
    },
    {
     "e": "Keep your eyes open.",
     "a": "خلي عينك مفتوحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Jump early and head it down.",
     "a": "انط بدري واضربها لتحت."
    },
    {
     "e": "Head it away!",
     "a": "ابعدها بالراس!"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات رأس",
    "model": "Jump early. Head it down. Head it away."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرين رأس",
    "model": "Jump early, keep your eyes open, head it down."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «head»؟",
    "options": [
     "ضربة رأس",
     "يضرب بالراس",
     "ينط",
     "تمريرة بالراس"
    ],
    "answer": 1,
    "why": "head = يضرب بالراس"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ضربة رأس» — أنهي كلمة إنجليزية؟",
    "options": [
     "head",
     "jump",
     "header",
     "flick-on"
    ],
    "answer": 2,
    "why": "ضربة رأس = header"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "it",
     "and",
     "Jump",
     "head",
     "early",
     "down."
    ],
    "answer": "Jump early and head it down.",
    "ar": "انط بدري واضربها لتحت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Jump and catch.» — إيه اللي بيطلبه؟",
    "options": [
     "انط بدري واضربها لتحت.",
     "ابعدها بالراس!",
     "خلي عينك مفتوحة.",
     "انط وامسك."
    ],
    "answer": 3,
    "why": "الجملة معناها: انط وامسك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ينط» — تقول إيه في الملعب؟",
    "options": [
     "jump",
     "head",
     "header",
     "flick-on"
    ],
    "answer": 0,
    "why": "ينط = jump"
   }
  ],
  "quiz": [
   {
    "q": "header معناها؟",
    "options": [
     "راس",
     "نطة",
     "ضربة رأس"
    ],
    "answer": 2,
    "why": "header = ضربة رأس."
   },
   {
    "q": "«ابعدها بالراس» =؟",
    "options": [
     "Head it away.",
     "Head it down.",
     "Head it up."
    ],
    "answer": 0,
    "why": "away = بعيد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "head",
     "back": "يضرب بالراس"
    },
    {
     "front": "header",
     "back": "ضربة رأس"
    },
    {
     "front": "jump",
     "back": "ينط"
    },
    {
     "front": "flick-on",
     "back": "تمريرة بالراس"
    },
    {
     "front": "defensive header",
     "back": "رأسية دفاعية"
    },
    {
     "front": "attacking header",
     "back": "رأسية هجومية"
    },
    {
     "front": "timing",
     "back": "توقيت"
    },
    {
     "front": "eyes open",
     "back": "عيون مفتوحة"
    }
   ],
   "prev": [
    "U2-3-L03"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: head, header, jump.",
   "bullets": [
    "اضرب بالراس · ضربة رأس · انط"
   ],
   "examples": [
    {
     "e": "Head it down.",
     "a": "اضربها لتحت."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Jump early.",
    "a": "انط بدري."
   }
  ]
 },
 "U2-3-L05": {
  "id": "U2-3-L05",
  "titleEn": "Verb + object in skill instructions",
  "goal": "تبني تعليمات المهارة: فعل + مفعول + طريقة.",
  "minutes": 20,
  "explain": [
   "التركيب: فعل + مفعول + (طريقة): Pass the ball with your inside foot.",
   "المفعول مهم: pass the ball مش pass only.",
   "الطريقة بتيجي في الآخر: quickly, softly, first time."
  ],
  "words": [
   {
    "en": "the ball",
    "ar": "الكورة",
    "pron": "ذَ بول",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pass the ball.",
     "a": "مرّر الكورة"
    },
    "pitch": ""
   },
   {
    "en": "quickly",
    "ar": "بسرعة",
    "pron": "كويكلي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pass quickly.",
     "a": "مرّر بسرعة"
    },
    "pitch": ""
   },
   {
    "en": "softly",
    "ar": "بهدوء",
    "pron": "سوفتلي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pass softly.",
     "a": "مرّر بهدوء"
    },
    "pitch": ""
   },
   {
    "en": "first time",
    "ar": "من أول لمسة",
    "pron": "فيرست تايم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Shoot first time.",
     "a": "سدد من أول لمسة"
    },
    "pitch": ""
   },
   {
    "en": "with your left",
    "ar": "بشمالك",
    "pron": "ويذ يور ليفت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pass with your left.",
     "a": "مرّر بشمالك"
    },
    "pitch": ""
   },
   {
    "en": "on the ground",
    "ar": "على الأرض",
    "pron": "أون ذَ جراوند",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pass on the ground.",
     "a": "مرّر على الأرض"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "فعل + مفعول + طريقة",
   "body": "Pass the ball + with your inside foot + quickly. الترتيب ده بيخلي الأمر واضح.",
   "examples": [
    {
     "e": "Pass the ball on the ground.",
     "a": "مرّر الكورة على الأرض."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Write it quickly.",
     "a": "اكتبه بسرعة."
    },
    {
     "e": "Speak softly, please.",
     "a": "اتكلم بهدوء لو سمحت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Pass the ball with your left foot.",
     "a": "مرّر الكورة بشمالك."
    },
    {
     "e": "Shoot first time, on the ground.",
     "a": "سدد من أول لمسة، على الأرض."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات بفعل + مفعول + طريقة",
    "model": "Pass the ball with your left foot. Shoot first time. Control the ball softly."
   },
   {
    "type": "say",
    "prompt": "ادي 3 تعليمات كاملة",
    "model": "Pass the ball quickly. Shoot first time. Control it on the ground."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «the ball»؟",
    "options": [
     "بسرعة",
     "الكورة",
     "بهدوء",
     "من أول لمسة"
    ],
    "answer": 1,
    "why": "the ball = الكورة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بسرعة» — أنهي كلمة إنجليزية؟",
    "options": [
     "the ball",
     "softly",
     "quickly",
     "first time"
    ],
    "answer": 2,
    "why": "بسرعة = quickly"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Pass",
     "ball",
     "with",
     "your",
     "left",
     "foot."
    ],
    "answer": "Pass the ball with your left foot.",
    "ar": "مرّر الكورة بشمالك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Write it quickly.» — إيه اللي بيطلبه؟",
    "options": [
     "مرّر الكورة بشمالك.",
     "سدد من أول لمسة، على الأرض.",
     "اتكلم بهدوء لو سمحت.",
     "اكتبه بسرعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: اكتبه بسرعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بهدوء» — تقول إيه في الملعب؟",
    "options": [
     "softly",
     "the ball",
     "quickly",
     "first time"
    ],
    "answer": 0,
    "why": "بهدوء = softly"
   }
  ],
  "quiz": [
   {
    "q": "الترتيب الصح:",
    "options": [
     "The ball pass quickly.",
     "Pass the ball quickly.",
     "Pass quickly the ball."
    ],
    "answer": 1,
    "why": "فعل + مفعول + طريقة."
   },
   {
    "q": "«على الأرض» =؟",
    "options": [
     "in the ground",
     "at the ground",
     "on the ground"
    ],
    "answer": 2,
    "why": "on the ground."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "the ball",
     "back": "الكورة"
    },
    {
     "front": "quickly",
     "back": "بسرعة"
    },
    {
     "front": "softly",
     "back": "بهدوء"
    },
    {
     "front": "first time",
     "back": "من أول لمسة"
    },
    {
     "front": "with your left",
     "back": "بشمالك"
    },
    {
     "front": "on the ground",
     "back": "على الأرض"
    }
   ],
   "prev": [
    "U2-3-L04"
   ]
  },
  "simpler": {
   "intro": "فعل + مفعول.",
   "bullets": [
    "Pass the ball."
   ],
   "examples": [
    {
     "e": "Pass the ball.",
     "a": "مرّر الكورة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Control it softly.",
    "a": "تحكم فيها بهدوء."
   }
  ]
 },
 "U2-3-L06": {
  "id": "U2-3-L06",
  "titleEn": "One-word technical correction",
  "goal": "تصحّح غلط فني بكلمة واحدة تفهم على طول.",
  "minutes": 20,
  "explain": [
   "في الملعب التصحيح السريع بكلمة: «Inside!» «Laces!» «Earlier!»",
   "الكلمة بتشير للتصحيح مش للغلط: اللاعب فاهم.",
   "بعدها كلمة تشجيع: «Good, again!»"
  ],
  "words": [
   {
    "en": "inside",
    "ar": "بالباطن",
    "pron": "إنسايد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Inside!",
     "a": "بالباطن!"
    },
    "pitch": ""
   },
   {
    "en": "laces",
    "ar": "بوش القدم",
    "pron": "ليسز",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Laces!",
     "a": "بوش القدم!"
    },
    "pitch": ""
   },
   {
    "en": "earlier",
    "ar": "بدري",
    "pron": "إيرليَر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Earlier!",
     "a": "بدري!"
    },
    "pitch": ""
   },
   {
    "en": "wider",
    "ar": "أوسع",
    "pron": "وايدر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Wider!",
     "a": "أوسع!"
    },
    "pitch": ""
   },
   {
    "en": "higher",
    "ar": "أعلى",
    "pron": "هايَر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Higher!",
     "a": "أعلى!"
    },
    "pitch": ""
   },
   {
    "en": "again",
    "ar": "تاني",
    "pron": "أجين",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Again!",
     "a": "تاني!"
    },
    "pitch": ""
   },
   {
    "en": "good",
    "ar": "كويس",
    "pron": "جود",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Good!",
     "a": "كويس!"
    },
    "pitch": ""
   },
   {
    "en": "better",
    "ar": "أحسن",
    "pron": "بيتر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Better!",
     "a": "أحسن!"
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
     "e": "Better!",
     "a": "أحسن!"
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
     "e": "Inside! Good, again!",
     "a": "بالباطن! كويس، تاني!"
    },
    {
     "e": "Wider! Earlier!",
     "a": "أوسع! بدري!"
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "صحّح 5 أخطاء بكلمة واحدة",
    "model": "Inside! Laces! Earlier! Wider! Higher!"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 كلمات تصحيح",
    "model": "Inside! Laces! Earlier!"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «inside»؟",
    "options": [
     "بوش القدم",
     "بالباطن",
     "بدري",
     "أوسع"
    ],
    "answer": 1,
    "why": "inside = بالباطن"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بوش القدم» — أنهي كلمة إنجليزية؟",
    "options": [
     "inside",
     "earlier",
     "laces",
     "wider"
    ],
    "answer": 2,
    "why": "بوش القدم = laces"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Good,",
     "again!",
     "Inside!"
    ],
    "answer": "Inside! Good, again!",
    "ar": "بالباطن! كويس، تاني!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Better!» — إيه اللي بيطلبه؟",
    "options": [
     "بالباطن! كويس، تاني!",
     "أوسع! بدري!",
     "تاني لو سمحت.",
     "أحسن!"
    ],
    "answer": 3,
    "why": "الجملة معناها: أحسن!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بدري» — تقول إيه في الملعب؟",
    "options": [
     "earlier",
     "inside",
     "laces",
     "wider"
    ],
    "answer": 0,
    "why": "بدري = earlier"
   }
  ],
  "quiz": [
   {
    "q": "أسرع تصحيح في الملعب؟",
    "options": [
     "كلمة واحدة",
     "جملة طويلة",
     "شرح بالعربي"
    ],
    "answer": 0,
    "why": "الكلمة الواحدة بتوصل أسرع."
   },
   {
    "q": "«بدري» =؟",
    "options": [
     "wider",
     "earlier",
     "later"
    ],
    "answer": 1,
    "why": "earlier = بدري."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "inside",
     "back": "بالباطن"
    },
    {
     "front": "laces",
     "back": "بوش القدم"
    },
    {
     "front": "earlier",
     "back": "بدري"
    },
    {
     "front": "wider",
     "back": "أوسع"
    },
    {
     "front": "higher",
     "back": "أعلى"
    },
    {
     "front": "again",
     "back": "تاني"
    },
    {
     "front": "good",
     "back": "كويس"
    },
    {
     "front": "better",
     "back": "أحسن"
    }
   ],
   "prev": [
    "U2-3-L05"
   ]
  },
  "simpler": {
   "intro": "كلمتين: inside / again.",
   "bullets": [
    "بالباطن · تاني"
   ],
   "examples": [
    {
     "e": "Inside!",
     "a": "بالباطن!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Better!",
    "a": "أحسن!"
   }
  ]
 },
 "U2-3-L07": {
  "id": "U2-3-L07",
  "titleEn": "Daily life: hotel and booking",
  "goal": "تحجز فندق وتتكلم مع الاستقبال.",
  "minutes": 20,
  "explain": [
   "الحجز: I have a booking. / A room for two nights, please.",
   "الاستقبال: check in, check out, key, breakfast.",
   "أسئلة: Is breakfast included? / What time is check-out?"
  ],
  "words": [
   {
    "en": "hotel",
    "ar": "فندق",
    "pron": "هوتيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The hotel is near.",
     "a": "الفندق قريب"
    },
    "pitch": ""
   },
   {
    "en": "booking",
    "ar": "حجز",
    "pron": "بوكينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have a booking.",
     "a": "عندي حجز"
    },
    "pitch": ""
   },
   {
    "en": "room",
    "ar": "أوضة",
    "pron": "روم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A room for two.",
     "a": "أوضة لاتنين"
    },
    "pitch": ""
   },
   {
    "en": "night",
    "ar": "ليلة",
    "pron": "نايت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two nights.",
     "a": "ليلتين"
    },
    "pitch": ""
   },
   {
    "en": "check in",
    "ar": "تسجيل دخول",
    "pron": "تشيك إن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check in at two.",
     "a": "الدخول الساعة اتنين"
    },
    "pitch": ""
   },
   {
    "en": "check out",
    "ar": "تسجيل خروج",
    "pron": "تشيك آوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Check out at eleven.",
     "a": "الخروج الساعة حداشر"
    },
    "pitch": ""
   },
   {
    "en": "key",
    "ar": "مفتاح",
    "pron": "كي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The key, please.",
     "a": "المفتاح لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "breakfast",
    "ar": "فطار",
    "pron": "بريكفست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Is breakfast included?",
     "a": "الفطار شامل؟"
    },
    "pitch": ""
   },
   {
    "en": "included",
    "ar": "شامل",
    "pron": "إنكلودد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Breakfast is included.",
     "a": "الفطار شامل"
    },
    "pitch": ""
   },
   {
    "en": "lift",
    "ar": "أسانسير",
    "pron": "ليفت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the lift?",
     "a": "فين الأسانسير"
    },
    "pitch": ""
   },
   {
    "en": "floor",
    "ar": "دور",
    "pron": "فلور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Second floor.",
     "a": "الدور التاني"
    },
    "pitch": ""
   },
   {
    "en": "reservation",
    "ar": "حجز مسبق",
    "pron": "ريزيرڤيشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A reservation for Ali.",
     "a": "حجز باسم علي"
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
     "e": "I have a booking for two nights.",
     "a": "عندي حجز لليلتين."
    },
    {
     "e": "Is breakfast included?",
     "a": "الفطار شامل؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The team hotel is near the pitch.",
     "a": "فندق الفريق قريب من الملعب."
    },
    {
     "e": "Check-out before training.",
     "a": "الخروج قبل التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "احجز أوضة لليلتين",
    "model": "I have a booking. A room for two nights, please."
   },
   {
    "type": "say",
    "prompt": "اسأل عن الفطار والوقت",
    "model": "Is breakfast included? What time is check-out?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «hotel»؟",
    "options": [
     "حجز",
     "فندق",
     "أوضة",
     "ليلة"
    ],
    "answer": 1,
    "why": "hotel = فندق"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «حجز» — أنهي كلمة إنجليزية؟",
    "options": [
     "hotel",
     "room",
     "booking",
     "night"
    ],
    "answer": 2,
    "why": "حجز = booking"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "the",
     "team",
     "near",
     "hotel",
     "pitch."
    ],
    "answer": "The team hotel is near the pitch.",
    "ar": "فندق الفريق قريب من الملعب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I have a booking for two nights.» — إيه اللي بيطلبه؟",
    "options": [
     "فندق الفريق قريب من الملعب.",
     "الخروج قبل التدريب.",
     "الفطار شامل؟",
     "عندي حجز لليلتين."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي حجز لليلتين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أوضة» — تقول إيه في الملعب؟",
    "options": [
     "room",
     "hotel",
     "booking",
     "night"
    ],
    "answer": 0,
    "why": "أوضة = room"
   }
  ],
  "quiz": [
   {
    "q": "«الفطار شامل؟» =؟",
    "options": [
     "Is breakfast free?",
     "Breakfast is?",
     "Is breakfast included?"
    ],
    "answer": 2,
    "why": "included = شامل."
   },
   {
    "q": "check out معناها؟",
    "options": [
     "تسجيل خروج",
     "تسجيل دخول",
     "حجز"
    ],
    "answer": 0,
    "why": "check out = الخروج."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "hotel",
     "back": "فندق"
    },
    {
     "front": "booking",
     "back": "حجز"
    },
    {
     "front": "room",
     "back": "أوضة"
    },
    {
     "front": "night",
     "back": "ليلة"
    },
    {
     "front": "check in",
     "back": "تسجيل دخول"
    },
    {
     "front": "check out",
     "back": "تسجيل خروج"
    },
    {
     "front": "key",
     "back": "مفتاح"
    },
    {
     "front": "breakfast",
     "back": "فطار"
    }
   ],
   "prev": [
    "U2-3-L06"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: room, booking, key.",
   "bullets": [
    "أوضة · حجز · مفتاح"
   ],
   "examples": [
    {
     "e": "I have a booking.",
     "a": "عندي حجز."
    }
   ]
  },
  "altExamples": [
   {
    "e": "A room for two nights.",
    "a": "أوضة لليلتين."
   }
  ]
 },
 "U2-3-L08": {
  "id": "U2-3-L08",
  "titleEn": "Listening: a coach teaching passing",
  "goal": "تسمع مدرب بيشرح تمرير وتطلع التعليمات الأساسية.",
  "minutes": 20,
  "explain": [
   "الشرح بيتكرر بصيغ مختلفة: «Pass with your inside foot» / «Inside foot, please».",
   "خد بالك من التصحيح: «Not your toe!» «Inside!»",
   "ده اللي هتعمله في التمرين بالظبط."
  ],
  "words": [
   {
    "en": "explain",
    "ar": "يشرح",
    "pron": "إكسپلين",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Explain the drill.",
     "a": "اشرح التمرين"
    },
    "pitch": ""
   },
   {
    "en": "show",
    "ar": "يوضّح",
    "pron": "شو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Show me, please.",
     "a": "وريني لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "demonstrate",
    "ar": "يوضّح بالعمل",
    "pron": "دِمونستريت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I will demonstrate.",
     "a": "هوضّح بالعمل"
    },
    "pitch": ""
   },
   {
    "en": "correct",
    "ar": "يصحح",
    "pron": "كوركت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Correct the foot.",
     "a": "صحّح القدم"
    },
    "pitch": ""
   },
   {
    "en": "repeat",
    "ar": "يكرر",
    "pron": "ريپيت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Repeat after me.",
     "a": "كرر ورايا"
    },
    "pitch": ""
   },
   {
    "en": "watch",
    "ar": "يراقب",
    "pron": "واتش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Watch my feet.",
     "a": "بص على قدمي"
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
     "e": "Show me, please.",
     "a": "وريني لو سمحت."
    },
    {
     "e": "Watch this.",
     "a": "بص على ده."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Watch my feet, then repeat.",
     "a": "بص على قدمي، وبعدها كرر."
    },
    {
     "e": "I will demonstrate first.",
     "a": "هوضّح بالعمل الأول."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 خطوات لشرح مهارة",
    "model": "Watch me. Repeat after me. Correct the foot."
   },
   {
    "type": "say",
    "prompt": "اشرح تمرير بالعمل",
    "model": "Watch my feet. Pass with your inside foot. Repeat after me."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «explain»؟",
    "options": [
     "يوضّح",
     "يشرح",
     "يوضّح بالعمل",
     "يصحح"
    ],
    "answer": 1,
    "why": "explain = يشرح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يوضّح» — أنهي كلمة إنجليزية؟",
    "options": [
     "explain",
     "demonstrate",
     "show",
     "correct"
    ],
    "answer": 2,
    "why": "يوضّح = show"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "my",
     "then",
     "Watch",
     "feet,",
     "repeat."
    ],
    "answer": "Watch my feet, then repeat.",
    "ar": "بص على قدمي، وبعدها كرر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Show me, please.» — إيه اللي بيطلبه؟",
    "options": [
     "بص على قدمي، وبعدها كرر.",
     "هوضّح بالعمل الأول.",
     "بص على ده.",
     "وريني لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: وريني لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يوضّح بالعمل» — تقول إيه في الملعب؟",
    "options": [
     "demonstrate",
     "explain",
     "show",
     "correct"
    ],
    "answer": 0,
    "why": "يوضّح بالعمل = demonstrate"
   }
  ],
  "quiz": [
   {
    "q": "demonstrate معناها؟",
    "options": [
     "يصحح",
     "يوضّح بالعمل",
     "يشرح بالكلام"
    ],
    "answer": 1,
    "why": "demonstrate = يعملها قدامك."
   },
   {
    "q": "«كرر ورايا» =؟",
    "options": [
     "Repeat me.",
     "Repeat to me.",
     "Repeat after me."
    ],
    "answer": 2,
    "why": "repeat after me."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "explain",
     "back": "يشرح"
    },
    {
     "front": "show",
     "back": "يوضّح"
    },
    {
     "front": "demonstrate",
     "back": "يوضّح بالعمل"
    },
    {
     "front": "correct",
     "back": "يصحح"
    },
    {
     "front": "repeat",
     "back": "يكرر"
    },
    {
     "front": "watch",
     "back": "يراقب"
    }
   ],
   "prev": [
    "U2-3-L07"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "Watch me. Repeat after me."
   ],
   "examples": [
    {
     "e": "Watch me.",
     "a": "بص عليّ."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Correct the foot.",
    "a": "صحّح القدم."
   }
  ]
 },
 "U2-3-L09": {
  "id": "U2-3-L09",
  "titleEn": "Writing: five sentences on a passing drill",
  "goal": "تكتب 5 جمل عن تمرين تمرير بشكل كامل.",
  "minutes": 22,
  "explain": [
   "الهيكل: الهدف → التنظيم → الخطوات → التصحيح → الوقت.",
   "استخدم المصطلحات: inside foot, control, one-two.",
   "دي مسودة خطة حصة حقيقية."
  ],
  "words": [
   {
    "en": "aim",
    "ar": "هدف",
    "pron": "إيم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The aim is passing.",
     "a": "الهدف التمرير"
    },
    "pitch": ""
   },
   {
    "en": "organisation",
    "ar": "تنظيم",
    "pron": "أورجنايزيشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Organisation: pairs.",
     "a": "التنظيم: أزواج"
    },
    "pitch": ""
   },
   {
    "en": "correction",
    "ar": "تصحيح",
    "pron": "كوريكشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One correction only.",
     "a": "تصحيح واحد بس"
    },
    "pitch": ""
   },
   {
    "en": "duration",
    "ar": "مدة",
    "pron": "ديوريشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Duration: ten minutes.",
     "a": "المدة: عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "progress",
    "ar": "تقدم",
    "pron": "پروجريس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good progress.",
     "a": "تقدم كويس"
    },
    "pitch": ""
   },
   {
    "en": "note",
    "ar": "ملاحظة",
    "pron": "نوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One note for next time.",
     "a": "ملاحظة للمرة الجاية"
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
     "e": "One note, please.",
     "a": "ملاحظة واحدة لو سمحت."
    },
    {
     "e": "Good progress.",
     "a": "تقدم كويس."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The aim is passing with the inside foot.",
     "a": "الهدف التمرير بالباطن."
    },
    {
     "e": "Duration: ten minutes.",
     "a": "المدة: عشر دقايق."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل عن تمرين تمرير",
    "model": "The aim is passing with the inside foot. Organisation: pairs, ten meters. Pass and follow. Correction: inside foot only. Duration: ten minutes."
   },
   {
    "type": "say",
    "prompt": "اقرا الخمس جمل بصوت عالي",
    "model": "The aim is passing. Pairs, ten meters. Pass and follow. Inside foot. Ten minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «aim»؟",
    "options": [
     "تنظيم",
     "هدف",
     "تصحيح",
     "مدة"
    ],
    "answer": 1,
    "why": "aim = هدف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تنظيم» — أنهي كلمة إنجليزية؟",
    "options": [
     "aim",
     "correction",
     "organisation",
     "duration"
    ],
    "answer": 2,
    "why": "تنظيم = organisation"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "aim",
     "the",
     "with",
     "foot.",
     "inside",
     "passing"
    ],
    "answer": "The aim is passing with the inside foot.",
    "ar": "الهدف التمرير بالباطن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «One note, please.» — إيه اللي بيطلبه؟",
    "options": [
     "الهدف التمرير بالباطن.",
     "المدة: عشر دقايق.",
     "تقدم كويس.",
     "ملاحظة واحدة لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: ملاحظة واحدة لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تصحيح» — تقول إيه في الملعب؟",
    "options": [
     "correction",
     "aim",
     "organisation",
     "duration"
    ],
    "answer": 0,
    "why": "تصحيح = correction"
   }
  ],
  "quiz": [
   {
    "q": "أول جملة في الخطة؟",
    "options": [
     "الهدف",
     "المدة",
     "التصحيح"
    ],
    "answer": 0,
    "why": "الهدف الأول."
   },
   {
    "q": "duration معناها؟",
    "options": [
     "تصحيح",
     "مدة",
     "هدف"
    ],
    "answer": 1,
    "why": "duration = مدة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "aim",
     "back": "هدف"
    },
    {
     "front": "organisation",
     "back": "تنظيم"
    },
    {
     "front": "correction",
     "back": "تصحيح"
    },
    {
     "front": "duration",
     "back": "مدة"
    },
    {
     "front": "progress",
     "back": "تقدم"
    },
    {
     "front": "note",
     "back": "ملاحظة"
    }
   ],
   "prev": [
    "U2-3-L08"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس.",
   "bullets": [
    "Aim · organisation · duration"
   ],
   "examples": [
    {
     "e": "Duration: ten minutes.",
     "a": "المدة: عشر دقايق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Correction: inside foot only.",
    "a": "التصحيح: الباطن بس."
   }
  ]
 },
 "U2-3-L10": {
  "id": "U2-3-L10",
  "titleEn": "Review; skills test",
  "goal": "مراجعة وحدة المهارات: تمرير، تسديد، مراوغة، رأس، وتصحيح.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت المهارات الأربعة الأساسية ومصطلحاتها.",
   "الاختبار بيقيس إنك تقدر تدّي تعليم مهارة كامل وتصحح."
  ],
  "words": [
   {
    "en": "skill",
    "ar": "مهارة",
    "pron": "سكيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is skill.",
     "a": "دي مهارة."
    },
    "pitch": ""
   },
   {
    "en": "technique",
    "ar": "تكنيك",
    "pron": "تكنيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is technique.",
     "a": "ده تكنيك."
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
     "a": "ده تدريب."
    },
    "pitch": ""
   },
   {
    "en": "improve",
    "ar": "يتحسن",
    "pron": "إمپروڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is an improve.",
     "a": "ده يتحسن."
    },
    "pitch": ""
   },
   {
    "en": "session focus",
    "ar": "تركيز الحصة",
    "pron": "سيشن فوكس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Today's session focus is passing.",
     "a": "تركيز حصة النهاردة التمرير."
    },
    "pitch": ""
   },
   {
    "en": "quality",
    "ar": "جودة",
    "pron": "كوالتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is quality.",
     "a": "دي جودة."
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
     "e": "Practice makes better.",
     "a": "التدريب بيحسّن."
    },
    {
     "e": "Good quality.",
     "a": "جودة كويسة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Today's session focus is passing.",
     "a": "تركيز حصة النهاردة التمرير."
    },
    {
     "e": "Quality before speed.",
     "a": "الجودة قبل السرعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل: تمرير وتسديد وتصحيح",
    "model": "Pass with your inside foot. Shoot first time. Control it first. Inside! Good, again!"
   },
   {
    "type": "say",
    "prompt": "اشرح تمرين مهارة كامل",
    "model": "The aim is passing. Pairs, ten meters. Pass with your inside foot. Ten minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «skill»؟",
    "options": [
     "تكنيك",
     "مهارة",
     "تدريب",
     "يتحسن"
    ],
    "answer": 1,
    "why": "skill = مهارة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تكنيك» — أنهي كلمة إنجليزية؟",
    "options": [
     "skill",
     "practice",
     "technique",
     "improve"
    ],
    "answer": 2,
    "why": "تكنيك = technique"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "focus",
     "Today's",
     "session",
     "passing."
    ],
    "answer": "Today's session focus is passing.",
    "ar": "تركيز حصة النهاردة التمرير."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Practice makes better.» — إيه اللي بيطلبه؟",
    "options": [
     "تركيز حصة النهاردة التمرير.",
     "الجودة قبل السرعة.",
     "جودة كويسة.",
     "التدريب بيحسّن."
    ],
    "answer": 3,
    "why": "الجملة معناها: التدريب بيحسّن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تدريب» — تقول إيه في الملعب؟",
    "options": [
     "practice",
     "skill",
     "technique",
     "improve"
    ],
    "answer": 0,
    "why": "تدريب = practice"
   }
  ],
  "quiz": [
   {
    "q": "«سدد من أول لمسة» =؟",
    "options": [
     "Shoot first touch.",
     "Shoot one time.",
     "Shoot first time."
    ],
    "answer": 2,
    "why": "first time."
   },
   {
    "q": "«تحكم فيها الأول» =؟",
    "options": [
     "Control it first.",
     "Control first it.",
     "It control first."
    ],
    "answer": 0,
    "why": "فعل + مفعول + first."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "skill",
     "back": "مهارة"
    },
    {
     "front": "technique",
     "back": "تكنيك"
    },
    {
     "front": "practice",
     "back": "تدريب"
    },
    {
     "front": "improve",
     "back": "يتحسن"
    },
    {
     "front": "session focus",
     "back": "تركيز الحصة"
    },
    {
     "front": "quality",
     "back": "جودة"
    }
   ],
   "prev": [
    "U2-3-L01",
    "U2-3-L02",
    "U2-3-L03",
    "U2-3-L04",
    "U2-3-L05",
    "U2-3-L06",
    "U2-3-L07",
    "U2-3-L08",
    "U2-3-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 4 أوامر.",
   "bullets": [
    "Pass inside · Shoot first time · Control it · Inside!"
   ],
   "examples": [
    {
     "e": "Pass inside.",
     "a": "مرّر بالباطن."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Quality before speed.",
    "a": "الجودة قبل السرعة."
   }
  ]
 },
 "U2-4-L01": {
  "id": "U2-4-L01",
  "titleEn": "Body parts in detail",
  "goal": "تسمّي أجزاء الجسم اللي بتتكلم عنها في الإصابات والتحميل.",
  "minutes": 22,
  "explain": [
   "أجزاء مهمة: thigh, hamstring, calf, groin, ankle, knee, shoulder, lower back.",
   "المصري بيقول «العضلة الخلفية» — بالإنجليزي hamstring.",
   "دقة الاسم بتوفر وقت مع الأخصائي."
  ],
  "words": [
   {
    "en": "thigh",
    "ar": "فخذ",
    "pron": "ثاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Thigh strain.",
     "a": "شد في الفخذ"
    },
    "pitch": ""
   },
   {
    "en": "hamstring",
    "ar": "العضلة الخلفية",
    "pron": "هامسترينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hamstring injury.",
     "a": "إصابة العضلة الخلفية"
    },
    "pitch": ""
   },
   {
    "en": "calf",
    "ar": "سمانة",
    "pron": "كاف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Calf cramp.",
     "a": "تشنج في السمانة"
    },
    "pitch": ""
   },
   {
    "en": "groin",
    "ar": "أربية",
    "pron": "جروين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Groin pain.",
     "a": "وجع في الأربية"
    },
    "pitch": ""
   },
   {
    "en": "ankle",
    "ar": "كاحل",
    "pron": "أنكل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ankle sprain.",
     "a": "التواء الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "knee",
    "ar": "ركبة",
    "pron": "ني",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Knee pain.",
     "a": "وجع الركبة"
    },
    "pitch": ""
   },
   {
    "en": "shoulder",
    "ar": "كتف",
    "pron": "شولدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoulder knock.",
     "a": "كدمة في الكتف"
    },
    "pitch": ""
   },
   {
    "en": "lower back",
    "ar": "أسفل الضهر",
    "pron": "لوَر باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Lower back pain.",
     "a": "وجع أسفل الضهر"
    },
    "pitch": ""
   },
   {
    "en": "hip",
    "ar": "حوض",
    "pron": "هيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hip injury.",
     "a": "إصابة الحوض"
    },
    "pitch": ""
   },
   {
    "en": "wrist",
    "ar": "رسغ",
    "pron": "ريست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Wrist pain.",
     "a": "وجع الرسغ"
    },
    "pitch": ""
   },
   {
    "en": "neck",
    "ar": "رقبة",
    "pron": "نيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Neck strain.",
     "a": "شد في الرقبة"
    },
    "pitch": ""
   },
   {
    "en": "chest",
    "ar": "صدر",
    "pron": "تشيست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Chest injury.",
     "a": "إصابة في الصدر"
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
     "e": "My calf hurts.",
     "a": "سمانتي بتوجعني."
    },
    {
     "e": "Lower back pain is common.",
     "a": "وجع أسفل الضهر شائع."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He has a hamstring strain.",
     "a": "عنده شد في العضلة الخلفية."
    },
    {
     "e": "Check his ankle.",
     "a": "اتأكد من كاحله."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 أجزاء جسم بالتفصيل",
    "model": "thigh, hamstring, calf, ankle, knee"
   },
   {
    "type": "say",
    "prompt": "قول 6 أجزاء وإنت بتشاور",
    "model": "thigh, hamstring, calf, groin, ankle, knee"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «thigh»؟",
    "options": [
     "العضلة الخلفية",
     "فخذ",
     "سمانة",
     "أربية"
    ],
    "answer": 1,
    "why": "thigh = فخذ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «العضلة الخلفية» — أنهي كلمة إنجليزية؟",
    "options": [
     "thigh",
     "calf",
     "hamstring",
     "groin"
    ],
    "answer": 2,
    "why": "العضلة الخلفية = hamstring"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "He",
     "has",
     "strain.",
     "hamstring"
    ],
    "answer": "He has a hamstring strain.",
    "ar": "عنده شد في العضلة الخلفية."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My calf hurts.» — إيه اللي بيطلبه؟",
    "options": [
     "عنده شد في العضلة الخلفية.",
     "اتأكد من كاحله.",
     "وجع أسفل الضهر شائع.",
     "سمانتي بتوجعني."
    ],
    "answer": 3,
    "why": "الجملة معناها: سمانتي بتوجعني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «سمانة» — تقول إيه في الملعب؟",
    "options": [
     "calf",
     "thigh",
     "hamstring",
     "groin"
    ],
    "answer": 0,
    "why": "سمانة = calf"
   }
  ],
  "quiz": [
   {
    "q": "hamstring معناها؟",
    "options": [
     "الركبة",
     "العضلة الخلفية للفخذ",
     "السمانة"
    ],
    "answer": 1,
    "why": "hamstring = العضلة الخلفية."
   },
   {
    "q": "calf معناها؟",
    "options": [
     "فخذ",
     "كتف",
     "سمانة"
    ],
    "answer": 2,
    "why": "calf = السمانة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "thigh",
     "back": "فخذ"
    },
    {
     "front": "hamstring",
     "back": "العضلة الخلفية"
    },
    {
     "front": "calf",
     "back": "سمانة"
    },
    {
     "front": "groin",
     "back": "أربية"
    },
    {
     "front": "ankle",
     "back": "كاحل"
    },
    {
     "front": "knee",
     "back": "ركبة"
    },
    {
     "front": "shoulder",
     "back": "كتف"
    },
    {
     "front": "lower back",
     "back": "أسفل الضهر"
    }
   ],
   "prev": [
    "U2-3-L10"
   ]
  },
  "simpler": {
   "intro": "3 أجزاء: knee, ankle, hamstring.",
   "bullets": [
    "ركبة · كاحل · عضلة خلفية"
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
    "e": "Calf cramp.",
    "a": "تشنج في السمانة."
   }
  ]
 },
 "U2-4-L02": {
  "id": "U2-4-L02",
  "titleEn": "Common injuries",
  "goal": "تفرّق بين أنواع الإصابات الشائعة في الكورة.",
  "minutes": 22,
  "explain": [
   "sprain = التواء (كاحل) · strain = شد عضلي · knock = كدمة · cramp = تشنج.",
   "الفرق مهم: sprain في المفصل، strain في العضلة.",
   "الجمل: He has an ankle sprain. / It is a hamstring strain."
  ],
  "words": [
   {
    "en": "sprain",
    "ar": "التواء",
    "pron": "سپرين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ankle sprain.",
     "a": "التواء الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "strain",
    "ar": "شد عضلي",
    "pron": "سترين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hamstring strain.",
     "a": "شد في العضلة الخلفية"
    },
    "pitch": ""
   },
   {
    "en": "knock",
    "ar": "كدمة",
    "pron": "نوك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A knock on the knee.",
     "a": "كدمة في الركبة"
    },
    "pitch": ""
   },
   {
    "en": "cramp",
    "ar": "تشنج",
    "pron": "كرامپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Calf cramp.",
     "a": "تشنج في السمانة"
    },
    "pitch": ""
   },
   {
    "en": "injury",
    "ar": "إصابة",
    "pron": "إنجري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A small injury.",
     "a": "إصابة صغيرة"
    },
    "pitch": ""
   },
   {
    "en": "pain",
    "ar": "وجع",
    "pron": "پين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pain in the groin.",
     "a": "وجع في الأربية"
    },
    "pitch": ""
   },
   {
    "en": "swelling",
    "ar": "ورم",
    "pron": "سويلينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "There is swelling.",
     "a": "فيه ورم"
    },
    "pitch": ""
   },
   {
    "en": "bruise",
    "ar": "كدمة زرقاء",
    "pron": "بروز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A big bruise.",
     "a": "كدمة كبيرة"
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
     "e": "I have a small injury.",
     "a": "عندي إصابة صغيرة."
    },
    {
     "e": "There is swelling.",
     "a": "فيه ورم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He has an ankle sprain.",
     "a": "عنده التواء في الكاحل."
    },
    {
     "e": "It is only a knock.",
     "a": "دي كدمة بس."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 أنواع إصابات",
    "model": "sprain, strain, knock, cramp"
   },
   {
    "type": "say",
    "prompt": "اشرح إصابة لاعب",
    "model": "He has a hamstring strain. There is no swelling."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «sprain»؟",
    "options": [
     "شد عضلي",
     "التواء",
     "كدمة",
     "تشنج"
    ],
    "answer": 1,
    "why": "sprain = التواء"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شد عضلي» — أنهي كلمة إنجليزية؟",
    "options": [
     "sprain",
     "knock",
     "strain",
     "cramp"
    ],
    "answer": 2,
    "why": "شد عضلي = strain"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "an",
     "has",
     "ankle",
     "sprain."
    ],
    "answer": "He has an ankle sprain.",
    "ar": "عنده التواء في الكاحل."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I have a small injury.» — إيه اللي بيطلبه؟",
    "options": [
     "عنده التواء في الكاحل.",
     "دي كدمة بس.",
     "فيه ورم.",
     "عندي إصابة صغيرة."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي إصابة صغيرة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «كدمة» — تقول إيه في الملعب؟",
    "options": [
     "knock",
     "sprain",
     "strain",
     "cramp"
    ],
    "answer": 0,
    "why": "كدمة = knock"
   }
  ],
  "quiz": [
   {
    "q": "sprain فين؟",
    "options": [
     "المفصل (كاحل)",
     "العضلة",
     "الجلد"
    ],
    "answer": 0,
    "why": "sprain = التواء مفصل."
   },
   {
    "q": "cramp معناها؟",
    "options": [
     "ورم",
     "تشنج",
     "كدمة"
    ],
    "answer": 1,
    "why": "cramp = تشنج."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "sprain",
     "back": "التواء"
    },
    {
     "front": "strain",
     "back": "شد عضلي"
    },
    {
     "front": "knock",
     "back": "كدمة"
    },
    {
     "front": "cramp",
     "back": "تشنج"
    },
    {
     "front": "injury",
     "back": "إصابة"
    },
    {
     "front": "pain",
     "back": "وجع"
    },
    {
     "front": "swelling",
     "back": "ورم"
    },
    {
     "front": "bruise",
     "back": "كدمة زرقاء"
    }
   ],
   "prev": [
    "U2-4-L01"
   ]
  },
  "simpler": {
   "intro": "نوعين: sprain / strain.",
   "bullets": [
    "التواء · شد"
   ],
   "examples": [
    {
     "e": "Ankle sprain.",
     "a": "التواء الكاحل."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It is only a knock.",
    "a": "دي كدمة بس."
   }
  ]
 },
 "U2-4-L03": {
  "id": "U2-4-L03",
  "titleEn": "First aid basics",
  "goal": "تشرح الإسعاف الأولي: راحة، تلج، ضغط، رفع.",
  "minutes": 22,
  "explain": [
   "القاعدة المعروفة: rest, ice, compression, elevation (RICE).",
   "أوامر: Sit down. Put ice on it. Keep it up.",
   "دي لغة لازم تكون جاهزة قبل ما تحتاجها."
  ],
  "words": [
   {
    "en": "ice",
    "ar": "تلج",
    "pron": "آيس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Put ice on it.",
     "a": "حط تلج عليه"
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "راحة",
    "pron": "رِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He needs rest.",
     "a": "محتاج راحة"
    },
    "pitch": ""
   },
   {
    "en": "bandage",
    "ar": "رباط",
    "pron": "باندِج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use a bandage.",
     "a": "استخدم رباط"
    },
    "pitch": ""
   },
   {
    "en": "elevate",
    "ar": "يرفع",
    "pron": "إليڤيت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Elevate the leg.",
     "a": "ارفع الرجل"
    },
    "pitch": ""
   },
   {
    "en": "compress",
    "ar": "يضغط",
    "pron": "كومپريس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Compress the ankle.",
     "a": "اضغط الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "stretch",
    "ar": "يطوّل",
    "pron": "ستريتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Don't stretch now.",
     "a": "متطوّلش دلوقتي"
    },
    "pitch": ""
   },
   {
    "en": "hospital",
    "ar": "مستشفى",
    "pron": "هوسپيتل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We go to the hospital.",
     "a": "بنروح المستشفى"
    },
    "pitch": ""
   },
   {
    "en": "ambulance",
    "ar": "إسعاف",
    "pron": "أمبيولانس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Call an ambulance.",
     "a": "اتصل بالإسعاف"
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
     "e": "Put ice on it.",
     "a": "حط تلج عليه."
    },
    {
     "e": "Call an ambulance!",
     "a": "اتصل بالإسعاف!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Sit down and put ice on it.",
     "a": "اقعد وحط تلج عليه."
    },
    {
     "e": "Elevate the leg for ten minutes.",
     "a": "ارفع الرجل عشر دقايق."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 خطوات إسعاف أولي",
    "model": "Rest. Ice for ten minutes. Bandage the ankle. Elevate the leg."
   },
   {
    "type": "say",
    "prompt": "اشرح إسعاف أولي للاعب",
    "model": "Sit down. Put ice on it. Keep it up. You need rest."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «ice»؟",
    "options": [
     "راحة",
     "تلج",
     "رباط",
     "يرفع"
    ],
    "answer": 1,
    "why": "ice = تلج"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «راحة» — أنهي كلمة إنجليزية؟",
    "options": [
     "ice",
     "bandage",
     "rest",
     "elevate"
    ],
    "answer": 2,
    "why": "راحة = rest"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "Sit",
     "and",
     "put",
     "ice",
     "it.",
     "down"
    ],
    "answer": "Sit down and put ice on it.",
    "ar": "اقعد وحط تلج عليه."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Put ice on it.» — إيه اللي بيطلبه؟",
    "options": [
     "اقعد وحط تلج عليه.",
     "ارفع الرجل عشر دقايق.",
     "اتصل بالإسعاف!",
     "حط تلج عليه."
    ],
    "answer": 3,
    "why": "الجملة معناها: حط تلج عليه."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «رباط» — تقول إيه في الملعب؟",
    "options": [
     "bandage",
     "ice",
     "rest",
     "elevate"
    ],
    "answer": 0,
    "why": "رباط = bandage"
   }
  ],
  "quiz": [
   {
    "q": "ice معناها؟",
    "options": [
     "رباط",
     "راحة",
     "تلج"
    ],
    "answer": 2,
    "why": "ice = تلج."
   },
   {
    "q": "«ارفع الرجل» =؟",
    "options": [
     "Elevate the leg.",
     "Lift the leg up high.",
     "Raise the foot."
    ],
    "answer": 0,
    "why": "elevate = يرفع."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "ice",
     "back": "تلج"
    },
    {
     "front": "rest",
     "back": "راحة"
    },
    {
     "front": "bandage",
     "back": "رباط"
    },
    {
     "front": "elevate",
     "back": "يرفع"
    },
    {
     "front": "compress",
     "back": "يضغط"
    },
    {
     "front": "stretch",
     "back": "يطوّل"
    },
    {
     "front": "hospital",
     "back": "مستشفى"
    },
    {
     "front": "ambulance",
     "back": "إسعاف"
    }
   ],
   "prev": [
    "U2-4-L02"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: ice, rest, bandage.",
   "bullets": [
    "تلج · راحة · رباط"
   ],
   "examples": [
    {
     "e": "Put ice on it.",
     "a": "حط تلج عليه."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He needs rest.",
    "a": "محتاج راحة."
   }
  ]
 },
 "U2-4-L04": {
  "id": "U2-4-L04",
  "titleEn": "Asking for help fast",
  "goal": "تطلب مساعدة بسرعة في حالة طارئة.",
  "minutes": 18,
  "explain": [
   "جمل الطوارئ: Help! / Call an ambulance! / He is injured. / Quick!",
   "الإنجليزي في الطوارئ قصير جدًا — كلمة واحدة كفاية.",
   "اتدرب عليها بصوت عالي لحد ما تطلع تلقائي."
  ],
  "words": [
   {
    "en": "help",
    "ar": "مساعدة",
    "pron": "هيلپ",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Help, please!",
     "a": "مساعدة لو سمحت!"
    },
    "pitch": ""
   },
   {
    "en": "quick",
    "ar": "بسرعة",
    "pron": "كويك",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Quick, come here!",
     "a": "بسرعة، تعالى!"
    },
    "pitch": ""
   },
   {
    "en": "emergency",
    "ar": "طوارئ",
    "pron": "إميرجنسي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It is an emergency.",
     "a": "دي حالة طوارئ"
    },
    "pitch": ""
   },
   {
    "en": "call",
    "ar": "يتصل",
    "pron": "كول",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Call the physio.",
     "a": "اتصل بالأخصائي"
    },
    "pitch": ""
   },
   {
    "en": "injured",
    "ar": "مصاب",
    "pron": "إنجرد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "He is injured.",
     "a": "هو مصاب"
    },
    "pitch": ""
   },
   {
    "en": "danger",
    "ar": "خطر",
    "pron": "دينجر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "No danger.",
     "a": "مفيش خطر"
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
     "e": "Help, please!",
     "a": "مساعدة لو سمحت!"
    },
    {
     "e": "It is an emergency.",
     "a": "دي حالة طوارئ."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He is injured, call the physio.",
     "a": "هو مصاب، اتصل بالأخصائي."
    },
    {
     "e": "Quick, stop the session.",
     "a": "بسرعة، وقّف الحصة."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 4 جمل طوارئ بصوت عالي",
    "model": "Help! He is injured. Call the physio. Quick!"
   },
   {
    "type": "write",
    "prompt": "اكتب «هو مصاب، اتصل بالإسعاف»",
    "model": "He is injured. Call an ambulance."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «help»؟",
    "options": [
     "بسرعة",
     "مساعدة",
     "طوارئ",
     "يتصل"
    ],
    "answer": 1,
    "why": "help = مساعدة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بسرعة» — أنهي كلمة إنجليزية؟",
    "options": [
     "help",
     "emergency",
     "quick",
     "call"
    ],
    "answer": 2,
    "why": "بسرعة = quick"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "is",
     "the",
     "call",
     "physio.",
     "injured,"
    ],
    "answer": "He is injured, call the physio.",
    "ar": "هو مصاب، اتصل بالأخصائي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Help, please!» — إيه اللي بيطلبه؟",
    "options": [
     "هو مصاب، اتصل بالأخصائي.",
     "بسرعة، وقّف الحصة.",
     "دي حالة طوارئ.",
     "مساعدة لو سمحت!"
    ],
    "answer": 3,
    "why": "الجملة معناها: مساعدة لو سمحت!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «طوارئ» — تقول إيه في الملعب؟",
    "options": [
     "emergency",
     "help",
     "quick",
     "call"
    ],
    "answer": 0,
    "why": "طوارئ = emergency"
   }
  ],
  "quiz": [
   {
    "q": "«هو مصاب» =؟",
    "options": [
     "He injured.",
     "He is injured.",
     "He is injury."
    ],
    "answer": 1,
    "why": "injured صفة."
   },
   {
    "q": "أسرع طلب مساعدة؟",
    "options": [
     "Could you possibly assist?",
     "I need assistance.",
     "Help!"
    ],
    "answer": 2,
    "why": "في الطوارئ الأقصر أفضل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "help",
     "back": "مساعدة"
    },
    {
     "front": "quick",
     "back": "بسرعة"
    },
    {
     "front": "emergency",
     "back": "طوارئ"
    },
    {
     "front": "call",
     "back": "يتصل"
    },
    {
     "front": "injured",
     "back": "مصاب"
    },
    {
     "front": "danger",
     "back": "خطر"
    }
   ],
   "prev": [
    "U2-4-L03"
   ]
  },
  "simpler": {
   "intro": "كلمة واحدة: Help!",
   "bullets": [
    "مساعدة!"
   ],
   "examples": [
    {
     "e": "Help!",
     "a": "مساعدة!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Quick, come here!",
    "a": "بسرعة، تعالى!"
   }
  ]
 },
 "U2-4-L05": {
  "id": "U2-4-L05",
  "titleEn": "Daily life: at the doctor",
  "goal": "تشرح للدكتور الأعراض وتفهم تعليماته.",
  "minutes": 20,
  "explain": [
   "الجمل: It hurts here. / It hurts when I run. / I can't move my ankle.",
   "الدكتور: Take this medicine. / Rest for three days. / Come back on Monday.",
   "خد ورقة وقلم — اكتب اللي قاله."
  ],
  "words": [
   {
    "en": "doctor",
    "ar": "دكتور",
    "pron": "داكتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "See a doctor.",
     "a": "روح لدكتور"
    },
    "pitch": ""
   },
   {
    "en": "hurt",
    "ar": "يوجع",
    "pron": "هيرت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It hurts when I run.",
     "a": "بيوجعني لما بجري"
    },
    "pitch": ""
   },
   {
    "en": "move",
    "ar": "يتحرك",
    "pron": "موڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I can't move it.",
     "a": "مش قادر أحركه"
    },
    "pitch": ""
   },
   {
    "en": "medicine",
    "ar": "دوا",
    "pron": "مِدِسِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Take this medicine.",
     "a": "خد الدوا ده"
    },
    "pitch": ""
   },
   {
    "en": "days",
    "ar": "أيام",
    "pron": "ديز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Rest for three days.",
     "a": "ارتاح تلات أيام"
    },
    "pitch": ""
   },
   {
    "en": "come back",
    "ar": "ارجع تاني",
    "pron": "كَم باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Come back on Monday.",
     "a": "ارجع يوم الاتنين"
    },
    "pitch": ""
   },
   {
    "en": "appointment",
    "ar": "ميعاد",
    "pron": "أپوينتمنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have an appointment.",
     "a": "عندي ميعاد"
    },
    "pitch": ""
   },
   {
    "en": "x-ray",
    "ar": "أشعة",
    "pron": "إكس راي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "You need an x-ray.",
     "a": "محتاج أشعة"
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
     "e": "It hurts when I run.",
     "a": "بيوجعني لما بجري."
    },
    {
     "e": "I have an appointment at four.",
     "a": "عندي ميعاد الساعة أربعة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The doctor said rest for three days.",
     "a": "الدكتور قال راحة تلات أيام."
    },
    {
     "e": "He needs an x-ray.",
     "a": "محتاج أشعة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل للدكتور",
    "model": "It hurts here. It hurts when I run. I can't move my ankle."
   },
   {
    "type": "say",
    "prompt": "اشرح الأعراض للدكتور",
    "model": "It hurts when I run. I can't move my ankle. I need an x-ray."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «doctor»؟",
    "options": [
     "يوجع",
     "دكتور",
     "يتحرك",
     "دوا"
    ],
    "answer": 1,
    "why": "doctor = دكتور"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يوجع» — أنهي كلمة إنجليزية؟",
    "options": [
     "doctor",
     "move",
     "hurt",
     "medicine"
    ],
    "answer": 2,
    "why": "يوجع = hurt"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "for",
     "said",
     "rest",
     "three",
     "days.",
     "doctor"
    ],
    "answer": "The doctor said rest for three days.",
    "ar": "الدكتور قال راحة تلات أيام."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It hurts when I run.» — إيه اللي بيطلبه؟",
    "options": [
     "الدكتور قال راحة تلات أيام.",
     "محتاج أشعة.",
     "عندي ميعاد الساعة أربعة.",
     "بيوجعني لما بجري."
    ],
    "answer": 3,
    "why": "الجملة معناها: بيوجعني لما بجري."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يتحرك» — تقول إيه في الملعب؟",
    "options": [
     "move",
     "doctor",
     "hurt",
     "medicine"
    ],
    "answer": 0,
    "why": "يتحرك = move"
   }
  ],
  "quiz": [
   {
    "q": "«بيوجعني لما بجري» =؟",
    "options": [
     "It hurts when I run.",
     "It hurts if I running.",
     "It pain when run."
    ],
    "answer": 0,
    "why": "when + present simple."
   },
   {
    "q": "come back معناها؟",
    "options": [
     "اقعد",
     "ارجع تاني",
     "امشي"
    ],
    "answer": 1,
    "why": "come back = ارجع."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "doctor",
     "back": "دكتور"
    },
    {
     "front": "hurt",
     "back": "يوجع"
    },
    {
     "front": "move",
     "back": "يتحرك"
    },
    {
     "front": "medicine",
     "back": "دوا"
    },
    {
     "front": "days",
     "back": "أيام"
    },
    {
     "front": "come back",
     "back": "ارجع تاني"
    },
    {
     "front": "appointment",
     "back": "ميعاد"
    },
    {
     "front": "x-ray",
     "back": "أشعة"
    }
   ],
   "prev": [
    "U2-4-L04"
   ]
  },
  "simpler": {
   "intro": "جملتين للدكتور.",
   "bullets": [
    "It hurts here. I can't move it."
   ],
   "examples": [
    {
     "e": "It hurts here.",
     "a": "بيوجعني هنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Rest for three days.",
    "a": "ارتاح تلات أيام."
   }
  ]
 },
 "U2-4-L06": {
  "id": "U2-4-L06",
  "titleEn": "Describing pain and timing",
  "goal": "توصف الوجع بدقة: إمتى بيحصل وقد إيه.",
  "minutes": 20,
  "explain": [
   "الوصف: It hurts when I run. / It hurts after training. / It started yesterday.",
   "الشدة: a little, a lot, very bad.",
   "الدقة دي بتساعد الأخصائي يحدد المشكلة بسرعة."
  ],
  "words": [
   {
    "en": "when",
    "ar": "لما",
    "pron": "وين",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It hurts when I run.",
     "a": "بيوجعني لما بجري"
    },
    "pitch": ""
   },
   {
    "en": "after",
    "ar": "بعد",
    "pron": "آفتر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It hurts after training.",
     "a": "بيوجعني بعد التدريب"
    },
    "pitch": ""
   },
   {
    "en": "before",
    "ar": "قبل",
    "pron": "بيفور",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Pain before the match.",
     "a": "وجع قبل المباراة"
    },
    "pitch": ""
   },
   {
    "en": "started",
    "ar": "بدأ",
    "pron": "ستارتِد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It started yesterday.",
     "a": "بدأ إمبارح"
    },
    "pitch": ""
   },
   {
    "en": "a little",
    "ar": "شوية",
    "pron": "أ ليتل",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "A little pain.",
     "a": "وجع شوية"
    },
    "pitch": ""
   },
   {
    "en": "a lot",
    "ar": "كتير",
    "pron": "أ لوت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "It hurts a lot.",
     "a": "بيوجع كتير"
    },
    "pitch": ""
   },
   {
    "en": "worse",
    "ar": "أوحش",
    "pron": "وورس",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Worse today.",
     "a": "أوحش النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "better",
    "ar": "أحسن",
    "pron": "بيتر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Better today.",
     "a": "أحسن النهاردة"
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
     "e": "It started yesterday.",
     "a": "بدأ إمبارح."
    },
    {
     "e": "It hurts a lot.",
     "a": "بيوجع كتير."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "It hurts when I shoot.",
     "a": "بيوجعني لما بسدد."
    },
    {
     "e": "Worse after training.",
     "a": "أوحش بعد التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن وجع بمدة",
    "model": "It hurts when I run. It started yesterday. It is worse today."
   },
   {
    "type": "say",
    "prompt": "اشرح الوجع للدكتور",
    "model": "It hurts when I run. It started two days ago. It is a lot of pain."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «when»؟",
    "options": [
     "بعد",
     "لما",
     "قبل",
     "بدأ"
    ],
    "answer": 1,
    "why": "when = لما"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بعد» — أنهي كلمة إنجليزية؟",
    "options": [
     "when",
     "before",
     "after",
     "started"
    ],
    "answer": 2,
    "why": "بعد = after"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "It",
     "when",
     "hurts",
     "shoot."
    ],
    "answer": "It hurts when I shoot.",
    "ar": "بيوجعني لما بسدد."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It started yesterday.» — إيه اللي بيطلبه؟",
    "options": [
     "بيوجعني لما بسدد.",
     "أوحش بعد التدريب.",
     "بيوجع كتير.",
     "بدأ إمبارح."
    ],
    "answer": 3,
    "why": "الجملة معناها: بدأ إمبارح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «قبل» — تقول إيه في الملعب؟",
    "options": [
     "before",
     "when",
     "after",
     "started"
    ],
    "answer": 0,
    "why": "قبل = before"
   }
  ],
  "quiz": [
   {
    "q": "«بيوجعني لما بجري» =؟",
    "options": [
     "It hurt when I run.",
     "It hurts when I running.",
     "It hurts when I run."
    ],
    "answer": 2,
    "why": "hurts مع it."
   },
   {
    "q": "«بدأ إمبارح» =؟",
    "options": [
     "It started yesterday.",
     "It start yesterday.",
     "It is start yesterday."
    ],
    "answer": 0,
    "why": "الماضي started."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "when",
     "back": "لما"
    },
    {
     "front": "after",
     "back": "بعد"
    },
    {
     "front": "before",
     "back": "قبل"
    },
    {
     "front": "started",
     "back": "بدأ"
    },
    {
     "front": "a little",
     "back": "شوية"
    },
    {
     "front": "a lot",
     "back": "كتير"
    },
    {
     "front": "worse",
     "back": "أوحش"
    },
    {
     "front": "better",
     "back": "أحسن"
    }
   ],
   "prev": [
    "U2-4-L05"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "It hurts when I run. It started yesterday."
   ],
   "examples": [
    {
     "e": "It hurts here.",
     "a": "بيوجعني هنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It is worse today.",
    "a": "أوحش النهاردة."
   }
  ]
 },
 "U2-4-L07": {
  "id": "U2-4-L07",
  "titleEn": "Listening: a player reports an injury",
  "goal": "تسمع لاعب بيشرح إصابته وتطلع المعلومات المهمة.",
  "minutes": 20,
  "explain": [
   "اللاعب بيقول: مكان الوجع، إمتى بدأ، وإمتى بيزيد.",
   "خد بالك من: my ankle, yesterday, when I shoot.",
   "بعدها قرارك: rest أو physio أو مستشفى."
  ],
  "words": [
   {
    "en": "report",
    "ar": "يبلّغ",
    "pron": "ريبورت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Report the injury.",
     "a": "بلّغ عن الإصابة"
    },
    "pitch": ""
   },
   {
    "en": "feel",
    "ar": "يحس",
    "pron": "فيل",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I feel pain.",
     "a": "بحس بوجع"
    },
    "pitch": ""
   },
   {
    "en": "can't",
    "ar": "مش قادر",
    "pron": "كانت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I can't run.",
     "a": "مش قادر أجري"
    },
    "pitch": ""
   },
   {
    "en": "since",
    "ar": "من",
    "pron": "سِنس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Since yesterday.",
     "a": "من إمبارح"
    },
    "pitch": ""
   },
   {
    "en": "worse",
    "ar": "أوحش",
    "pron": "وورس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "It is worse.",
     "a": "بقى أوحش"
    },
    "pitch": ""
   },
   {
    "en": "stop",
    "ar": "يوقف",
    "pron": "ستوپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Stop training.",
     "a": "وقّف التدريب"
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
     "e": "I can't sleep.",
     "a": "مش قادر أنام."
    },
    {
     "e": "Since yesterday.",
     "a": "من إمبارح."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I can't run, coach.",
     "a": "مش قادر أجري يا كوتش."
    },
    {
     "e": "Stop training and see the physio.",
     "a": "وقّف التدريب وروح للأخصائي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقرير لاعب في 3 جمل",
    "model": "He has pain in his ankle. It started yesterday. He can't run."
   },
   {
    "type": "say",
    "prompt": "قول تقرير اللاعب",
    "model": "He feels pain in his ankle since yesterday. He can't run. He needs the physio."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «report»؟",
    "options": [
     "يحس",
     "يبلّغ",
     "مش قادر",
     "من"
    ],
    "answer": 1,
    "why": "report = يبلّغ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يحس» — أنهي كلمة إنجليزية؟",
    "options": [
     "report",
     "can't",
     "feel",
     "since"
    ],
    "answer": 2,
    "why": "يحس = feel"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "run,",
     "can't",
     "coach."
    ],
    "answer": "I can't run, coach.",
    "ar": "مش قادر أجري يا كوتش."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I can't sleep.» — إيه اللي بيطلبه؟",
    "options": [
     "مش قادر أجري يا كوتش.",
     "وقّف التدريب وروح للأخصائي.",
     "من إمبارح.",
     "مش قادر أنام."
    ],
    "answer": 3,
    "why": "الجملة معناها: مش قادر أنام."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مش قادر» — تقول إيه في الملعب؟",
    "options": [
     "can't",
     "report",
     "feel",
     "since"
    ],
    "answer": 0,
    "why": "مش قادر = can't"
   }
  ],
  "quiz": [
   {
    "q": "«مش قادر أجري» =؟",
    "options": [
     "I not run.",
     "I can't run.",
     "I don't can run."
    ],
    "answer": 1,
    "why": "can't + فعل."
   },
   {
    "q": "since معناها؟",
    "options": [
     "بعد",
     "قبل",
     "من (وقت)"
    ],
    "answer": 2,
    "why": "since = من وقت."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "report",
     "back": "يبلّغ"
    },
    {
     "front": "feel",
     "back": "يحس"
    },
    {
     "front": "can't",
     "back": "مش قادر"
    },
    {
     "front": "since",
     "back": "من"
    },
    {
     "front": "worse",
     "back": "أوحش"
    },
    {
     "front": "stop",
     "back": "يوقف"
    }
   ],
   "prev": [
    "U2-4-L06"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "I can't run. Since yesterday."
   ],
   "examples": [
    {
     "e": "I can't run.",
     "a": "مش قادر أجري."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It is worse.",
    "a": "بقى أوحش."
   }
  ]
 },
 "U2-4-L08": {
  "id": "U2-4-L08",
  "titleEn": "Writing: three-line injury note",
  "goal": "تكتب تقرير إصابة قصير في 3 سطور.",
  "minutes": 22,
  "explain": [
   "السطر 1: مين وإيه الإصابة. السطر 2: إمتى وإزاي. السطر 3: القرار.",
   "مثال: Ali, ankle sprain. Started in the match on Saturday. Rest for three days.",
   "القصير الواضح هو المطلوب في الأكاديمية."
  ],
  "words": [
   {
    "en": "note",
    "ar": "ملاحظة",
    "pron": "نوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A short note.",
     "a": "ملاحظة قصيرة"
    },
    "pitch": ""
   },
   {
    "en": "injury",
    "ar": "إصابة",
    "pron": "إنجري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ankle injury.",
     "a": "إصابة الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "during",
    "ar": "خلال",
    "pron": "ديورينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "During the match.",
     "a": "خلال المباراة"
    },
    "pitch": ""
   },
   {
    "en": "decision",
    "ar": "قرار",
    "pron": "دِسيژن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The decision is rest.",
     "a": "القرار راحة"
    },
    "pitch": ""
   },
   {
    "en": "return",
    "ar": "يرجع",
    "pron": "ريتورن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Return on Monday.",
     "a": "يرجع يوم الاتنين"
    },
    "pitch": ""
   },
   {
    "en": "follow-up",
    "ar": "متابعة",
    "pron": "فولو أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Follow-up next week.",
     "a": "متابعة الأسبوع الجاي"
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
     "e": "A short note, please.",
     "a": "ملاحظة قصيرة لو سمحت."
    },
    {
     "e": "Follow-up next week.",
     "a": "متابعة الأسبوع الجاي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Ali, ankle sprain, during the match.",
     "a": "علي، التواء كاحل، خلال المباراة."
    },
    {
     "e": "Return on Monday.",
     "a": "يرجع يوم الاتنين."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقرير إصابة في 3 سطور",
    "model": "Omar, hamstring strain. Started in training on Tuesday. Rest for one week, return on Monday."
   },
   {
    "type": "say",
    "prompt": "اقرا التقرير بصوت عالي",
    "model": "Ali, ankle sprain. Started in the match on Saturday. Rest for three days."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «note»؟",
    "options": [
     "إصابة",
     "ملاحظة",
     "خلال",
     "قرار"
    ],
    "answer": 1,
    "why": "note = ملاحظة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إصابة» — أنهي كلمة إنجليزية؟",
    "options": [
     "note",
     "during",
     "injury",
     "decision"
    ],
    "answer": 2,
    "why": "إصابة = injury"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Ali,",
     "ankle",
     "during",
     "match.",
     "sprain,"
    ],
    "answer": "Ali, ankle sprain, during the match.",
    "ar": "علي، التواء كاحل، خلال المباراة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «A short note, please.» — إيه اللي بيطلبه؟",
    "options": [
     "علي، التواء كاحل، خلال المباراة.",
     "يرجع يوم الاتنين.",
     "متابعة الأسبوع الجاي.",
     "ملاحظة قصيرة لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: ملاحظة قصيرة لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خلال» — تقول إيه في الملعب؟",
    "options": [
     "during",
     "note",
     "injury",
     "decision"
    ],
    "answer": 0,
    "why": "خلال = during"
   }
  ],
  "quiz": [
   {
    "q": "أول سطر في التقرير؟",
    "options": [
     "الاسم والإصابة",
     "القرار",
     "المتابعة"
    ],
    "answer": 0,
    "why": "مين وإيه الأول."
   },
   {
    "q": "during معناها؟",
    "options": [
     "قبل",
     "خلال",
     "بعد"
    ],
    "answer": 1,
    "why": "during = خلال."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "note",
     "back": "ملاحظة"
    },
    {
     "front": "injury",
     "back": "إصابة"
    },
    {
     "front": "during",
     "back": "خلال"
    },
    {
     "front": "decision",
     "back": "قرار"
    },
    {
     "front": "return",
     "back": "يرجع"
    },
    {
     "front": "follow-up",
     "back": "متابعة"
    }
   ],
   "prev": [
    "U2-4-L07"
   ]
  },
  "simpler": {
   "intro": "3 سطور بس.",
   "bullets": [
    "الاسم والإصابة · إمتى · القرار"
   ],
   "examples": [
    {
     "e": "Ali, ankle sprain.",
     "a": "علي، التواء كاحل."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Return on Monday.",
    "a": "يرجع يوم الاتنين."
   }
  ]
 },
 "U2-4-L09": {
  "id": "U2-4-L09",
  "titleEn": "Pronouncing long medical words",
  "goal": "تنطق الكلمات الطبية الطويلة بثقة.",
  "minutes": 20,
  "explain": [
   "الكلمات الطويلة بتتقسم مقاطع: ham-string, re-co-ve-ry, phy-si-o.",
   "النبرة غالبًا على المقطع الأول أو التاني.",
   "قسم الكلمة قبل ما تقولها — مش هتتلخبط."
  ],
  "words": [
   {
    "en": "rehabilitation",
    "ar": "تأهيل",
    "pron": "ريهَبيليتيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Rehabilitation takes time.",
     "a": "التأهيل بياخد وقت"
    },
    "pitch": ""
   },
   {
    "en": "physiotherapy",
    "ar": "علاج طبيعي",
    "pron": "فيزيوثيراپي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Physiotherapy twice a week.",
     "a": "علاج طبيعي مرتين في الأسبوع"
    },
    "pitch": ""
   },
   {
    "en": "prevention",
    "ar": "وقاية",
    "pron": "پريڤنشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Prevention is better.",
     "a": "الوقاية أحسن"
    },
    "pitch": ""
   },
   {
    "en": "assessment",
    "ar": "تقييم",
    "pron": "أسِسمِنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A full assessment.",
     "a": "تقييم كامل"
    },
    "pitch": ""
   },
   {
    "en": "recovery",
    "ar": "استشفاء",
    "pron": "ريكَڤري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recovery is slow.",
     "a": "الاستشفاء بطيء"
    },
    "pitch": ""
   },
   {
    "en": "inflammation",
    "ar": "التهاب",
    "pron": "إنفلاميشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "There is inflammation.",
     "a": "فيه التهاب"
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
     "e": "Prevention is better.",
     "a": "الوقاية أحسن."
    },
    {
     "e": "Recovery takes time.",
     "a": "الاستشفاء بياخد وقت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He needs physiotherapy.",
     "a": "محتاج علاج طبيعي."
    },
    {
     "e": "Full assessment before return.",
     "a": "تقييم كامل قبل الرجوع."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول الكلمات دي مقطع مقطع: ham-string, re-co-ve-ry, phy-si-o-the-ra-py",
    "model": "hamstring, recovery, physiotherapy"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 كلمات طبية",
    "model": "recovery, prevention, assessment"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «rehabilitation»؟",
    "options": [
     "علاج طبيعي",
     "تأهيل",
     "وقاية",
     "تقييم"
    ],
    "answer": 1,
    "why": "rehabilitation = تأهيل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «علاج طبيعي» — أنهي كلمة إنجليزية؟",
    "options": [
     "rehabilitation",
     "prevention",
     "physiotherapy",
     "assessment"
    ],
    "answer": 2,
    "why": "علاج طبيعي = physiotherapy"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "needs",
     "physiotherapy."
    ],
    "answer": "He needs physiotherapy.",
    "ar": "محتاج علاج طبيعي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Prevention is better.» — إيه اللي بيطلبه؟",
    "options": [
     "محتاج علاج طبيعي.",
     "تقييم كامل قبل الرجوع.",
     "الاستشفاء بياخد وقت.",
     "الوقاية أحسن."
    ],
    "answer": 3,
    "why": "الجملة معناها: الوقاية أحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «وقاية» — تقول إيه في الملعب؟",
    "options": [
     "prevention",
     "rehabilitation",
     "physiotherapy",
     "assessment"
    ],
    "answer": 0,
    "why": "وقاية = prevention"
   }
  ],
  "quiz": [
   {
    "q": "أفضل طريقة لكلمة طويلة؟",
    "options": [
     "تقراها بسرعة",
     "تختصرها",
     "تقسّمها مقاطع"
    ],
    "answer": 2,
    "why": "التقسيم بيثبت النطق."
   },
   {
    "q": "assessment معناها؟",
    "options": [
     "تقييم",
     "علاج",
     "وقاية"
    ],
    "answer": 0,
    "why": "assessment = تقييم."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "rehabilitation",
     "back": "تأهيل"
    },
    {
     "front": "physiotherapy",
     "back": "علاج طبيعي"
    },
    {
     "front": "prevention",
     "back": "وقاية"
    },
    {
     "front": "assessment",
     "back": "تقييم"
    },
    {
     "front": "recovery",
     "back": "استشفاء"
    },
    {
     "front": "inflammation",
     "back": "التهاب"
    }
   ],
   "prev": [
    "U2-4-L08"
   ]
  },
  "simpler": {
   "intro": "كلمة واحدة: recovery.",
   "bullets": [
    "re-co-ve-ry"
   ],
   "examples": [
    {
     "e": "Recovery takes time.",
     "a": "الاستشفاء بياخد وقت."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Prevention is better.",
    "a": "الوقاية أحسن."
   }
  ]
 },
 "U2-4-L10": {
  "id": "U2-4-L10",
  "titleEn": "Review and test",
  "goal": "مراجعة وحدة الصحة: أجزاء الجسم، الإصابات، الإسعاف، الطوارئ، الدكتور، التقرير.",
  "minutes": 22,
  "explain": [
   "الوحدة دي خلّتك تتعامل مع إصابة من أول لحظة لحد التقرير.",
   "الاختبار بيقيس المصطلحات والقرار."
  ],
  "words": [
   {
    "en": "injury report",
    "ar": "تقرير إصابة",
    "pron": "إنجري ريبورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I sent the injury report.",
     "a": "بعتّ تقرير الإصابة."
    },
    "pitch": ""
   },
   {
    "en": "first aid",
    "ar": "إسعاف أولي",
    "pron": "فيرست إيد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He needs first aid.",
     "a": "محتاج إسعاف أولي."
    },
    "pitch": ""
   },
   {
    "en": "physio",
    "ar": "أخصائي تأهيل",
    "pron": "فيزيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a physio.",
     "a": "ده أخصائي تأهيل."
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "راحة",
    "pron": "رِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is rest.",
     "a": "دي راحة."
    },
    "pitch": ""
   },
   {
    "en": "return",
    "ar": "رجوع",
    "pron": "ريتورن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a return.",
     "a": "ده رجوع."
    },
    "pitch": ""
   },
   {
    "en": "assessment",
    "ar": "تقييم",
    "pron": "أسِسمِنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is assessment.",
     "a": "ده تقييم."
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
     "e": "First aid is important.",
     "a": "الإسعاف الأولي مهم."
    },
    {
     "e": "He needs rest.",
     "a": "محتاج راحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Write the injury report tonight.",
     "a": "اكتب تقرير الإصابة بالليل."
    },
    {
     "e": "Assessment before return.",
     "a": "تقييم قبل الرجوع."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل عن إصابة كاملة",
    "model": "He has an ankle sprain. Put ice on it. He needs rest for three days. He will return on Monday."
   },
   {
    "type": "say",
    "prompt": "اشرح خطة التعامل مع إصابة",
    "model": "Sit down, put ice on it, bandage the ankle, rest for three days."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «injury report»؟",
    "options": [
     "إسعاف أولي",
     "تقرير إصابة",
     "أخصائي تأهيل",
     "راحة"
    ],
    "answer": 1,
    "why": "injury report = تقرير إصابة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إسعاف أولي» — أنهي كلمة إنجليزية؟",
    "options": [
     "injury report",
     "physio",
     "first aid",
     "rest"
    ],
    "answer": 2,
    "why": "إسعاف أولي = first aid"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Write",
     "injury",
     "report",
     "tonight."
    ],
    "answer": "Write the injury report tonight.",
    "ar": "اكتب تقرير الإصابة بالليل."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «First aid is important.» — إيه اللي بيطلبه؟",
    "options": [
     "اكتب تقرير الإصابة بالليل.",
     "تقييم قبل الرجوع.",
     "محتاج راحة.",
     "الإسعاف الأولي مهم."
    ],
    "answer": 3,
    "why": "الجملة معناها: الإسعاف الأولي مهم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أخصائي تأهيل» — تقول إيه في الملعب؟",
    "options": [
     "physio",
     "injury report",
     "first aid",
     "rest"
    ],
    "answer": 0,
    "why": "أخصائي تأهيل = physio"
   }
  ],
  "quiz": [
   {
    "q": "«حط تلج عليه» =؟",
    "options": [
     "Put it ice.",
     "Put ice on it.",
     "Put ice in it."
    ],
    "answer": 1,
    "why": "on it."
   },
   {
    "q": "«محتاج راحة» =؟",
    "options": [
     "He need rest.",
     "He is rest.",
     "He needs rest."
    ],
    "answer": 2,
    "why": "he needs + s."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "injury report",
     "back": "تقرير إصابة"
    },
    {
     "front": "first aid",
     "back": "إسعاف أولي"
    },
    {
     "front": "physio",
     "back": "أخصائي تأهيل"
    },
    {
     "front": "rest",
     "back": "راحة"
    },
    {
     "front": "return",
     "back": "رجوع"
    },
    {
     "front": "assessment",
     "back": "تقييم"
    }
   ],
   "prev": [
    "U2-4-L01",
    "U2-4-L02",
    "U2-4-L03",
    "U2-4-L04",
    "U2-4-L05",
    "U2-4-L06",
    "U2-4-L07",
    "U2-4-L08",
    "U2-4-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 4 كلمات.",
   "bullets": [
    "sprain · ice · rest · return"
   ],
   "examples": [
    {
     "e": "He needs rest.",
     "a": "محتاج راحة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He will return on Monday.",
    "a": "هيرجع يوم الاتنين."
   }
  ]
 },
 "U2-5-L01": {
  "id": "U2-5-L01",
  "titleEn": "Vocabulary review 150–400",
  "goal": "تراجع أهم الكلمات من 150 لـ400 اللي اتعلمتها في A1.1 و A1.2.",
  "minutes": 25,
  "explain": [
   "المراجعة دي بتغطي: التدريب، المهارات، الإصابات، الحياة اليومية، الأكاديمية.",
   "أي كلمة مش ثابتة، افتح درسها — مفيش فايدة من مراجعة بدون تصحيح."
  ],
  "words": [
   {
    "en": "session plan",
    "ar": "خطة الحصة",
    "pron": "سيشن پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I wrote the session plan.",
     "a": "كتبت خطة الحصة."
    },
    "pitch": ""
   },
   {
    "en": "warm-up",
    "ar": "إحماء",
    "pron": "وورم أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We start with a warm-up.",
     "a": "بنبدأ بإحماء."
    },
    "pitch": ""
   },
   {
    "en": "drill",
    "ar": "تمرين",
    "pron": "دريل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a drill.",
     "a": "ده تمرين."
    },
    "pitch": ""
   },
   {
    "en": "intensity",
    "ar": "شدة",
    "pron": "إنتنسِتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is intensity.",
     "a": "دي شدة."
    },
    "pitch": ""
   },
   {
    "en": "first touch",
    "ar": "لمسة أولى",
    "pron": "فيرست تاتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "His first touch was excellent.",
     "a": "لمسته الأولى كانت ممتازة."
    },
    "pitch": ""
   },
   {
    "en": "inside foot",
    "ar": "باطن القدم",
    "pron": "إنسايد فوت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass with the inside foot.",
     "a": "مرّر بباطن القدم."
    },
    "pitch": ""
   },
   {
    "en": "through ball",
    "ar": "بينية",
    "pron": "ثرو بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He played a through ball.",
     "a": "لعب بينية."
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "إنهاء",
    "pron": "فينش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a finish.",
     "a": "دي إنهاء."
    },
    "pitch": ""
   },
   {
    "en": "sprain",
    "ar": "التواء",
    "pron": "سپرين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a sprain.",
     "a": "دي التواء."
    },
    "pitch": ""
   },
   {
    "en": "strain",
    "ar": "شد",
    "pron": "سترين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a strain.",
     "a": "ده شد."
    },
    "pitch": ""
   },
   {
    "en": "hamstring",
    "ar": "العضلة الخلفية",
    "pron": "هامسترينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a hamstring.",
     "a": "دي العضلة الخلفية."
    },
    "pitch": ""
   },
   {
    "en": "physio",
    "ar": "أخصائي تأهيل",
    "pron": "فيزيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a physio.",
     "a": "ده أخصائي تأهيل."
    },
    "pitch": ""
   },
   {
    "en": "head coach",
    "ar": "المدرب الرئيسي",
    "pron": "هيد كوتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The head coach leads the session.",
     "a": "المدرب الرئيسي بيقود الحصة."
    },
    "pitch": ""
   },
   {
    "en": "director",
    "ar": "مدير",
    "pron": "دايركتور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a director.",
     "a": "ده مدير."
    },
    "pitch": ""
   },
   {
    "en": "booking",
    "ar": "حجز",
    "pron": "بوكينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a booking.",
     "a": "ده حجز."
    },
    "pitch": ""
   },
   {
    "en": "receipt",
    "ar": "إيصال",
    "pron": "رِسيپت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a receipt.",
     "a": "ده إيصال."
    },
    "pitch": ""
   },
   {
    "en": "enough",
    "ar": "كفاية",
    "pron": "إنَف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We have enough balls.",
     "a": "عندنا كور كفاية."
    },
    "pitch": ""
   },
   {
    "en": "set up",
    "ar": "يجهّز",
    "pron": "سِت أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We set up the area before training.",
     "a": "بنجهز المساحة قبل التدريب."
    },
    "pitch": ""
   },
   {
    "en": "safe",
    "ar": "آمن",
    "pron": "سيف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The area is safe.",
     "a": "المساحة آمنة."
    },
    "pitch": ""
   },
   {
    "en": "report",
    "ar": "تقرير",
    "pron": "ريبورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a report.",
     "a": "ده تقرير."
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
     "e": "I have a booking.",
     "a": "عندي حجز."
    },
    {
     "e": "We have enough time.",
     "a": "عندنا وقت كفاية."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session plan is ready.",
     "a": "خطة الحصة جاهزة."
    },
    {
     "e": "He has a hamstring strain.",
     "a": "عنده شد في العضلة الخلفية."
    }
   ]
  },
  "produce": [
   {
    "type": "say",
    "prompt": "قول 15 كلمة من غير ما تبص",
    "model": "warm-up, drill, first touch, through ball, sprain, strain, physio, head coach, booking, enough, safe, report, intensity, finish, hamstring"
   },
   {
    "type": "write",
    "prompt": "اكتب 10 كلمات من الوحدة",
    "model": "drill, warm-up, sprain, physio, director, booking, receipt, safe, enough, report"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «session plan»؟",
    "options": [
     "إحماء",
     "خطة الحصة",
     "تمرين",
     "شدة"
    ],
    "answer": 1,
    "why": "session plan = خطة الحصة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «إحماء» — أنهي كلمة إنجليزية؟",
    "options": [
     "session plan",
     "drill",
     "warm-up",
     "intensity"
    ],
    "answer": 2,
    "why": "إحماء = warm-up"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "The",
     "plan",
     "ready.",
     "session"
    ],
    "answer": "The session plan is ready.",
    "ar": "خطة الحصة جاهزة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I have a booking.» — إيه اللي بيطلبه؟",
    "options": [
     "خطة الحصة جاهزة.",
     "عنده شد في العضلة الخلفية.",
     "عندنا وقت كفاية.",
     "عندي حجز."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي حجز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تمرين» — تقول إيه في الملعب؟",
    "options": [
     "drill",
     "session plan",
     "warm-up",
     "intensity"
    ],
    "answer": 0,
    "why": "تمرين = drill"
   }
  ],
  "quiz": [
   {
    "q": "intensity معناها؟",
    "options": [
     "شدة",
     "مدة",
     "عدد"
    ],
    "answer": 0,
    "why": "intensity = شدة."
   },
   {
    "q": "receipt معناها؟",
    "options": [
     "فاتورة شهرية",
     "إيصال",
     "حجز"
    ],
    "answer": 1,
    "why": "receipt = إيصال."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "session plan",
     "back": "خطة الحصة"
    },
    {
     "front": "warm-up",
     "back": "إحماء"
    },
    {
     "front": "drill",
     "back": "تمرين"
    },
    {
     "front": "intensity",
     "back": "شدة"
    },
    {
     "front": "first touch",
     "back": "لمسة أولى"
    },
    {
     "front": "inside foot",
     "back": "باطن القدم"
    },
    {
     "front": "through ball",
     "back": "بينية"
    },
    {
     "front": "finish",
     "back": "إنهاء"
    }
   ],
   "prev": [
    "U2-4-L10"
   ]
  },
  "simpler": {
   "intro": "10 كلمات بس.",
   "bullets": [
    "drill · warm-up · pass · shoot · sprain · physio · safe · report · booking · enough"
   ],
   "examples": [
    {
     "e": "drill",
     "a": "تمرين"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Set up the pitch.",
    "a": "جهّز الملعب."
   }
  ]
 },
 "U2-5-L02": {
  "id": "U2-5-L02",
  "titleEn": "Reading: an academy advert",
  "goal": "تقرا إعلان أكاديمية وتطلع منه الشروط والمواعيد.",
  "minutes": 22,
  "explain": [
   "الإعلان فيه: مين مطلوب، المواعيد، الشروط، وطريقة التواصل.",
   "كلمات مفتاحية: looking for, required, experience, contact, apply.",
   "القراءة السريعة دي مهارة شغل حقيقية."
  ],
  "words": [
   {
    "en": "looking for",
    "ar": "بيدوّر على",
    "pron": "لوكينج فور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We are looking for a coach.",
     "a": "بندوّر على مدرب"
    },
    "pitch": ""
   },
   {
    "en": "required",
    "ar": "مطلوب",
    "pron": "ريكوايَرد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Experience is required.",
     "a": "الخبرة مطلوبة"
    },
    "pitch": ""
   },
   {
    "en": "experience",
    "ar": "خبرة",
    "pron": "إكسپيرينس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two years of experience.",
     "a": "سنتين خبرة"
    },
    "pitch": ""
   },
   {
    "en": "apply",
    "ar": "يتقدم",
    "pron": "أپلاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Apply by email.",
     "a": "قدّم بالإيميل"
    },
    "pitch": ""
   },
   {
    "en": "contact",
    "ar": "تواصل",
    "pron": "كونتاكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Contact us today.",
     "a": "تواصل معانا النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "part-time",
    "ar": "دوام جزئي",
    "pron": "پارت تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A part-time job.",
     "a": "شغل دوام جزئي"
    },
    "pitch": ""
   },
   {
    "en": "full-time",
    "ar": "دوام كامل",
    "pron": "فول تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Full-time position.",
     "a": "وظيفة دوام كامل"
    },
    "pitch": ""
   },
   {
    "en": "closing date",
    "ar": "آخر ميعاد",
    "pron": "كلوزينج ديت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Closing date: Friday.",
     "a": "آخر ميعاد: الجمعة"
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
     "e": "Apply by email.",
     "a": "قدّم بالإيميل."
    },
    {
     "e": "Contact us today.",
     "a": "تواصل معانا النهاردة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We are looking for an assistant coach.",
     "a": "بندوّر على مدرب مساعد."
    },
    {
     "e": "Experience with young players is required.",
     "a": "الخبرة مع الصغيرين مطلوبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل من إعلان أكاديمية",
    "model": "We are looking for a coach. Experience is required. It is a part-time job. Apply by email."
   },
   {
    "type": "say",
    "prompt": "اقرا الإعلان بصوت عالي",
    "model": "We are looking for a coach with experience. Part-time. Apply by email before Friday."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «looking for»؟",
    "options": [
     "مطلوب",
     "بيدوّر على",
     "خبرة",
     "يتقدم"
    ],
    "answer": 1,
    "why": "looking for = بيدوّر على"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مطلوب» — أنهي كلمة إنجليزية؟",
    "options": [
     "looking for",
     "experience",
     "required",
     "apply"
    ],
    "answer": 2,
    "why": "مطلوب = required"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "an",
     "are",
     "for",
     "coach.",
     "looking",
     "assistant"
    ],
    "answer": "We are looking for an assistant coach.",
    "ar": "بندوّر على مدرب مساعد."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Apply by email.» — إيه اللي بيطلبه؟",
    "options": [
     "بندوّر على مدرب مساعد.",
     "الخبرة مع الصغيرين مطلوبة.",
     "تواصل معانا النهاردة.",
     "قدّم بالإيميل."
    ],
    "answer": 3,
    "why": "الجملة معناها: قدّم بالإيميل."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خبرة» — تقول إيه في الملعب؟",
    "options": [
     "experience",
     "looking for",
     "required",
     "apply"
    ],
    "answer": 0,
    "why": "خبرة = experience"
   }
  ],
  "quiz": [
   {
    "q": "required معناها؟",
    "options": [
     "اختياري",
     "ممنوع",
     "مطلوب"
    ],
    "answer": 2,
    "why": "required = مطلوب."
   },
   {
    "q": "apply معناها؟",
    "options": [
     "يتقدم",
     "يتصل",
     "يدفع"
    ],
    "answer": 0,
    "why": "apply = يتقدم للوظيفة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "looking for",
     "back": "بيدوّر على"
    },
    {
     "front": "required",
     "back": "مطلوب"
    },
    {
     "front": "experience",
     "back": "خبرة"
    },
    {
     "front": "apply",
     "back": "يتقدم"
    },
    {
     "front": "contact",
     "back": "تواصل"
    },
    {
     "front": "part-time",
     "back": "دوام جزئي"
    },
    {
     "front": "full-time",
     "back": "دوام كامل"
    },
    {
     "front": "closing date",
     "back": "آخر ميعاد"
    }
   ],
   "prev": [
    "U2-5-L01"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: looking for, required, apply.",
   "bullets": [
    "بندوّر على · مطلوب · قدّم"
   ],
   "examples": [
    {
     "e": "Apply by email.",
     "a": "قدّم بالإيميل."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Part-time job.",
    "a": "شغل دوام جزئي."
   }
  ]
 },
 "U2-5-L03": {
  "id": "U2-5-L03",
  "titleEn": "Writing: a short parent message",
  "goal": "تكتب رسالة قصيرة لولي أمر بأسلوب مهني ودود.",
  "minutes": 22,
  "explain": [
   "الرسالة: تحية → سبب الرسالة → معلومة واضحة → شكر.",
   "مثال: Good evening. This is Coach Mohamed. Training is at six tomorrow. Thank you.",
   "في الواتساب: قصير ومحترم من غير رموز كتير."
  ],
  "words": [
   {
    "en": "message",
    "ar": "رسالة",
    "pron": "مِسيج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A short message.",
     "a": "رسالة قصيرة"
    },
    "pitch": ""
   },
   {
    "en": "tomorrow",
    "ar": "بكرة",
    "pron": "تومورو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Training is tomorrow.",
     "a": "التدريب بكرة"
    },
    "pitch": ""
   },
   {
    "en": "sorry",
    "ar": "آسف",
    "pron": "سوري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sorry for the late message.",
     "a": "آسف على الرسالة المتأخرة"
    },
    "pitch": ""
   },
   {
    "en": "inform",
    "ar": "يبلّغ",
    "pron": "إنفورم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I want to inform you.",
     "a": "عايز أبلغك"
    },
    "pitch": ""
   },
   {
    "en": "change",
    "ar": "تغيير",
    "pron": "تشينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "There is a change.",
     "a": "فيه تغيير"
    },
    "pitch": ""
   },
   {
    "en": "cancel",
    "ar": "يلغي",
    "pron": "كانسل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Training is cancelled.",
     "a": "التدريب ملغي"
    },
    "pitch": ""
   },
   {
    "en": "confirm",
    "ar": "يأكد",
    "pron": "كونفيرم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Please confirm.",
     "a": "أكد لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "regards",
    "ar": "تحياتي",
    "pron": "ريجاردز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Best regards.",
     "a": "أطيب التحيات"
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
     "e": "Sorry for the late message.",
     "a": "آسف على الرسالة المتأخرة."
    },
    {
     "e": "Best regards.",
     "a": "أطيب التحيات."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Training is cancelled today.",
     "a": "التدريب ملغي النهاردة."
    },
    {
     "e": "Please confirm the time.",
     "a": "أكد الوقت لو سمحت."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب رسالة لولي أمر عن تغيير ميعاد",
    "model": "Good evening. This is Coach Mohamed. Training is at seven tomorrow, not six. Sorry for the change. Thank you."
   },
   {
    "type": "say",
    "prompt": "اقرا الرسالة بصوت عالي",
    "model": "Good evening. Training is at seven tomorrow. Thank you."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «message»؟",
    "options": [
     "بكرة",
     "رسالة",
     "آسف",
     "يبلّغ"
    ],
    "answer": 1,
    "why": "message = رسالة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بكرة» — أنهي كلمة إنجليزية؟",
    "options": [
     "message",
     "sorry",
     "tomorrow",
     "inform"
    ],
    "answer": 2,
    "why": "بكرة = tomorrow"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "today.",
     "Training",
     "cancelled"
    ],
    "answer": "Training is cancelled today.",
    "ar": "التدريب ملغي النهاردة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Sorry for the late message.» — إيه اللي بيطلبه؟",
    "options": [
     "التدريب ملغي النهاردة.",
     "أكد الوقت لو سمحت.",
     "أطيب التحيات.",
     "آسف على الرسالة المتأخرة."
    ],
    "answer": 3,
    "why": "الجملة معناها: آسف على الرسالة المتأخرة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «آسف» — تقول إيه في الملعب؟",
    "options": [
     "sorry",
     "message",
     "tomorrow",
     "inform"
    ],
    "answer": 0,
    "why": "آسف = sorry"
   }
  ],
  "quiz": [
   {
    "q": "أفضل بداية لرسالة لولي أمر؟",
    "options": [
     "What?",
     "Good evening, this is Coach Mohamed.",
     "Hey!"
    ],
    "answer": 1,
    "why": "تحية + تعريف."
   },
   {
    "q": "cancel معناها؟",
    "options": [
     "يأكد",
     "يغيّر",
     "يلغي"
    ],
    "answer": 2,
    "why": "cancel = يلغي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "message",
     "back": "رسالة"
    },
    {
     "front": "tomorrow",
     "back": "بكرة"
    },
    {
     "front": "sorry",
     "back": "آسف"
    },
    {
     "front": "inform",
     "back": "يبلّغ"
    },
    {
     "front": "change",
     "back": "تغيير"
    },
    {
     "front": "cancel",
     "back": "يلغي"
    },
    {
     "front": "confirm",
     "back": "يأكد"
    },
    {
     "front": "regards",
     "back": "تحياتي"
    }
   ],
   "prev": [
    "U2-5-L02"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس.",
   "bullets": [
    "Good evening. · Training is at seven. · Thank you."
   ],
   "examples": [
    {
     "e": "Thank you.",
     "a": "شكرًا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Please confirm.",
    "a": "أكد لو سمحت."
   }
  ]
 },
 "U2-5-L04": {
  "id": "U2-5-L04",
  "titleEn": "Speaking: asking for directions",
  "goal": "تسأل عن عنوان وتفهم الرد وتعيد التأكيد.",
  "minutes": 22,
  "explain": [
   "السؤال: Excuse me, where is the academy? / How do I get to the pitch?",
   "الرد: Go straight, turn left, it is next to the bank.",
   "أعد التأكيد: So, left at the corner? — دي أهم خطوة عشان متتوهش."
  ],
  "words": [
   {
    "en": "excuse me",
    "ar": "عن إذنك",
    "pron": "إكسكيوز مي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Excuse me, where is the academy?",
     "a": "عن إذنك، فين الأكاديمية؟"
    },
    "pitch": ""
   },
   {
    "en": "get to",
    "ar": "أوصل لـ",
    "pron": "جيت تو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "How do I get to the pitch?",
     "a": "أوصل للملعب إزاي؟"
    },
    "pitch": ""
   },
   {
    "en": "corner",
    "ar": "ركن",
    "pron": "كورنر",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Turn left at the corner.",
     "a": "لُف شمال عند الركن"
    },
    "pitch": ""
   },
   {
    "en": "traffic light",
    "ar": "إشارة",
    "pron": "ترافيك لايت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "After the traffic light.",
     "a": "بعد الإشارة"
    },
    "pitch": ""
   },
   {
    "en": "opposite",
    "ar": "قصاد",
    "pron": "أوپوزيت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Opposite the school.",
     "a": "قصاد المدرسة"
    },
    "pitch": ""
   },
   {
    "en": "behind",
    "ar": "ورا",
    "pron": "بِهايند",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Behind the mosque.",
     "a": "ورا الجامع"
    },
    "pitch": ""
   },
   {
    "en": "so",
    "ar": "يعني",
    "pron": "سو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "So, left at the corner?",
     "a": "يعني شمال عند الركن؟"
    },
    "pitch": ""
   },
   {
    "en": "thanks",
    "ar": "شكرًا",
    "pron": "ثانكس",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Thanks a lot.",
     "a": "شكرًا جدًا"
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
     "e": "Excuse me, where is the bank?",
     "a": "عن إذنك، فين البنك؟"
    },
    {
     "e": "Go straight, then left.",
     "a": "على طول، وبعدها شمال."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "How do I get to the pitch?",
     "a": "أوصل للملعب إزاي؟"
    },
    {
     "e": "It is behind the club.",
     "a": "هو ورا النادي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اسأل عن الأكاديمية وأعد التأكيد",
    "model": "Excuse me, where is the academy? So, left at the corner?"
   },
   {
    "type": "say",
    "prompt": "اسأل عن الطريق وأعد التأكيد",
    "model": "Excuse me, how do I get to the pitch? So, straight and then right?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «excuse me»؟",
    "options": [
     "أوصل لـ",
     "عن إذنك",
     "ركن",
     "إشارة"
    ],
    "answer": 1,
    "why": "excuse me = عن إذنك"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أوصل لـ» — أنهي كلمة إنجليزية؟",
    "options": [
     "excuse me",
     "corner",
     "get to",
     "traffic light"
    ],
    "answer": 2,
    "why": "أوصل لـ = get to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "do",
     "to",
     "How",
     "get",
     "the",
     "pitch?"
    ],
    "answer": "How do I get to the pitch?",
    "ar": "أوصل للملعب إزاي؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Excuse me, where is the bank?» — إيه اللي بيطلبه؟",
    "options": [
     "أوصل للملعب إزاي؟",
     "هو ورا النادي.",
     "على طول، وبعدها شمال.",
     "عن إذنك، فين البنك؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: عن إذنك، فين البنك؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ركن» — تقول إيه في الملعب؟",
    "options": [
     "corner",
     "excuse me",
     "get to",
     "traffic light"
    ],
    "answer": 0,
    "why": "ركن = corner"
   }
  ],
  "quiz": [
   {
    "q": "«أوصل إزاي؟» =؟",
    "options": [
     "How do I get to…?",
     "Where is…?",
     "What is…?"
    ],
    "answer": 0,
    "why": "How do I get to = أوصل إزاي."
   },
   {
    "q": "opposite معناها؟",
    "options": [
     "جنب",
     "قصاد",
     "ورا"
    ],
    "answer": 1,
    "why": "opposite = قصاد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "excuse me",
     "back": "عن إذنك"
    },
    {
     "front": "get to",
     "back": "أوصل لـ"
    },
    {
     "front": "corner",
     "back": "ركن"
    },
    {
     "front": "traffic light",
     "back": "إشارة"
    },
    {
     "front": "opposite",
     "back": "قصاد"
    },
    {
     "front": "behind",
     "back": "ورا"
    },
    {
     "front": "so",
     "back": "يعني"
    },
    {
     "front": "thanks",
     "back": "شكرًا"
    }
   ],
   "prev": [
    "U2-5-L03"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: left, right, straight.",
   "bullets": [
    "شمال · يمين · على طول"
   ],
   "examples": [
    {
     "e": "Go straight.",
     "a": "روح على طول."
    }
   ]
  },
  "altExamples": [
   {
    "e": "So, left at the corner?",
    "a": "يعني شمال عند الركن؟"
   }
  ]
 },
 "U2-5-L05": {
  "id": "U2-5-L05",
  "titleEn": "Listening: a short sports bulletin",
  "goal": "تفهم نشرة رياضية قصيرة وتطلع النتيجة والأحداث.",
  "minutes": 20,
  "explain": [
   "النشرة فيها: النتيجة، الهداف، والإصابة أو القرار.",
   "كلمات: won, lost, drew, scored, injured.",
   "اسمع الأرقام والنتيجة الأول."
  ],
  "words": [
   {
    "en": "won",
    "ar": "كسب",
    "pron": "وَن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They won 2-1.",
     "a": "كسبوا 2-1"
    },
    "pitch": ""
   },
   {
    "en": "lost",
    "ar": "خسر",
    "pron": "لوست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We lost the match.",
     "a": "خسرنا المباراة"
    },
    "pitch": ""
   },
   {
    "en": "drew",
    "ar": "تعادل",
    "pron": "درو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They drew 0-0.",
     "a": "تعادلوا 0-0"
    },
    "pitch": ""
   },
   {
    "en": "scored",
    "ar": "سجل",
    "pron": "سكورد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He scored twice.",
     "a": "سجل مرتين"
    },
    "pitch": ""
   },
   {
    "en": "match report",
    "ar": "تقرير مباراة",
    "pron": "ماتش ريبورت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The match report is ready.",
     "a": "تقرير المباراة جاهز"
    },
    "pitch": ""
   },
   {
    "en": "next match",
    "ar": "المباراة الجاية",
    "pron": "نيكست ماتش",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Next match on Friday.",
     "a": "المباراة الجاية الجمعة"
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
     "e": "They won 2-1.",
     "a": "كسبوا 2-1."
    },
    {
     "e": "Next match on Friday.",
     "a": "المباراة الجاية الجمعة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He scored twice in the second half.",
     "a": "سجل مرتين في الشوط التاني."
    },
    {
     "e": "We drew, but we played well.",
     "a": "تعادلنا، بس لعبنا كويس."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب نتيجة ومعلومة",
    "model": "We won 2-1. He scored twice. Next match on Friday."
   },
   {
    "type": "say",
    "prompt": "قول نتيجة زي نشرة رياضية",
    "model": "The under-12 team won 3-1. Ali scored twice. Next match on Friday."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «won»؟",
    "options": [
     "خسر",
     "كسب",
     "تعادل",
     "سجل"
    ],
    "answer": 1,
    "why": "won = كسب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خسر» — أنهي كلمة إنجليزية؟",
    "options": [
     "won",
     "drew",
     "lost",
     "scored"
    ],
    "answer": 2,
    "why": "خسر = lost"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "in",
     "the",
     "twice",
     "half.",
     "scored",
     "second"
    ],
    "answer": "He scored twice in the second half.",
    "ar": "سجل مرتين في الشوط التاني."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «They won 2-1.» — إيه اللي بيطلبه؟",
    "options": [
     "سجل مرتين في الشوط التاني.",
     "تعادلنا، بس لعبنا كويس.",
     "المباراة الجاية الجمعة.",
     "كسبوا 2-1."
    ],
    "answer": 3,
    "why": "الجملة معناها: كسبوا 2-1."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تعادل» — تقول إيه في الملعب؟",
    "options": [
     "drew",
     "won",
     "lost",
     "scored"
    ],
    "answer": 0,
    "why": "تعادل = drew"
   }
  ],
  "quiz": [
   {
    "q": "drew معناها؟",
    "options": [
     "كسب",
     "خسر",
     "تعادل"
    ],
    "answer": 2,
    "why": "drew = تعادل."
   },
   {
    "q": "«سجل مرتين» =؟",
    "options": [
     "He scored twice.",
     "He score twice.",
     "He scoring twice."
    ],
    "answer": 0,
    "why": "الماضي scored."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "won",
     "back": "كسب"
    },
    {
     "front": "lost",
     "back": "خسر"
    },
    {
     "front": "drew",
     "back": "تعادل"
    },
    {
     "front": "scored",
     "back": "سجل"
    },
    {
     "front": "match report",
     "back": "تقرير مباراة"
    },
    {
     "front": "next match",
     "back": "المباراة الجاية"
    }
   ],
   "prev": [
    "U2-5-L04"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: won, lost, drew.",
   "bullets": [
    "كسب · خسر · تعادل"
   ],
   "examples": [
    {
     "e": "We won.",
     "a": "كسبنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He scored twice.",
    "a": "سجل مرتين."
   }
  ]
 },
 "U2-5-L06": {
  "id": "U2-5-L06",
  "titleEn": "Numbers, prices and time in daily life",
  "goal": "تستخدم الأرقام والأسعار والوقت في مواقف الحياة اليومية.",
  "minutes": 22,
  "explain": [
   "الأسعار: It costs 50 pounds. / That is 12 dollars.",
   "الوقت: at half past six, in ten minutes, for two hours.",
   "الأرقام الكبيرة: 150 = one hundred and fifty."
  ],
  "words": [
   {
    "en": "cost",
    "ar": "تكلفة",
    "pron": "كوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It costs 50 pounds.",
     "a": "تكلفتها 50 جنيه"
    },
    "pitch": ""
   },
   {
    "en": "price",
    "ar": "سعر",
    "pron": "برايس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The price is high.",
     "a": "السعر عالي"
    },
    "pitch": ""
   },
   {
    "en": "pounds",
    "ar": "جنيهات",
    "pron": "پاوندز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Twenty pounds.",
     "a": "عشرين جنيه"
    },
    "pitch": ""
   },
   {
    "en": "dollars",
    "ar": "دولارات",
    "pron": "دولارز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten dollars.",
     "a": "عشر دولارات"
    },
    "pitch": ""
   },
   {
    "en": "hundred",
    "ar": "مية",
    "pron": "هاندرد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One hundred and fifty.",
     "a": "مية وخمسين"
    },
    "pitch": ""
   },
   {
    "en": "half",
    "ar": "نص",
    "pron": "هاف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Half an hour.",
     "a": "نص ساعة"
    },
    "pitch": ""
   },
   {
    "en": "quarter",
    "ar": "ربع",
    "pron": "كوارتر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A quarter of an hour.",
     "a": "ربع ساعة"
    },
    "pitch": ""
   },
   {
    "en": "in",
    "ar": "بعد (وقت)",
    "pron": "إن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In ten minutes.",
     "a": "بعد عشر دقايق"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "السعر والوقت",
   "body": "It costs + رقم + عملة. والوقت: at six / in ten minutes / for two hours.",
   "examples": [
    {
     "e": "It costs twenty pounds.",
     "a": "تكلفتها عشرين جنيه."
    },
    {
     "e": "In ten minutes.",
     "a": "بعد عشر دقايق."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "It costs twenty pounds.",
     "a": "تكلفتها عشرين جنيه."
    },
    {
     "e": "The bus is in ten minutes.",
     "a": "الأتوبيس بعد عشر دقايق."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session is one hour and a half.",
     "a": "الحصة ساعة ونص."
    },
    {
     "e": "We start in ten minutes.",
     "a": "بنبدأ بعد عشر دقايق."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب سعر ووقت",
    "model": "It costs fifty pounds. The session starts in ten minutes."
   },
   {
    "type": "say",
    "prompt": "قول سعر ووقت ومدة",
    "model": "It costs one hundred and fifty pounds. We start at half past six for two hours."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «cost»؟",
    "options": [
     "سعر",
     "تكلفة",
     "جنيهات",
     "دولارات"
    ],
    "answer": 1,
    "why": "cost = تكلفة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «سعر» — أنهي كلمة إنجليزية؟",
    "options": [
     "cost",
     "pounds",
     "price",
     "dollars"
    ],
    "answer": 2,
    "why": "سعر = price"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "is",
     "The",
     "one",
     "and",
     "hour",
     "half.",
     "session"
    ],
    "answer": "The session is one hour and a half.",
    "ar": "الحصة ساعة ونص."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It costs twenty pounds.» — إيه اللي بيطلبه؟",
    "options": [
     "الحصة ساعة ونص.",
     "بنبدأ بعد عشر دقايق.",
     "الأتوبيس بعد عشر دقايق.",
     "تكلفتها عشرين جنيه."
    ],
    "answer": 3,
    "why": "الجملة معناها: تكلفتها عشرين جنيه."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «جنيهات» — تقول إيه في الملعب؟",
    "options": [
     "pounds",
     "cost",
     "price",
     "dollars"
    ],
    "answer": 0,
    "why": "جنيهات = pounds"
   }
  ],
  "quiz": [
   {
    "q": "«تكلفتها عشرين جنيه» =؟",
    "options": [
     "It is cost twenty pounds.",
     "It costs twenty pounds.",
     "It cost twenty pound."
    ],
    "answer": 1,
    "why": "costs + s."
   },
   {
    "q": "«بعد عشر دقايق» =؟",
    "options": [
     "For ten minutes.",
     "At ten minutes.",
     "In ten minutes."
    ],
    "answer": 2,
    "why": "in = بعد (مستقبل)."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "cost",
     "back": "تكلفة"
    },
    {
     "front": "price",
     "back": "سعر"
    },
    {
     "front": "pounds",
     "back": "جنيهات"
    },
    {
     "front": "dollars",
     "back": "دولارات"
    },
    {
     "front": "hundred",
     "back": "مية"
    },
    {
     "front": "half",
     "back": "نص"
    },
    {
     "front": "quarter",
     "back": "ربع"
    },
    {
     "front": "in",
     "back": "بعد (وقت)"
    }
   ],
   "prev": [
    "U2-5-L05"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "It costs 20 pounds. · In ten minutes."
   ],
   "examples": [
    {
     "e": "It costs 20 pounds.",
     "a": "تكلفتها 20 جنيه."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Half an hour.",
    "a": "نص ساعة."
   }
  ]
 },
 "U2-5-L07": {
  "id": "U2-5-L07",
  "titleEn": "Present simple vs continuous errors",
  "goal": "تفرّق بين المضارع البسيط والمستمر وتتجنب أشهر غلطة.",
  "minutes": 22,
  "explain": [
   "البسيط للروتين: I coach every day. والمستمر للحظة الحالية: I am coaching now.",
   "الغلطة الشائعة: «I am coach every day» — غلط. الروتين بالبسيط.",
   "المستمر: am/is/are + فعل + ing."
  ],
  "words": [
   {
    "en": "now",
    "ar": "دلوقتي",
    "pron": "ناو",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I am working now.",
     "a": "أنا بشتغل دلوقتي"
    },
    "pitch": ""
   },
   {
    "en": "every day",
    "ar": "كل يوم",
    "pron": "إڤري دي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I coach every day.",
     "a": "بدرّب كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "at the moment",
    "ar": "في اللحظة دي",
    "pron": "آت ذَ موومِنت",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "He is training at the moment.",
     "a": "هو بيتدرب في اللحظة دي"
    },
    "pitch": ""
   },
   {
    "en": "usually",
    "ar": "عادة",
    "pron": "يوجوالي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I usually arrive early.",
     "a": "عادة بوصل بدري"
    },
    "pitch": ""
   },
   {
    "en": "today",
    "ar": "النهاردة",
    "pron": "تودي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Today I am resting.",
     "a": "النهاردة برتاح"
    },
    "pitch": ""
   },
   {
    "en": "always",
    "ar": "دايمًا",
    "pron": "ألويز",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "I always plan.",
     "a": "دايمًا بخطّط"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "بسيط ولا مستمر؟",
   "body": "روتين/حقيقة → مضارع بسيط (I coach). لحظة حالية → مستمر (I am coaching).",
   "examples": [
    {
     "e": "I coach every day.",
     "a": "بدرّب كل يوم."
    },
    {
     "e": "I am coaching now.",
     "a": "بدرّب دلوقتي."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I am eating now.",
     "a": "باكل دلوقتي."
    },
    {
     "e": "I eat at eight every day.",
     "a": "باكل الساعة تمانية كل يوم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He is training at the moment.",
     "a": "هو بيتدرب في اللحظة دي."
    },
    {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "صلّح: I am coach every day. / I coaching now.",
    "model": "I coach every day. I am coaching now."
   },
   {
    "type": "say",
    "prompt": "قول جملة بسيطة وجملة مستمرة",
    "model": "I coach every day. I am coaching now."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «now»؟",
    "options": [
     "كل يوم",
     "دلوقتي",
     "في اللحظة دي",
     "عادة"
    ],
    "answer": 1,
    "why": "now = دلوقتي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كل يوم» — أنهي كلمة إنجليزية؟",
    "options": [
     "now",
     "at the moment",
     "every day",
     "usually"
    ],
    "answer": 2,
    "why": "كل يوم = every day"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "is",
     "at",
     "the",
     "moment.",
     "training"
    ],
    "answer": "He is training at the moment.",
    "ar": "هو بيتدرب في اللحظة دي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I am eating now.» — إيه اللي بيطلبه؟",
    "options": [
     "هو بيتدرب في اللحظة دي.",
     "بنتدرب مرتين في الأسبوع.",
     "باكل الساعة تمانية كل يوم.",
     "باكل دلوقتي."
    ],
    "answer": 3,
    "why": "الجملة معناها: باكل دلوقتي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «في اللحظة دي» — تقول إيه في الملعب؟",
    "options": [
     "at the moment",
     "now",
     "every day",
     "usually"
    ],
    "answer": 0,
    "why": "في اللحظة دي = at the moment"
   }
  ],
  "quiz": [
   {
    "q": "«بدرّب كل يوم» =؟",
    "options": [
     "I coach every day.",
     "I am coaching every day.",
     "I coaching every day."
    ],
    "answer": 0,
    "why": "الروتين بالبسيط."
   },
   {
    "q": "«بشتغل دلوقتي» =؟",
    "options": [
     "I am work now.",
     "I am working now.",
     "I work now."
    ],
    "answer": 1,
    "why": "المستمر: am + ing."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "now",
     "back": "دلوقتي"
    },
    {
     "front": "every day",
     "back": "كل يوم"
    },
    {
     "front": "at the moment",
     "back": "في اللحظة دي"
    },
    {
     "front": "usually",
     "back": "عادة"
    },
    {
     "front": "today",
     "back": "النهاردة"
    },
    {
     "front": "always",
     "back": "دايمًا"
    }
   ],
   "prev": [
    "U2-5-L06"
   ]
  },
  "simpler": {
   "intro": "قاعدة واحدة.",
   "bullets": [
    "كل يوم → بسيط · دلوقتي → مستمر"
   ],
   "examples": [
    {
     "e": "I am coaching now.",
     "a": "بدرّب دلوقتي."
    }
   ]
  },
  "altExamples": [
   {
    "e": "We train twice a week.",
    "a": "بنتدرب مرتين في الأسبوع."
   }
  ]
 },
 "U2-5-L08": {
  "id": "U2-5-L08",
  "titleEn": "Project: welcoming a new player",
  "goal": "تستقبل لاعب جديد بالإنجليزي من أول دقيقة لحد ما يبدأ التمرين.",
  "minutes": 25,
  "explain": [
   "الترحيب: Welcome! My name is… I am the coach here.",
   "التعريف بالفريق: This is your group. We train on Tuesday and Thursday.",
   "القواعد: Be on time. Bring water. Ask me anything.",
   "ده مشروع الوحدة — اتدرب عليه بصوت عالي."
  ],
  "words": [
   {
    "en": "welcome",
    "ar": "أهلاً",
    "pron": "ويلكَم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Welcome to the team.",
     "a": "أهلاً بيك في الفريق"
    },
    "pitch": ""
   },
   {
    "en": "group",
    "ar": "مجموعة",
    "pron": "جروب",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "This is your group.",
     "a": "دي مجموعتك."
    },
    "pitch": ""
   },
   {
    "en": "on time",
    "ar": "في الميعاد",
    "pron": "أون تايم",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Be on time.",
     "a": "خليك في الميعاد"
    },
    "pitch": ""
   },
   {
    "en": "bring",
    "ar": "يجيب",
    "pron": "برينج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Bring water.",
     "a": "هات مية"
    },
    "pitch": ""
   },
   {
    "en": "ask",
    "ar": "يسأل",
    "pron": "أسك",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Ask me anything.",
     "a": "اسألني أي حاجة"
    },
    "pitch": ""
   },
   {
    "en": "anything",
    "ar": "أي حاجة",
    "pron": "إنيثينج",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Anything you need.",
     "a": "أي حاجة تحتاجها"
    },
    "pitch": ""
   },
   {
    "en": "rule",
    "ar": "قاعدة",
    "pron": "رول",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Three rules.",
     "a": "تلات قواعد"
    },
    "pitch": ""
   },
   {
    "en": "team-mate",
    "ar": "زميل في الفريق",
    "pron": "تيم ميت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Meet your team-mates.",
     "a": "اتعرف على زمايلك"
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
     "e": "Welcome to our home.",
     "a": "أهلاً بيك في بيتنا."
    },
    {
     "e": "Ask me anything.",
     "a": "اسألني أي حاجة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Welcome to the team. This is your group.",
     "a": "أهلاً بيك في الفريق. دي مجموعتك."
    },
    {
     "e": "Be on time and bring water.",
     "a": "خليك في الميعاد وهات مية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب ترحيب بلاعب جديد في 5 جمل",
    "model": "Welcome to the team. My name is Mohamed. This is your group. We train on Tuesday and Thursday. Be on time and bring water."
   },
   {
    "type": "say",
    "prompt": "استقبل لاعب جديد بصوت عالي",
    "model": "Welcome! My name is Mohamed. I am the coach here. This is your group. Be on time, bring water, and ask me anything."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «welcome»؟",
    "options": [
     "مجموعة",
     "أهلاً",
     "في الميعاد",
     "يجيب"
    ],
    "answer": 1,
    "why": "welcome = أهلاً"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مجموعة» — أنهي كلمة إنجليزية؟",
    "options": [
     "welcome",
     "on time",
     "group",
     "bring"
    ],
    "answer": 2,
    "why": "مجموعة = group"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "to",
     "is",
     "the",
     "This",
     "your",
     "team.",
     "group.",
     "Welcome"
    ],
    "answer": "Welcome to the team. This is your group.",
    "ar": "أهلاً بيك في الفريق. دي مجموعتك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Welcome to our home.» — إيه اللي بيطلبه؟",
    "options": [
     "أهلاً بيك في الفريق. دي مجموعتك.",
     "خليك في الميعاد وهات مية.",
     "اسألني أي حاجة.",
     "أهلاً بيك في بيتنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: أهلاً بيك في بيتنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «في الميعاد» — تقول إيه في الملعب؟",
    "options": [
     "on time",
     "welcome",
     "group",
     "bring"
    ],
    "answer": 0,
    "why": "في الميعاد = on time"
   }
  ],
  "quiz": [
   {
    "q": "أول جملة لاستقبال لاعب؟",
    "options": [
     "Where is the ball?",
     "Run!",
     "Welcome to the team."
    ],
    "answer": 2,
    "why": "الترحيب الأول."
   },
   {
    "q": "on time معناها؟",
    "options": [
     "في الميعاد",
     "متأخر",
     "بدري"
    ],
    "answer": 0,
    "why": "on time = في الميعاد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "welcome",
     "back": "أهلاً"
    },
    {
     "front": "group",
     "back": "مجموعة"
    },
    {
     "front": "on time",
     "back": "في الميعاد"
    },
    {
     "front": "bring",
     "back": "يجيب"
    },
    {
     "front": "ask",
     "back": "يسأل"
    },
    {
     "front": "anything",
     "back": "أي حاجة"
    },
    {
     "front": "rule",
     "back": "قاعدة"
    },
    {
     "front": "team-mate",
     "back": "زميل في الفريق"
    }
   ],
   "prev": [
    "U2-5-L07"
   ]
  },
  "simpler": {
   "intro": "3 جمل ترحيب.",
   "bullets": [
    "Welcome. · My name is… · This is your group."
   ],
   "examples": [
    {
     "e": "Welcome to the team.",
     "a": "أهلاً بيك في الفريق."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Ask me anything.",
    "a": "اسألني أي حاجة."
   }
  ]
 },
 "U2-5-L09": {
  "id": "U2-5-L09",
  "titleEn": "A1.2 mid-test",
  "goal": "اختبار نصفي A1.2 على الروتين والمهارات والتجهيز والصحة.",
  "minutes": 25,
  "explain": [
   "الاختبار بيجمع كل حاجة من A1.2: الحاضر البسيط، الأسئلة، المهارات، الإصابات، الحياة اليومية.",
   "لو عدّيت، إنت جاهز لمرحلة A2 (ماضي الحصة والمراكز والتخطيط)."
  ],
  "words": [
   {
    "en": "exam",
    "ar": "امتحان",
    "pron": "إجزام",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is an exam.",
     "a": "ده امتحان."
    },
    "pitch": ""
   },
   {
    "en": "pass",
    "ar": "ينجح",
    "pron": "پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Pass the ball.",
     "a": "مرّر الكورة."
    },
    "pitch": ""
   },
   {
    "en": "result",
    "ar": "نتيجة",
    "pron": "ريزَلت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a result.",
     "a": "دي نتيجة."
    },
    "pitch": ""
   },
   {
    "en": "skill",
    "ar": "مهارة",
    "pron": "سكيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is skill.",
     "a": "دي مهارة."
    },
    "pitch": ""
   },
   {
    "en": "level",
    "ar": "مستوى",
    "pron": "ليفل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is a level.",
     "a": "ده مستوى."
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
     "e": "The team is ready.",
     "a": "الفريق جاهز."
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
     "e": "The result is good.",
     "a": "النتيجة كويسة."
    },
    {
     "e": "I am ready.",
     "a": "أنا جاهز."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We train twice a week.",
     "a": "بنتدرب مرتين في الأسبوع."
    },
    {
     "e": "He has an ankle sprain.",
     "a": "عنده التواء في الكاحل."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل: روتين + مهارة + إصابة",
    "model": "I coach every day. We train twice a week. Pass with your inside foot. He has an ankle sprain. He needs rest."
   },
   {
    "type": "say",
    "prompt": "اتكلم 60 ثانية عن شغلك",
    "model": "I am a coach. I work with young players. We train twice a week. Today we work on passing."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «exam»؟",
    "options": [
     "ينجح",
     "امتحان",
     "نتيجة",
     "مهارة"
    ],
    "answer": 1,
    "why": "exam = امتحان"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ينجح» — أنهي كلمة إنجليزية؟",
    "options": [
     "exam",
     "result",
     "pass",
     "skill"
    ],
    "answer": 2,
    "why": "ينجح = pass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "We",
     "train",
     "twice",
     "week."
    ],
    "answer": "We train twice a week.",
    "ar": "بنتدرب مرتين في الأسبوع."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The result is good.» — إيه اللي بيطلبه؟",
    "options": [
     "بنتدرب مرتين في الأسبوع.",
     "عنده التواء في الكاحل.",
     "أنا جاهز.",
     "النتيجة كويسة."
    ],
    "answer": 3,
    "why": "الجملة معناها: النتيجة كويسة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «نتيجة» — تقول إيه في الملعب؟",
    "options": [
     "result",
     "exam",
     "pass",
     "skill"
    ],
    "answer": 0,
    "why": "نتيجة = result"
   }
  ],
  "quiz": [
   {
    "q": "«بنتدرب مرتين في الأسبوع» =؟",
    "options": [
     "We trains twice a week.",
     "We train twice a week.",
     "We training twice a week."
    ],
    "answer": 1,
    "why": "we + فعل مجرد."
   },
   {
    "q": "«سدد من أول لمسة» =؟",
    "options": [
     "Shoot one time.",
     "Shoot first touch.",
     "Shoot first time."
    ],
    "answer": 2,
    "why": "first time."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "exam",
     "back": "امتحان"
    },
    {
     "front": "pass",
     "back": "ينجح"
    },
    {
     "front": "result",
     "back": "نتيجة"
    },
    {
     "front": "skill",
     "back": "مهارة"
    },
    {
     "front": "level",
     "back": "مستوى"
    },
    {
     "front": "ready",
     "back": "جاهز"
    }
   ],
   "prev": [
    "U2-5-L08"
   ]
  },
  "simpler": {
   "intro": "راجع 4 جمل.",
   "bullets": [
    "I coach every day. · Pass inside. · He is injured. · We train twice a week."
   ],
   "examples": [
    {
     "e": "I coach every day.",
     "a": "بدرّب كل يوم."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I am ready.",
    "a": "أنا جاهز."
   }
  ]
 },
 "U2-5-L10": {
  "id": "U2-5-L10",
  "titleEn": "Next week plan",
  "goal": "تخطط أسبوعك الجاي وتحدد هدفك القادم.",
  "minutes": 20,
  "explain": [
   "الخطة: 3 دروس من A2 + مراجعة يومية + استخدام حقيقي في الملعب.",
   "الهدف القادم: مرحلة A2 — ماضي الحصة والمراكز والتخطيط.",
   "اكتب الخطة في ملاحظات التليفون وارجعلها كل يوم."
  ],
  "words": [
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Next week, three lessons.",
     "a": "الأسبوع الجاي، تلات دروس"
    },
    "pitch": ""
   },
   {
    "en": "goal",
    "ar": "هدف",
    "pron": "جول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My goal is A2.",
     "a": "هدفي A2"
    },
    "pitch": ""
   },
   {
    "en": "daily",
    "ar": "يومي",
    "pron": "ديلي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Daily review.",
     "a": "مراجعة يومية"
    },
    "pitch": ""
   },
   {
    "en": "review",
    "ar": "مراجعة",
    "pron": "رِڤيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Review the mistakes.",
     "a": "راجع الأخطاء"
    },
    "pitch": ""
   },
   {
    "en": "use",
    "ar": "يستخدم",
    "pron": "يوز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use it in training.",
     "a": "استخدمها في التدريب"
    },
    "pitch": ""
   },
   {
    "en": "progress",
    "ar": "تقدم",
    "pron": "پروجريس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good progress.",
     "a": "تقدم كويس"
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
     "e": "Next week I start A2.",
     "a": "الأسبوع الجاي أبدأ A2."
    },
    {
     "e": "Daily review.",
     "a": "مراجعة يومية."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Use English in training every day.",
     "a": "استخدم الإنجليزي في التدريب كل يوم."
    },
    {
     "e": "Review the session after training.",
     "a": "راجع الحصة بعد التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة أسبوعك الجاي",
    "model": "Next week I do three lessons from A2. I review every day for ten minutes. I use English in training. My goal is to finish A2."
   },
   {
    "type": "say",
    "prompt": "قول خطتك بصوت عالي",
    "model": "Next week, three lessons and daily review. I use English in training. My goal is A2."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «next week»؟",
    "options": [
     "هدف",
     "الأسبوع الجاي",
     "يومي",
     "مراجعة"
    ],
    "answer": 1,
    "why": "next week = الأسبوع الجاي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هدف» — أنهي كلمة إنجليزية؟",
    "options": [
     "next week",
     "daily",
     "goal",
     "review"
    ],
    "answer": 2,
    "why": "هدف = goal"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "in",
     "Use",
     "day.",
     "every",
     "English",
     "training"
    ],
    "answer": "Use English in training every day.",
    "ar": "استخدم الإنجليزي في التدريب كل يوم."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Next week I start A2.» — إيه اللي بيطلبه؟",
    "options": [
     "استخدم الإنجليزي في التدريب كل يوم.",
     "راجع الحصة بعد التدريب.",
     "مراجعة يومية.",
     "الأسبوع الجاي أبدأ A2."
    ],
    "answer": 3,
    "why": "الجملة معناها: الأسبوع الجاي أبدأ A2."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يومي» — تقول إيه في الملعب؟",
    "options": [
     "daily",
     "next week",
     "goal",
     "review"
    ],
    "answer": 0,
    "why": "يومي = daily"
   }
  ],
  "quiz": [
   {
    "q": "أفضل طريقة لتثبيت الإنجليزي؟",
    "options": [
     "استخدامه في الملعب كل يوم",
     "المراجعة قبل الاختبار بس",
     "قراءة القاموس"
    ],
    "answer": 0,
    "why": "الاستخدام الحقيقي هو اللي بيثبّت."
   },
   {
    "q": "goal معناها؟",
    "options": [
     "مراجعة",
     "هدف",
     "خطة"
    ],
    "answer": 1,
    "why": "goal = هدف."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "next week",
     "back": "الأسبوع الجاي"
    },
    {
     "front": "goal",
     "back": "هدف"
    },
    {
     "front": "daily",
     "back": "يومي"
    },
    {
     "front": "review",
     "back": "مراجعة"
    },
    {
     "front": "use",
     "back": "يستخدم"
    },
    {
     "front": "progress",
     "back": "تقدم"
    }
   ],
   "prev": [
    "U2-5-L09"
   ]
  },
  "simpler": {
   "intro": "خطة في جملة.",
   "bullets": [
    "3 دروس + مراجعة يومية + استخدام في الملعب"
   ],
   "examples": [
    {
     "e": "My goal is A2.",
     "a": "هدفي A2."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Use it in training.",
    "a": "استخدمها في التدريب."
   }
  ]
 }
});
