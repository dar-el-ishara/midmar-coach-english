/* دروس a1 — 100 درسًا مكتوبًا */
window.LESSONS = Object.assign(window.LESSONS || {}, {
 "U1-1-L01": {
  "id": "U1-1-L01",
  "titleEn": "Verb be: identity and job",
  "goal": "تستخدم <bdi dir=\"ltr\">am / is / are</bdi> صح في التعريف بنفسك وبزمايلك.",
  "minutes": 22,
  "explain": [
   "الفعل <bdi dir=\"ltr\">be</bdi> بيتغيّر مع الفاعل: <bdi dir=\"ltr\">I am</bdi> · <bdi dir=\"ltr\">you are</bdi> · <bdi dir=\"ltr\">he/she/it is</bdi> · <bdi dir=\"ltr\">we/they are.</bdi>",
   "قبل الوظيفة بتحتاج <bdi dir=\"ltr\">a: I am a coach.</bdi> وقبل الصفة مش بتحتاج: <bdi dir=\"ltr\">I am ready.</bdi>",
   "أهم 3 جمل في شغلك: <bdi dir=\"ltr\">I am a coach. He is my assistant. They are the players.</bdi>"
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
   "title": "<bdi dir=\"ltr\">am / is / are</bdi>",
   "body": "<bdi dir=\"ltr\">I am</bdi> · <bdi dir=\"ltr\">you/we/they are</bdi> · <bdi dir=\"ltr\">he/she/it is.</bdi> ومع الوظيفة بنحط <bdi dir=\"ltr\">a: I am a coach.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«I am»</bdi>؟",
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
     "<bdi dir=\"ltr\">I am</bdi>",
     "<bdi dir=\"ltr\">he is</bdi>",
     "<bdi dir=\"ltr\">you are</bdi>",
     "<bdi dir=\"ltr\">she is</bdi>"
    ],
    "answer": 2,
    "why": "إنت/أنتم = you are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "captain.",
     "the",
     "is",
     "He"
    ],
    "answer": "He is the captain.",
    "ar": "هو الكابتن.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«She is my sister.»</bdi> — إيه معناها؟",
    "options": [
     "هم جاهزين.",
     "أنا من مصر.",
     "إنت الكابتن.",
     "دي أختي."
    ],
    "answer": 3,
    "why": "الجملة معناها: دي أختي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «هو» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">He is the goalkeeper.</bdi>",
     "<bdi dir=\"ltr\">I am the head coach.</bdi>",
     "<bdi dir=\"ltr\">You are the captain.</bdi>",
     "<bdi dir=\"ltr\">She is the team manager.</bdi>"
    ],
    "answer": 0,
    "why": "هو = he is · He is the goalkeeper."
   }
  ],
  "quiz": [
   {
    "q": "«هو مدرب» =؟",
    "options": [
     "<bdi dir=\"ltr\">He is a coach.</bdi>",
     "<bdi dir=\"ltr\">He are a coach.</bdi>",
     "<bdi dir=\"ltr\">He am a coach.</bdi>"
    ],
    "answer": 0,
    "why": "he + is."
   },
   {
    "q": "«إحنا جاهزين» =؟",
    "options": [
     "<bdi dir=\"ltr\">We am ready.</bdi>",
     "<bdi dir=\"ltr\">We are ready.</bdi>",
     "<bdi dir=\"ltr\">We is ready.</bdi>"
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
   "intro": "3 صيغ بس: <bdi dir=\"ltr\">I am</bdi> · <bdi dir=\"ltr\">he is</bdi> · <bdi dir=\"ltr\">they are.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">I am a coach.</bdi>",
    "<bdi dir=\"ltr\">He is a coach.</bdi>",
    "<bdi dir=\"ltr\">They are coaches.</bdi>"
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
  "goal": "تفرّق بين <bdi dir=\"ltr\">this is (</bdi>واحد) و <bdi dir=\"ltr\">these are (</bdi>أكتر من واحد).",
  "minutes": 22,
  "explain": [
   "<bdi dir=\"ltr\">this is</bdi> للواحد القريب: <bdi dir=\"ltr\">This is a cone.</bdi> و <bdi dir=\"ltr\">these are</bdi> للجمع: <bdi dir=\"ltr\">These are cones.</bdi>",
   "دي أول قاعدة بتفرّق بين المفرد والجمع في الكلام.",
   "في الملعب هتقولها وإنت بتشاور: <bdi dir=\"ltr\">This is the box. These are the bibs.</bdi>"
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
   "title": "<bdi dir=\"ltr\">this / these</bdi>",
   "body": "<bdi dir=\"ltr\">this is +</bdi> واحد · <bdi dir=\"ltr\">these are +</bdi> جمع. ولاحظ: <bdi dir=\"ltr\">a ball (</bdi>واحد) / <bdi dir=\"ltr\">balls (</bdi>جمع).",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«this is»</bdi>؟",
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
     "<bdi dir=\"ltr\">this is</bdi>",
     "<bdi dir=\"ltr\">object</bdi>",
     "<bdi dir=\"ltr\">these are</bdi>",
     "<bdi dir=\"ltr\">new</bdi>"
    ],
    "answer": 2,
    "why": "دول = these are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "box.",
     "the",
     "is",
     "This"
    ],
    "answer": "This is the box.",
    "ar": "دي منطقة الجزاء.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«This is a bib.»</bdi> — إيه معناها؟",
    "options": [
     "دول الفستات.",
     "دي شنطتي.",
     "دول جزماني.",
     "ده فيست."
    ],
    "answer": 3,
    "why": "الجملة معناها: ده فيست."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أداة/شيء» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">These objects are for the drill.</bdi>",
     "<bdi dir=\"ltr\">This is the penalty box.</bdi>",
     "<bdi dir=\"ltr\">These are the new bibs.</bdi>",
     "<bdi dir=\"ltr\">These are new cones.</bdi>"
    ],
    "answer": 0,
    "why": "أداة/شيء = object · These objects are for the drill."
   }
  ],
  "quiz": [
   {
    "q": "«دول مخاريط» =؟",
    "options": [
     "<bdi dir=\"ltr\">This is cones.</bdi>",
     "<bdi dir=\"ltr\">These is cones.</bdi>",
     "<bdi dir=\"ltr\">These are cones.</bdi>"
    ],
    "answer": 2,
    "why": "الجمع + these are."
   },
   {
    "q": "«دي كورة» =؟",
    "options": [
     "<bdi dir=\"ltr\">This is a ball.</bdi>",
     "<bdi dir=\"ltr\">These are a ball.</bdi>",
     "<bdi dir=\"ltr\">This are ball.</bdi>"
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
   "intro": "واحد = <bdi dir=\"ltr\">this is</bdi> · جمع = <bdi dir=\"ltr\">these are.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">This is a ball.</bdi>",
    "<bdi dir=\"ltr\">These are balls.</bdi>"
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
  "goal": "تستخدم <bdi dir=\"ltr\">my / your / his / her / our / their</bdi> مع الفريق.",
  "minutes": 20,
  "explain": [
   "كل ضمير له صفة ملكية: <bdi dir=\"ltr\">I</bdi> → <bdi dir=\"ltr\">my</bdi> · <bdi dir=\"ltr\">you</bdi> → <bdi dir=\"ltr\">your</bdi> · <bdi dir=\"ltr\">he</bdi> → <bdi dir=\"ltr\">his</bdi> · <bdi dir=\"ltr\">she</bdi> → <bdi dir=\"ltr\">her</bdi> · <bdi dir=\"ltr\">we</bdi> → <bdi dir=\"ltr\">our</bdi> · <bdi dir=\"ltr\">they</bdi> → <bdi dir=\"ltr\">their.</bdi>",
   "الصفة بتيجي قبل الاسم: <bdi dir=\"ltr\">my team</bdi>، مش <bdi dir=\"ltr\">team my.</bdi>",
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
   "body": "<bdi dir=\"ltr\">my team</bdi> · <bdi dir=\"ltr\">your ball</bdi> · <bdi dir=\"ltr\">his position</bdi> · <bdi dir=\"ltr\">our plan.</bdi> الصفة مش بتاخد <bdi dir=\"ltr\">s</bdi> ولا <bdi dir=\"ltr\">a.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«my»</bdi>؟",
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
     "<bdi dir=\"ltr\">my</bdi>",
     "<bdi dir=\"ltr\">his</bdi>",
     "<bdi dir=\"ltr\">your</bdi>",
     "<bdi dir=\"ltr\">her</bdi>"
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
    "ar": "فريقي جاهز.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«our session»</bdi> — إيه معناها؟",
    "options": [
     "مركزه في الوسط.",
     "ده تليفوني.",
     "عربيتها جديدة.",
     "حصتنا"
    ],
    "answer": 3,
    "why": "الجملة معناها: حصتنا"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بتاعه» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">His first touch is good.</bdi>",
     "<bdi dir=\"ltr\">My team is ready.</bdi>",
     "<bdi dir=\"ltr\">Your position is here.</bdi>",
     "<bdi dir=\"ltr\">Her position is midfield.</bdi>"
    ],
    "answer": 0,
    "why": "بتاعه = his · His first touch is good."
   }
  ],
  "quiz": [
   {
    "q": "«لاعيبتي» =؟",
    "options": [
     "<bdi dir=\"ltr\">me players</bdi>",
     "<bdi dir=\"ltr\">my players</bdi>",
     "<bdi dir=\"ltr\">players my</bdi>"
    ],
    "answer": 1,
    "why": "الصفة قبل الاسم."
   },
   {
    "q": "<bdi dir=\"ltr\">she</bdi> → ؟",
    "options": [
     "<bdi dir=\"ltr\">his</bdi>",
     "<bdi dir=\"ltr\">their</bdi>",
     "<bdi dir=\"ltr\">her</bdi>"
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
   "intro": "3 صفات: <bdi dir=\"ltr\">my</bdi> · <bdi dir=\"ltr\">your</bdi> · <bdi dir=\"ltr\">his.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">my team</bdi> فريقي",
    "<bdi dir=\"ltr\">your ball</bdi> كورتك",
    "<bdi dir=\"ltr\">his name</bdi> اسمه"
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
   "في الإنجليزي الصفة قبل الاسم: <bdi dir=\"ltr\">a fast player</bdi> · <bdi dir=\"ltr\">a tall goalkeeper</bdi> · <bdi dir=\"ltr\">a new ball.</bdi>",
   "الصفة مش بتاخد <bdi dir=\"ltr\">s</bdi> ولا بتتغير مع الجمع: <bdi dir=\"ltr\">fast players.</bdi>",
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
   "body": "الصفة قبل الاسم ومش بتاخد <bdi dir=\"ltr\">s: a fast player / fast players.</bdi> والوصف بـ <bdi dir=\"ltr\">be: He is fast.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«fast»</bdi>؟",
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
     "<bdi dir=\"ltr\">fast</bdi>",
     "<bdi dir=\"ltr\">tall</bdi>",
     "<bdi dir=\"ltr\">strong</bdi>",
     "<bdi dir=\"ltr\">short</bdi>"
    ],
    "answer": 2,
    "why": "قوي = strong"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "fast",
     "winger",
     "a"
    ],
    "answer": "a fast winger",
    "ar": "جناح سريع",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«a big house»</bdi> — إيه معناها؟",
    "options": [
     "حارس طويل",
     "فيلم قصير",
     "لفة سريعة",
     "بيت كبير"
    ],
    "answer": 3,
    "why": "الجملة معناها: بيت كبير"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «طويل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">a tall goalkeeper</bdi>",
     "<bdi dir=\"ltr\">a fast winger</bdi>",
     "<bdi dir=\"ltr\">a strong defender</bdi>",
     "<bdi dir=\"ltr\">a short pass</bdi>"
    ],
    "answer": 0,
    "why": "طويل = tall · a tall goalkeeper"
   }
  ],
  "quiz": [
   {
    "q": "الصح: «جناح سريع» =؟",
    "options": [
     "<bdi dir=\"ltr\">a fast winger</bdi>",
     "<bdi dir=\"ltr\">a winger fast</bdi>",
     "<bdi dir=\"ltr\">fast a winger</bdi>"
    ],
    "answer": 0,
    "why": "الصفة قبل الاسم."
   },
   {
    "q": "«لاعبين صغيرين» =؟",
    "options": [
     "<bdi dir=\"ltr\">players youngs</bdi>",
     "<bdi dir=\"ltr\">young players</bdi>",
     "<bdi dir=\"ltr\">youngs players</bdi>"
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
    "<bdi dir=\"ltr\">a fast player</bdi>",
    "<bdi dir=\"ltr\">a tall goalkeeper</bdi>"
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
  "goal": "تقول فيه إيه في الملعب: <bdi dir=\"ltr\">there is / there are.</bdi>",
  "minutes": 20,
  "explain": [
   "<bdi dir=\"ltr\">there is</bdi> للواحد: <bdi dir=\"ltr\">There is a ball.</bdi> و <bdi dir=\"ltr\">there are</bdi> للجمع: <bdi dir=\"ltr\">There are ten cones.</bdi>",
   "دي الصيغة اللي بتستخدمها في وصف الملعب أو تنظيم التمرين.",
   "السؤال: <bdi dir=\"ltr\">Is there a ball? / Are there cones?</bdi>"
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
   "title": "<bdi dir=\"ltr\">there is / there are</bdi>",
   "body": "<bdi dir=\"ltr\">there is +</bdi> واحد · <bdi dir=\"ltr\">there are +</bdi> جمع. السؤال: <bdi dir=\"ltr\">Is there…? / Are there…?</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«there is»</bdi>؟",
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
     "<bdi dir=\"ltr\">there is</bdi>",
     "<bdi dir=\"ltr\">empty</bdi>",
     "<bdi dir=\"ltr\">there are</bdi>",
     "<bdi dir=\"ltr\">full</bdi>"
    ],
    "answer": 2,
    "why": "فيه (جمع) = there are"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "cones.",
     "are",
     "ten",
     "There"
    ],
    "answer": "There are ten cones.",
    "ar": "فيه عشر مخاريط.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Is there a ball?»</bdi> — إيه معناها؟",
    "options": [
     "فيه محل قريب من بيتي.",
     "فيه أتوبيسين.",
     "مفيش مخاريط.",
     "فيه كورة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: فيه كورة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «فاضي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The pitch is empty.</bdi>",
     "<bdi dir=\"ltr\">There is a goal at the end.</bdi>",
     "<bdi dir=\"ltr\">There are two teams.</bdi>",
     "<bdi dir=\"ltr\">The session is full.</bdi>"
    ],
    "answer": 0,
    "why": "فاضي = empty · The pitch is empty."
   }
  ],
  "quiz": [
   {
    "q": "«فيه عشر مخاريط» =؟",
    "options": [
     "<bdi dir=\"ltr\">There is ten cones.</bdi>",
     "<bdi dir=\"ltr\">There ten cones.</bdi>",
     "<bdi dir=\"ltr\">There are ten cones.</bdi>"
    ],
    "answer": 2,
    "why": "الجمع + there are."
   },
   {
    "q": "السؤال الصح:",
    "options": [
     "<bdi dir=\"ltr\">Is there a ball?</bdi>",
     "<bdi dir=\"ltr\">There is a ball?</bdi>",
     "<bdi dir=\"ltr\">Is a ball there?</bdi>"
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
   "intro": "واحد = <bdi dir=\"ltr\">there is</bdi> · جمع = <bdi dir=\"ltr\">there are.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">There is a ball.</bdi>",
    "<bdi dir=\"ltr\">There are cones.</bdi>"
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
   "في الملعب هتقول: <bdi dir=\"ltr\">knee, ankle, thigh, hamstring, shoulder, head.</bdi>",
   "أجزاء الجسم أساس أي كلام عن إصابة أو إحماء.",
   "الجمع شاذ في بعضها: <bdi dir=\"ltr\">foot</bdi> → <bdi dir=\"ltr\">feet</bdi>، و <bdi dir=\"ltr\">calf</bdi> → <bdi dir=\"ltr\">calves.</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«head»</bdi>؟",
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
     "<bdi dir=\"ltr\">head</bdi>",
     "<bdi dir=\"ltr\">knee</bdi>",
     "<bdi dir=\"ltr\">shoulder</bdi>",
     "<bdi dir=\"ltr\">ankle</bdi>"
    ],
    "answer": 2,
    "why": "كتف = shoulder"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "with",
     "foot.",
     "your",
     "Pass",
     "left"
    ],
    "answer": "Pass with your left foot.",
    "ar": "مرّر بقدمك الشمال.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Bend your knees.»</bdi> — إيه معناها؟",
    "options": [
     "راسي بيوجعني.",
     "قدمي باردة.",
     "العضلة الخلفية مشدودة.",
     "اثني ركبك."
    ],
    "answer": 3,
    "why": "الجملة معناها: اثني ركبك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ركبة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Bend your knees.</bdi>",
     "<bdi dir=\"ltr\">Head up when you run.</bdi>",
     "<bdi dir=\"ltr\">Shoulder check before the duel.</bdi>",
     "<bdi dir=\"ltr\">Strong ankles, quick feet.</bdi>"
    ],
    "answer": 0,
    "why": "ركبة = knee · Bend your knees."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">knee</bdi> معناها؟",
    "options": [
     "كتف",
     "ركبة",
     "كاحل"
    ],
    "answer": 1,
    "why": "knee = ركبة."
   },
   {
    "q": "«قدمي» بالجمع <bdi dir=\"ltr\">foot</bdi> → ؟",
    "options": [
     "<bdi dir=\"ltr\">foots</bdi>",
     "<bdi dir=\"ltr\">footes</bdi>",
     "<bdi dir=\"ltr\">feet</bdi>"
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
   "intro": "3 أجزاء: <bdi dir=\"ltr\">head, knee, foot.</bdi>",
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
   "السؤال: <bdi dir=\"ltr\">Where does it hurt?</bdi> والإجابة: <bdi dir=\"ltr\">My knee hurts. / My ankle hurts.</bdi>",
   "لما تلاقي لاعب واقف بيمسك رجله، ده أول سؤال تسأله.",
   "الفرق: <bdi dir=\"ltr\">hurt</bdi> = بيوجع، <bdi dir=\"ltr\">pain</bdi> = وجع (اسم)، <bdi dir=\"ltr\">sore</bdi> = متوجع."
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
   "title": "<bdi dir=\"ltr\">My … hurts</bdi>",
   "body": "الجزء + <bdi dir=\"ltr\">hurts: My knee hurts.</bdi> وللسؤال: <bdi dir=\"ltr\">Does it hurt? / Where does it hurt?</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«hurt»</bdi>؟",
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
     "<bdi dir=\"ltr\">hurt</bdi>",
     "<bdi dir=\"ltr\">sore</bdi>",
     "<bdi dir=\"ltr\">pain</bdi>",
     "<bdi dir=\"ltr\">better</bdi>"
    ],
    "answer": 2,
    "why": "وجع = pain"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "hurt?",
     "it",
     "does",
     "Where"
    ],
    "answer": "Where does it hurt?",
    "ar": "فين بيوجعك؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«My head hurts.»</bdi> — إيه معناها؟",
    "options": [
     "روح لأخصائي التأهيل.",
     "أنا أحسن النهاردة.",
     "بقى أوحش النهاردة.",
     "راسي بيوجعني."
    ],
    "answer": 3,
    "why": "الجملة معناها: راسي بيوجعني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «متوجع/ملتهب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Sore ankle, no training today.</bdi>",
     "<bdi dir=\"ltr\">Does it hurt when you run?</bdi>",
     "<bdi dir=\"ltr\">Any pain in the hamstring?</bdi>",
     "<bdi dir=\"ltr\">Is it better today?</bdi>"
    ],
    "answer": 0,
    "why": "متوجع/ملتهب = sore · Sore ankle, no training today."
   }
  ],
  "quiz": [
   {
    "q": "«ركبتي بتوجعني» =؟",
    "options": [
     "<bdi dir=\"ltr\">My knee hurts.</bdi>",
     "<bdi dir=\"ltr\">My knee hurt.</bdi>",
     "<bdi dir=\"ltr\">Knee my hurts.</bdi>"
    ],
    "answer": 0,
    "why": "الجزء + hurts."
   },
   {
    "q": "<bdi dir=\"ltr\">physio</bdi> معناها؟",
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">My knee hurts.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">My +</bdi> الجزء + <bdi dir=\"ltr\">hurts</bdi>"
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
   "في المحل تحتاج 3 جمل: <bdi dir=\"ltr\">How much is this? / This one, please. / Thank you.</bdi>",
   "لما تسأل عن حاجة بعيدة: <bdi dir=\"ltr\">How much is that?</bdi>",
   "الأرقام اللي اتعلمتها في <bdi dir=\"ltr\">S0</bdi> هي اللي هتستخدمها هنا."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«how much»</bdi>؟",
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
     "<bdi dir=\"ltr\">how much</bdi>",
     "<bdi dir=\"ltr\">that one</bdi>",
     "<bdi dir=\"ltr\">this one</bdi>",
     "<bdi dir=\"ltr\">expensive</bdi>"
    ],
    "answer": 2,
    "why": "ده/دي = this one"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "How",
     "ball?",
     "much",
     "is"
    ],
    "answer": "How much is the ball?",
    "ar": "الكورة بكام؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«This one is cheap.»</bdi> — إيه معناها؟",
    "options": [
     "ده بكام؟",
     "ده لو سمحت. شكرًا.",
     "ده هناك غالي.",
     "ده رخيص."
    ],
    "answer": 3,
    "why": "الجملة معناها: ده رخيص."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ده هناك» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">That one is cheap.</bdi>",
     "<bdi dir=\"ltr\">How much is this?</bdi>",
     "<bdi dir=\"ltr\">This one, please.</bdi>",
     "<bdi dir=\"ltr\">It is expensive.</bdi>"
    ],
    "answer": 0,
    "why": "ده هناك = that one · That one is cheap."
   }
  ],
  "quiz": [
   {
    "q": "«بكام؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">How many?</bdi>",
     "<bdi dir=\"ltr\">Where?</bdi>",
     "<bdi dir=\"ltr\">How much?</bdi>"
    ],
    "answer": 2,
    "why": "السعر بـ how much."
   },
   {
    "q": "<bdi dir=\"ltr\">cheap</bdi> معناها؟",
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
   "intro": "جملتين: <bdi dir=\"ltr\">How much? / This one.</bdi>",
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
   "الوصف بيبدأ بالاسم والمركز، وبعدها الصفات: <bdi dir=\"ltr\">fast, strong, good first touch.</bdi>",
   "ركز على: المركز <bdi dir=\"ltr\">(position)</bdi>، القوة <bdi dir=\"ltr\">(strength)</bdi>، ونقطة التحسين <bdi dir=\"ltr\">(needs work).</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«describe»</bdi>؟",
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
     "<bdi dir=\"ltr\">describe</bdi>",
     "<bdi dir=\"ltr\">needs work</bdi>",
     "<bdi dir=\"ltr\">good</bdi>",
     "<bdi dir=\"ltr\">very</bdi>"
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
     "and",
     "fast",
     "is",
     "strong."
    ],
    "answer": "He is fast and strong.",
    "ar": "هو سريع وقوي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He is fast.»</bdi> — إيه معناها؟",
    "options": [
     "قدمه الشمال محتاجة شغل.",
     "هو كويس جدًا.",
     "ده محتاج شغل.",
     "هو سريع."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو سريع."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «محتاج شغل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">His left foot needs work.</bdi>",
     "<bdi dir=\"ltr\">Describe the player.</bdi>",
     "<bdi dir=\"ltr\">He is good.</bdi>",
     "<bdi dir=\"ltr\">He is very fast.</bdi>"
    ],
    "answer": 0,
    "why": "محتاج شغل = needs work · His left foot needs work."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">needs work</bdi> معناها؟",
    "options": [
     "تمام",
     "محتاج شغل",
     "شغال"
    ],
    "answer": 1,
    "why": "needs work = محتاج تحسين."
   },
   {
    "q": "<bdi dir=\"ltr\">weak</bdi> معناها؟",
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
   "intro": "3 صفات: <bdi dir=\"ltr\">fast, strong, good.</bdi>",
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
  "goal": "مراجعة أول وحدة <bdi dir=\"ltr\">A1.1</bdi> واختبار قصير على <bdi dir=\"ltr\">be</bdi> والملكية والوصف.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت: <bdi dir=\"ltr\">am/is/are</bdi>، <bdi dir=\"ltr\">this/these</bdi>، الملكية، الصفة قبل الاسم، <bdi dir=\"ltr\">there is/are</bdi>، أجزاء الجسم، الألم، المحل، والوصف.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«review»</bdi>؟",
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
     "<bdi dir=\"ltr\">review</bdi>",
     "<bdi dir=\"ltr\">question</bdi>",
     "<bdi dir=\"ltr\">test</bdi>",
     "<bdi dir=\"ltr\">answer</bdi>"
    ],
    "answer": 2,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "ball.",
     "This",
     "my"
    ],
    "answer": "This is my ball.",
    "ar": "دي كورتي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Good question.»</bdi> — إيه معناها؟",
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
    "q": "إنت في التمرين وعايز تستخدم «سؤال» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">This is question.</bdi>",
     "<bdi dir=\"ltr\">This is review.</bdi>",
     "<bdi dir=\"ltr\">This is test.</bdi>",
     "<bdi dir=\"ltr\">This is answer.</bdi>"
    ],
    "answer": 0,
    "why": "سؤال = question · This is question."
   }
  ],
  "quiz": [
   {
    "q": "«فيه عشر مخاريط» =؟",
    "options": [
     "<bdi dir=\"ltr\">There are ten cones.</bdi>",
     "<bdi dir=\"ltr\">There is ten cones.</bdi>",
     "<bdi dir=\"ltr\">Ten cones there.</bdi>"
    ],
    "answer": 0,
    "why": "الجمع + there are."
   },
   {
    "q": "الصح: «جناح سريع»",
    "options": [
     "<bdi dir=\"ltr\">fast winger a</bdi>",
     "<bdi dir=\"ltr\">a fast winger</bdi>",
     "<bdi dir=\"ltr\">a winger fast</bdi>"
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
    "<bdi dir=\"ltr\">I am a coach.</bdi>",
    "<bdi dir=\"ltr\">He is my assistant.</bdi>",
    "<bdi dir=\"ltr\">There are ten cones.</bdi>",
    "<bdi dir=\"ltr\">My team is ready.</bdi>",
    "<bdi dir=\"ltr\">My knee hurts.</bdi>"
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
  "goal": "تضيف <bdi dir=\"ltr\">30</bdi> أمر جديد لأوامر الملعب اللي عندك.",
  "minutes": 28,
  "explain": [
   "دي أوامر المستوى التاني: <bdi dir=\"ltr\">close down, drop back, hold the line, switch play, overlap.</bdi>",
   "كل أمر بيوصف حركة جماعية مش فردية — دي لغة التكتيك الأولى.",
   "استخدمها في التمرين: <bdi dir=\"ltr\">«Drop back!» «Hold the line!»</bdi>"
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
    "prompt": "قول <bdi dir=\"ltr\">10</bdi> أوامر من الجداد بسرعة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«close down»</bdi>؟",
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
     "<bdi dir=\"ltr\">close down</bdi>",
     "<bdi dir=\"ltr\">hold the line</bdi>",
     "<bdi dir=\"ltr\">drop back</bdi>",
     "<bdi dir=\"ltr\">switch play</bdi>"
    ],
    "answer": 2,
    "why": "ارجع لورا = drop back"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "high",
     "win",
     "second",
     "Press",
     "and",
     "the",
     "ball!"
    ],
    "answer": "Press high and win the second ball!",
    "ar": "اضغطوا عالي واكسبوا الكورة التانية!",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Keep going!»</bdi> — إيه معناها؟",
    "options": [
     "حافظوا على الخط، مترجعوش!",
     "هدّي لو سمحت.",
     "غيّر اللعب لليمين.",
     "كمّل!"
    ],
    "answer": 3,
    "why": "الجملة معناها: كمّل!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «حافظ على الخط» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Hold the line!</bdi>",
     "<bdi dir=\"ltr\">Close down the space!</bdi>",
     "<bdi dir=\"ltr\">Drop back, defense!</bdi>",
     "<bdi dir=\"ltr\">Switch play to the left.</bdi>"
    ],
    "answer": 0,
    "why": "حافظ على الخط = hold the line · Hold the line!"
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">hold the line</bdi> معناها؟",
    "options": [
     "اطلع الخط",
     "ارجع لورا",
     "حافظ على الخط"
    ],
    "answer": 2,
    "why": "hold = حافظ."
   },
   {
    "q": "<bdi dir=\"ltr\">overlap</bdi> معناها؟",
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
   "intro": "5 أوامر بس: <bdi dir=\"ltr\">press, cover, mark, drop back, hold the line.</bdi>",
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
  "goal": "تنهى لاعب عن حاجة: <bdi dir=\"ltr\">Don't +</bdi> فعل.",
  "minutes": 18,
  "explain": [
   "النهي في الإنجليزي: <bdi dir=\"ltr\">Don't +</bdi> الفعل. <bdi dir=\"ltr\">Don't stop!</bdi> = متوقفش.",
   "مهم جدًا في الملعب: <bdi dir=\"ltr\">Don't dive in! Don't rush! Don't leave space!</bdi>",
   "الفرق بين <bdi dir=\"ltr\">Stop! (</bdi>قف) و <bdi dir=\"ltr\">Don't stop! (</bdi>متوقفش) — حرف واحد يقلب المعنى."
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
   "title": "<bdi dir=\"ltr\">Don't +</bdi> فعل",
   "body": "النهي = <bdi dir=\"ltr\">Don't +</bdi> الفعل. <bdi dir=\"ltr\">Don't run</bdi> · <bdi dir=\"ltr\">Don't stop</bdi> · <bdi dir=\"ltr\">Don't leave space.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«don't»</bdi>؟",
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
     "<bdi dir=\"ltr\">don't</bdi>",
     "<bdi dir=\"ltr\">rush</bdi>",
     "<bdi dir=\"ltr\">never</bdi>",
     "<bdi dir=\"ltr\">dive in</bdi>"
    ],
    "answer": 2,
    "why": "عمرك ما = never"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "dive",
     "Don't",
     "in!"
    ],
    "answer": "Don't dive in!",
    "ar": "متدخلش بسرعة!",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Don't worry.»</bdi> — إيه معناها؟",
    "options": [
     "متسيبش مساحة!",
     "متستسلمش أبدًا.",
     "يستعجل — مش ده اللي اتقال",
     "متقلقش."
    ],
    "answer": 3,
    "why": "الجملة معناها: متقلقش."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يستعجل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Don't rush the pass.</bdi>",
     "<bdi dir=\"ltr\">Don't stop!</bdi>",
     "<bdi dir=\"ltr\">Never give up.</bdi>",
     "<bdi dir=\"ltr\">Don't dive in!</bdi>"
    ],
    "answer": 0,
    "why": "يستعجل = rush · Don't rush the pass."
   }
  ],
  "quiz": [
   {
    "q": "«متجريش» =؟",
    "options": [
     "<bdi dir=\"ltr\">Not run.</bdi>",
     "<bdi dir=\"ltr\">Don't run.</bdi>",
     "<bdi dir=\"ltr\">No run.</bdi>"
    ],
    "answer": 1,
    "why": "Don't + فعل."
   },
   {
    "q": "<bdi dir=\"ltr\">Don't stop</bdi> معناها؟",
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
   "intro": "قاعدة واحدة: <bdi dir=\"ltr\">Don't +</bdi> فعل.",
   "bullets": [
    "<bdi dir=\"ltr\">Don't run</bdi> = متجريش"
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
  "goal": "ترتّب الكلام: <bdi dir=\"ltr\">first, then, next, after that, finally.</bdi>",
  "minutes": 20,
  "explain": [
   "لما تشرح تمرين، الترتيب هو اللي بيخلي اللاعب يفهم: <bdi dir=\"ltr\">First… then… after that… finally…</bdi>",
   "أربع كلمات بسيطة بتنظّم أي شرح.",
   "جرّبها في التمرين: <bdi dir=\"ltr\">«First, pass. Then, move. After that, shoot.»</bdi>"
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
   "body": "<bdi dir=\"ltr\">First</bdi> → <bdi dir=\"ltr\">then</bdi> → <bdi dir=\"ltr\">after that</bdi> → <bdi dir=\"ltr\">finally.</bdi> وكلمة <bdi dir=\"ltr\">step</bdi> بتساعد: <bdi dir=\"ltr\">Step one, step two.</bdi>",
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
    "prompt": "اكتب شرح تمرين بـ <bdi dir=\"ltr\">first / then / finally</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«first»</bdi>؟",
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
     "<bdi dir=\"ltr\">first</bdi>",
     "<bdi dir=\"ltr\">next</bdi>",
     "<bdi dir=\"ltr\">then</bdi>",
     "<bdi dir=\"ltr\">after that</bdi>"
    ],
    "answer": 2,
    "why": "بعدها = then"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Then,",
     "pass.",
     "First,",
     "move."
    ],
    "answer": "First, pass. Then, move.",
    "ar": "أولًا مرّر. بعدها اتحرك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«First, pass.»</bdi> — إيه معناها؟",
    "options": [
     "في الآخر، تهدئة.",
     "أولًا قهوة. بعدها شغل.",
     "في الآخر، بروح البيت.",
     "أولًا، مرّر."
    ],
    "answer": 3,
    "why": "الجملة معناها: أولًا، مرّر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بعد كده» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Next, shoot.</bdi>",
     "<bdi dir=\"ltr\">First, pass the ball.</bdi>",
     "<bdi dir=\"ltr\">Then, move.</bdi>",
     "<bdi dir=\"ltr\">After that, rest.</bdi>"
    ],
    "answer": 0,
    "why": "بعد كده = next · Next, shoot."
   }
  ],
  "quiz": [
   {
    "q": "«بعدها» =؟",
    "options": [
     "<bdi dir=\"ltr\">then</bdi>",
     "<bdi dir=\"ltr\">first</bdi>",
     "<bdi dir=\"ltr\">finally</bdi>"
    ],
    "answer": 0,
    "why": "then = بعدها."
   },
   {
    "q": "آخر خطوة بتبدأ بـ؟",
    "options": [
     "<bdi dir=\"ltr\">next</bdi>",
     "<bdi dir=\"ltr\">finally</bdi>",
     "<bdi dir=\"ltr\">first</bdi>"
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
   "intro": "كلمتين: <bdi dir=\"ltr\">first / then.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">First, pass. Then, move.</bdi>"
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
   "مثال: <bdi dir=\"ltr\">«Two lines. Pass and follow. Ten minutes.»</bdi>",
   "وفي الآخر سؤال واحد: <bdi dir=\"ltr\">Any questions?</bdi> — ده بيوفر وقت كبير."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«drill»</bdi>؟",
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
     "<bdi dir=\"ltr\">drill</bdi>",
     "<bdi dir=\"ltr\">follow</bdi>",
     "<bdi dir=\"ltr\">line</bdi>",
     "<bdi dir=\"ltr\">minutes</bdi>"
    ],
    "answer": 2,
    "why": "خط = line"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "follow.",
     "and",
     "Pass",
     "lines.",
     "Two"
    ],
    "answer": "Two lines. Pass and follow.",
    "ar": "خطين. مرّر واتبع.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Any questions?»</bdi> — إيه معناها؟",
    "options": [
     "عشر دقايق، وبعدها بنغيّر.",
     "تاني لو سمحت.",
     "هوضّح بالعمل الأول.",
     "في أي أسئلة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: في أي أسئلة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «اتبع» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Follow your pass.</bdi>",
     "<bdi dir=\"ltr\">This drill is for passing.</bdi>",
     "<bdi dir=\"ltr\">Two lines, please.</bdi>",
     "<bdi dir=\"ltr\">Ten minutes.</bdi>"
    ],
    "answer": 0,
    "why": "اتبع = follow · Follow your pass."
   }
  ],
  "quiz": [
   {
    "q": "أهم سؤال بعد الشرح؟",
    "options": [
     "<bdi dir=\"ltr\">Where is the ball?</bdi>",
     "<bdi dir=\"ltr\">Who is he?</bdi>",
     "<bdi dir=\"ltr\">Any questions?</bdi>"
    ],
    "answer": 2,
    "why": "بيوفر وقت وبيتأكد من الفهم."
   },
   {
    "q": "«اتبع تمريرتك» =؟",
    "options": [
     "<bdi dir=\"ltr\">Follow your pass.</bdi>",
     "<bdi dir=\"ltr\">Pass your follow.</bdi>",
     "<bdi dir=\"ltr\">Run your pass.</bdi>"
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
   "في الملعب مش محتاج جمل طويلة — محتاج كلمة واحدة بنبرة قوية: <bdi dir=\"ltr\">«PRESS!».</bdi>",
   "النبرة بتيجي على الفعل أو الاتجاه: <bdi dir=\"ltr\">«PASS the ball»</bdi> مش <bdi dir=\"ltr\">«pass the BALL».</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«loud»</bdi>؟",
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
     "<bdi dir=\"ltr\">loud</bdi>",
     "<bdi dir=\"ltr\">slow</bdi>",
     "<bdi dir=\"ltr\">clear</bdi>",
     "<bdi dir=\"ltr\">fast</bdi>"
    ],
    "answer": 2,
    "why": "واضح = clear"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "listen",
     "to",
     "me.",
     "Quiet,"
    ],
    "answer": "Quiet, listen to me.",
    "ar": "هدوء، اسمعوا كلامي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«PRESS!»</bdi> — إيه معناها؟",
    "options": [
     "عالي وواضح!",
     "اتكلم ببطء لو سمحت.",
     "خليك واضح.",
     "اضغط!"
    ],
    "answer": 3,
    "why": "الجملة معناها: اضغط!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بطيء» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Slow and clear.</bdi>",
     "<bdi dir=\"ltr\">Be loud!</bdi>",
     "<bdi dir=\"ltr\">Clear voice, please.</bdi>",
     "<bdi dir=\"ltr\">Not too fast.</bdi>"
    ],
    "answer": 0,
    "why": "بطيء = slow · Slow and clear."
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
    "<bdi dir=\"ltr\">PASS!</bdi> مش <bdi dir=\"ltr\">pass.</bdi>"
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
   "الاسم في أول الجملة بيخلّي اللاعب يعرف إن الكلام ليه: <bdi dir=\"ltr\">«Ahmed, drop back!»</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«come here»</bdi>؟",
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
     "<bdi dir=\"ltr\">come here</bdi>",
     "<bdi dir=\"ltr\">your turn</bdi>",
     "<bdi dir=\"ltr\">well done</bdi>",
     "<bdi dir=\"ltr\">listen to me</bdi>"
    ],
    "answer": 2,
    "why": "برافو = well done"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "please.",
     "here,",
     "come",
     "Ahmed,"
    ],
    "answer": "Ahmed, come here, please.",
    "ar": "أحمد، تعالى هنا لو سمحت.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Good job!»</bdi> — إيه معناها؟",
    "options": [
     "عمر، ارجع دافع!",
     "برافو يا علي!",
     "شغل كويس يا ولاد!",
     "شغل كويس!"
    ],
    "answer": 3,
    "why": "الجملة معناها: شغل كويس!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «دورك» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Your turn, Ali.</bdi>",
     "<bdi dir=\"ltr\">Ahmed, come here.</bdi>",
     "<bdi dir=\"ltr\">Well done, Omar!</bdi>",
     "<bdi dir=\"ltr\">Listen to me, boys.</bdi>"
    ],
    "answer": 0,
    "why": "دورك = your turn · Your turn, Ali."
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
    "q": "<bdi dir=\"ltr\">well done</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">Ahmed, press!</bdi>"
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
   "الحارس له أوامر خاصة: <bdi dir=\"ltr\">come out (</bdi>اطلع), <bdi dir=\"ltr\">stay (</bdi>خليك), <bdi dir=\"ltr\">catch (</bdi>امسك), <bdi dir=\"ltr\">clear (</bdi>شيل).",
   "الحارس بيشوف الملعب كله — فبيتكلم أكتر من أي لاعب.",
   "أوامر الحارس قصيرة جدًا: <bdi dir=\"ltr\">«Keeper, come!» «Stay!»</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«goalkeeper»</bdi>؟",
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
     "<bdi dir=\"ltr\">goalkeeper</bdi>",
     "<bdi dir=\"ltr\">stay</bdi>",
     "<bdi dir=\"ltr\">come out</bdi>",
     "<bdi dir=\"ltr\">catch</bdi>"
    ],
    "answer": 2,
    "why": "اطلع = come out"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "me.",
     "Throw",
     "it",
     "to"
    ],
    "answer": "Throw it to me.",
    "ar": "ارميها لي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Stay!»</bdi> — إيه معناها؟",
    "options": [
     "اطلع يا حارس!",
     "ابدأ بسرعة!",
     "امسك ده لو سمحت.",
     "خليك!"
    ],
    "answer": 3,
    "why": "الجملة معناها: خليك!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خليك» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Stay on your line.</bdi>",
     "<bdi dir=\"ltr\">The goalkeeper is ready.</bdi>",
     "<bdi dir=\"ltr\">Come out, keeper!</bdi>",
     "<bdi dir=\"ltr\">Catch the ball!</bdi>"
    ],
    "answer": 0,
    "why": "خليك = stay · Stay on your line."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">come out</bdi> معناها للحارس؟",
    "options": [
     "ارجع",
     "اقف",
     "اطلع من المرمى"
    ],
    "answer": 2,
    "why": "come out = يطلع للمهاجم."
   },
   {
    "q": "<bdi dir=\"ltr\">safe hands</bdi> معناها؟",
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
   "intro": "3 أوامر: <bdi dir=\"ltr\">come out, stay, catch.</bdi>",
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
   "المواصلات: <bdi dir=\"ltr\">bus, car, taxi, metro, train, walk.</bdi>",
   "أسئلة مهمة: <bdi dir=\"ltr\">How do I get to…? / Is it far?</bdi>",
   "في مصر بتقول «مشوار» — بالإنجليزي <bdi dir=\"ltr\">trip</bdi> أو <bdi dir=\"ltr\">journey.</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«bus»</bdi>؟",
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
     "<bdi dir=\"ltr\">bus</bdi>",
     "<bdi dir=\"ltr\">taxi</bdi>",
     "<bdi dir=\"ltr\">car</bdi>",
     "<bdi dir=\"ltr\">metro</bdi>"
    ],
    "answer": 2,
    "why": "عربية = car"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "walk",
     "to",
     "the",
     "pitch.",
     "I"
    ],
    "answer": "I walk to the pitch.",
    "ar": "بروح الملعب مشي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Is it far?»</bdi> — إيه معناها؟",
    "options": [
     "الأتوبيس متأخر.",
     "أوصل للمحطة إزاي؟",
     "بركب المترو.",
     "هو بعيد؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: هو بعيد؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تاكسي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Take a taxi.</bdi>",
     "<bdi dir=\"ltr\">I take the bus.</bdi>",
     "<bdi dir=\"ltr\">My car is old.</bdi>",
     "<bdi dir=\"ltr\">The metro is fast.</bdi>"
    ],
    "answer": 0,
    "why": "تاكسي = taxi · Take a taxi."
   }
  ],
  "quiz": [
   {
    "q": "«أوصل إزاي؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">What time?</bdi>",
     "<bdi dir=\"ltr\">How do I get to…?</bdi>",
     "<bdi dir=\"ltr\">Where do I go?</bdi>"
    ],
    "answer": 1,
    "why": "How do I get to = أوصل إزاي."
   },
   {
    "q": "<bdi dir=\"ltr\">late</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">bus, car, walk.</bdi>",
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
   "أفضل تدريب للنطق: سجّل نفسك <bdi dir=\"ltr\">30</bdi> ثانية، واسمعه.",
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
    "prompt": "سجّل <bdi dir=\"ltr\">30</bdi> ثانية: <bdi dir=\"ltr\">10</bdi> أوامر بصوت واضح",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«record»</bdi>؟",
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
     "<bdi dir=\"ltr\">record</bdi>",
     "<bdi dir=\"ltr\">listen</bdi>",
     "<bdi dir=\"ltr\">voice</bdi>",
     "<bdi dir=\"ltr\">again</bdi>"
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
     "commands.",
     "Record"
    ],
    "answer": "Record your commands.",
    "ar": "سجّل أوامرك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Listen to yourself.»</bdi> — إيه معناها؟",
    "options": [
     "أحسن المرة دي!",
     "حاول تاني لو سمحت.",
     "اسمع وكرر.",
     "اسمع نفسك."
    ],
    "answer": 3,
    "why": "الجملة معناها: اسمع نفسك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يسمع» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Listen to yourself.</bdi>",
     "<bdi dir=\"ltr\">Record your voice.</bdi>",
     "<bdi dir=\"ltr\">Your voice is clear.</bdi>",
     "<bdi dir=\"ltr\">Try again.</bdi>"
    ],
    "answer": 0,
    "why": "يسمع = listen · Listen to yourself."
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
   "intro": "سجّل <bdi dir=\"ltr\">10</bdi> ثواني بس.",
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
  "goal": "مراجعة وحدة الأوامر واختبار: <bdi dir=\"ltr\">30</bdi> أمر + النهي + التسلسل.",
  "minutes": 22,
  "explain": [
   "الوحدة دي غطّت <bdi dir=\"ltr\">30</bdi> أمر تكتيكي، النهي بـ <bdi dir=\"ltr\">Don't</bdi>، التسلسل، شرح التمرين، صوت المدرب، نداء الأسماء، أوامر الحارس، والمواصلات.",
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
    "prompt": "قول <bdi dir=\"ltr\">10</bdi> أوامر من غير ما تبص",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«command»</bdi>؟",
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
     "<bdi dir=\"ltr\">command</bdi>",
     "<bdi dir=\"ltr\">team talk</bdi>",
     "<bdi dir=\"ltr\">instruction</bdi>",
     "<bdi dir=\"ltr\">whistle</bdi>"
    ],
    "answer": 2,
    "why": "تعليمات = instruction"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "to",
     "whistle.",
     "Listen"
    ],
    "answer": "Listen to the whistle.",
    "ar": "اسمع الصافرة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Press!»</bdi> — إيه معناها؟",
    "options": [
     "بين الشوطين: دقيقتين.",
     "تعليمات واضحة لو سمحت.",
     "إشارة واحدة، حركة واحدة.",
     "اضغط!"
    ],
    "answer": 3,
    "why": "الجملة معناها: اضغط!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «كلام الفريق» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">This is team talk.</bdi>",
     "<bdi dir=\"ltr\">This is command.</bdi>",
     "<bdi dir=\"ltr\">This is instruction.</bdi>",
     "<bdi dir=\"ltr\">This is whistle.</bdi>"
    ],
    "answer": 0,
    "why": "كلام الفريق = team talk · This is team talk."
   }
  ],
  "quiz": [
   {
    "q": "«حافظ على الخط» =؟",
    "options": [
     "<bdi dir=\"ltr\">Keep the ball.</bdi>",
     "<bdi dir=\"ltr\">Drop back.</bdi>",
     "<bdi dir=\"ltr\">Hold the line.</bdi>"
    ],
    "answer": 2,
    "why": "hold the line."
   },
   {
    "q": "«متدخلش بسرعة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Don't dive in.</bdi>",
     "<bdi dir=\"ltr\">Dive in.</bdi>",
     "<bdi dir=\"ltr\">Don't stop.</bdi>"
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
    "<bdi dir=\"ltr\">press</bdi> · <bdi dir=\"ltr\">cover</bdi> · <bdi dir=\"ltr\">mark</bdi> · <bdi dir=\"ltr\">drop back</bdi> · <bdi dir=\"ltr\">hold the line</bdi>"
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
  "goal": "تقول الوقت بالساعة: <bdi dir=\"ltr\">o'clock, half past, quarter past.</bdi>",
  "minutes": 22,
  "explain": [
   "<bdi dir=\"ltr\">o'clock</bdi> للساعة الكاملة: <bdi dir=\"ltr\">six o'clock.</bdi> و <bdi dir=\"ltr\">half past</bdi> للنص: <bdi dir=\"ltr\">half past six</bdi> = <bdi dir=\"ltr\">6:30.</bdi>",
   "<bdi dir=\"ltr\">quarter past</bdi> = وربع، <bdi dir=\"ltr\">quarter to</bdi> = إلا ربع.",
   "في الأكاديمية الوقت مهم: <bdi dir=\"ltr\">«Training is at six o'clock.»</bdi>"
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
   "body": "<bdi dir=\"ltr\">6:00</bdi> = <bdi dir=\"ltr\">six o'clock</bdi> · <bdi dir=\"ltr\">6:15</bdi> = <bdi dir=\"ltr\">quarter past six</bdi> · <bdi dir=\"ltr\">6:30</bdi> = <bdi dir=\"ltr\">half past six</bdi> · <bdi dir=\"ltr\">6:45</bdi> = <bdi dir=\"ltr\">quarter to seven.</bdi>",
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
    "prompt": "اكتب: التدريب الساعة <bdi dir=\"ltr\">6:30</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«o'clock»</bdi>؟",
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
     "<bdi dir=\"ltr\">o'clock</bdi>",
     "<bdi dir=\"ltr\">quarter past</bdi>",
     "<bdi dir=\"ltr\">half past</bdi>",
     "<bdi dir=\"ltr\">quarter to</bdi>"
    ],
    "answer": 2,
    "why": "والنص = half past"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "at",
     "six",
     "Training",
     "o'clock.",
     "is"
    ],
    "answer": "Training is at six o'clock.",
    "ar": "التدريب الساعة ستة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Quarter past seven.»</bdi> — إيه معناها؟",
    "options": [
     "نص ساعة وبعدها نخلص.",
     "الساعة كام؟",
     "الساعة سبعة والنص.",
     "سبعة وربع."
    ],
    "answer": 3,
    "why": "الجملة معناها: سبعة وربع."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «وربع» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Quarter past six.</bdi>",
     "<bdi dir=\"ltr\">At six o'clock.</bdi>",
     "<bdi dir=\"ltr\">Half past six.</bdi>",
     "<bdi dir=\"ltr\">Quarter to seven.</bdi>"
    ],
    "answer": 0,
    "why": "وربع = quarter past · Quarter past six."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">6:30</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">quarter past six</bdi>",
     "<bdi dir=\"ltr\">half past six</bdi>",
     "<bdi dir=\"ltr\">six thirty past</bdi>"
    ],
    "answer": 1,
    "why": "half past = والنص."
   },
   {
    "q": "<bdi dir=\"ltr\">6:45</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">quarter past six</bdi>",
     "<bdi dir=\"ltr\">half past six</bdi>",
     "<bdi dir=\"ltr\">quarter to seven</bdi>"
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
   "intro": "ساعتين بس: <bdi dir=\"ltr\">six o'clock / half past six.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">6:00</bdi> · <bdi dir=\"ltr\">6:30</bdi>"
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
  "goal": "تقول مدة الحاجة: <bdi dir=\"ltr\">for ten minutes, for half an hour.</bdi>",
  "minutes": 18,
  "explain": [
   "المدة بتتقال بـ <bdi dir=\"ltr\">for +</bdi> الوقت: <bdi dir=\"ltr\">for ten minutes</bdi>، <bdi dir=\"ltr\">for half an hour.</bdi>",
   "ومن غير <bdi dir=\"ltr\">for</bdi> لو مع فعل زي <bdi dir=\"ltr\">lasts: The session lasts an hour.</bdi>",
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
   "title": "<bdi dir=\"ltr\">for +</bdi> المدة",
   "body": "<bdi dir=\"ltr\">for ten minutes</bdi> · <bdi dir=\"ltr\">for half an hour</bdi> · <bdi dir=\"ltr\">for two hours.</bdi> والسؤال: <bdi dir=\"ltr\">How long?</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«for»</bdi>؟",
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
     "<bdi dir=\"ltr\">for</bdi>",
     "<bdi dir=\"ltr\">hour</bdi>",
     "<bdi dir=\"ltr\">minutes</bdi>",
     "<bdi dir=\"ltr\">last</bdi>"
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
     "minutes.",
     "Warm-up"
    ],
    "answer": "Warm-up for ten minutes.",
    "ar": "إحماء لمدة عشر دقايق.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«The session lasts one hour.»</bdi> — إيه معناها؟",
    "options": [
     "التمرين كام دقيقة؟",
     "استنى خمس دقايق.",
     "بذاكر لمدة ساعة.",
     "الحصة ساعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: الحصة ساعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ساعة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">One hour.</bdi>",
     "<bdi dir=\"ltr\">For ten minutes.</bdi>",
     "<bdi dir=\"ltr\">Five minutes.</bdi>",
     "<bdi dir=\"ltr\">It lasts an hour.</bdi>"
    ],
    "answer": 0,
    "why": "ساعة = hour · One hour."
   }
  ],
  "quiz": [
   {
    "q": "«لمدة عشر دقايق» =؟",
    "options": [
     "<bdi dir=\"ltr\">for ten minutes</bdi>",
     "<bdi dir=\"ltr\">ten minutes for</bdi>",
     "<bdi dir=\"ltr\">in ten minutes</bdi>"
    ],
    "answer": 0,
    "why": "for + المدة."
   },
   {
    "q": "<bdi dir=\"ltr\">How long</bdi> بتسأل عن؟",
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
   "intro": "<bdi dir=\"ltr\">for +</bdi> رقم + <bdi dir=\"ltr\">minutes.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">for five minutes</bdi>"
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
  "goal": "تسمّي أجزاء الحصة وترتّبها: <bdi dir=\"ltr\">warm-up, main part, cool-down.</bdi>",
  "minutes": 20,
  "explain": [
   "كل حصة 3 أجزاء: <bdi dir=\"ltr\">warm-up (</bdi>إحماء) → <bdi dir=\"ltr\">main part (</bdi>الجزء الأساسي) → <bdi dir=\"ltr\">cool-down (</bdi>تهدئة).",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«warm-up»</bdi>؟",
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
     "<bdi dir=\"ltr\">warm-up</bdi>",
     "<bdi dir=\"ltr\">cool-down</bdi>",
     "<bdi dir=\"ltr\">main part</bdi>",
     "<bdi dir=\"ltr\">stretching</bdi>"
    ],
    "answer": 2,
    "why": "الجزء الأساسي = main part"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "first,",
     "the",
     "part.",
     "Warm-up",
     "then",
     "main"
    ],
    "answer": "Warm-up first, then the main part.",
    "ar": "الإحماء الأول، وبعدها الجزء الأساسي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Finish with stretching.»</bdi> — إيه معناها؟",
    "options": [
     "اخلص بلعبة صغيرة.",
     "ابدأ بالجزء السهل.",
     "اخلص بدري النهاردة.",
     "اخلص بإطالة."
    ],
    "answer": 3,
    "why": "الجملة معناها: اخلص بإطالة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تهدئة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Cool-down at the end.</bdi>",
     "<bdi dir=\"ltr\">Warm-up first.</bdi>",
     "<bdi dir=\"ltr\">The main part is passing.</bdi>",
     "<bdi dir=\"ltr\">Stretching after training.</bdi>"
    ],
    "answer": 0,
    "why": "تهدئة = cool-down · Cool-down at the end."
   }
  ],
  "quiz": [
   {
    "q": "ترتيب الحصة الصح:",
    "options": [
     "<bdi dir=\"ltr\">main</bdi> → <bdi dir=\"ltr\">warm-up</bdi> → <bdi dir=\"ltr\">cool-down</bdi>",
     "<bdi dir=\"ltr\">cool-down</bdi> → <bdi dir=\"ltr\">main</bdi>",
     "<bdi dir=\"ltr\">warm-up</bdi> → <bdi dir=\"ltr\">main</bdi> → <bdi dir=\"ltr\">cool-down</bdi>"
    ],
    "answer": 2,
    "why": "الإحماء الأول دايمًا."
   },
   {
    "q": "<bdi dir=\"ltr\">cool-down</bdi> معناها؟",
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
   "intro": "3 أجزاء: <bdi dir=\"ltr\">warm-up / main / cool-down.</bdi>",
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
   "أيام الأسبوع: <bdi dir=\"ltr\">Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.</bdi>",
   "في الإنجليزي الأسبوع بيبدأ <bdi dir=\"ltr\">Sunday (</bdi>في الثقافة الأمريكية) — وده بيفرق في الجداول.",
   "<bdi dir=\"ltr\">on +</bdi> اليوم: <bdi dir=\"ltr\">on Monday</bdi>، و <bdi dir=\"ltr\">every +</bdi> اليوم: <bdi dir=\"ltr\">every Tuesday.</bdi>"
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
   "title": "<bdi dir=\"ltr\">on +</bdi> اليوم",
   "body": "<bdi dir=\"ltr\">on Monday</bdi> · <bdi dir=\"ltr\">on Tuesday</bdi> · <bdi dir=\"ltr\">every Wednesday.</bdi> والسؤال: <bdi dir=\"ltr\">When is training?</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«Sunday»</bdi>؟",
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
     "<bdi dir=\"ltr\">Sunday</bdi>",
     "<bdi dir=\"ltr\">Tuesday</bdi>",
     "<bdi dir=\"ltr\">Monday</bdi>",
     "<bdi dir=\"ltr\">Wednesday</bdi>"
    ],
    "answer": 2,
    "why": "الاتنين = Monday"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "is",
     "Training",
     "Thursday.",
     "and",
     "Tuesday"
    ],
    "answer": "Training is on Tuesday and Thursday.",
    "ar": "التدريب يوم التلات والخميس.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Every Thursday.»</bdi> — إيه معناها؟",
    "options": [
     "الأحد يوم راحة.",
     "أشوفك يوم الجمعة.",
     "بشتغل كل يوم.",
     "كل خميس."
    ],
    "answer": 3,
    "why": "الجملة معناها: كل خميس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «التلات» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">We play on Tuesday.</bdi>",
     "<bdi dir=\"ltr\">Today is Sunday.</bdi>",
     "<bdi dir=\"ltr\">Training is on Monday.</bdi>",
     "<bdi dir=\"ltr\">Wednesday is a rest day.</bdi>"
    ],
    "answer": 0,
    "why": "التلات = Tuesday · We play on Tuesday."
   }
  ],
  "quiz": [
   {
    "q": "«التدريب يوم التلات» =؟",
    "options": [
     "<bdi dir=\"ltr\">Training Tuesday is.</bdi>",
     "<bdi dir=\"ltr\">Training is on Tuesday.</bdi>",
     "<bdi dir=\"ltr\">Training is in Tuesday.</bdi>"
    ],
    "answer": 1,
    "why": "on + اليوم."
   },
   {
    "q": "<bdi dir=\"ltr\">tomorrow</bdi> معناها؟",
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
   "intro": "3 أيام: <bdi dir=\"ltr\">Monday, Tuesday, Friday.</bdi>",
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
   "الحاضر البسيط للروتين: <bdi dir=\"ltr\">I coach, we train, they play.</bdi>",
   "مع <bdi dir=\"ltr\">he/she/it</bdi> الفعل بياخد <bdi dir=\"ltr\">s: he coaches, she trains.</bdi>",
   "النفي: <bdi dir=\"ltr\">I don't coach on Sunday.</bdi> والسؤال: <bdi dir=\"ltr\">Do you coach every day?</bdi>"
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
   "body": "<bdi dir=\"ltr\">I/we/they +</bdi> فعل · <bdi dir=\"ltr\">he/she/it +</bdi> فعل + <bdi dir=\"ltr\">s.</bdi> النفي: <bdi dir=\"ltr\">don't/doesn't +</bdi> فعل.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«coach»</bdi>؟",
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
     "<bdi dir=\"ltr\">coach</bdi>",
     "<bdi dir=\"ltr\">play</bdi>",
     "<bdi dir=\"ltr\">train</bdi>",
     "<bdi dir=\"ltr\">work</bdi>"
    ],
    "answer": 2,
    "why": "يتدرب = train"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "twice",
     "train",
     "We",
     "week.",
     "a"
    ],
    "answer": "We train twice a week.",
    "ar": "بنتدرب مرتين في الأسبوع.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I work every day.»</bdi> — إيه معناها؟",
    "options": [
     "هو بيدرّب فريق تحت <bdi dir=\"ltr\">12.</bdi>",
     "هي بتعلّم إنجليزي.",
     "بيلعبوا السبت.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يلعب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">They play on Saturday.</bdi>",
     "<bdi dir=\"ltr\">I coach young players.</bdi>",
     "<bdi dir=\"ltr\">We train twice a week.</bdi>",
     "<bdi dir=\"ltr\">I work at the academy.</bdi>"
    ],
    "answer": 0,
    "why": "يلعب = play · They play on Saturday."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">he + coach</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">he coaches</bdi>",
     "<bdi dir=\"ltr\">he coach</bdi>",
     "<bdi dir=\"ltr\">he coaching</bdi>"
    ],
    "answer": 0,
    "why": "مع he الفعل بياخد s/es."
   },
   {
    "q": "«بنتدرب مرتين في الأسبوع» =؟",
    "options": [
     "<bdi dir=\"ltr\">We trains twice a week.</bdi>",
     "<bdi dir=\"ltr\">We train twice a week.</bdi>",
     "<bdi dir=\"ltr\">We training twice a week.</bdi>"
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">I coach.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">I coach</bdi> · <bdi dir=\"ltr\">he coaches</bdi>"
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
  "goal": "تقول بتعمل الحاجة قد إيه: <bdi dir=\"ltr\">always, usually, sometimes, never.</bdi>",
  "minutes": 20,
  "explain": [
   "الظروف دي بتيجي قبل الفعل الأساسي: <bdi dir=\"ltr\">I always arrive early.</bdi> وبعد <bdi dir=\"ltr\">be: He is always late.</bdi>",
   "الترتيب من الأكتر للأقل: <bdi dir=\"ltr\">always</bdi> → <bdi dir=\"ltr\">usually</bdi> → <bdi dir=\"ltr\">sometimes</bdi> → <bdi dir=\"ltr\">never.</bdi>",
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
   "body": "قبل الفعل: <bdi dir=\"ltr\">I always arrive early.</bdi> بعد <bdi dir=\"ltr\">be: He is always late.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«always»</bdi>؟",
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
     "<bdi dir=\"ltr\">always</bdi>",
     "<bdi dir=\"ltr\">sometimes</bdi>",
     "<bdi dir=\"ltr\">usually</bdi>",
     "<bdi dir=\"ltr\">never</bdi>"
    ],
    "answer": 2,
    "why": "عادة = usually"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "always",
     "with",
     "warm-up.",
     "I",
     "start",
     "a"
    ],
    "answer": "I always start with a warm-up.",
    "ar": "دايمًا ببدأ بإحماء.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I always drink coffee.»</bdi> — إيه معناها؟",
    "options": [
     "أحيانًا بنلعب ألعاب صغيرة.",
     "عمري ما باكل متأخر.",
     "أحيانًا بنتدرب متأخر.",
     "دايمًا بشرب قهوة."
    ],
    "answer": 3,
    "why": "الجملة معناها: دايمًا بشرب قهوة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أحيانًا» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Sometimes we train late.</bdi>",
     "<bdi dir=\"ltr\">I always arrive early.</bdi>",
     "<bdi dir=\"ltr\">I usually plan on Sunday.</bdi>",
     "<bdi dir=\"ltr\">I never cancel training.</bdi>"
    ],
    "answer": 0,
    "why": "أحيانًا = sometimes · Sometimes we train late."
   }
  ],
  "quiz": [
   {
    "q": "مكان الظرف الصح:",
    "options": [
     "<bdi dir=\"ltr\">I arrive always early.</bdi>",
     "<bdi dir=\"ltr\">Always I arrive early.</bdi>",
     "<bdi dir=\"ltr\">I always arrive early.</bdi>"
    ],
    "answer": 2,
    "why": "قبل الفعل الأساسي."
   },
   {
    "q": "<bdi dir=\"ltr\">never</bdi> معناها؟",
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
   "intro": "ظرفين: <bdi dir=\"ltr\">always / never.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">I always arrive early.</bdi>",
    "<bdi dir=\"ltr\">I never cancel.</bdi>"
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
  "goal": "تكتب وتشرح الحمل في التمرين: <bdi dir=\"ltr\">sets</bdi> × <bdi dir=\"ltr\">reps + rest.</bdi>",
  "minutes": 20,
  "explain": [
   "الصيغة اللي بتتقال: <bdi dir=\"ltr\">three sets of ten reps, with one minute rest.</bdi>",
   "<bdi dir=\"ltr\">sets</bdi> = مجموعات، <bdi dir=\"ltr\">reps</bdi> = تكرارات، <bdi dir=\"ltr\">rest</bdi> = راحة.",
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
   "title": "<bdi dir=\"ltr\">sets of reps</bdi>",
   "body": "<bdi dir=\"ltr\">3 sets of 10 reps</bdi> = 3 مجموعات × <bdi dir=\"ltr\">10</bdi> تكرارات. والراحة: <bdi dir=\"ltr\">one minute rest between sets.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«sets»</bdi>؟",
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
     "<bdi dir=\"ltr\">sets</bdi>",
     "<bdi dir=\"ltr\">rest</bdi>",
     "<bdi dir=\"ltr\">reps</bdi>",
     "<bdi dir=\"ltr\">load</bdi>"
    ],
    "answer": 2,
    "why": "تكرارات = reps"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "sets",
     "one",
     "Three",
     "ten,",
     "rest.",
     "of",
     "minute"
    ],
    "answer": "Three sets of ten, one minute rest.",
    "ar": "تلات مجموعات من عشرة، راحة دقيقة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I need a rest day.»</bdi> — إيه معناها؟",
    "options": [
     "شدة خفيفة النهاردة.",
     "مجموعتين، وبعدها راحة.",
     "راحة بين المجموعات.",
     "محتاج يوم راحة."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج يوم راحة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «راحة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">One minute rest.</bdi>",
     "<bdi dir=\"ltr\">Three sets.</bdi>",
     "<bdi dir=\"ltr\">Ten reps.</bdi>",
     "<bdi dir=\"ltr\">Low load today.</bdi>"
    ],
    "answer": 0,
    "why": "راحة = rest · One minute rest."
   }
  ],
  "quiz": [
   {
    "q": "«تلات مجموعات من عشرة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Ten sets of three.</bdi>",
     "<bdi dir=\"ltr\">Three sets of ten reps.</bdi>",
     "<bdi dir=\"ltr\">Three reps of ten sets.</bdi>"
    ],
    "answer": 1,
    "why": "sets of reps."
   },
   {
    "q": "<bdi dir=\"ltr\">recovery</bdi> معناها؟",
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
   "intro": "صيغة واحدة: <bdi dir=\"ltr\">3 sets of 10.</bdi>",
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
   "الطلب: <bdi dir=\"ltr\">Can I have a coffee, please? / I would like a sandwich.</bdi>",
   "الحساب: <bdi dir=\"ltr\">The bill, please.</bdi> و«على حسابي» = <bdi dir=\"ltr\">It's on me.</bdi>",
   "الخدمة: <bdi dir=\"ltr\">water, bread, chicken, rice, salad.</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«menu»</bdi>؟",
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
     "<bdi dir=\"ltr\">menu</bdi>",
     "<bdi dir=\"ltr\">bill</bdi>",
     "<bdi dir=\"ltr\">order</bdi>",
     "<bdi dir=\"ltr\">coffee</bdi>"
    ],
    "answer": 2,
    "why": "يطلب = order"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players,",
     "Water",
     "please.",
     "for",
     "the"
    ],
    "answer": "Water for the players, please.",
    "ar": "مية للاعيبة لو سمحت.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Coffee, please.»</bdi> — إيه معناها؟",
    "options": [
     "ترابيزة للجهاز.",
     "ممكن قهوة لو سمحت؟",
     "الحساب لو سمحت.",
     "قهوة لو سمحت."
    ],
    "answer": 3,
    "why": "الجملة معناها: قهوة لو سمحت."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «الحساب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The bill, please.</bdi>",
     "<bdi dir=\"ltr\">The menu, please.</bdi>",
     "<bdi dir=\"ltr\">I want to order.</bdi>",
     "<bdi dir=\"ltr\">One coffee.</bdi>"
    ],
    "answer": 0,
    "why": "الحساب = bill · The bill, please."
   }
  ],
  "quiz": [
   {
    "q": "«الحساب لو سمحت» =؟",
    "options": [
     "<bdi dir=\"ltr\">The bill, please.</bdi>",
     "<bdi dir=\"ltr\">The menu, please.</bdi>",
     "<bdi dir=\"ltr\">The table, please.</bdi>"
    ],
    "answer": 0,
    "why": "bill = الحساب."
   },
   {
    "q": "<bdi dir=\"ltr\">delicious</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">coffee, water, bill.</bdi>",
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
   "خطة الحصة بتتقال بالترتيب: <bdi dir=\"ltr\">warm-up, main part, cool-down +</bdi> الوقت.",
   "خد بالك من الأرقام: <bdi dir=\"ltr\">ten minutes, half an hour.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«plan»</bdi>؟",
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
     "<bdi dir=\"ltr\">plan</bdi>",
     "<bdi dir=\"ltr\">then</bdi>",
     "<bdi dir=\"ltr\">first</bdi>",
     "<bdi dir=\"ltr\">after</bdi>"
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
     "minutes.",
     "warm-up",
     "ten",
     "First,"
    ],
    "answer": "First, warm-up for ten minutes.",
    "ar": "أولًا إحماء عشر دقايق.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Total one hour.»</bdi> — إيه معناها؟",
    "options": [
     "الإجمالي: ساعة.",
     "أولًا، بعدها، بعد ده.",
     "إحماء عشر دقايق.",
     "الإجمالي ساعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: الإجمالي ساعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بعدها» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Then, passing.</bdi>",
     "<bdi dir=\"ltr\">Here is the plan.</bdi>",
     "<bdi dir=\"ltr\">First, warm-up.</bdi>",
     "<bdi dir=\"ltr\">After that, a game.</bdi>"
    ],
    "answer": 0,
    "why": "بعدها = then · Then, passing."
   }
  ],
  "quiz": [
   {
    "q": "أول جزء في الحصة؟",
    "options": [
     "<bdi dir=\"ltr\">game</bdi>",
     "<bdi dir=\"ltr\">cool-down</bdi>",
     "<bdi dir=\"ltr\">warm-up</bdi>"
    ],
    "answer": 2,
    "why": "الإحماء الأول."
   },
   {
    "q": "<bdi dir=\"ltr\">total</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">warm-up 10</bdi> · <bdi dir=\"ltr\">main 20</bdi> · <bdi dir=\"ltr\">game 20</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«session plan»</bdi>؟",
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
     "<bdi dir=\"ltr\">session plan</bdi>",
     "<bdi dir=\"ltr\">weekly</bdi>",
     "<bdi dir=\"ltr\">duration</bdi>",
     "<bdi dir=\"ltr\">routine</bdi>"
    ],
    "answer": 2,
    "why": "مدة = duration"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "plan",
     "ready.",
     "session",
     "is",
     "The"
    ],
    "answer": "The session plan is ready.",
    "ar": "خطة الحصة جاهزة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Check the duration.»</bdi> — إيه معناها؟",
    "options": [
     "روتيني الأسبوعي.",
     "اتأكد من الوقت.",
     "التدريب يوم التلات.",
     "اتأكد من المدة."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتأكد من المدة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أسبوعي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">My weekly routine is simple.</bdi>",
     "<bdi dir=\"ltr\">The session plan is ready.</bdi>",
     "<bdi dir=\"ltr\">The duration is sixty minutes.</bdi>",
     "<bdi dir=\"ltr\">This is my routine.</bdi>"
    ],
    "answer": 0,
    "why": "أسبوعي = weekly · My weekly routine is simple."
   }
  ],
  "quiz": [
   {
    "q": "«التدريب الساعة <bdi dir=\"ltr\">6:30»</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">Training half past.</bdi>",
     "<bdi dir=\"ltr\">Training is at half past six.</bdi>",
     "<bdi dir=\"ltr\">Training is at six half.</bdi>"
    ],
    "answer": 1,
    "why": "half past six = 6:30."
   },
   {
    "q": "«تلات مجموعات من عشرة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Ten sets of three.</bdi>",
     "<bdi dir=\"ltr\">Three of ten sets.</bdi>",
     "<bdi dir=\"ltr\">Three sets of ten.</bdi>"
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
    "<bdi dir=\"ltr\">6:30</bdi> = <bdi dir=\"ltr\">half past six</bdi>",
    "<bdi dir=\"ltr\">for ten minutes</bdi>",
    "<bdi dir=\"ltr\">warm-up first</bdi>",
    "<bdi dir=\"ltr\">3 sets of 10</bdi>",
    "<bdi dir=\"ltr\">I always arrive early</bdi>"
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
   "الأكاديمية فيها وظايف: <bdi dir=\"ltr\">head coach, assistant coach, physio, director, team manager, scout.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«head coach»</bdi>؟",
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
     "<bdi dir=\"ltr\">head coach</bdi>",
     "<bdi dir=\"ltr\">physio</bdi>",
     "<bdi dir=\"ltr\">assistant coach</bdi>",
     "<bdi dir=\"ltr\">director</bdi>"
    ],
    "answer": 2,
    "why": "مدرب مساعد = assistant coach"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "player.",
     "the",
     "checks",
     "physio",
     "The"
    ],
    "answer": "The physio checks the player.",
    "ar": "الأخصائي بيكشف اللاعب.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am a coach.»</bdi> — إيه معناها؟",
    "options": [
     "اجتماع الجهاز الساعة خمسة.",
     "المدير مشغول.",
     "بشتغل مع فريق كويس.",
     "أنا مدرب."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا مدرب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أخصائي تأهيل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The physio checks injuries.</bdi>",
     "<bdi dir=\"ltr\">The head coach is here.</bdi>",
     "<bdi dir=\"ltr\">My assistant coach is Ali.</bdi>",
     "<bdi dir=\"ltr\">The director wants a report.</bdi>"
    ],
    "answer": 0,
    "why": "أخصائي تأهيل = physio · The physio checks injuries."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">physio</bdi> بيعمل إيه؟",
    "options": [
     "بيعالج ويشيك الإصابات",
     "بيدرّب",
     "بيحجز الملعب"
    ],
    "answer": 0,
    "why": "physio = أخصائي تأهيل."
   },
   {
    "q": "<bdi dir=\"ltr\">scout</bdi> معناها؟",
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
   "intro": "3 وظايف: <bdi dir=\"ltr\">coach, physio, director.</bdi>",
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
   "السؤال: <bdi dir=\"ltr\">How old is he?</bdi> والرد: <bdi dir=\"ltr\">He is twelve.</bdi> أو <bdi dir=\"ltr\">He is twelve years old.</bdi>",
   "للاعبين الصغيرين العمر مهم جدًا في التصنيف: <bdi dir=\"ltr\">under 12, under 14.</bdi>",
   "الأرقام من <bdi dir=\"ltr\">S0</bdi> هي الأساس."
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
   "title": "<bdi dir=\"ltr\">How old + be</bdi>",
   "body": "<bdi dir=\"ltr\">How old is he?</bdi> → <bdi dir=\"ltr\">He is twelve (years old).</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«how old»</bdi>؟",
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
     "<bdi dir=\"ltr\">how old</bdi>",
     "<bdi dir=\"ltr\">age</bdi>",
     "<bdi dir=\"ltr\">years old</bdi>",
     "<bdi dir=\"ltr\">young</bdi>"
    ],
    "answer": 2,
    "why": "سنة (عمر) = years old"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "group.",
     "the",
     "This",
     "under-12",
     "is"
    ],
    "answer": "This is the under-12 group.",
    "ar": "دي مجموعة تحت 12.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am eighteen years old.»</bdi> — إيه معناها؟",
    "options": [
     "اللاعب الجديد عنده كام سنة؟",
     "ابنك عنده كام سنة؟",
     "عنده تمانية سنين.",
     "عندي <bdi dir=\"ltr\">18</bdi> سنة."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي 18 سنة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «عمر» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">What is his age?</bdi>",
     "<bdi dir=\"ltr\">How old is he?</bdi>",
     "<bdi dir=\"ltr\">He is twelve years old.</bdi>",
     "<bdi dir=\"ltr\">He is young.</bdi>"
    ],
    "answer": 0,
    "why": "عمر = age · What is his age?"
   }
  ],
  "quiz": [
   {
    "q": "«عنده كام سنة؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">How much is he?</bdi>",
     "<bdi dir=\"ltr\">What old is he?</bdi>",
     "<bdi dir=\"ltr\">How old is he?</bdi>"
    ],
    "answer": 2,
    "why": "How old = كام سنة."
   },
   {
    "q": "<bdi dir=\"ltr\">under 14</bdi> معناها؟",
    "options": [
     "تحت <bdi dir=\"ltr\">14</bdi>",
     "فوق <bdi dir=\"ltr\">14</bdi>",
     "<bdi dir=\"ltr\">14</bdi> بالظبط"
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
    "<bdi dir=\"ltr\">How old is he? He is twelve.</bdi>"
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
  "goal": "تستخدم <bdi dir=\"ltr\">his / her / our / their</bdi> في الكلام عن الفريق والأكاديمية.",
  "minutes": 20,
  "explain": [
   "رجّعنا الملكية هنا في سياق حقيقي: <bdi dir=\"ltr\">his team, our academy, their coach.</bdi>",
   "الملكية بتتفق مع صاحب الحاجة مش مع الحاجة: <bdi dir=\"ltr\">Ali</bdi> → <bdi dir=\"ltr\">his team</bdi>، <bdi dir=\"ltr\">Sara</bdi> → <bdi dir=\"ltr\">her team.</bdi>",
   "الفرق بين <bdi dir=\"ltr\">my</bdi> و<bdi dir=\"ltr\">our: my team</bdi> = فريقي، <bdi dir=\"ltr\">our team</bdi> = فريقنا (أنا + غيري)."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«his team»</bdi>؟",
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
     "<bdi dir=\"ltr\">his team</bdi>",
     "<bdi dir=\"ltr\">our academy</bdi>",
     "<bdi dir=\"ltr\">her team</bdi>",
     "<bdi dir=\"ltr\">their coach</bdi>"
    ],
    "answer": 2,
    "why": "فريقها = her team"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "strong.",
     "is",
     "team",
     "His"
    ],
    "answer": "His team is strong.",
    "ar": "فريقه قوي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«our academy»</bdi> — إيه معناها؟",
    "options": [
     "بنشتغل مع بعض.",
     "أخويا ومراته.",
     "بيتنا قريب.",
     "أكاديميتنا"
    ],
    "answer": 3,
    "why": "الجملة معناها: أكاديميتنا"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أكاديميتنا» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Our academy has two pitches.</bdi>",
     "<bdi dir=\"ltr\">His team is strong.</bdi>",
     "<bdi dir=\"ltr\">Her team plays well.</bdi>",
     "<bdi dir=\"ltr\">Their coach is new.</bdi>"
    ],
    "answer": 0,
    "why": "أكاديميتنا = our academy · Our academy has two pitches."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">Ali</bdi> → ؟",
    "options": [
     "<bdi dir=\"ltr\">their team</bdi>",
     "<bdi dir=\"ltr\">his team</bdi>",
     "<bdi dir=\"ltr\">her team</bdi>"
    ],
    "answer": 1,
    "why": "Ali مذكر → his."
   },
   {
    "q": "«أكاديميتنا» =؟",
    "options": [
     "<bdi dir=\"ltr\">your academy</bdi>",
     "<bdi dir=\"ltr\">their academy</bdi>",
     "<bdi dir=\"ltr\">our academy</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">his / her / our.</bdi>",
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
   "المنتظم: + <bdi dir=\"ltr\">s (balls)</bdi> أو + <bdi dir=\"ltr\">es</bdi> بعد <bdi dir=\"ltr\">s/x/ch/sh (boxes, matches).</bdi>",
   "الشاذ: <bdi dir=\"ltr\">foot</bdi> → <bdi dir=\"ltr\">feet</bdi> · <bdi dir=\"ltr\">man</bdi> → <bdi dir=\"ltr\">men</bdi> · <bdi dir=\"ltr\">child</bdi> → <bdi dir=\"ltr\">children</bdi> · <bdi dir=\"ltr\">person</bdi> → <bdi dir=\"ltr\">people.</bdi>",
   "في الملعب: <bdi dir=\"ltr\">players, cones, matches, children, people.</bdi>"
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
   "body": "+<bdi dir=\"ltr\">s</bdi> أو +<bdi dir=\"ltr\">es</bdi> بعد <bdi dir=\"ltr\">s/x/ch/sh.</bdi> والشاذ: <bdi dir=\"ltr\">foot</bdi>→<bdi dir=\"ltr\">feet</bdi> · <bdi dir=\"ltr\">man</bdi>→<bdi dir=\"ltr\">men</bdi> · <bdi dir=\"ltr\">child</bdi>→<bdi dir=\"ltr\">children</bdi> · <bdi dir=\"ltr\">person</bdi>→<bdi dir=\"ltr\">people.</bdi>",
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
    "prompt": "اكتب جمع: <bdi dir=\"ltr\">child, foot, match, player</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«players»</bdi>؟",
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
     "<bdi dir=\"ltr\">players</bdi>",
     "<bdi dir=\"ltr\">boxes</bdi>",
     "<bdi dir=\"ltr\">matches</bdi>",
     "<bdi dir=\"ltr\">children</bdi>"
    ],
    "answer": 2,
    "why": "مباريات = matches"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "teams.",
     "players,",
     "two",
     "Ten"
    ],
    "answer": "Ten players, two teams.",
    "ar": "عشر لاعيبة، فريقين.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«two boxes»</bdi> — إيه معناها؟",
    "options": [
     "أقدام سريعة، تمريرات سريعة.",
     "طفلين وكبير.",
     "ناس كتير هنا.",
     "صندوقين"
    ],
    "answer": 3,
    "why": "الجملة معناها: صندوقين"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «صناديق/مناطق» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Two boxes on the pitch.</bdi>",
     "<bdi dir=\"ltr\">Ten players.</bdi>",
     "<bdi dir=\"ltr\">Two matches this week.</bdi>",
     "<bdi dir=\"ltr\">The children are ready.</bdi>"
    ],
    "answer": 0,
    "why": "صناديق/مناطق = boxes · Two boxes on the pitch."
   }
  ],
  "quiz": [
   {
    "q": "جمع <bdi dir=\"ltr\">child</bdi>؟",
    "options": [
     "<bdi dir=\"ltr\">children</bdi>",
     "<bdi dir=\"ltr\">childs</bdi>",
     "<bdi dir=\"ltr\">childes</bdi>"
    ],
    "answer": 0,
    "why": "شاذ: children."
   },
   {
    "q": "جمع <bdi dir=\"ltr\">match</bdi>؟",
    "options": [
     "<bdi dir=\"ltr\">matchies</bdi>",
     "<bdi dir=\"ltr\">matches</bdi>",
     "<bdi dir=\"ltr\">matchs</bdi>"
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
   "intro": "جمعين: <bdi dir=\"ltr\">players / children.</bdi>",
   "bullets": [
    "+<bdi dir=\"ltr\">s</bdi> · وشاذ <bdi dir=\"ltr\">children</bdi>"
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
  "goal": "تطلب حاجة بأدب: <bdi dir=\"ltr\">Can I have…? / Could you…?</bdi>",
  "minutes": 20,
  "explain": [
   "<bdi dir=\"ltr\">Can I have…?</bdi> = ممكن آخد…؟ و <bdi dir=\"ltr\">Could you…?</bdi> = ممكن تعمل…؟ (أكتر أدبًا).",
   "في الأكاديمية هتطلب حاجات كتير: ملعب، أدوات، وقت.",
   "أضف <bdi dir=\"ltr\">please</bdi> في الآخر دايمًا — فرق كبير في العلاقة."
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
   "body": "<bdi dir=\"ltr\">Can I have…? / Could you…? + please.</bdi> والرد: <bdi dir=\"ltr\">Of course / Sure / No problem.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«can I have»</bdi>؟",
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
     "<bdi dir=\"ltr\">can I have</bdi>",
     "<bdi dir=\"ltr\">please</bdi>",
     "<bdi dir=\"ltr\">could you</bdi>",
     "<bdi dir=\"ltr\">thank you</bdi>"
    ],
    "answer": 2,
    "why": "ممكن تعمل = could you"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "cones,",
     "Can",
     "please?",
     "I",
     "have",
     "the"
    ],
    "answer": "Can I have the cones, please?",
    "ar": "ممكن المخاريط لو سمحت؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Of course.»</bdi> — إيه معناها؟",
    "options": [
     "ممكن تجيب الفستات؟",
     "ممكن تساعدني لو سمحت؟",
     "طبعًا، مفيش مشكلة.",
     "طبعًا."
    ],
    "answer": 3,
    "why": "الجملة معناها: طبعًا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «لو سمحت» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Please, sit down.</bdi>",
     "<bdi dir=\"ltr\">Can I have the ball?</bdi>",
     "<bdi dir=\"ltr\">Could you help me?</bdi>",
     "<bdi dir=\"ltr\">Thank you for your help.</bdi>"
    ],
    "answer": 0,
    "why": "لو سمحت = please · Please, sit down."
   }
  ],
  "quiz": [
   {
    "q": "أكتر أدبًا؟",
    "options": [
     "<bdi dir=\"ltr\">Help me!</bdi>",
     "<bdi dir=\"ltr\">You help.</bdi>",
     "<bdi dir=\"ltr\">Could you help me, please?</bdi>"
    ],
    "answer": 2,
    "why": "Could you + please = ألطف."
   },
   {
    "q": "«ممكن آخد» =؟",
    "options": [
     "<bdi dir=\"ltr\">Can I have…?</bdi>",
     "<bdi dir=\"ltr\">Can I go…?</bdi>",
     "<bdi dir=\"ltr\">Can I be…?</bdi>"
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">Can I have…, please?</bdi>",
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
  "goal": "تسأل بـ <bdi dir=\"ltr\">who / what / where / when</bdi> صح.",
  "minutes": 20,
  "explain": [
   "<bdi dir=\"ltr\">who</bdi> = مين (شخص) · <bdi dir=\"ltr\">what</bdi> = إيه (حاجة) · <bdi dir=\"ltr\">where</bdi> = فين (مكان) · <bdi dir=\"ltr\">when</bdi> = إمتى (وقت).",
   "الترتيب: كلمة السؤال + <bdi dir=\"ltr\">is/are/do +</bdi> الباقي: <bdi dir=\"ltr\">Where is the pitch? When is training?</bdi>",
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
   "body": "<bdi dir=\"ltr\">Who (</bdi>شخص) · <bdi dir=\"ltr\">What (</bdi>حاجة) · <bdi dir=\"ltr\">Where (</bdi>مكان) · <bdi dir=\"ltr\">When (</bdi>وقت) · <bdi dir=\"ltr\">Why (</bdi>سبب) · <bdi dir=\"ltr\">How (</bdi>طريقة).",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«who»</bdi>؟",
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
     "<bdi dir=\"ltr\">who</bdi>",
     "<bdi dir=\"ltr\">where</bdi>",
     "<bdi dir=\"ltr\">what</bdi>",
     "<bdi dir=\"ltr\">when</bdi>"
    ],
    "answer": 2,
    "why": "إيه = what"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "captain?",
     "the",
     "is",
     "Who"
    ],
    "answer": "Who is the captain?",
    "ar": "مين الكابتن؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Why did you stop?»</bdi> — إيه معناها؟",
    "options": [
     "فين المحطة؟",
     "الأتوبيس إمتى؟",
     "فين الكورة؟",
     "ليه وقفت؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: ليه وقفت؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «فين» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Where is the ball?</bdi>",
     "<bdi dir=\"ltr\">Who is the captain?</bdi>",
     "<bdi dir=\"ltr\">What is this?</bdi>",
     "<bdi dir=\"ltr\">When is training?</bdi>"
    ],
    "answer": 0,
    "why": "فين = where · Where is the ball?"
   }
  ],
  "quiz": [
   {
    "q": "«مين» =؟",
    "options": [
     "<bdi dir=\"ltr\">where</bdi>",
     "<bdi dir=\"ltr\">who</bdi>",
     "<bdi dir=\"ltr\">what</bdi>"
    ],
    "answer": 1,
    "why": "who = مين."
   },
   {
    "q": "«إمتى» =؟",
    "options": [
     "<bdi dir=\"ltr\">where</bdi>",
     "<bdi dir=\"ltr\">why</bdi>",
     "<bdi dir=\"ltr\">when</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">who / what / where.</bdi>",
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
   "الصيدلية: <bdi dir=\"ltr\">pharmacy</bdi> أو <bdi dir=\"ltr\">chemist.</bdi> الدكتور: <bdi dir=\"ltr\">doctor.</bdi>",
   "الجمل المهمة: <bdi dir=\"ltr\">I have a headache. / My knee hurts. / I need medicine.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«pharmacy»</bdi>؟",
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
     "<bdi dir=\"ltr\">pharmacy</bdi>",
     "<bdi dir=\"ltr\">medicine</bdi>",
     "<bdi dir=\"ltr\">doctor</bdi>",
     "<bdi dir=\"ltr\">headache</bdi>"
    ],
    "answer": 2,
    "why": "دكتور = doctor"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "knee",
     "hurts,",
     "I",
     "need",
     "a",
     "rest.",
     "My"
    ],
    "answer": "My knee hurts, I need a rest.",
    "ar": "ركبتي بتوجعني، محتاج راحة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I have a headache.»</bdi> — إيه معناها؟",
    "options": [
     "اللاعب عنده سخونية.",
     "فين الصيدلية؟",
     "محتاج راحة.",
     "عندي صداع."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي صداع."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «دوا» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I need medicine.</bdi>",
     "<bdi dir=\"ltr\">Where is the pharmacy?</bdi>",
     "<bdi dir=\"ltr\">I need a doctor.</bdi>",
     "<bdi dir=\"ltr\">I have a headache.</bdi>"
    ],
    "answer": 0,
    "why": "دوا = medicine · I need medicine."
   }
  ],
  "quiz": [
   {
    "q": "«عندي صداع» =؟",
    "options": [
     "<bdi dir=\"ltr\">I have a headache.</bdi>",
     "<bdi dir=\"ltr\">I am headache.</bdi>",
     "<bdi dir=\"ltr\">My head is headache.</bdi>"
    ],
    "answer": 0,
    "why": "I have a headache."
   },
   {
    "q": "<bdi dir=\"ltr\">medicine</bdi> معناها؟",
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
   "intro": "3 جمل: <bdi dir=\"ltr\">pain, medicine, doctor.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">My back hurts. I need medicine. I need a doctor.</bdi>"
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
  "goal": "توصف المكان والاتجاه: <bdi dir=\"ltr\">next to, behind, in front of, left, right.</bdi>",
  "minutes": 20,
  "explain": [
   "الاتجاهات: <bdi dir=\"ltr\">turn left, turn right, go straight, next to, behind, in front of.</bdi>",
   "في الملعب: <bdi dir=\"ltr\">«The winger is next to the striker.»</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«turn left»</bdi>؟",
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
     "<bdi dir=\"ltr\">turn left</bdi>",
     "<bdi dir=\"ltr\">straight</bdi>",
     "<bdi dir=\"ltr\">turn right</bdi>",
     "<bdi dir=\"ltr\">next to</bdi>"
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
     "front",
     "of",
     "the",
     "goal.",
     "Stand"
    ],
    "answer": "Stand in front of the goal.",
    "ar": "قف قدام المرمى.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Turn left.»</bdi> — إيه معناها؟",
    "options": [
     "العب بين الخطوط.",
     "لُف شمال، وبعدها على طول.",
     "الصيدلية جنب البنك.",
     "لُف شمال."
    ],
    "answer": 3,
    "why": "الجملة معناها: لُف شمال."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «على طول» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Go straight.</bdi>",
     "<bdi dir=\"ltr\">Turn left at the corner.</bdi>",
     "<bdi dir=\"ltr\">Turn right, please.</bdi>",
     "<bdi dir=\"ltr\">The winger is next to him.</bdi>"
    ],
    "answer": 0,
    "why": "على طول = straight · Go straight."
   }
  ],
  "quiz": [
   {
    "q": "«جنب» =؟",
    "options": [
     "<bdi dir=\"ltr\">behind</bdi>",
     "<bdi dir=\"ltr\">inside</bdi>",
     "<bdi dir=\"ltr\">next to</bdi>"
    ],
    "answer": 2,
    "why": "next to = جنب."
   },
   {
    "q": "«بين الخطوط» =؟",
    "options": [
     "<bdi dir=\"ltr\">between the lines</bdi>",
     "<bdi dir=\"ltr\">behind the lines</bdi>",
     "<bdi dir=\"ltr\">over the lines</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">left, right, next to.</bdi>",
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
   "التعريف في الجهاز الفني: <bdi dir=\"ltr\">«This is Ali, my assistant.» «He is the physio.»</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«meet»</bdi>؟",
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
     "<bdi dir=\"ltr\">meet</bdi>",
     "<bdi dir=\"ltr\">works with</bdi>",
     "<bdi dir=\"ltr\">staff</bdi>",
     "<bdi dir=\"ltr\">new</bdi>"
    ],
    "answer": 2,
    "why": "جهاز فني = staff"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "This",
     "assistant.",
     "is",
     "Ali,",
     "my"
    ],
    "answer": "This is Ali, my assistant.",
    "ar": "ده علي، مساعدي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Welcome!»</bdi> — إيه معناها؟",
    "options": [
     "بيشتغل مع تحت <bdi dir=\"ltr\">12.</bdi>",
     "فرصة سعيدة.",
     "أهلاً بيك في الأكاديمية.",
     "أهلاً!"
    ],
    "answer": 3,
    "why": "الجملة معناها: أهلاً!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بيشتغل مع» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">He works with the under-12 team.</bdi>",
     "<bdi dir=\"ltr\">Nice to meet you.</bdi>",
     "<bdi dir=\"ltr\">This is the staff.</bdi>",
     "<bdi dir=\"ltr\">He is new here.</bdi>"
    ],
    "answer": 0,
    "why": "بيشتغل مع = works with · He works with the under-12 team."
   }
  ],
  "quiz": [
   {
    "q": "«ده علي، مساعدي» =؟",
    "options": [
     "<bdi dir=\"ltr\">Ali is this my assistant.</bdi>",
     "<bdi dir=\"ltr\">This is Ali, my assistant.</bdi>",
     "<bdi dir=\"ltr\">This Ali my assistant.</bdi>"
    ],
    "answer": 1,
    "why": "This is + الاسم."
   },
   {
    "q": "<bdi dir=\"ltr\">works with</bdi> معناها؟",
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">This is Ali.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">This is +</bdi> اسم"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«staff meeting»</bdi>؟",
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
     "<bdi dir=\"ltr\">staff meeting</bdi>",
     "<bdi dir=\"ltr\">note</bdi>",
     "<bdi dir=\"ltr\">report</bdi>",
     "<bdi dir=\"ltr\">list</bdi>"
    ],
    "answer": 2,
    "why": "تقرير = report"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "five.",
     "at",
     "meeting",
     "Staff"
    ],
    "answer": "Staff meeting at five.",
    "ar": "اجتماع الجهاز الساعة خمسة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I have a list.»</bdi> — إيه معناها؟",
    "options": [
     "اكتب تقرير قصير.",
     "أشوفك الأسبوع الجاي.",
     "اجتماع الجهاز الساعة خمسة.",
     "عندي قائمة."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي قائمة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ملاحظة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Write a note.</bdi>",
     "<bdi dir=\"ltr\">The staff meeting is at five.</bdi>",
     "<bdi dir=\"ltr\">Write a short report.</bdi>",
     "<bdi dir=\"ltr\">This is the list.</bdi>"
    ],
    "answer": 0,
    "why": "ملاحظة = note · Write a note."
   }
  ],
  "quiz": [
   {
    "q": "«مين المدرب؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">Who is the coach?</bdi>",
     "<bdi dir=\"ltr\">Where is the coach?</bdi>",
     "<bdi dir=\"ltr\">What is the coach?</bdi>"
    ],
    "answer": 0,
    "why": "who = مين."
   },
   {
    "q": "«ممكن آخد الملعب؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">I have pitch?</bdi>",
     "<bdi dir=\"ltr\">Can I have the pitch?</bdi>",
     "<bdi dir=\"ltr\">Can I go the pitch?</bdi>"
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
    "<bdi dir=\"ltr\">Who is…?</bdi> · <bdi dir=\"ltr\">How old is…?</bdi> · <bdi dir=\"ltr\">his team</bdi> · <bdi dir=\"ltr\">children</bdi> · <bdi dir=\"ltr\">Can I have…?</bdi>"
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
  "goal": "تراجع أهم <bdi dir=\"ltr\">150</bdi> كلمة اتعلمتها من أول التطبيق لحد هنا.",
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
    "prompt": "قول <bdi dir=\"ltr\">15</bdi> كلمة من غير ما تبص",
    "model": "coach, player, team, match, pitch, ball, pass, shoot, goal, training, session, drill, warm-up, fitness, plan"
   },
   {
    "type": "write",
    "prompt": "اكتب <bdi dir=\"ltr\">10</bdi> كلمات كورة",
    "model": "ball, pitch, goal, team, coach, player, match, pass, shoot, drill"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«coach»</bdi>؟",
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
     "<bdi dir=\"ltr\">coach</bdi>",
     "<bdi dir=\"ltr\">team</bdi>",
     "<bdi dir=\"ltr\">player</bdi>",
     "<bdi dir=\"ltr\">match</bdi>"
    ],
    "answer": 2,
    "why": "لاعب = player"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "is",
     "for",
     "match.",
     "team",
     "ready",
     "the"
    ],
    "answer": "The team is ready for the match.",
    "ar": "الفريق جاهز للمباراة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«coach»</bdi> — إيه معناها؟",
    "options": [
     "خطّط الحصة قبل التدريب.",
     "بشتغل كل يوم.",
     "محتاج مية.",
     "مدرب"
    ],
    "answer": 3,
    "why": "الجملة معناها: مدرب"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «فريق» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The team is ready.</bdi>",
     "<bdi dir=\"ltr\">This is the coach.</bdi>",
     "<bdi dir=\"ltr\">This is a player.</bdi>",
     "<bdi dir=\"ltr\">This is a match.</bdi>"
    ],
    "answer": 0,
    "why": "فريق = team · The team is ready."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">session</bdi> معناها؟",
    "options": [
     "مباراة",
     "ملعب",
     "حصة تدريب"
    ],
    "answer": 2,
    "why": "session = حصة."
   },
   {
    "q": "<bdi dir=\"ltr\">recovery</bdi> معناها؟",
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
   "intro": "<bdi dir=\"ltr\">10</bdi> كلمات بس.",
   "bullets": [
    "<bdi dir=\"ltr\">coach</bdi> · <bdi dir=\"ltr\">player</bdi> · <bdi dir=\"ltr\">team</bdi> · <bdi dir=\"ltr\">ball</bdi> · <bdi dir=\"ltr\">pass</bdi> · <bdi dir=\"ltr\">shoot</bdi> · <bdi dir=\"ltr\">goal</bdi> · <bdi dir=\"ltr\">pitch</bdi> · <bdi dir=\"ltr\">match</bdi> · <bdi dir=\"ltr\">plan</bdi>"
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
  "goal": "تراجع الأصوات الصعبة <bdi dir=\"ltr\">P / V / TH / NG</bdi> وتسمع نفسك.",
  "minutes": 20,
  "explain": [
   "الأصوات دي هي اللي بتفرّق بين مدرب مفهوم ومدرب مش مفهوم.",
   "<bdi dir=\"ltr\">P</bdi> = پ (نفخة)، <bdi dir=\"ltr\">V</bdi> = ڤ (صوت)، <bdi dir=\"ltr\">TH</bdi> = ث/ذ (لسان بين الأسنان)، <bdi dir=\"ltr\">NG</bdi> = صوت أنفي.",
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
    "prompt": "قول الأزواج: <bdi dir=\"ltr\">pass/bass</bdi> · <bdi dir=\"ltr\">voice/face</bdi> · <bdi dir=\"ltr\">three/tree</bdi>",
    "model": "pass, bass, voice, face, three, tree"
   },
   {
    "type": "write",
    "prompt": "اكتب 3 كلمات فيها <bdi dir=\"ltr\">p</bdi>",
    "model": "pass, pitch, player"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«pass»</bdi>؟",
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
     "<bdi dir=\"ltr\">pass</bdi>",
     "<bdi dir=\"ltr\">voice</bdi>",
     "<bdi dir=\"ltr\">bass</bdi>",
     "<bdi dir=\"ltr\">face</bdi>"
    ],
    "answer": 2,
    "why": "طبقة صوت غليظة = bass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "with",
     "foot.",
     "your",
     "Pass",
     "left"
    ],
    "answer": "Pass with your left foot.",
    "ar": "مرّر بقدمك الشمال.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«pass»</bdi> — إيه معناها؟",
    "options": [
     "استخدم صوتك في الملعب.",
     "كويس جدًا، شكرًا.",
     "تلات تذاكر لو سمحت.",
     "پاس"
    ],
    "answer": 3,
    "why": "الجملة معناها: پاس"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «صوت» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Use your voice.</bdi>",
     "<bdi dir=\"ltr\">Pass the ball.</bdi>",
     "<bdi dir=\"ltr\">Not a football word.</bdi>",
     "<bdi dir=\"ltr\">Face the ball.</bdi>"
    ],
    "answer": 0,
    "why": "صوت = voice · Use your voice."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">V</bdi> بتتنطق؟",
    "options": [
     "ب",
     "ڤ",
     "ف"
    ],
    "answer": 1,
    "why": "V = ڤ."
   },
   {
    "q": "<bdi dir=\"ltr\">TH</bdi> في <bdi dir=\"ltr\">three</bdi>؟",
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
   "intro": "صوت واحد: <bdi dir=\"ltr\">P.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">pass</bdi> = پاس مش باس"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«name»</bdi>؟",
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
     "<bdi dir=\"ltr\">name</bdi>",
     "<bdi dir=\"ltr\">position</bdi>",
     "<bdi dir=\"ltr\">age</bdi>",
     "<bdi dir=\"ltr\">strength</bdi>"
    ],
    "answer": 2,
    "why": "عمر = age"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "passing",
     "Strength:",
     "vision."
    ],
    "answer": "Strength: passing and vision.",
    "ar": "القوة: التمرير والرؤية.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«What is your position?»</bdi> — إيه معناها؟",
    "options": [
     "المركز: وسط ملعب.",
     "اكتب اسمك وعمرك.",
     "الضعف: القدم الشمال.",
     "مركزك إيه؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: مركزك إيه؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مركز» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Position: winger.</bdi>",
     "<bdi dir=\"ltr\">His name is Ali.</bdi>",
     "<bdi dir=\"ltr\">Age: twelve.</bdi>",
     "<bdi dir=\"ltr\">Strength: speed.</bdi>"
    ],
    "answer": 0,
    "why": "مركز = position · Position: winger."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">strength</bdi> معناها في البطاقة؟",
    "options": [
     "نقطة قوة",
     "طول",
     "سرعة"
    ],
    "answer": 0,
    "why": "strength = نقطة القوة."
   },
   {
    "q": "<bdi dir=\"ltr\">weakness</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">name</bdi> · <bdi dir=\"ltr\">age</bdi> · <bdi dir=\"ltr\">position</bdi> · <bdi dir=\"ltr\">strength</bdi>"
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
   "استخدم اللي اتعلمته: <bdi dir=\"ltr\">I am</bdi> · <bdi dir=\"ltr\">I work</bdi> · <bdi dir=\"ltr\">my team</bdi> · <bdi dir=\"ltr\">I usually.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«write»</bdi>؟",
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
     "<bdi dir=\"ltr\">write</bdi>",
     "<bdi dir=\"ltr\">about</bdi>",
     "<bdi dir=\"ltr\">sentence</bdi>",
     "<bdi dir=\"ltr\">favorite</bdi>"
    ],
    "answer": 2,
    "why": "جملة = sentence"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players.",
     "young",
     "training",
     "enjoy",
     "I"
    ],
    "answer": "I enjoy training young players.",
    "ar": "بستمتع بتدريب الصغيرين.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am a coach.»</bdi> — إيه معناها؟",
    "options": [
     "تمريني المفضل التمرير.",
     "بستمتع بشغلي.",
     "أكلي المفضل الرز.",
     "أنا مدرب."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا مدرب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «عن» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">About me.</bdi>",
     "<bdi dir=\"ltr\">Write five sentences.</bdi>",
     "<bdi dir=\"ltr\">One sentence, please.</bdi>",
     "<bdi dir=\"ltr\">My favorite drill.</bdi>"
    ],
    "answer": 0,
    "why": "عن = about · About me."
   }
  ],
  "quiz": [
   {
    "q": "«أنا بستمتع» =؟",
    "options": [
     "<bdi dir=\"ltr\">I like it much</bdi>",
     "<bdi dir=\"ltr\">I am enjoy</bdi>",
     "<bdi dir=\"ltr\">I enjoy</bdi>"
    ],
    "answer": 2,
    "why": "I enjoy + اسم/فعل+ing."
   },
   {
    "q": "<bdi dir=\"ltr\">because</bdi> بتوضح؟",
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
    "<bdi dir=\"ltr\">My name is…</bdi> · <bdi dir=\"ltr\">I am a coach</bdi> · <bdi dir=\"ltr\">I work with…</bdi>"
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
  "goal": "تتكلم <bdi dir=\"ltr\">60</bdi> ثانية عن شغلك من غير توقف.",
  "minutes": 20,
  "explain": [
   "الـ<bdi dir=\"ltr\">60</bdi> ثانية دي هي أول اختبار حقيقي: تقدر تتكلم عن شغلك؟",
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
    "prompt": "اتكلم <bdi dir=\"ltr\">60</bdi> ثانية عن شغلك",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«speak»</bdi>؟",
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
     "<bdi dir=\"ltr\">speak</bdi>",
     "<bdi dir=\"ltr\">hard</bdi>",
     "<bdi dir=\"ltr\">job</bdi>",
     "<bdi dir=\"ltr\">easy</bdi>"
    ],
    "answer": 2,
    "why": "شغل = job"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "English.",
     "coach",
     "is",
     "My",
     "in",
     "to",
     "goal"
    ],
    "answer": "My goal is to coach in English.",
    "ar": "هدفي أدرب بالإنجليزي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«My goal is B1.»</bdi> — إيه معناها؟",
    "options": [
     "التحدي هو اللغة.",
     "شغلي كويس.",
     "الجزء الصعب الإنجليزي.",
     "هدفي <bdi dir=\"ltr\">B1.</bdi>"
    ],
    "answer": 3,
    "why": "الجملة معناها: هدفي B1."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «صعب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The hardest part is planning.</bdi>",
     "<bdi dir=\"ltr\">Speak slowly.</bdi>",
     "<bdi dir=\"ltr\">My job is coaching.</bdi>",
     "<bdi dir=\"ltr\">Passing is easy for him.</bdi>"
    ],
    "answer": 0,
    "why": "صعب = hard · The hardest part is planning."
   }
  ],
  "quiz": [
   {
    "q": "أهم حاجة في الكلام <bdi dir=\"ltr\">60</bdi> ثانية؟",
    "options": [
     "تستخدم كلمات صعبة",
     "متسكتش",
     "تتكلم بسرعة"
    ],
    "answer": 1,
    "why": "الاستمرار أهم من الكمال."
   },
   {
    "q": "<bdi dir=\"ltr\">challenge</bdi> معناها؟",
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
   "intro": "3 جمل بس في <bdi dir=\"ltr\">20</bdi> ثانية.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«hear»</bdi>؟",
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
     "<bdi dir=\"ltr\">hear</bdi>",
     "<bdi dir=\"ltr\">mean</bdi>",
     "<bdi dir=\"ltr\">say</bdi>",
     "<bdi dir=\"ltr\">repeat</bdi>"
    ],
    "answer": 2,
    "why": "يقول = say"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "please.",
     "instruction,",
     "the",
     "Repeat"
    ],
    "answer": "Repeat the instruction, please.",
    "ar": "كرر التعليمات لو سمحت.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Sorry?»</bdi> — إيه معناها؟",
    "options": [
     "إنت فاهم؟",
     "معلش، قلت إيه؟",
     "فهمت دلوقتي.",
     "معلش؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: معلش؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يعني» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">What does it mean?</bdi>",
     "<bdi dir=\"ltr\">I can't hear you.</bdi>",
     "<bdi dir=\"ltr\">What did you say?</bdi>",
     "<bdi dir=\"ltr\">Repeat, please.</bdi>"
    ],
    "answer": 0,
    "why": "يعني = mean · What does it mean?"
   }
  ],
  "quiz": [
   {
    "q": "«قلت إيه؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">What did you say?</bdi>",
     "<bdi dir=\"ltr\">What you said?</bdi>",
     "<bdi dir=\"ltr\">Say what?</bdi>"
    ],
    "answer": 0,
    "why": "What did you say?"
   },
   {
    "q": "<bdi dir=\"ltr\">mean</bdi> معناها؟",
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">Sorry?</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">Sorry?</bdi> = معلش؟"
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
  "goal": "تتجنب أشهر 8 أخطاء بيعملها المصري في <bdi dir=\"ltr\">A1.</bdi>",
  "minutes": 22,
  "explain": [
   "الأخطاء دي مش عيب — دي حاجات كلنا بنعملها، وليها سبب واضح.",
   "١) تسيب <bdi dir=\"ltr\">a: «I am coach»</bdi> → الصح: <bdi dir=\"ltr\">I am a coach.</bdi>",
   "٢) تنطق <bdi dir=\"ltr\">P</bdi> زي <bdi dir=\"ltr\">B.</bdi> ٣) تضيف حركة بين الساكنين. ٤) تنسى -<bdi dir=\"ltr\">s</bdi> مع <bdi dir=\"ltr\">he/she.</bdi>",
   "٥) تقول <bdi dir=\"ltr\">«I have 18 years»</bdi> → الصح: <bdi dir=\"ltr\">I am 18.</bdi> ٦) تخلط <bdi dir=\"ltr\">his/her.</bdi>",
   "٧) تقول <bdi dir=\"ltr\">«I go to home»</bdi> → الصح: <bdi dir=\"ltr\">I go home.</bdi> ٨) تترجم حرفيًا من العربي."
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
    "prompt": "صلّح: <bdi dir=\"ltr\">I am coach. I have 18 years. He pass the ball.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«mistake»</bdi>؟",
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
     "<bdi dir=\"ltr\">mistake</bdi>",
     "<bdi dir=\"ltr\">wrong</bdi>",
     "<bdi dir=\"ltr\">correct</bdi>",
     "<bdi dir=\"ltr\">try</bdi>"
    ],
    "answer": 2,
    "why": "صح = correct"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "passes",
     "He",
     "ball.",
     "the"
    ],
    "answer": "He passes the ball.",
    "ar": "هو بيمرر الكورة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am a coach.»</bdi> — إيه معناها؟",
    "options": [
     "فريقها جاهز.",
     "عندي <bdi dir=\"ltr\">18</bdi> سنة.",
     "بروح البيت.",
     "أنا مدرب."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا مدرب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «غلط (صفة)» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">This is wrong.</bdi>",
     "<bdi dir=\"ltr\">One mistake, no problem.</bdi>",
     "<bdi dir=\"ltr\">That is correct.</bdi>",
     "<bdi dir=\"ltr\">Try again.</bdi>"
    ],
    "answer": 0,
    "why": "غلط (صفة) = wrong · This is wrong."
   }
  ],
  "quiz": [
   {
    "q": "الصح: «أنا مدرب»",
    "options": [
     "<bdi dir=\"ltr\">I am coach.</bdi>",
     "<bdi dir=\"ltr\">I coach am.</bdi>",
     "<bdi dir=\"ltr\">I am a coach.</bdi>"
    ],
    "answer": 2,
    "why": "لازم a قبل الوظيفة."
   },
   {
    "q": "الصح: «عندي <bdi dir=\"ltr\">18</bdi> سنة»",
    "options": [
     "<bdi dir=\"ltr\">I am 18 years old.</bdi>",
     "<bdi dir=\"ltr\">I have 18 years.</bdi>",
     "<bdi dir=\"ltr\">I am 18 years.</bdi>"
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
   "intro": "خطأين بس: <bdi dir=\"ltr\">a +</bdi> العمر.",
   "bullets": [
    "<bdi dir=\"ltr\">I am a coach</bdi> · <bdi dir=\"ltr\">I am 18 years old</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«project»</bdi>؟",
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
     "<bdi dir=\"ltr\">project</bdi>",
     "<bdi dir=\"ltr\">organisation</bdi>",
     "<bdi dir=\"ltr\">aim</bdi>",
     "<bdi dir=\"ltr\">equipment</bdi>"
    ],
    "answer": 2,
    "why": "هدف = aim"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "pressure.",
     "under",
     "passing",
     "is",
     "aim",
     "The"
    ],
    "answer": "The aim is passing under pressure.",
    "ar": "الهدف التمرير تحت الضغط.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Good progress!»</bdi> — إيه معناها؟",
    "options": [
     "الأدوات: عشر كور، عشرين مخروط.",
     "الهدف إيه؟",
     "قاعدة واحدة: لمستين.",
     "تقدم كويس!"
    ],
    "answer": 3,
    "why": "الجملة معناها: تقدم كويس!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تنظيم» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Organisation: two lines.</bdi>",
     "<bdi dir=\"ltr\">This is my project.</bdi>",
     "<bdi dir=\"ltr\">The aim is passing.</bdi>",
     "<bdi dir=\"ltr\">Equipment: balls and cones.</bdi>"
    ],
    "answer": 0,
    "why": "تنظيم = organisation · Organisation: two lines."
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
    "q": "<bdi dir=\"ltr\">equipment</bdi> معناها؟",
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
   "intro": "3 جمل بس: <bdi dir=\"ltr\">aim / organisation / time.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">The aim is passing. Two lines. Ten minutes.</bdi>"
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
   "الاختبار ده بيجمع كل حاجة في <bdi dir=\"ltr\">A1.1: be</bdi>، الملكية، الأوامر، الوقت، الحصة، الوظايف، الأسئلة.",
   "لو عدّيت، إنت جاهز لـ <bdi dir=\"ltr\">A1.2 (</bdi>روتين الحصة ومهارات اللعب).",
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
    "prompt": "اتكلم <bdi dir=\"ltr\">60</bdi> ثانية عن شغلك",
    "model": "I am a football coach. I work in Cairo with young players. We train twice a week. My goal is to coach in English."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«exam»</bdi>؟",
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
     "<bdi dir=\"ltr\">exam</bdi>",
     "<bdi dir=\"ltr\">fail</bdi>",
     "<bdi dir=\"ltr\">pass</bdi>",
     "<bdi dir=\"ltr\">score</bdi>"
    ],
    "answer": 2,
    "why": "ينجح = pass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "reading,",
     "Four",
     "writing,",
     "skills:",
     "speaking.",
     "listening,"
    ],
    "answer": "Four skills: listening, reading, writing, speaking.",
    "ar": "أربع مهارات: استماع، قراءة، كتابة، كلام.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I passed!»</bdi> — إيه معناها؟",
    "options": [
     "درجة كويسة، برافو.",
     "النتيجة كويسة.",
     "أنا مدرب.",
     "نجحت!"
    ],
    "answer": 3,
    "why": "الجملة معناها: نجحت!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يفشل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Don't worry if you fail.</bdi>",
     "<bdi dir=\"ltr\">The exam is short.</bdi>",
     "<bdi dir=\"ltr\">You pass the test.</bdi>",
     "<bdi dir=\"ltr\">Good score.</bdi>"
    ],
    "answer": 0,
    "why": "يفشل = fail · Don't worry if you fail."
   }
  ],
  "quiz": [
   {
    "q": "«نجحت» =؟",
    "options": [
     "<bdi dir=\"ltr\">I passed.</bdi>",
     "<bdi dir=\"ltr\">I pass.</bdi>",
     "<bdi dir=\"ltr\">I am pass.</bdi>"
    ],
    "answer": 0,
    "why": "الماضي: passed."
   },
   {
    "q": "<bdi dir=\"ltr\">score</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">I am a coach</bdi> · <bdi dir=\"ltr\">my team</bdi> · <bdi dir=\"ltr\">he passes</bdi> · <bdi dir=\"ltr\">for ten minutes</bdi> · <bdi dir=\"ltr\">Can I have…?</bdi>"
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
   "الخطة: 3 دروس من <bdi dir=\"ltr\">A1.2 +</bdi> مراجعة يومية <bdi dir=\"ltr\">10</bdi> دقايق.",
   "مراجعة الأخطاء: افتح «تقدمي» وشوف أنهي بُعد أقل من <bdi dir=\"ltr\">80%.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«next week»</bdi>؟",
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
     "<bdi dir=\"ltr\">next week</bdi>",
     "<bdi dir=\"ltr\">goal</bdi>",
     "<bdi dir=\"ltr\">daily</bdi>",
     "<bdi dir=\"ltr\">mistake</bdi>"
    ],
    "answer": 2,
    "why": "يومي = daily"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "with",
     "Plan",
     "the",
     "the",
     "staff.",
     "week"
    ],
    "answer": "Plan the week with the staff.",
    "ar": "خطّط الأسبوع مع الجهاز.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«My goal is A1.2.»</bdi> — إيه معناها؟",
    "options": [
     "راجع أخطاء المباراة.",
     "الأسبوع الجاي أبدأ تاني.",
     "تدريب يومي.",
     "هدفي <bdi dir=\"ltr\">A1.2.</bdi>"
    ],
    "answer": 3,
    "why": "الجملة معناها: هدفي A1.2."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «هدف» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">My goal is A1.2.</bdi>",
     "<bdi dir=\"ltr\">Next week, three lessons.</bdi>",
     "<bdi dir=\"ltr\">Daily review.</bdi>",
     "<bdi dir=\"ltr\">Review your mistakes.</bdi>"
    ],
    "answer": 0,
    "why": "هدف = goal · My goal is A1.2."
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
    "q": "<bdi dir=\"ltr\">daily</bdi> معناها؟",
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
    "3 دروس + مراجعة <bdi dir=\"ltr\">10</bdi> دقايق يوميًا"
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
   "المضارع البسيط للروتين والحقائق: <bdi dir=\"ltr\">I coach, you train, he plays, they run.</bdi>",
   "مع <bdi dir=\"ltr\">he/she/it</bdi> الفعل بياخد <bdi dir=\"ltr\">s: plays, trains, runs.</bdi> وممكن <bdi dir=\"ltr\">es: goes, watches, passes.</bdi>",
   "دي القاعدة اللي هتستخدمها في أغلب كلامك اليومي."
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
     "e": "He watches a video.",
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
    "en": "play",
    "ar": "يلعبوا",
    "pron": "پلاي",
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
    "en": "follow",
    "ar": "يمشي على (خطة)",
    "pron": "فولو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I follow my plan.",
     "a": "بمشي على خطتي"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "<bdi dir=\"ltr\">he/she/it + s</bdi>",
   "body": "<bdi dir=\"ltr\">I/we/you/they +</bdi> فعل مجرد · <bdi dir=\"ltr\">he/she/it +</bdi> فعل + <bdi dir=\"ltr\">s (</bdi>أو <bdi dir=\"ltr\">es</bdi> بعد <bdi dir=\"ltr\">s/x/ch/sh: passes, watches, goes).</bdi>",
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
    "prompt": "اكتب 4 جمل: <bdi dir=\"ltr\">I / he / she / they</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«plays»</bdi>؟",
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
     "<bdi dir=\"ltr\">plays</bdi>",
     "<bdi dir=\"ltr\">goes</bdi>",
     "<bdi dir=\"ltr\">trains</bdi>",
     "<bdi dir=\"ltr\">watches</bdi>"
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
     "moves.",
     "and",
     "passes"
    ],
    "answer": "He passes and moves.",
    "ar": "بيمرر ويتحرك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He plays.»</bdi> — إيه معناها؟",
    "options": [
     "بيتدربوا يوم التلات.",
     "هو بيشتغل في بنك.",
     "هم بيلعبوا كورة.",
     "هو بيلعب."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو بيلعب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يروح (هو)» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">He goes to the pitch.</bdi>",
     "<bdi dir=\"ltr\">He plays every day.</bdi>",
     "<bdi dir=\"ltr\">She trains twice a week.</bdi>",
     "<bdi dir=\"ltr\">He watches a video.</bdi>"
    ],
    "answer": 0,
    "why": "يروح (هو) = goes · He goes to the pitch."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">he + pass</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">he passing</bdi>",
     "<bdi dir=\"ltr\">he passes</bdi>",
     "<bdi dir=\"ltr\">he pass</bdi>"
    ],
    "answer": 1,
    "why": "+es بعد s."
   },
   {
    "q": "<bdi dir=\"ltr\">they + train</bdi> =؟",
    "options": [
     "<bdi dir=\"ltr\">they trains</bdi>",
     "<bdi dir=\"ltr\">they training</bdi>",
     "<bdi dir=\"ltr\">they train</bdi>"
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
     "front": "play",
     "back": "يلعبوا"
    },
    {
     "front": "go",
     "back": "يروح"
    },
    {
     "front": "follow",
     "back": "يمشي على (خطة)"
    }
   ],
   "prev": [
    "U1-5-L10"
   ]
  },
  "simpler": {
   "intro": "جملتين: <bdi dir=\"ltr\">He plays / They play.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">he + s</bdi> · <bdi dir=\"ltr\">they</bdi> من غير <bdi dir=\"ltr\">s</bdi>"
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
  "goal": "تسأل وتنفي بالمضارع البسيط بـ <bdi dir=\"ltr\">do/does.</bdi>",
  "minutes": 22,
  "explain": [
   "السؤال: <bdi dir=\"ltr\">Do you coach? / Does he play?</bdi> — والفعل بيرجع مجرد بعد <bdi dir=\"ltr\">does.</bdi>",
   "النفي: <bdi dir=\"ltr\">I don't coach on Sunday. / He doesn't play today.</bdi>",
   "الفرق المهم: <bdi dir=\"ltr\">Does he play?</bdi> مش <bdi dir=\"ltr\">Does he plays?</bdi>"
  ],
  "words": [
   {
    "en": "do you",
    "ar": "هل …؟ (سؤال للمخاطب)",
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
    "ar": "هل …؟ (سؤال للغائب)",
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
    "ar": "ما…ش (نفي)",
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
    "pos": "ظرف",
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
    "pos": "ظرف",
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
   "title": "<bdi dir=\"ltr\">do / does</bdi>",
   "body": "<bdi dir=\"ltr\">Do I/you/we/they +</bdi> فعل؟ · <bdi dir=\"ltr\">Does he/she/it +</bdi> فعل؟ والنفي: <bdi dir=\"ltr\">don't / doesn't +</bdi> فعل.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«do you»</bdi>؟",
    "options": [
     "هل …؟ (سؤال للغائب)",
     "هل …؟ (سؤال للمخاطب)",
     "ما…ش (نفي)",
     "مش (هو)"
    ],
    "answer": 1,
    "why": "do you = هل …؟ (سؤال للمخاطب)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هل …؟ (سؤال للغائب)» — أنهي كلمة إنجليزية؟",
    "options": [
     "<bdi dir=\"ltr\">do you</bdi>",
     "<bdi dir=\"ltr\">don't</bdi>",
     "<bdi dir=\"ltr\">does he</bdi>",
     "<bdi dir=\"ltr\">doesn't</bdi>"
    ],
    "answer": 2,
    "why": "هل …؟ (سؤال للغائب) = does he"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "train",
     "Does",
     "today?",
     "he"
    ],
    "answer": "Does he train today?",
    "ar": "هو بيتدرب النهاردة؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Do you coach?»</bdi> — إيه معناها؟",
    "options": [
     "هو مش بيمرر كفاية.",
     "إنت بتشتغل هنا؟",
     "أنا مش بشرب قهوة.",
     "إنت بتدرب؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: إنت بتدرب؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ما…ش (نفي)» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I don't work on Friday.</bdi>",
     "<bdi dir=\"ltr\">Do you coach here?</bdi>",
     "<bdi dir=\"ltr\">Does he play?</bdi>",
     "<bdi dir=\"ltr\">He doesn't train today.</bdi>"
    ],
    "answer": 0,
    "why": "ما…ش (نفي) = don't · I don't work on Friday."
   }
  ],
  "quiz": [
   {
    "q": "السؤال الصح:",
    "options": [
     "<bdi dir=\"ltr\">Does he play?</bdi>",
     "<bdi dir=\"ltr\">Does he plays?</bdi>",
     "<bdi dir=\"ltr\">Do he play?</bdi>"
    ],
    "answer": 0,
    "why": "does + فعل مجرد."
   },
   {
    "q": "«هو مش بيتدرب» =؟",
    "options": [
     "<bdi dir=\"ltr\">He not train.</bdi>",
     "<bdi dir=\"ltr\">He doesn't train.</bdi>",
     "<bdi dir=\"ltr\">He don't train.</bdi>"
    ],
    "answer": 1,
    "why": "he → doesn't."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "do you",
     "back": "هل …؟ (سؤال للمخاطب)"
    },
    {
     "front": "does he",
     "back": "هل …؟ (سؤال للغائب)"
    },
    {
     "front": "don't",
     "back": "ما…ش (نفي)"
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
   "intro": "صيغتين: <bdi dir=\"ltr\">Do you…? / Does he…?</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">Do you coach?</bdi> · <bdi dir=\"ltr\">Does he play?</bdi>"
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
   "الروتين بيتقال بالترتيب: <bdi dir=\"ltr\">I wake up</bdi> → <bdi dir=\"ltr\">I go to the pitch</bdi> → <bdi dir=\"ltr\">I plan</bdi> → <bdi dir=\"ltr\">I coach</bdi> → <bdi dir=\"ltr\">I go home.</bdi>",
   "استخدم ظروف التكرار: <bdi dir=\"ltr\">usually, then, after that, finally.</bdi>",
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
    "pos": "ظرف",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«wake up»</bdi>؟",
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
     "<bdi dir=\"ltr\">wake up</bdi>",
     "<bdi dir=\"ltr\">prepare</bdi>",
     "<bdi dir=\"ltr\">arrive</bdi>",
     "<bdi dir=\"ltr\">finish</bdi>"
    ],
    "answer": 2,
    "why": "يوصل = arrive"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players.",
     "before",
     "I",
     "the",
     "arrive"
    ],
    "answer": "I arrive before the players.",
    "ar": "بوصل قبل اللاعيبة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I wake up at six.»</bdi> — إيه معناها؟",
    "options": [
     "بجهّز الحصة الساعة أربعة.",
     "بروح البيت الساعة تسعة.",
     "بخلص الساعة تسعة.",
     "بصحى الساعة ستة."
    ],
    "answer": 3,
    "why": "الجملة معناها: بصحى الساعة ستة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يجهّز» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I prepare the session.</bdi>",
     "<bdi dir=\"ltr\">I wake up at six.</bdi>",
     "<bdi dir=\"ltr\">I arrive at five.</bdi>",
     "<bdi dir=\"ltr\">I finish at nine.</bdi>"
    ],
    "answer": 0,
    "why": "يجهّز = prepare · I prepare the session."
   }
  ],
  "quiz": [
   {
    "q": "«بصحى بدري» =؟",
    "options": [
     "<bdi dir=\"ltr\">I wake up late.</bdi>",
     "<bdi dir=\"ltr\">I go up early.</bdi>",
     "<bdi dir=\"ltr\">I wake up early.</bdi>"
    ],
    "answer": 2,
    "why": "wake up = يصحى."
   },
   {
    "q": "«بجهّز الحصة» =؟",
    "options": [
     "<bdi dir=\"ltr\">I prepare the session.</bdi>",
     "<bdi dir=\"ltr\">I finish the session.</bdi>",
     "<bdi dir=\"ltr\">I eat the session.</bdi>"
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
    "<bdi dir=\"ltr\">wake up</bdi> · <bdi dir=\"ltr\">arrive</bdi> · <bdi dir=\"ltr\">go home</bdi>"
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
   "الهوايات: <bdi dir=\"ltr\">I like watching football. / I play football. / I read.</bdi>",
   "بعد <bdi dir=\"ltr\">like</bdi> بنستخدم الفعل + <bdi dir=\"ltr\">ing: I like watching</bdi>، مش <bdi dir=\"ltr\">I like watch.</bdi>",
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
   "title": "<bdi dir=\"ltr\">like +</bdi> فعل + <bdi dir=\"ltr\">ing</bdi>",
   "body": "<bdi dir=\"ltr\">I like watching</bdi> · <bdi dir=\"ltr\">I enjoy reading</bdi> · <bdi dir=\"ltr\">I love playing.</bdi> بعد <bdi dir=\"ltr\">like/enjoy/love</bdi> الفعل بياخد <bdi dir=\"ltr\">ing.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«hobby»</bdi>؟",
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
     "<bdi dir=\"ltr\">hobby</bdi>",
     "<bdi dir=\"ltr\">watch</bdi>",
     "<bdi dir=\"ltr\">free time</bdi>",
     "<bdi dir=\"ltr\">read</bdi>"
    ],
    "answer": 2,
    "why": "وقت فاضي = free time"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "enjoy",
     "planning",
     "sessions.",
     "I"
    ],
    "answer": "I enjoy planning sessions.",
    "ar": "بستمتع بتخطيط الحصص.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I like reading.»</bdi> — إيه معناها؟",
    "options": [
     "بحب الشغل مع الأطفال.",
     "بحب أتفرج على مباريات.",
     "في وقتي الفاضي بقرا.",
     "بحب القراية."
    ],
    "answer": 3,
    "why": "الجملة معناها: بحب القراية."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يتفرج» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I like watching matches.</bdi>",
     "<bdi dir=\"ltr\">My hobby is football.</bdi>",
     "<bdi dir=\"ltr\">In my free time, I read.</bdi>",
     "<bdi dir=\"ltr\">I read every day.</bdi>"
    ],
    "answer": 0,
    "why": "يتفرج = watch · I like watching matches."
   }
  ],
  "quiz": [
   {
    "q": "الصح: «بحب أتفرج»",
    "options": [
     "<bdi dir=\"ltr\">I like to watching.</bdi>",
     "<bdi dir=\"ltr\">I like watching.</bdi>",
     "<bdi dir=\"ltr\">I like watch.</bdi>"
    ],
    "answer": 1,
    "why": "like + ing."
   },
   {
    "q": "<bdi dir=\"ltr\">hobby</bdi> معناها؟",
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">I like watching football.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">like + ing</bdi>"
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
   "الترتيب: <bdi dir=\"ltr\">first, then, after that, finally</bdi> — وبتستخدمها في الشرح والروتين.",
   "التكرار: <bdi dir=\"ltr\">every day, twice a week, once a month, never.</bdi>",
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
     "e": "We play one match a month.",
     "a": "بنلعب مباراة في الشهر"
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
    "pos": "حرف جر",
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
   "body": "<bdi dir=\"ltr\">first</bdi> → <bdi dir=\"ltr\">then</bdi> → <bdi dir=\"ltr\">after that</bdi> → <bdi dir=\"ltr\">finally.</bdi> والتكرار: <bdi dir=\"ltr\">every day / twice a week / once a month / never.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«every day»</bdi>؟",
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
     "<bdi dir=\"ltr\">every day</bdi>",
     "<bdi dir=\"ltr\">once a month</bdi>",
     "<bdi dir=\"ltr\">twice a week</bdi>",
     "<bdi dir=\"ltr\">after that</bdi>"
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
    "ar": "قبل التدريب بنطوّل.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I work every day.»</bdi> — إيه معناها؟",
    "options": [
     "في الآخر بنهدّي.",
     "بنتقابل مرة في الشهر.",
     "بتدرب كل يوم.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مرة في الشهر» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">We play one match a month.</bdi>",
     "<bdi dir=\"ltr\">I train every day.</bdi>",
     "<bdi dir=\"ltr\">We train twice a week.</bdi>",
     "<bdi dir=\"ltr\">After that, we rest.</bdi>"
    ],
    "answer": 0,
    "why": "مرة في الشهر = once a month · We play one match a month."
   }
  ],
  "quiz": [
   {
    "q": "«مرتين في الأسبوع» =؟",
    "options": [
     "<bdi dir=\"ltr\">twice a week</bdi>",
     "<bdi dir=\"ltr\">two week</bdi>",
     "<bdi dir=\"ltr\">twice week</bdi>"
    ],
    "answer": 0,
    "why": "twice a week."
   },
   {
    "q": "<bdi dir=\"ltr\">before</bdi> معناها؟",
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
   "intro": "كلمتين: <bdi dir=\"ltr\">every day / before.</bdi>",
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
   "الطلب: <bdi dir=\"ltr\">I would like… / Can I have…? + please.</bdi>",
   "أسئلة الجرسون: <bdi dir=\"ltr\">Are you ready to order? / Anything to drink?</bdi>",
   "الرد: <bdi dir=\"ltr\">Yes, please. / No, thank you. / Just water.</bdi>"
  ],
  "words": [
   {
    "en": "order",
    "ar": "يطلب",
    "pron": "أوردر",
    "pos": "فعل",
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
    "pos": "فعل",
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
    "pos": "صفة",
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
    "pos": "فعل",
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«order»</bdi>؟",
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
     "<bdi dir=\"ltr\">order</bdi>",
     "<bdi dir=\"ltr\">anything to drink</bdi>",
     "<bdi dir=\"ltr\">would like</bdi>",
     "<bdi dir=\"ltr\">just water</bdi>"
    ],
    "answer": 2,
    "why": "عايز (بأدب) = would like"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players,",
     "Water",
     "please.",
     "for",
     "the"
    ],
    "answer": "Water for the players, please.",
    "ar": "مية للاعيبة لو سمحت.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I would like chicken and rice.»</bdi> — إيه معناها؟",
    "options": [
     "ده كفاية للنهاردة.",
     "الحساب لو سمحت.",
     "مية بس لو سمحت.",
     "عايز فراخ ورز."
    ],
    "answer": 3,
    "why": "الجملة معناها: عايز فراخ ورز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تشرب حاجة؟» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Anything to drink?</bdi>",
     "<bdi dir=\"ltr\">Are you ready to order?</bdi>",
     "<bdi dir=\"ltr\">I would like chicken.</bdi>",
     "<bdi dir=\"ltr\">Just water, please.</bdi>"
    ],
    "answer": 0,
    "why": "تشرب حاجة؟ = anything to drink · Anything to drink?"
   }
  ],
  "quiz": [
   {
    "q": "أدب الطلب:",
    "options": [
     "<bdi dir=\"ltr\">Give me food.</bdi>",
     "<bdi dir=\"ltr\">I want now.</bdi>",
     "<bdi dir=\"ltr\">I would like…, please.</bdi>"
    ],
    "answer": 2,
    "why": "would like = ألطف من want."
   },
   {
    "q": "<bdi dir=\"ltr\">anything to drink</bdi> معناها؟",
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
   "intro": "جملة واحدة: <bdi dir=\"ltr\">I would like chicken, please.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">would like</bdi> = عايز بأدب"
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
   "الملابس: <bdi dir=\"ltr\">shirt, shorts, socks, jacket, shoes, cap.</bdi>",
   "الجمل: <bdi dir=\"ltr\">Do you have this in a bigger size? / How much is it?</bdi>",
   "المقاسات: <bdi dir=\"ltr\">small, medium, large.</bdi>"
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
    "pos": "صفة",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«shirt»</bdi>؟",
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
     "<bdi dir=\"ltr\">shirt</bdi>",
     "<bdi dir=\"ltr\">socks</bdi>",
     "<bdi dir=\"ltr\">shorts</bdi>",
     "<bdi dir=\"ltr\">jacket</bdi>"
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
     "blue",
     "bib.",
     "Wear"
    ],
    "answer": "Wear the blue bib.",
    "ar": "البس الفيست الأزرق.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«What size?»</bdi> — إيه معناها؟",
    "options": [
     "هات جزمتك وشراباتك.",
     "فيه منه وسط؟",
     "ممكن أقيسه؟",
     "مقاس إيه؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: مقاس إيه؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «شرابات» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Two pairs of socks.</bdi>",
     "<bdi dir=\"ltr\">A white shirt.</bdi>",
     "<bdi dir=\"ltr\">Black shorts.</bdi>",
     "<bdi dir=\"ltr\">A warm jacket.</bdi>"
    ],
    "answer": 0,
    "why": "شرابات = socks · Two pairs of socks."
   }
  ],
  "quiz": [
   {
    "q": "«ممكن أقيسه؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">Can I buy it?</bdi>",
     "<bdi dir=\"ltr\">Can I try it on?</bdi>",
     "<bdi dir=\"ltr\">Can I wear it?</bdi>"
    ],
    "answer": 1,
    "why": "try on = يقيس."
   },
   {
    "q": "<bdi dir=\"ltr\">shorts</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">shirt, shoes, size.</bdi>",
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
   "اسمع الأوقات والأفعال: <bdi dir=\"ltr\">wakes up, arrives, prepares, coaches, goes home.</bdi>",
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
    "ar": "المسا (بالليل = at night)",
    "pron": "إيڤنينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In the evening, I plan.",
     "a": "في المسا بخطّط"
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
    "pos": "صفة",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«morning»</bdi>؟",
    "options": [
     "بعد الضهر",
     "الصبح",
     "المسا (بالليل = <bdi dir=\"ltr\">at night)</bdi>",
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
     "<bdi dir=\"ltr\">morning</bdi>",
     "<bdi dir=\"ltr\">evening</bdi>",
     "<bdi dir=\"ltr\">afternoon</bdi>",
     "<bdi dir=\"ltr\">day</bdi>"
    ],
    "answer": 2,
    "why": "بعد الضهر = afternoon"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "afternoon,",
     "I",
     "coach.",
     "In"
    ],
    "answer": "In the afternoon, I coach.",
    "ar": "بعد الضهر بدرب.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«In the morning, I run.»</bdi> — إيه معناها؟",
    "options": [
     "يوم طويل النهاردة.",
     "أنا مشغول الصبح.",
     "برتاح بالليل.",
     "الصبح بجري."
    ],
    "answer": 3,
    "why": "الجملة معناها: الصبح بجري."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «المسا (بالليل = <bdi dir=\"ltr\">at night)»</bdi> — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">In the evening, I plan.</bdi>",
     "<bdi dir=\"ltr\">In the morning, I run.</bdi>",
     "<bdi dir=\"ltr\">In the afternoon, I coach.</bdi>",
     "<bdi dir=\"ltr\">A long day.</bdi>"
    ],
    "answer": 0,
    "why": "المسا (بالليل = at night) = evening · In the evening, I plan."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">afternoon</bdi> معناها؟",
    "options": [
     "بعد الضهر",
     "الصبح",
     "بالليل"
    ],
    "answer": 0,
    "why": "afternoon = بعد الضهر."
   },
   {
    "q": "<bdi dir=\"ltr\">busy</bdi> معناها؟",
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
     "back": "المسا (بالليل = at night)"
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
   "intro": "3 أوقات: <bdi dir=\"ltr\">morning, afternoon, evening.</bdi>",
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
   "استخدم: <bdi dir=\"ltr\">I wake up, I arrive, I coach, then, after that, finally.</bdi>",
   "اكتب بجمل قصيرة — القصير الواضح أحسن من الطويل الغلط."
  ],
  "words": [
   {
    "en": "start",
    "ar": "يبدأ",
    "pron": "ستارت",
    "pos": "فعل",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«start»</bdi>؟",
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
     "<bdi dir=\"ltr\">start</bdi>",
     "<bdi dir=\"ltr\">breakfast</bdi>",
     "<bdi dir=\"ltr\">end</bdi>",
     "<bdi dir=\"ltr\">lunch</bdi>"
    ],
    "answer": 2,
    "why": "ينتهي = end"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "five.",
     "starts",
     "The",
     "at",
     "session"
    ],
    "answer": "The session starts at five.",
    "ar": "الحصة بتبدأ الساعة خمسة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Dinner with my family.»</bdi> — إيه معناها؟",
    "options": [
     "بتنتهي الساعة ستة.",
     "بفطر الساعة سبعة.",
     "بينتهي الساعة تسعة.",
     "عشا مع عيلتي."
    ],
    "answer": 3,
    "why": "الجملة معناها: عشا مع عيلتي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «فطار» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I eat breakfast at seven.</bdi>",
     "<bdi dir=\"ltr\">I start at five.</bdi>",
     "<bdi dir=\"ltr\">It ends at nine.</bdi>",
     "<bdi dir=\"ltr\">Lunch at two.</bdi>"
    ],
    "answer": 0,
    "why": "فطار = breakfast · I eat breakfast at seven."
   }
  ],
  "quiz": [
   {
    "q": "أفضل جملة؟",
    "options": [
     "<bdi dir=\"ltr\">I start at five o'clock in morning.</bdi>",
     "<bdi dir=\"ltr\">Start five.</bdi>",
     "<bdi dir=\"ltr\">I start at five.</bdi>"
    ],
    "answer": 2,
    "why": "القصير الواضح أفضل."
   },
   {
    "q": "<bdi dir=\"ltr\">routine</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">I wake up at six. I coach at five. I go home at nine.</bdi>"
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
   "الاختبار بيقيس الصيغ <bdi dir=\"ltr\">(he plays / does he play)</bdi> والترتيب."
  ],
  "words": [
   {
    "en": "routine",
    "ar": "روتين",
    "pron": "روتين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My daily routine is simple.",
     "a": "روتيني اليومي بسيط"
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
     "e": "The plan is ready.",
     "a": "الخطة جاهزة"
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
     "e": "One task at a time.",
     "a": "مهمة واحدة في المرة"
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
     "e": "We finish at six.",
     "a": "بنخلص الساعة ستة"
    },
    "pitch": ""
   },
   {
    "en": "start",
    "ar": "يبدأ",
    "pron": "ستارت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session starts at five.",
     "a": "الحصة بتبدأ الساعة خمسة"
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
     "a": "الحصة بتبدأ الساعة خمسة."
    },
    {
     "e": "We finish at six.",
     "a": "بنخلص الساعة ستة."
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
    "prompt": "احكي روتينك في <bdi dir=\"ltr\">30</bdi> ثانية",
    "model": "I wake up at six. I prepare the session. I coach at five. I go home at nine."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«routine»</bdi>؟",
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
     "<bdi dir=\"ltr\">routine</bdi>",
     "<bdi dir=\"ltr\">plan</bdi>",
     "<bdi dir=\"ltr\">daily</bdi>",
     "<bdi dir=\"ltr\">task</bdi>"
    ],
    "answer": 2,
    "why": "يومي = daily"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "five.",
     "starts",
     "The",
     "at",
     "session"
    ],
    "answer": "The session starts at five.",
    "ar": "الحصة بتبدأ الساعة خمسة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He plays.»</bdi> — إيه معناها؟",
    "options": [
     "بنخلص الساعة ستة.",
     "روتيني اليومي.",
     "مهمة واحدة في المرة.",
     "هو بيلعب."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو بيلعب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خطة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The plan is ready.</bdi>",
     "<bdi dir=\"ltr\">My daily routine is simple.</bdi>",
     "<bdi dir=\"ltr\">This is my daily plan.</bdi>",
     "<bdi dir=\"ltr\">One task at a time.</bdi>"
    ],
    "answer": 0,
    "why": "خطة = plan · The plan is ready."
   }
  ],
  "quiz": [
   {
    "q": "«هو بيلعب كل جمعة» =؟",
    "options": [
     "<bdi dir=\"ltr\">He is play every Friday.</bdi>",
     "<bdi dir=\"ltr\">He plays every Friday.</bdi>",
     "<bdi dir=\"ltr\">He play every Friday.</bdi>"
    ],
    "answer": 1,
    "why": "he + فعل + s في المضارع البسيط."
   },
   {
    "q": "«بحب أتفرج» =؟",
    "options": [
     "<bdi dir=\"ltr\">I like watch.</bdi>",
     "<bdi dir=\"ltr\">I watching like.</bdi>",
     "<bdi dir=\"ltr\">I like watching.</bdi>"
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
    "<bdi dir=\"ltr\">I coach</bdi> · <bdi dir=\"ltr\">he plays</bdi> · <bdi dir=\"ltr\">does he play?</bdi> · <bdi dir=\"ltr\">I don't work</bdi>"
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
  "goal": "تقول عندك كفاية ولا محتاج أكتر: <bdi dir=\"ltr\">enough, more, fewer, a lot of.</bdi>",
  "minutes": 22,
  "explain": [
   "<bdi dir=\"ltr\">enough</bdi> = كفاية · <bdi dir=\"ltr\">more</bdi> = أكتر · <bdi dir=\"ltr\">fewer</bdi> = أقل (للمعدود) · <bdi dir=\"ltr\">a lot of</bdi> = كتير.",
   "أمثلة: <bdi dir=\"ltr\">We have enough balls. We need more cones. We have fewer bibs than players.</bdi>",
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
     "a": "مفيش وقت كتير"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "<bdi dir=\"ltr\">enough / more / fewer</bdi>",
   "body": "<bdi dir=\"ltr\">enough +</bdi> اسم · <bdi dir=\"ltr\">more +</bdi> اسم · <bdi dir=\"ltr\">fewer +</bdi> جمع معدود · <bdi dir=\"ltr\">a lot of +</bdi> اسم.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«enough»</bdi>؟",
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
     "<bdi dir=\"ltr\">enough</bdi>",
     "<bdi dir=\"ltr\">fewer</bdi>",
     "<bdi dir=\"ltr\">more</bdi>",
     "<bdi dir=\"ltr\">a lot of</bdi>"
    ],
    "answer": 2,
    "why": "أكتر = more"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "cones.",
     "more",
     "need",
     "We"
    ],
    "answer": "We need more cones.",
    "ar": "محتاجين مخاريط أكتر.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I need more time.»</bdi> — إيه معناها؟",
    "options": [
     "الفستات أقل من اللاعيبة.",
     "عندنا أكل كفاية.",
     "مفيش عندنا أي مخاريط.",
     "محتاج وقت أكتر."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج وقت أكتر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أقل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Fewer bibs than players.</bdi>",
     "<bdi dir=\"ltr\">We have enough balls.</bdi>",
     "<bdi dir=\"ltr\">We need more cones.</bdi>",
     "<bdi dir=\"ltr\">A lot of work today.</bdi>"
    ],
    "answer": 0,
    "why": "أقل = fewer · Fewer bibs than players."
   }
  ],
  "quiz": [
   {
    "q": "«محتاجين مخاريط أكتر» =؟",
    "options": [
     "<bdi dir=\"ltr\">We need more cones.</bdi>",
     "<bdi dir=\"ltr\">We need much cones.</bdi>",
     "<bdi dir=\"ltr\">We need many cone.</bdi>"
    ],
    "answer": 0,
    "why": "more + اسم."
   },
   {
    "q": "<bdi dir=\"ltr\">fewer</bdi> بتستخدم مع؟",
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
   "intro": "كلمتين: <bdi dir=\"ltr\">more / enough.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">more</bdi> = أكتر · <bdi dir=\"ltr\">enough</bdi> = كفاية"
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
  "goal": "تحدد مكان الأدوات واللاعيبة بدقة: <bdi dir=\"ltr\">in, on, under, between, behind.</bdi>",
  "minutes": 22,
  "explain": [
   "<bdi dir=\"ltr\">in</bdi> = جوه · <bdi dir=\"ltr\">on</bdi> = على · <bdi dir=\"ltr\">under</bdi> = تحت · <bdi dir=\"ltr\">between</bdi> = بين · <bdi dir=\"ltr\">behind</bdi> = ورا · <bdi dir=\"ltr\">next to</bdi> = جنب.",
   "في التجهيز: <bdi dir=\"ltr\">Put the cones on the line. The balls are in the bag.</bdi>",
   "دقة المكان بتوفر وقت كبير في الحصة."
  ],
  "words": [
   {
    "en": "in",
    "ar": "في / جوه",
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
    "ar": "جوه (داخل المساحة)",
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
   "title": "<bdi dir=\"ltr\">in / on / under</bdi>",
   "body": "<bdi dir=\"ltr\">in</bdi> جوه · <bdi dir=\"ltr\">on</bdi> على · <bdi dir=\"ltr\">under</bdi> تحت · <bdi dir=\"ltr\">between</bdi> بين · <bdi dir=\"ltr\">behind</bdi> ورا · <bdi dir=\"ltr\">next to</bdi> جنب.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«in»</bdi>؟",
    "options": [
     "على",
     "في / جوه",
     "تحت",
     "بين"
    ],
    "answer": 1,
    "why": "in = في / جوه"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «على» — أنهي كلمة إنجليزية؟",
    "options": [
     "<bdi dir=\"ltr\">in</bdi>",
     "<bdi dir=\"ltr\">under</bdi>",
     "<bdi dir=\"ltr\">on</bdi>",
     "<bdi dir=\"ltr\">between</bdi>"
    ],
    "answer": 2,
    "why": "على = on"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "Put",
     "line.",
     "the",
     "on",
     "cones"
    ],
    "answer": "Put the cones on the line.",
    "ar": "حط المخاريط على الخط.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«In the bag.»</bdi> — إيه معناها؟",
    "options": [
     "قف بين المخاريط.",
     "المفاتيح في الشنطة.",
     "المحل جنب البنك.",
     "في الشنطة."
    ],
    "answer": 3,
    "why": "الجملة معناها: في الشنطة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تحت» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The ball is under the bench.</bdi>",
     "<bdi dir=\"ltr\">The balls are in the bag.</bdi>",
     "<bdi dir=\"ltr\">Put the cones on the line.</bdi>",
     "<bdi dir=\"ltr\">Stand between the cones.</bdi>"
    ],
    "answer": 0,
    "why": "تحت = under · The ball is under the bench."
   }
  ],
  "quiz": [
   {
    "q": "«تحت» =؟",
    "options": [
     "<bdi dir=\"ltr\">on</bdi>",
     "<bdi dir=\"ltr\">in</bdi>",
     "<bdi dir=\"ltr\">under</bdi>"
    ],
    "answer": 2,
    "why": "under = تحت."
   },
   {
    "q": "«على الخط» =؟",
    "options": [
     "<bdi dir=\"ltr\">on the line</bdi>",
     "<bdi dir=\"ltr\">in the line</bdi>",
     "<bdi dir=\"ltr\">under the line</bdi>"
    ],
    "answer": 0,
    "why": "on = على."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "in",
     "back": "في / جوه"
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
     "back": "جوه (داخل المساحة)"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">in, on, under.</bdi>",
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
   "التجهيز بالترتيب: <bdi dir=\"ltr\">first the area, then the cones, then the balls, finally the bibs.</bdi>",
   "استخدم أوامر قصيرة: <bdi dir=\"ltr\">Put… / Make… / Place…</bdi>",
   "التجهيز المنظم بيوفر وقت في كل حصة."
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
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A 20x20 area.",
     "a": "مساحة 20×20"
    },
    "pitch": ""
   },
   {
    "en": "place",
    "ar": "يحط في مكان محدد",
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«set up»</bdi>؟",
    "options": [
     "مساحة",
     "يجهّز",
     "يحط في مكان محدد",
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
     "<bdi dir=\"ltr\">set up</bdi>",
     "<bdi dir=\"ltr\">place</bdi>",
     "<bdi dir=\"ltr\">area</bdi>",
     "<bdi dir=\"ltr\">mark out</bdi>"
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
     "area.",
     "Mark",
     "20x20"
    ],
    "answer": "Mark out a 20x20 area.",
    "ar": "حدد مساحة 20×20.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«The pitch is ready.»</bdi> — إيه معناها؟",
    "options": [
     "حط مخروط في كل ركن.",
     "جهّز الترابيزة.",
     "كل حاجة جاهزة.",
     "الملعب جاهز."
    ],
    "answer": 3,
    "why": "الجملة معناها: الملعب جاهز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يحط في مكان محدد» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Place the cones here.</bdi>",
     "<bdi dir=\"ltr\">Set up the pitch.</bdi>",
     "<bdi dir=\"ltr\">A 20x20 area.</bdi>",
     "<bdi dir=\"ltr\">Mark out the area.</bdi>"
    ],
    "answer": 0,
    "why": "يحط في مكان محدد = place · Place the cones here."
   }
  ],
  "quiz": [
   {
    "q": "«حدد المساحة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Put out the area.</bdi>",
     "<bdi dir=\"ltr\">Mark out the area.</bdi>",
     "<bdi dir=\"ltr\">Make out the area.</bdi>"
    ],
    "answer": 1,
    "why": "mark out = يحدد."
   },
   {
    "q": "<bdi dir=\"ltr\">set up</bdi> معناها؟",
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
     "back": "يحط في مكان محدد"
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
    "<bdi dir=\"ltr\">Mark out the area</bdi> · <bdi dir=\"ltr\">place cones</bdi> · <bdi dir=\"ltr\">line up balls</bdi>"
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
   "أنواع: <bdi dir=\"ltr\">match ball, training ball, futsal ball, size 3/4/5.</bdi>",
   "الأطفال بيستخدموا كور أصغر: <bdi dir=\"ltr\">size 3</bdi> للصغيرين، <bdi dir=\"ltr\">size 5</bdi> للكبار.",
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
     "e": "Size three for the under-10 team.",
     "a": "مقاس ٣ لفريق تحت ١٠ سنين."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«match ball»</bdi>؟",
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
     "<bdi dir=\"ltr\">match ball</bdi>",
     "<bdi dir=\"ltr\">futsal ball</bdi>",
     "<bdi dir=\"ltr\">training ball</bdi>",
     "<bdi dir=\"ltr\">size</bdi>"
    ],
    "answer": 2,
    "why": "كورة تدريب = training ball"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "game.",
     "the",
     "for",
     "ball",
     "match",
     "the",
     "Use"
    ],
    "answer": "Use the match ball for the game.",
    "ar": "استخدم كورة المباراة للعبة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Where is the pump?»</bdi> — إيه معناها؟",
    "options": [
     "مقاس ٣ لفريق تحت ١٠ سنين.",
     "الكورة دي مفرغة.",
     "استخدم كورة المباراة.",
     "فين المنفاخ؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: فين المنفاخ؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «كورة صالة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">A futsal ball is heavier.</bdi>",
     "<bdi dir=\"ltr\">Use the match ball.</bdi>",
     "<bdi dir=\"ltr\">Training balls are old.</bdi>",
     "<bdi dir=\"ltr\">Size three for kids.</bdi>"
    ],
    "answer": 0,
    "why": "كورة صالة = futsal ball · A futsal ball is heavier."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">flat</bdi> معناها للكورة؟",
    "options": [
     "مفرغة",
     "جديدة",
     "ثقيلة"
    ],
    "answer": 0,
    "why": "flat = مفرغة."
   },
   {
    "q": "<bdi dir=\"ltr\">size 3</bdi> لمين؟",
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
   "intro": "نوعين: <bdi dir=\"ltr\">match ball / training ball.</bdi>",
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
  "goal": "تتكلم عن الأمان في الملعب: <bdi dir=\"ltr\">broken, safe, dangerous.</bdi>",
  "minutes": 20,
  "explain": [
   "كلمات الأمان: <bdi dir=\"ltr\">safe, dangerous, broken, wet, sharp.</bdi>",
   "جمل مهمة: <bdi dir=\"ltr\">The goal is broken. / The pitch is wet. / That is dangerous.</bdi>",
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
     "e": "Sharp edges — be careful.",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«safe»</bdi>؟",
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
     "<bdi dir=\"ltr\">safe</bdi>",
     "<bdi dir=\"ltr\">broken</bdi>",
     "<bdi dir=\"ltr\">dangerous</bdi>",
     "<bdi dir=\"ltr\">wet</bdi>"
    ],
    "answer": 2,
    "why": "خطير = dangerous"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "before",
     "Check",
     "the",
     "the",
     "session.",
     "goal"
    ],
    "answer": "Check the goal before the session.",
    "ar": "اتأكد من المرمى قبل الحصة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«That is dangerous.»</bdi> — إيه معناها؟",
    "options": [
     "الملعب مبلول، خد بالك.",
     "خد بالك، الطريق مبلول.",
     "المرمى مكسور.",
     "ده خطير."
    ],
    "answer": 3,
    "why": "الجملة معناها: ده خطير."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مكسور» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The goal is broken.</bdi>",
     "<bdi dir=\"ltr\">The pitch is safe.</bdi>",
     "<bdi dir=\"ltr\">That is dangerous.</bdi>",
     "<bdi dir=\"ltr\">The pitch is wet.</bdi>"
    ],
    "answer": 0,
    "why": "مكسور = broken · The goal is broken."
   }
  ],
  "quiz": [
   {
    "q": "«خد بالك» =؟",
    "options": [
     "<bdi dir=\"ltr\">Be safe.</bdi>",
     "<bdi dir=\"ltr\">Be ready.</bdi>",
     "<bdi dir=\"ltr\">Be careful.</bdi>"
    ],
    "answer": 2,
    "why": "be careful = خد بالك."
   },
   {
    "q": "<bdi dir=\"ltr\">broken</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">safe, dangerous, broken.</bdi>",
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
   "البنك: <bdi dir=\"ltr\">account, card, cash, transfer, withdraw.</bdi>",
   "جمل: <bdi dir=\"ltr\">I want to open an account. / Can I pay by card? / I need cash.</bdi>",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
     "e": "I get my salary every month.",
     "a": "باخد مرتبي كل شهر"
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«bank»</bdi>؟",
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
     "<bdi dir=\"ltr\">bank</bdi>",
     "<bdi dir=\"ltr\">card</bdi>",
     "<bdi dir=\"ltr\">account</bdi>",
     "<bdi dir=\"ltr\">cash</bdi>"
    ],
    "answer": 2,
    "why": "حساب = account"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "cost",
     "The",
     "is",
     "equipment",
     "high."
    ],
    "answer": "The equipment cost is high.",
    "ar": "تكلفة الأدوات عالية.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I need cash.»</bdi> — إيه معناها؟",
    "options": [
     "احتفظ بالإيصال للنادي.",
     "أقدر أدفع بالكارت؟",
     "محتاج كاش لو سمحت.",
     "محتاج كاش."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج كاش."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «كارت» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Can I pay by card?</bdi>",
     "<bdi dir=\"ltr\">Where is the bank?</bdi>",
     "<bdi dir=\"ltr\">I want an account.</bdi>",
     "<bdi dir=\"ltr\">I need cash.</bdi>"
    ],
    "answer": 0,
    "why": "كارت = card · Can I pay by card?"
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">withdraw</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Can I pay with cash?</bdi>",
     "<bdi dir=\"ltr\">Can I pay card?</bdi>",
     "<bdi dir=\"ltr\">Can I pay by card?</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">cash, card, bank.</bdi>",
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
   "البداية: <bdi dir=\"ltr\">Hello, this is Mohamed. / Can I speak to Ali, please?</bdi>",
   "لو مش موجود: <bdi dir=\"ltr\">Can I leave a message? / I will call back.</bdi>",
   "النهاية: <bdi dir=\"ltr\">Thank you, goodbye.</bdi>"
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«call»</bdi>؟",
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
     "<bdi dir=\"ltr\">call</bdi>",
     "<bdi dir=\"ltr\">message</bdi>",
     "<bdi dir=\"ltr\">speak to</bdi>",
     "<bdi dir=\"ltr\">call back</bdi>"
    ],
    "answer": 2,
    "why": "يتكلم مع = speak to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "will",
     "call",
     "you",
     "after",
     "training.",
     "I"
    ],
    "answer": "I will call you after training.",
    "ar": "هتصل بيك بعد التدريب.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Is the manager available?»</bdi> — إيه معناها؟",
    "options": [
     "أهلاً، أنا محمد.",
     "ممكن أسيب رسالة؟",
     "هعاود الاتصال.",
     "المدير متاح؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: المدير متاح؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «رسالة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Can I leave a message?</bdi>",
     "<bdi dir=\"ltr\">I will call you.</bdi>",
     "<bdi dir=\"ltr\">Can I speak to Ali?</bdi>",
     "<bdi dir=\"ltr\">I will call back.</bdi>"
    ],
    "answer": 0,
    "why": "رسالة = message · Can I leave a message?"
   }
  ],
  "quiz": [
   {
    "q": "«ممكن أكلم علي؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">Can I speak to Ali?</bdi>",
     "<bdi dir=\"ltr\">Can I talk Ali?</bdi>",
     "<bdi dir=\"ltr\">Can I speak Ali?</bdi>"
    ],
    "answer": 0,
    "why": "speak to."
   },
   {
    "q": "<bdi dir=\"ltr\">hold on</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">Hello, this is…</bdi> · <bdi dir=\"ltr\">Can I speak to…?</bdi> · <bdi dir=\"ltr\">Thank you, goodbye.</bdi>"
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
   "التعليمات بتيجي سريعة: <bdi dir=\"ltr\">Cones on the line. Balls in the bag. Bibs on the bench.</bdi>",
   "امسك الأداة + المكان في كل جملة.",
   "لو مفهمتش، اسأل: <bdi dir=\"ltr\">Sorry, where?</bdi>"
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
    "pos": "ظرف",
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
    "pos": "ظرف",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«put»</bdi>؟",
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
     "<bdi dir=\"ltr\">put</bdi>",
     "<bdi dir=\"ltr\">bring</bdi>",
     "<bdi dir=\"ltr\">place</bdi>",
     "<bdi dir=\"ltr\">take</bdi>"
    ],
    "answer": 2,
    "why": "يحط = place"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "line.",
     "on",
     "the",
     "Cones"
    ],
    "answer": "Cones on the line.",
    "ar": "المخاريط على الخط.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Put it here.»</bdi> — إيه معناها؟",
    "options": [
     "الفستات على الدكة.",
     "هاته لو سمحت.",
     "هات الكور لو سمحت.",
     "حطه هنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: حطه هنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يجيب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Bring the bibs.</bdi>",
     "<bdi dir=\"ltr\">Put the cones here.</bdi>",
     "<bdi dir=\"ltr\">Place the balls there.</bdi>",
     "<bdi dir=\"ltr\">Take the bag.</bdi>"
    ],
    "answer": 0,
    "why": "يجيب = bring · Bring the bibs."
   }
  ],
  "quiz": [
   {
    "q": "«هات الفستات» =؟",
    "options": [
     "<bdi dir=\"ltr\">Take the bibs.</bdi>",
     "<bdi dir=\"ltr\">Put the bibs.</bdi>",
     "<bdi dir=\"ltr\">Bring the bibs.</bdi>"
    ],
    "answer": 2,
    "why": "bring = هات."
   },
   {
    "q": "<bdi dir=\"ltr\">where</bdi> معناها؟",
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
   "intro": "أمرين: <bdi dir=\"ltr\">put / bring.</bdi>",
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
   "القائمة فيها: الأداة + العدد: <bdi dir=\"ltr\">10 balls, 20 cones, 12 bibs.</bdi>",
   "اكتب كمان الغرض: <bdi dir=\"ltr\">for the passing drill.</bdi>",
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
    "pos": "حرف جر",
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
    "en": "quantity",
    "ar": "كمية",
    "pron": "كوانتِتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write the quantity.",
     "a": "اكتب الكمية"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«list»</bdi>؟",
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
     "<bdi dir=\"ltr\">list</bdi>",
     "<bdi dir=\"ltr\">for</bdi>",
     "<bdi dir=\"ltr\">need</bdi>",
     "<bdi dir=\"ltr\">total</bdi>"
    ],
    "answer": 2,
    "why": "يحتاج = need"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "balls",
     "ten",
     "cones.",
     "need",
     "twenty",
     "We",
     "and"
    ],
    "answer": "We need ten balls and twenty cones.",
    "ar": "محتاجين عشر كور وعشرين مخروط.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«We need more.»</bdi> — إيه معناها؟",
    "options": [
     "اتأكد من القائمة قبل التدريب.",
     "اكتب قائمة مشتريات.",
     "اتأكد من القائمة.",
     "محتاجين أكتر."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاجين أكتر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «لـ» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">For the passing drill.</bdi>",
     "<bdi dir=\"ltr\">Write a list.</bdi>",
     "<bdi dir=\"ltr\">We need 10 balls.</bdi>",
     "<bdi dir=\"ltr\">Total: 42 items.</bdi>"
    ],
    "answer": 0,
    "why": "لـ = for · For the passing drill."
   }
  ],
  "quiz": [
   {
    "q": "«محتاجين <bdi dir=\"ltr\">10</bdi> كور» =؟",
    "options": [
     "<bdi dir=\"ltr\">We needing 10 balls.</bdi>",
     "<bdi dir=\"ltr\">We need 10 balls.</bdi>",
     "<bdi dir=\"ltr\">We need 10 ball.</bdi>"
    ],
    "answer": 1,
    "why": "need + اسم جمع."
   },
   {
    "q": "<bdi dir=\"ltr\">item</bdi> معناها؟",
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
     "front": "quantity",
     "back": "كمية"
    }
   ],
   "prev": [
    "U2-2-L08"
   ]
  },
  "simpler": {
   "intro": "3 سطور بس.",
   "bullets": [
    "<bdi dir=\"ltr\">10 balls</bdi> · <bdi dir=\"ltr\">20 cones</bdi> · <bdi dir=\"ltr\">12 bibs</bdi>"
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
     "e": "The set-up takes ten minutes.",
     "a": "التجهيز بياخد عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "check",
    "ar": "يتأكد",
    "pron": "تشيك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Check the list again.",
     "a": "اتأكد من القائمة تاني"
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
     "e": "The pitch is safe.",
     "a": "الملعب آمن"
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
     "a": "عندنا كور كفاية"
    },
    "pitch": ""
   },
   {
    "en": "ready",
    "ar": "جاهز",
    "pron": "ريدي",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Everything is ready.",
     "a": "كل حاجة جاهزة"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«equipment list»</bdi>؟",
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
     "<bdi dir=\"ltr\">equipment list</bdi>",
     "<bdi dir=\"ltr\">check</bdi>",
     "<bdi dir=\"ltr\">set-up</bdi>",
     "<bdi dir=\"ltr\">safe</bdi>"
    ],
    "answer": 2,
    "why": "تجهيز = set-up"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "set-up",
     "takes",
     "ten",
     "minutes.",
     "The"
    ],
    "answer": "The set-up takes ten minutes.",
    "ar": "التجهيز بياخد عشر دقايق.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Check it again.»</bdi> — إيه معناها؟",
    "options": [
     "عندنا أدوات كفاية.",
     "كل حاجة جاهزة.",
     "محتاجين مخاريط أكتر.",
     "اتأكد تاني."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتأكد تاني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يتأكد» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Check the list again.</bdi>",
     "<bdi dir=\"ltr\">This is the equipment list.</bdi>",
     "<bdi dir=\"ltr\">The set-up takes ten minutes.</bdi>",
     "<bdi dir=\"ltr\">The pitch is safe.</bdi>"
    ],
    "answer": 0,
    "why": "يتأكد = check · Check the list again."
   }
  ],
  "quiz": [
   {
    "q": "«حط المخاريط على الخط» =؟",
    "options": [
     "<bdi dir=\"ltr\">Put the cones on the line.</bdi>",
     "<bdi dir=\"ltr\">Put the cones in the line.</bdi>",
     "<bdi dir=\"ltr\">Put cones the line.</bdi>"
    ],
    "answer": 0,
    "why": "on the line."
   },
   {
    "q": "«محتاجين مخاريط أكتر» =؟",
    "options": [
     "<bdi dir=\"ltr\">We need many cone.</bdi>",
     "<bdi dir=\"ltr\">We need more cones.</bdi>",
     "<bdi dir=\"ltr\">We need much cones.</bdi>"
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
    "<bdi dir=\"ltr\">more cones</bdi> · <bdi dir=\"ltr\">on the line</bdi> · <bdi dir=\"ltr\">safe</bdi> · <bdi dir=\"ltr\">ready</bdi>"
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
   "التمرير مش كلمة واحدة: <bdi dir=\"ltr\">pass (</bdi>يمرر), <bdi dir=\"ltr\">receive (</bdi>يستقبل), <bdi dir=\"ltr\">control (</bdi>يتحكم).",
   "أنواع: <bdi dir=\"ltr\">short pass, long pass, through ball, one-two.</bdi>",
   "أوامر: <bdi dir=\"ltr\">Pass with your inside foot. Control it first.</bdi>"
  ],
  "words": [
   {
    "en": "pass",
    "ar": "يمرر",
    "pron": "پاس",
    "pos": "فعل",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«pass»</bdi>؟",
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
     "<bdi dir=\"ltr\">pass</bdi>",
     "<bdi dir=\"ltr\">control</bdi>",
     "<bdi dir=\"ltr\">receive</bdi>",
     "<bdi dir=\"ltr\">short pass</bdi>"
    ],
    "answer": 2,
    "why": "يستقبل = receive"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "with",
     "your",
     "inside",
     "foot.",
     "Pass"
    ],
    "answer": "Pass with your inside foot.",
    "ar": "مرّر بباطن قدمك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Pass me the salt.»</bdi> — إيه معناها؟",
    "options": [
     "استقبل، تحكم، مرّر.",
     "تحكم في سرعتك.",
     "تمريرات قصيرة، بسرعة.",
     "مرّرلي الملح."
    ],
    "answer": 3,
    "why": "الجملة معناها: مرّرلي الملح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يتحكم» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Control it first.</bdi>",
     "<bdi dir=\"ltr\">Pass with your inside foot.</bdi>",
     "<bdi dir=\"ltr\">Receive on the half-turn.</bdi>",
     "<bdi dir=\"ltr\">Short passes, quick.</bdi>"
    ],
    "answer": 0,
    "why": "يتحكم = control · Control it first."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">receive</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">through ball</bdi>",
     "<bdi dir=\"ltr\">long pass</bdi>",
     "<bdi dir=\"ltr\">one-two</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">pass, receive, control.</bdi>",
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
   "<bdi dir=\"ltr\">shoot</bdi> = يسدد · <bdi dir=\"ltr\">strike</bdi> = يضرب الكورة · <bdi dir=\"ltr\">finish</bdi> = ينهي الهجمة.",
   "أنواع: <bdi dir=\"ltr\">first-time shot, one-on-one, volley, header.</bdi>",
   "أوامر: <bdi dir=\"ltr\">Shoot first time! / Hit the target! / Finish with your laces!</bdi>"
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
     "a": "تسديدة على الطاير من حدود المنطقة"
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
    "ar": "القائم القريب",
    "pron": "نير پوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Shoot at the near post.",
     "a": "سدد على القائم القريب"
    },
    "pitch": ""
   },
   {
    "en": "far post",
    "ar": "القائم البعيد",
    "pron": "فار پوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Look at the far post.",
     "a": "بص على القائم البعيد"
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
     "a": "سدد في المرمى."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«shoot»</bdi>؟",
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
     "<bdi dir=\"ltr\">shoot</bdi>",
     "<bdi dir=\"ltr\">finish</bdi>",
     "<bdi dir=\"ltr\">strike</bdi>",
     "<bdi dir=\"ltr\">first-time shot</bdi>"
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
     "laces.",
     "Shoot"
    ],
    "answer": "Shoot with your laces.",
    "ar": "سدد بوش قدمك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Shoot!»</bdi> — إيه معناها؟",
    "options": [
     "استهدف البعيد.",
     "سدد في المرمى.",
     "خلّص الشغل.",
     "سدد!"
    ],
    "answer": 3,
    "why": "الجملة معناها: سدد!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ينهي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Finish the move.</bdi>",
     "<bdi dir=\"ltr\">Shoot first time!</bdi>",
     "<bdi dir=\"ltr\">Strike it hard.</bdi>",
     "<bdi dir=\"ltr\">A first-time shot.</bdi>"
    ],
    "answer": 0,
    "why": "ينهي = finish · Finish the move."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">volley</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Hit the ball.</bdi>",
     "<bdi dir=\"ltr\">Hit the post.</bdi>",
     "<bdi dir=\"ltr\">Hit the target.</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">shoot, target, finish.</bdi>",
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
   "<bdi dir=\"ltr\">dribble</bdi> = يراوغ · <bdi dir=\"ltr\">feint</bdi> = حركة تمثيلية (اسم) · <bdi dir=\"ltr\">turn</bdi> = يلف.",
   "أنواع: <bdi dir=\"ltr\">take on (</bdi>يواجه), <bdi dir=\"ltr\">cut inside (</bdi>يدخل لجوه), <bdi dir=\"ltr\">go wide (</bdi>يخرج للجنب).",
   "أوامر: <bdi dir=\"ltr\">Take him on! / Cut inside! / Turn and face!</bdi>"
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«dribble»</bdi>؟",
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
     "<bdi dir=\"ltr\">dribble</bdi>",
     "<bdi dir=\"ltr\">turn</bdi>",
     "<bdi dir=\"ltr\">feint</bdi>",
     "<bdi dir=\"ltr\">take on</bdi>"
    ],
    "answer": 2,
    "why": "حركة تمثيلية = feint"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "him",
     "and",
     "inside.",
     "Take",
     "on",
     "cut"
    ],
    "answer": "Take him on and cut inside.",
    "ar": "واجهه وادخل لجوه.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Dribble!»</bdi> — إيه معناها؟",
    "options": [
     "تحكم قريب، أقدام سريعة.",
     "تغيير سرعة.",
     "لُف شمال هنا.",
     "راوغ!"
    ],
    "answer": 3,
    "why": "الجملة معناها: راوغ!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يلف» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Turn with the ball.</bdi>",
     "<bdi dir=\"ltr\">Dribble at speed.</bdi>",
     "<bdi dir=\"ltr\">A quick feint.</bdi>",
     "<bdi dir=\"ltr\">Take him on!</bdi>"
    ],
    "answer": 0,
    "why": "يلف = turn · Turn with the ball."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">feint</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Turn back.</bdi>",
     "<bdi dir=\"ltr\">Cut inside.</bdi>",
     "<bdi dir=\"ltr\">Go wide.</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">dribble, turn, take on.</bdi>",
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
   "<bdi dir=\"ltr\">header</bdi> = ضربة رأس · <bdi dir=\"ltr\">head</bdi> = يضرب بالراس · <bdi dir=\"ltr\">jump</bdi> = ينط.",
   "أنواع: <bdi dir=\"ltr\">defensive header, attacking header, flick-on.</bdi>",
   "أوامر: <bdi dir=\"ltr\">Jump early! / Head it down! / Head it away!</bdi>"
  ],
  "words": [
   {
    "en": "head",
    "ar": "يضرب بالراس",
    "pron": "هيد",
    "pos": "فعل",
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
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Jump early.",
     "a": "انط بدري"
    },
    "pitch": ""
   },
   {
    "en": "flick-on",
    "ar": "لمسة رأس موجهة (فليك أون)",
    "pron": "فليك أون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A flick-on at the near post.",
     "a": "لمسة رأس موجهة عند القائم القريب"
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
     "e": "A defensive header to clear the ball.",
     "a": "رأسية دفاعية لتبعيد الكورة"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«head»</bdi>؟",
    "options": [
     "ضربة رأس",
     "يضرب بالراس",
     "ينط",
     "لمسة رأس موجهة (فليك أون)"
    ],
    "answer": 1,
    "why": "head = يضرب بالراس"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ضربة رأس» — أنهي كلمة إنجليزية؟",
    "options": [
     "<bdi dir=\"ltr\">head</bdi>",
     "<bdi dir=\"ltr\">jump</bdi>",
     "<bdi dir=\"ltr\">header</bdi>",
     "<bdi dir=\"ltr\">flick-on</bdi>"
    ],
    "answer": 2,
    "why": "ضربة رأس = header"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "early",
     "and",
     "head",
     "it",
     "down.",
     "Jump"
    ],
    "answer": "Jump early and head it down.",
    "ar": "انط بدري واضربها لتحت.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Jump early.»</bdi> — إيه معناها؟",
    "options": [
     "ابعدها بالراس!",
     "انط وامسك.",
     "خلي عينك مفتوحة.",
     "انط بدري."
    ],
    "answer": 3,
    "why": "الجملة معناها: انط بدري."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ينط» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Jump early.</bdi>",
     "<bdi dir=\"ltr\">Head it down.</bdi>",
     "<bdi dir=\"ltr\">A strong header.</bdi>",
     "<bdi dir=\"ltr\">A flick-on at the near post.</bdi>"
    ],
    "answer": 0,
    "why": "ينط = jump · Jump early."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">header</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Head it away.</bdi>",
     "<bdi dir=\"ltr\">Head it down.</bdi>",
     "<bdi dir=\"ltr\">Head it up.</bdi>"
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
     "back": "لمسة رأس موجهة (فليك أون)"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">head, header, jump.</bdi>",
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
   "التركيب: فعل + مفعول + (طريقة): <bdi dir=\"ltr\">Pass the ball with your inside foot.</bdi>",
   "المفعول مهم: <bdi dir=\"ltr\">pass the ball</bdi> مش <bdi dir=\"ltr\">pass only.</bdi>",
   "الطريقة بتيجي في الآخر: <bdi dir=\"ltr\">quickly, softly, first time.</bdi>"
  ],
  "words": [
   {
    "en": "ball control",
    "ar": "التحكم في الكورة",
    "pron": "بول كنترول",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Ball control first.",
     "a": "التحكم في الكورة الأول"
    },
    "pitch": ""
   },
   {
    "en": "quickly",
    "ar": "بسرعة",
    "pron": "كويكلي",
    "pos": "ظرف",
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
   "body": "<bdi dir=\"ltr\">Pass the ball + with your inside foot + quickly.</bdi> الترتيب ده بيخلي الأمر واضح.",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«ball control»</bdi>؟",
    "options": [
     "بسرعة",
     "التحكم في الكورة",
     "بهدوء",
     "من أول لمسة"
    ],
    "answer": 1,
    "why": "ball control = التحكم في الكورة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بسرعة» — أنهي كلمة إنجليزية؟",
    "options": [
     "<bdi dir=\"ltr\">ball control</bdi>",
     "<bdi dir=\"ltr\">softly</bdi>",
     "<bdi dir=\"ltr\">quickly</bdi>",
     "<bdi dir=\"ltr\">first time</bdi>"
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
     "ball",
     "with",
     "your",
     "left",
     "foot.",
     "Pass"
    ],
    "answer": "Pass the ball with your left foot.",
    "ar": "مرّر الكورة بشمالك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Write it quickly.»</bdi> — إيه معناها؟",
    "options": [
     "سدد من أول لمسة، على الأرض.",
     "اتكلم بهدوء لو سمحت.",
     "تحكم فيها بهدوء.",
     "اكتبه بسرعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: اكتبه بسرعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بهدوء» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Pass softly.</bdi>",
     "<bdi dir=\"ltr\">Ball control first.</bdi>",
     "<bdi dir=\"ltr\">Pass quickly.</bdi>",
     "<bdi dir=\"ltr\">Shoot first time.</bdi>"
    ],
    "answer": 0,
    "why": "بهدوء = softly · Pass softly."
   }
  ],
  "quiz": [
   {
    "q": "الترتيب الصح:",
    "options": [
     "<bdi dir=\"ltr\">The ball pass quickly.</bdi>",
     "<bdi dir=\"ltr\">Pass the ball quickly.</bdi>",
     "<bdi dir=\"ltr\">Pass quickly the ball.</bdi>"
    ],
    "answer": 1,
    "why": "فعل + مفعول + طريقة."
   },
   {
    "q": "«على الأرض» =؟",
    "options": [
     "<bdi dir=\"ltr\">in the ground</bdi>",
     "<bdi dir=\"ltr\">at the ground</bdi>",
     "<bdi dir=\"ltr\">on the ground</bdi>"
    ],
    "answer": 2,
    "why": "on the ground."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "ball control",
     "back": "التحكم في الكورة"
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
    "<bdi dir=\"ltr\">Pass the ball.</bdi>"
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
   "في الملعب التصحيح السريع بكلمة: <bdi dir=\"ltr\">«Inside!» «Laces!» «Earlier!»</bdi>",
   "الكلمة بتشير للتصحيح مش للغلط: اللاعب فاهم.",
   "بعدها كلمة تشجيع: <bdi dir=\"ltr\">«Good, again!»</bdi>"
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«inside»</bdi>؟",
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
     "<bdi dir=\"ltr\">inside</bdi>",
     "<bdi dir=\"ltr\">earlier</bdi>",
     "<bdi dir=\"ltr\">laces</bdi>",
     "<bdi dir=\"ltr\">wider</bdi>"
    ],
    "answer": 2,
    "why": "بوش القدم = laces"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Inside!",
     "again!",
     "Good,"
    ],
    "answer": "Inside! Good, again!",
    "ar": "بالباطن! كويس، تاني!",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Better!»</bdi> — إيه معناها؟",
    "options": [
     "أوسع! بدري!",
     "تاني لو سمحت.",
     "كويس — مش ده اللي اتقال",
     "أحسن!"
    ],
    "answer": 3,
    "why": "الجملة معناها: أحسن!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بدري» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Earlier!</bdi>",
     "<bdi dir=\"ltr\">Inside!</bdi>",
     "<bdi dir=\"ltr\">Laces!</bdi>",
     "<bdi dir=\"ltr\">Wider!</bdi>"
    ],
    "answer": 0,
    "why": "بدري = earlier · Earlier!"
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
     "<bdi dir=\"ltr\">wider</bdi>",
     "<bdi dir=\"ltr\">earlier</bdi>",
     "<bdi dir=\"ltr\">later</bdi>"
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
   "intro": "كلمتين: <bdi dir=\"ltr\">inside / again.</bdi>",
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
   "الحجز: <bdi dir=\"ltr\">I have a booking. / A room for two nights, please.</bdi>",
   "الاستقبال: <bdi dir=\"ltr\">check in, check out, key, breakfast.</bdi>",
   "أسئلة: <bdi dir=\"ltr\">Is breakfast included? / What time is check-out?</bdi>"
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«hotel»</bdi>؟",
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
     "<bdi dir=\"ltr\">hotel</bdi>",
     "<bdi dir=\"ltr\">room</bdi>",
     "<bdi dir=\"ltr\">booking</bdi>",
     "<bdi dir=\"ltr\">night</bdi>"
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
     "pitch.",
     "hotel",
     "the",
     "team",
     "near",
     "The"
    ],
    "answer": "The team hotel is near the pitch.",
    "ar": "فندق الفريق قريب من الملعب.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I have a booking.»</bdi> — إيه معناها؟",
    "options": [
     "الخروج قبل التدريب.",
     "عندي حجز لليلتين.",
     "الفطار شامل؟",
     "عندي حجز."
    ],
    "answer": 3,
    "why": "الجملة معناها: عندي حجز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أوضة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">A room for two.</bdi>",
     "<bdi dir=\"ltr\">The hotel is near.</bdi>",
     "<bdi dir=\"ltr\">I have a booking.</bdi>",
     "<bdi dir=\"ltr\">Two nights.</bdi>"
    ],
    "answer": 0,
    "why": "أوضة = room · A room for two."
   }
  ],
  "quiz": [
   {
    "q": "«الفطار شامل؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">Is breakfast free?</bdi>",
     "<bdi dir=\"ltr\">Breakfast is?</bdi>",
     "<bdi dir=\"ltr\">Is breakfast included?</bdi>"
    ],
    "answer": 2,
    "why": "included = شامل."
   },
   {
    "q": "<bdi dir=\"ltr\">check out</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">room, booking, key.</bdi>",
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
   "الشرح بيتكرر بصيغ مختلفة: <bdi dir=\"ltr\">«Pass with your inside foot» / «Inside foot, please».</bdi>",
   "خد بالك من التصحيح: <bdi dir=\"ltr\">«Not your toe!» «Inside!»</bdi>",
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
    "pos": "صفة",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«explain»</bdi>؟",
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
     "<bdi dir=\"ltr\">explain</bdi>",
     "<bdi dir=\"ltr\">demonstrate</bdi>",
     "<bdi dir=\"ltr\">show</bdi>",
     "<bdi dir=\"ltr\">correct</bdi>"
    ],
    "answer": 2,
    "why": "يوضّح = show"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "feet,",
     "then",
     "repeat.",
     "Watch",
     "my"
    ],
    "answer": "Watch my feet, then repeat.",
    "ar": "بص على قدمي، وبعدها كرر.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Watch me.»</bdi> — إيه معناها؟",
    "options": [
     "هوضّح بالعمل الأول.",
     "وريني لو سمحت.",
     "بص على ده.",
     "بص عليّ."
    ],
    "answer": 3,
    "why": "الجملة معناها: بص عليّ."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يوضّح بالعمل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I will demonstrate.</bdi>",
     "<bdi dir=\"ltr\">Explain the drill.</bdi>",
     "<bdi dir=\"ltr\">Show me, please.</bdi>",
     "<bdi dir=\"ltr\">Correct the foot.</bdi>"
    ],
    "answer": 0,
    "why": "يوضّح بالعمل = demonstrate · I will demonstrate."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">demonstrate</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Repeat me.</bdi>",
     "<bdi dir=\"ltr\">Repeat to me.</bdi>",
     "<bdi dir=\"ltr\">Repeat after me.</bdi>"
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
    "<bdi dir=\"ltr\">Watch me. Repeat after me.</bdi>"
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
   "استخدم المصطلحات: <bdi dir=\"ltr\">inside foot, control, one-two.</bdi>",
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
     "a": "الهدف هو التمرير"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«aim»</bdi>؟",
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
     "<bdi dir=\"ltr\">aim</bdi>",
     "<bdi dir=\"ltr\">correction</bdi>",
     "<bdi dir=\"ltr\">organisation</bdi>",
     "<bdi dir=\"ltr\">duration</bdi>"
    ],
    "answer": 2,
    "why": "تنظيم = organisation"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "passing",
     "aim",
     "inside",
     "with",
     "is",
     "foot.",
     "The",
     "the"
    ],
    "answer": "The aim is passing with the inside foot.",
    "ar": "الهدف التمرير بالباطن.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Good progress.»</bdi> — إيه معناها؟",
    "options": [
     "المدة: عشر دقايق.",
     "ملاحظة واحدة لو سمحت.",
     "التصحيح: الباطن بس.",
     "تقدم كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: تقدم كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تصحيح» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">One correction only.</bdi>",
     "<bdi dir=\"ltr\">The aim is passing.</bdi>",
     "<bdi dir=\"ltr\">Organisation: pairs.</bdi>",
     "<bdi dir=\"ltr\">Duration: ten minutes.</bdi>"
    ],
    "answer": 0,
    "why": "تصحيح = correction · One correction only."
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
    "q": "<bdi dir=\"ltr\">duration</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">Aim</bdi> · <bdi dir=\"ltr\">organisation</bdi> · <bdi dir=\"ltr\">duration</bdi>"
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
    "ar": "أسلوب / مهارة فنية",
    "pron": "تكنيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good technique wins duels.",
     "a": "الأسلوب الكويس بيكسب الالتحامات"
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
     "e": "Practice makes perfect.",
     "a": "التدريب بيوصّل للإتقان"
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
     "e": "Improve your first touch.",
     "a": "حسّن لمستك الأولى"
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
     "a": "تركيز حصة النهاردة التمرير"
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
     "e": "Quality before speed.",
     "a": "الجودة قبل السرعة"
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
     "e": "Practice makes perfect.",
     "a": "التدريب بيوصّل للإتقان."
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
    "q": "إيه معنى <bdi dir=\"ltr\">«skill»</bdi>؟",
    "options": [
     "أسلوب / مهارة فنية",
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
    "q": "عايز تقول «أسلوب / مهارة فنية» — أنهي كلمة إنجليزية؟",
    "options": [
     "<bdi dir=\"ltr\">skill</bdi>",
     "<bdi dir=\"ltr\">practice</bdi>",
     "<bdi dir=\"ltr\">technique</bdi>",
     "<bdi dir=\"ltr\">improve</bdi>"
    ],
    "answer": 2,
    "why": "أسلوب / مهارة فنية = technique"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "session",
     "focus",
     "is",
     "passing.",
     "Today's"
    ],
    "answer": "Today's session focus is passing.",
    "ar": "تركيز حصة النهاردة التمرير.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Good quality.»</bdi> — إيه معناها؟",
    "options": [
     "الجودة قبل السرعة.",
     "التدريب بيوصّل للإتقان.",
     "مرّر بالباطن.",
     "جودة كويسة."
    ],
    "answer": 3,
    "why": "الجملة معناها: جودة كويسة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تدريب» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Practice makes perfect.</bdi>",
     "<bdi dir=\"ltr\">This is a technical skill.</bdi>",
     "<bdi dir=\"ltr\">Good technique wins duels.</bdi>",
     "<bdi dir=\"ltr\">Improve your first touch.</bdi>"
    ],
    "answer": 0,
    "why": "تدريب = practice · Practice makes perfect."
   }
  ],
  "quiz": [
   {
    "q": "«سدد من أول لمسة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Shoot first touch.</bdi>",
     "<bdi dir=\"ltr\">Shoot one time.</bdi>",
     "<bdi dir=\"ltr\">Shoot first time.</bdi>"
    ],
    "answer": 2,
    "why": "first time."
   },
   {
    "q": "«تحكم فيها الأول» =؟",
    "options": [
     "<bdi dir=\"ltr\">Control it first.</bdi>",
     "<bdi dir=\"ltr\">Control first it.</bdi>",
     "<bdi dir=\"ltr\">It control first.</bdi>"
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
     "back": "أسلوب / مهارة فنية"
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
    "<bdi dir=\"ltr\">Pass inside</bdi> · <bdi dir=\"ltr\">Shoot first time</bdi> · <bdi dir=\"ltr\">Control it</bdi> · <bdi dir=\"ltr\">Inside!</bdi>"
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
   "أجزاء مهمة: <bdi dir=\"ltr\">thigh, hamstring, calf, groin, ankle, knee, shoulder, lower back.</bdi>",
   "المصري بيقول «العضلة الخلفية» — بالإنجليزي <bdi dir=\"ltr\">hamstring.</bdi>",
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
    "ar": "الورك (جنب الحوض)",
    "pron": "هيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Hip injury.",
     "a": "إصابة الورك"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«thigh»</bdi>؟",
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
     "<bdi dir=\"ltr\">thigh</bdi>",
     "<bdi dir=\"ltr\">calf</bdi>",
     "<bdi dir=\"ltr\">hamstring</bdi>",
     "<bdi dir=\"ltr\">groin</bdi>"
    ],
    "answer": 2,
    "why": "العضلة الخلفية = hamstring"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "strain.",
     "hamstring",
     "a",
     "has",
     "He"
    ],
    "answer": "He has a hamstring strain.",
    "ar": "عنده شد في العضلة الخلفية.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«My ankle hurts.»</bdi> — إيه معناها؟",
    "options": [
     "اتأكد من كاحله.",
     "سمانتي بتوجعني.",
     "وجع أسفل الضهر شائع.",
     "كاحلي بيوجعني."
    ],
    "answer": 3,
    "why": "الجملة معناها: كاحلي بيوجعني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «سمانة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Calf cramp.</bdi>",
     "<bdi dir=\"ltr\">Thigh strain.</bdi>",
     "<bdi dir=\"ltr\">Hamstring injury.</bdi>",
     "<bdi dir=\"ltr\">Groin pain.</bdi>"
    ],
    "answer": 0,
    "why": "سمانة = calf · Calf cramp."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">hamstring</bdi> معناها؟",
    "options": [
     "الركبة",
     "العضلة الخلفية للفخذ",
     "السمانة"
    ],
    "answer": 1,
    "why": "hamstring = العضلة الخلفية."
   },
   {
    "q": "<bdi dir=\"ltr\">calf</bdi> معناها؟",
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
   "intro": "3 أجزاء: <bdi dir=\"ltr\">knee, ankle, hamstring.</bdi>",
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
   "<bdi dir=\"ltr\">sprain</bdi> = التواء (كاحل) · <bdi dir=\"ltr\">strain</bdi> = شد عضلي · <bdi dir=\"ltr\">knock</bdi> = كدمة · <bdi dir=\"ltr\">cramp</bdi> = تشنج.",
   "الفرق مهم: <bdi dir=\"ltr\">sprain</bdi> في المفصل، <bdi dir=\"ltr\">strain</bdi> في العضلة.",
   "الجمل: <bdi dir=\"ltr\">He has an ankle sprain. / It is a hamstring strain.</bdi>"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«sprain»</bdi>؟",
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
     "<bdi dir=\"ltr\">sprain</bdi>",
     "<bdi dir=\"ltr\">knock</bdi>",
     "<bdi dir=\"ltr\">strain</bdi>",
     "<bdi dir=\"ltr\">cramp</bdi>"
    ],
    "answer": 2,
    "why": "شد عضلي = strain"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "sprain.",
     "ankle",
     "an",
     "has",
     "He"
    ],
    "answer": "He has an ankle sprain.",
    "ar": "عنده التواء في الكاحل.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«There is swelling.»</bdi> — إيه معناها؟",
    "options": [
     "دي كدمة بس.",
     "عندي إصابة صغيرة.",
     "التواء الكاحل.",
     "فيه ورم."
    ],
    "answer": 3,
    "why": "الجملة معناها: فيه ورم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «كدمة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">A knock on the knee.</bdi>",
     "<bdi dir=\"ltr\">Ankle sprain.</bdi>",
     "<bdi dir=\"ltr\">Hamstring strain.</bdi>",
     "<bdi dir=\"ltr\">Calf cramp.</bdi>"
    ],
    "answer": 0,
    "why": "كدمة = knock · A knock on the knee."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">sprain</bdi> فين؟",
    "options": [
     "المفصل (كاحل)",
     "العضلة",
     "الجلد"
    ],
    "answer": 0,
    "why": "sprain = التواء مفصل."
   },
   {
    "q": "<bdi dir=\"ltr\">cramp</bdi> معناها؟",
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
   "intro": "نوعين: <bdi dir=\"ltr\">sprain / strain.</bdi>",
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
   "القاعدة المعروفة: <bdi dir=\"ltr\">rest, ice, compression, elevation (RICE).</bdi>",
   "أوامر: <bdi dir=\"ltr\">Sit down. Put ice on it. Keep it up.</bdi>",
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
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«ice»</bdi>؟",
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
     "<bdi dir=\"ltr\">ice</bdi>",
     "<bdi dir=\"ltr\">bandage</bdi>",
     "<bdi dir=\"ltr\">rest</bdi>",
     "<bdi dir=\"ltr\">elevate</bdi>"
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
     "it.",
     "Sit",
     "down",
     "and",
     "put",
     "ice"
    ],
    "answer": "Sit down and put ice on it.",
    "ar": "اقعد وحط تلج عليه.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He needs rest.»</bdi> — إيه معناها؟",
    "options": [
     "ارفع الرجل عشر دقايق.",
     "حط تلج عليه.",
     "اتصل بالإسعاف!",
     "محتاج راحة."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج راحة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «رباط» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Use a bandage.</bdi>",
     "<bdi dir=\"ltr\">Put ice on it.</bdi>",
     "<bdi dir=\"ltr\">He needs rest.</bdi>",
     "<bdi dir=\"ltr\">Elevate the leg.</bdi>"
    ],
    "answer": 0,
    "why": "رباط = bandage · Use a bandage."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">ice</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">Elevate the leg.</bdi>",
     "<bdi dir=\"ltr\">Lift the leg up high.</bdi>",
     "<bdi dir=\"ltr\">Raise the foot.</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">ice, rest, bandage.</bdi>",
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
   "جمل الطوارئ: <bdi dir=\"ltr\">Help! / Call an ambulance! / He is injured. / Quick!</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«help»</bdi>؟",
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
     "<bdi dir=\"ltr\">help</bdi>",
     "<bdi dir=\"ltr\">emergency</bdi>",
     "<bdi dir=\"ltr\">quick</bdi>",
     "<bdi dir=\"ltr\">call</bdi>"
    ],
    "answer": 2,
    "why": "بسرعة = quick"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "the",
     "injured,",
     "He",
     "physio.",
     "call"
    ],
    "answer": "He is injured, call the physio.",
    "ar": "هو مصاب، اتصل بالأخصائي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Help!»</bdi> — إيه معناها؟",
    "options": [
     "بسرعة، وقّف الحصة.",
     "مساعدة لو سمحت!",
     "دي حالة طوارئ.",
     "مساعدة!"
    ],
    "answer": 3,
    "why": "الجملة معناها: مساعدة!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «طوارئ» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">It is an emergency.</bdi>",
     "<bdi dir=\"ltr\">Help, please!</bdi>",
     "<bdi dir=\"ltr\">Quick, come here!</bdi>",
     "<bdi dir=\"ltr\">Call the physio.</bdi>"
    ],
    "answer": 0,
    "why": "طوارئ = emergency · It is an emergency."
   }
  ],
  "quiz": [
   {
    "q": "«هو مصاب» =؟",
    "options": [
     "<bdi dir=\"ltr\">He injured.</bdi>",
     "<bdi dir=\"ltr\">He is injured.</bdi>",
     "<bdi dir=\"ltr\">He is injury.</bdi>"
    ],
    "answer": 1,
    "why": "injured صفة."
   },
   {
    "q": "أسرع طلب مساعدة؟",
    "options": [
     "<bdi dir=\"ltr\">Could you possibly assist?</bdi>",
     "<bdi dir=\"ltr\">I need assistance.</bdi>",
     "<bdi dir=\"ltr\">Help!</bdi>"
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
   "intro": "كلمة واحدة: <bdi dir=\"ltr\">Help!</bdi>",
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
   "الجمل: <bdi dir=\"ltr\">It hurts here. / It hurts when I run. / I can't move my ankle.</bdi>",
   "الدكتور: <bdi dir=\"ltr\">Take this medicine. / Rest for three days. / Come back on Monday.</bdi>",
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
    "pos": "فعل",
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
    "pos": "فعل",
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
    "en": "ice",
    "ar": "تلج (كمادات)",
    "pron": "آيس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ice on the ankle.",
     "a": "تلج على الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "come back",
    "ar": "ارجع تاني",
    "pron": "كَم باك",
    "pos": "فعل",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«doctor»</bdi>؟",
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
     "<bdi dir=\"ltr\">doctor</bdi>",
     "<bdi dir=\"ltr\">move</bdi>",
     "<bdi dir=\"ltr\">hurt</bdi>",
     "<bdi dir=\"ltr\">medicine</bdi>"
    ],
    "answer": 2,
    "why": "يوجع = hurt"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "three",
     "The",
     "days.",
     "doctor",
     "said",
     "rest",
     "for"
    ],
    "answer": "The doctor said rest for three days.",
    "ar": "الدكتور قال راحة تلات أيام.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He needs an x-ray.»</bdi> — إيه معناها؟",
    "options": [
     "بيوجعني لما بجري.",
     "عندي ميعاد الساعة أربعة.",
     "ارتاح تلات أيام.",
     "محتاج أشعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج أشعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يتحرك» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I can't move it.</bdi>",
     "<bdi dir=\"ltr\">See a doctor.</bdi>",
     "<bdi dir=\"ltr\">It hurts when I run.</bdi>",
     "<bdi dir=\"ltr\">Take this medicine.</bdi>"
    ],
    "answer": 0,
    "why": "يتحرك = move · I can't move it."
   }
  ],
  "quiz": [
   {
    "q": "«بيوجعني لما بجري» =؟",
    "options": [
     "<bdi dir=\"ltr\">It hurts when I run.</bdi>",
     "<bdi dir=\"ltr\">It hurts if I running.</bdi>",
     "<bdi dir=\"ltr\">It pain when run.</bdi>"
    ],
    "answer": 0,
    "why": "when + present simple."
   },
   {
    "q": "<bdi dir=\"ltr\">come back</bdi> معناها؟",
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
     "front": "ice",
     "back": "تلج (كمادات)"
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
    "<bdi dir=\"ltr\">It hurts here. I can't move it.</bdi>"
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
   "الوصف: <bdi dir=\"ltr\">It hurts when I run. / It hurts after training. / It started yesterday.</bdi>",
   "الشدة: <bdi dir=\"ltr\">a little, a lot, very bad.</bdi>",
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
    "pos": "حرف جر",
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
    "pos": "حرف جر",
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
    "pos": "ظرف",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«when»</bdi>؟",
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
     "<bdi dir=\"ltr\">when</bdi>",
     "<bdi dir=\"ltr\">before</bdi>",
     "<bdi dir=\"ltr\">after</bdi>",
     "<bdi dir=\"ltr\">started</bdi>"
    ],
    "answer": 2,
    "why": "بعد = after"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "shoot.",
     "It",
     "hurts",
     "when",
     "I"
    ],
    "answer": "It hurts when I shoot.",
    "ar": "بيوجعني لما بسدد.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«It started yesterday.»</bdi> — إيه معناها؟",
    "options": [
     "أوحش بعد التدريب.",
     "بيوجع كتير.",
     "أوحش النهاردة.",
     "بدأ إمبارح."
    ],
    "answer": 3,
    "why": "الجملة معناها: بدأ إمبارح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «قبل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Pain before the match.</bdi>",
     "<bdi dir=\"ltr\">It hurts when I run.</bdi>",
     "<bdi dir=\"ltr\">It hurts after training.</bdi>",
     "<bdi dir=\"ltr\">It started yesterday.</bdi>"
    ],
    "answer": 0,
    "why": "قبل = before · Pain before the match."
   }
  ],
  "quiz": [
   {
    "q": "«بيوجعني لما بجري» =؟",
    "options": [
     "<bdi dir=\"ltr\">It hurt when I run.</bdi>",
     "<bdi dir=\"ltr\">It hurts when I running.</bdi>",
     "<bdi dir=\"ltr\">It hurts when I run.</bdi>"
    ],
    "answer": 2,
    "why": "hurts مع it."
   },
   {
    "q": "«بدأ إمبارح» =؟",
    "options": [
     "<bdi dir=\"ltr\">It started yesterday.</bdi>",
     "<bdi dir=\"ltr\">It start yesterday.</bdi>",
     "<bdi dir=\"ltr\">It is start yesterday.</bdi>"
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
    "<bdi dir=\"ltr\">It hurts when I run. It started yesterday.</bdi>"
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
   "خد بالك من: <bdi dir=\"ltr\">my ankle, yesterday, when I shoot.</bdi>",
   "بعدها قرارك: <bdi dir=\"ltr\">rest</bdi> أو <bdi dir=\"ltr\">physio</bdi> أو مستشفى."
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
    "pos": "حرف جر",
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
    "model": "He has had pain in his ankle since yesterday. He can't run. He needs the physio."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«report»</bdi>؟",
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
     "<bdi dir=\"ltr\">report</bdi>",
     "<bdi dir=\"ltr\">can't</bdi>",
     "<bdi dir=\"ltr\">feel</bdi>",
     "<bdi dir=\"ltr\">since</bdi>"
    ],
    "answer": 2,
    "why": "يحس = feel"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "run,",
     "can't",
     "I",
     "coach."
    ],
    "answer": "I can't run, coach.",
    "ar": "مش قادر أجري يا كوتش.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«It is worse.»</bdi> — إيه معناها؟",
    "options": [
     "وقّف التدريب وروح للأخصائي.",
     "مش قادر أنام.",
     "من إمبارح.",
     "بقى أوحش."
    ],
    "answer": 3,
    "why": "الجملة معناها: بقى أوحش."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مش قادر» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">I can't run.</bdi>",
     "<bdi dir=\"ltr\">Report the injury.</bdi>",
     "<bdi dir=\"ltr\">I feel pain.</bdi>",
     "<bdi dir=\"ltr\">Since yesterday.</bdi>"
    ],
    "answer": 0,
    "why": "مش قادر = can't · I can't run."
   }
  ],
  "quiz": [
   {
    "q": "«مش قادر أجري» =؟",
    "options": [
     "<bdi dir=\"ltr\">I not run.</bdi>",
     "<bdi dir=\"ltr\">I can't run.</bdi>",
     "<bdi dir=\"ltr\">I don't can run.</bdi>"
    ],
    "answer": 1,
    "why": "can't + فعل."
   },
   {
    "q": "<bdi dir=\"ltr\">since</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">I can't run. Since yesterday.</bdi>"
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
   "مثال: <bdi dir=\"ltr\">Ali, ankle sprain. Started in the match on Saturday. Rest for three days.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«note»</bdi>؟",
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
     "<bdi dir=\"ltr\">note</bdi>",
     "<bdi dir=\"ltr\">during</bdi>",
     "<bdi dir=\"ltr\">injury</bdi>",
     "<bdi dir=\"ltr\">decision</bdi>"
    ],
    "answer": 2,
    "why": "إصابة = injury"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "ankle",
     "match.",
     "sprain,",
     "during",
     "Ali,",
     "the"
    ],
    "answer": "Ali, ankle sprain, during the match.",
    "ar": "علي، التواء كاحل، خلال المباراة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Return on Monday.»</bdi> — إيه معناها؟",
    "options": [
     "ملاحظة قصيرة لو سمحت.",
     "متابعة الأسبوع الجاي.",
     "علي، التواء كاحل.",
     "يرجع يوم الاتنين."
    ],
    "answer": 3,
    "why": "الجملة معناها: يرجع يوم الاتنين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خلال» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">During the match.</bdi>",
     "<bdi dir=\"ltr\">A short note.</bdi>",
     "<bdi dir=\"ltr\">Ankle injury.</bdi>",
     "<bdi dir=\"ltr\">The decision is rest.</bdi>"
    ],
    "answer": 0,
    "why": "خلال = during · During the match."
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
    "q": "<bdi dir=\"ltr\">during</bdi> معناها؟",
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
   "الكلمات الطويلة بتتقسم مقاطع: <bdi dir=\"ltr\">ham-string, re-co-ve-ry, phy-si-o.</bdi>",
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
    "prompt": "قول الكلمات دي مقطع مقطع: <bdi dir=\"ltr\">ham-string, re-co-ve-ry, phy-si-o-the-ra-py</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«rehabilitation»</bdi>؟",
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
     "<bdi dir=\"ltr\">rehabilitation</bdi>",
     "<bdi dir=\"ltr\">prevention</bdi>",
     "<bdi dir=\"ltr\">physiotherapy</bdi>",
     "<bdi dir=\"ltr\">assessment</bdi>"
    ],
    "answer": 2,
    "why": "علاج طبيعي = physiotherapy"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Full",
     "return.",
     "assessment",
     "before"
    ],
    "answer": "Full assessment before return.",
    "ar": "تقييم كامل قبل الرجوع.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Prevention is better.»</bdi> — إيه معناها؟",
    "options": [
     "محتاج علاج طبيعي.",
     "الاستشفاء بياخد وقت.",
     "تأهيل — مش ده اللي اتقال",
     "الوقاية أحسن."
    ],
    "answer": 3,
    "why": "الجملة معناها: الوقاية أحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «وقاية» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Prevention is better.</bdi>",
     "<bdi dir=\"ltr\">Rehabilitation takes time.</bdi>",
     "<bdi dir=\"ltr\">Physiotherapy twice a week.</bdi>",
     "<bdi dir=\"ltr\">A full assessment.</bdi>"
    ],
    "answer": 0,
    "why": "وقاية = prevention · Prevention is better."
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
    "q": "<bdi dir=\"ltr\">assessment</bdi> معناها؟",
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
   "intro": "كلمة واحدة: <bdi dir=\"ltr\">recovery.</bdi>",
   "bullets": [
    "<bdi dir=\"ltr\">re-co-ve-ry</bdi>"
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
     "a": "محتاج إسعاف أولي"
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
     "e": "The physio checks the ankle.",
     "a": "الأخصائي بيكشف على الكاحل"
    },
    "pitch": ""
   },
   {
    "en": "rest",
    "ar": "راحة",
    "pron": "رِست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He needs two days of rest.",
     "a": "محتاج يومين راحة"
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
     "e": "Return to training on Monday.",
     "a": "الرجوع للتدريب يوم الاتنين"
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
     "e": "Assessment before return.",
     "a": "تقييم قبل الرجوع"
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
    "q": "إيه معنى <bdi dir=\"ltr\">«injury report»</bdi>؟",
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
     "<bdi dir=\"ltr\">injury report</bdi>",
     "<bdi dir=\"ltr\">physio</bdi>",
     "<bdi dir=\"ltr\">first aid</bdi>",
     "<bdi dir=\"ltr\">rest</bdi>"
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
     "tonight.",
     "Write",
     "report",
     "injury"
    ],
    "answer": "Write the injury report tonight.",
    "ar": "اكتب تقرير الإصابة بالليل.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«He needs rest.»</bdi> — إيه معناها؟",
    "options": [
     "تقييم قبل الرجوع.",
     "الإسعاف الأولي مهم.",
     "هيرجع يوم الاتنين.",
     "محتاج راحة."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاج راحة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أخصائي تأهيل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The physio checks the ankle.</bdi>",
     "<bdi dir=\"ltr\">This is the injury report.</bdi>",
     "<bdi dir=\"ltr\">He needs first aid.</bdi>",
     "<bdi dir=\"ltr\">He needs two days of rest.</bdi>"
    ],
    "answer": 0,
    "why": "أخصائي تأهيل = physio · The physio checks the ankle."
   }
  ],
  "quiz": [
   {
    "q": "«حط تلج عليه» =؟",
    "options": [
     "<bdi dir=\"ltr\">Put it ice.</bdi>",
     "<bdi dir=\"ltr\">Put ice on it.</bdi>",
     "<bdi dir=\"ltr\">Put ice in it.</bdi>"
    ],
    "answer": 1,
    "why": "on it."
   },
   {
    "q": "«محتاج راحة» =؟",
    "options": [
     "<bdi dir=\"ltr\">He need rest.</bdi>",
     "<bdi dir=\"ltr\">He is rest.</bdi>",
     "<bdi dir=\"ltr\">He needs rest.</bdi>"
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
    "<bdi dir=\"ltr\">sprain</bdi> · <bdi dir=\"ltr\">ice</bdi> · <bdi dir=\"ltr\">rest</bdi> · <bdi dir=\"ltr\">return</bdi>"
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
  "titleEn": "Vocabulary review: A1 core words",
  "goal": "تراجع أهم الكلمات من <bdi dir=\"ltr\">150</bdi> لـ<bdi dir=\"ltr\">400</bdi> اللي اتعلمتها في <bdi dir=\"ltr\">A1.1</bdi> و <bdi dir=\"ltr\">A1.2.</bdi>",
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
     "e": "The session plan is ready.",
     "a": "خطة الحصة جاهزة"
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
     "e": "The intensity is high today.",
     "a": "الشدة عالية النهاردة"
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
     "a": "لمسته الأولى كانت ممتازة"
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
    "en": "through ball",
    "ar": "بينية",
    "pron": "ثرو بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Play a through ball.",
     "a": "العب بينية"
    },
    "pitch": ""
   },
   {
    "en": "finish",
    "ar": "إنهاء (اسم) / ينهي (فعل)",
    "pron": "فينش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Finish the move.",
     "a": "خلّص الهجمة"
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
     "e": "He has an ankle sprain.",
     "a": "عنده التواء في الكاحل"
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
     "e": "It is a muscle strain.",
     "a": "ده شد في العضلة"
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
     "e": "He has a hamstring strain.",
     "a": "عنده شد في العضلة الخلفية"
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
    "en": "director",
    "ar": "مدير الأكاديمية",
    "pron": "دايركتور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The director wants a report.",
     "a": "مدير الأكاديمية عايز تقرير"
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
    "en": "receipt",
    "ar": "إيصال",
    "pron": "رِسيپت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep the receipt.",
     "a": "خد الإيصال"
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
     "e": "We have enough time.",
     "a": "عندنا وقت كفاية"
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
     "e": "Set up the pitch.",
     "a": "جهّز الملعب"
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
     "e": "The pitch is safe.",
     "a": "الملعب آمن"
    },
    "pitch": ""
   },
   {
    "en": "report",
    "ar": "تقرير (اسم) / يبلّغ (فعل)",
    "pron": "ريبورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Write the report tonight.",
     "a": "اكتب التقرير بالليل"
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
    "prompt": "قول <bdi dir=\"ltr\">15</bdi> كلمة من غير ما تبص",
    "model": "warm-up, drill, first touch, through ball, sprain, strain, physio, head coach, booking, enough, safe, report, intensity, finish, hamstring"
   },
   {
    "type": "write",
    "prompt": "اكتب <bdi dir=\"ltr\">10</bdi> كلمات من الوحدة",
    "model": "drill, warm-up, sprain, physio, director, booking, receipt, safe, enough, report"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«session plan»</bdi>؟",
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
     "<bdi dir=\"ltr\">session plan</bdi>",
     "<bdi dir=\"ltr\">drill</bdi>",
     "<bdi dir=\"ltr\">warm-up</bdi>",
     "<bdi dir=\"ltr\">intensity</bdi>"
    ],
    "answer": 2,
    "why": "إحماء = warm-up"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "plan",
     "ready.",
     "session",
     "is",
     "The"
    ],
    "answer": "The session plan is ready.",
    "ar": "خطة الحصة جاهزة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«drill»</bdi> — إيه معناها؟",
    "options": [
     "عنده شد في العضلة الخلفية.",
     "عندي حجز.",
     "عندنا وقت كفاية.",
     "تمرين"
    ],
    "answer": 3,
    "why": "الجملة معناها: تمرين"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تمرين» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">This is a passing drill.</bdi>",
     "<bdi dir=\"ltr\">The session plan is ready.</bdi>",
     "<bdi dir=\"ltr\">We start with a warm-up.</bdi>",
     "<bdi dir=\"ltr\">The intensity is high today.</bdi>"
    ],
    "answer": 0,
    "why": "تمرين = drill · This is a passing drill."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">intensity</bdi> معناها؟",
    "options": [
     "شدة",
     "مدة",
     "عدد"
    ],
    "answer": 0,
    "why": "intensity = شدة."
   },
   {
    "q": "<bdi dir=\"ltr\">receipt</bdi> معناها؟",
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
     "back": "إنهاء (اسم) / ينهي (فعل)"
    }
   ],
   "prev": [
    "U2-4-L10"
   ]
  },
  "simpler": {
   "intro": "<bdi dir=\"ltr\">10</bdi> كلمات بس.",
   "bullets": [
    "<bdi dir=\"ltr\">drill</bdi> · <bdi dir=\"ltr\">warm-up</bdi> · <bdi dir=\"ltr\">pass</bdi> · <bdi dir=\"ltr\">shoot</bdi> · <bdi dir=\"ltr\">sprain</bdi> · <bdi dir=\"ltr\">physio</bdi> · <bdi dir=\"ltr\">safe</bdi> · <bdi dir=\"ltr\">report</bdi> · <bdi dir=\"ltr\">booking</bdi> · <bdi dir=\"ltr\">enough</bdi>"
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
   "كلمات مفتاحية: <bdi dir=\"ltr\">looking for, required, experience, contact, apply.</bdi>",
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
  "rule": {
   "title": "الإعلان (النص الكامل)",
   "body": "<bdi dir=\"ltr\">AL NASR ACADEMY</bdi> — <bdi dir=\"ltr\">COACH WANTED</bdi>\n<bdi dir=\"ltr\">We are looking for a football coach for our under-12 group.</bdi>\n<bdi dir=\"ltr\">Experience with young players is required. A coaching license is a plus.</bdi>\n<bdi dir=\"ltr\">Part-time: Tuesday and Thursday, 4</bdi>–<bdi dir=\"ltr\">7 p.m.</bdi>\n<bdi dir=\"ltr\">Contact us today: academy</bdi>@<bdi dir=\"ltr\">alnasr.example</bdi> — <bdi dir=\"ltr\">closing date: Friday.</bdi>",
   "examples": [
    {
     "e": "We are looking for a coach.",
     "a": "بندوّر على مدرب."
    },
    {
     "e": "Experience is required.",
     "a": "الخبرة مطلوبة."
    }
   ]
  },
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
    "q": "إيه معنى <bdi dir=\"ltr\">«looking for»</bdi>؟",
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
     "<bdi dir=\"ltr\">looking for</bdi>",
     "<bdi dir=\"ltr\">experience</bdi>",
     "<bdi dir=\"ltr\">required</bdi>",
     "<bdi dir=\"ltr\">apply</bdi>"
    ],
    "answer": 2,
    "why": "مطلوب = required"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "are",
     "looking",
     "for",
     "an",
     "assistant",
     "coach.",
     "We"
    ],
    "answer": "We are looking for an assistant coach.",
    "ar": "بندوّر على مدرب مساعد.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Apply by email.»</bdi> — إيه معناها؟",
    "options": [
     "الخبرة مع الصغيرين مطلوبة.",
     "تواصل معانا النهاردة.",
     "شغل دوام جزئي.",
     "قدّم بالإيميل."
    ],
    "answer": 3,
    "why": "الجملة معناها: قدّم بالإيميل."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خبرة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Two years of experience.</bdi>",
     "<bdi dir=\"ltr\">We are looking for a coach.</bdi>",
     "<bdi dir=\"ltr\">Experience is required.</bdi>",
     "<bdi dir=\"ltr\">Apply by email.</bdi>"
    ],
    "answer": 0,
    "why": "خبرة = experience · Two years of experience."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">required</bdi> معناها؟",
    "options": [
     "اختياري",
     "ممنوع",
     "مطلوب"
    ],
    "answer": 2,
    "why": "required = مطلوب."
   },
   {
    "q": "<bdi dir=\"ltr\">apply</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">looking for, required, apply.</bdi>",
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
   "مثال: <bdi dir=\"ltr\">Good evening. This is Coach Mohamed. Training is at six tomorrow. Thank you.</bdi>",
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
    "pos": "ظرف",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«message»</bdi>؟",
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
     "<bdi dir=\"ltr\">message</bdi>",
     "<bdi dir=\"ltr\">sorry</bdi>",
     "<bdi dir=\"ltr\">tomorrow</bdi>",
     "<bdi dir=\"ltr\">inform</bdi>"
    ],
    "answer": 2,
    "why": "بكرة = tomorrow"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "today.",
     "is",
     "cancelled",
     "Training"
    ],
    "answer": "Training is cancelled today.",
    "ar": "التدريب ملغي النهاردة.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Thank you.»</bdi> — إيه معناها؟",
    "options": [
     "أكد الوقت لو سمحت.",
     "آسف على الرسالة المتأخرة.",
     "أطيب التحيات.",
     "شكرًا."
    ],
    "answer": 3,
    "why": "الجملة معناها: شكرًا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «آسف» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Sorry for the late message.</bdi>",
     "<bdi dir=\"ltr\">A short message.</bdi>",
     "<bdi dir=\"ltr\">Training is tomorrow.</bdi>",
     "<bdi dir=\"ltr\">I want to inform you.</bdi>"
    ],
    "answer": 0,
    "why": "آسف = sorry · Sorry for the late message."
   }
  ],
  "quiz": [
   {
    "q": "أفضل بداية لرسالة لولي أمر؟",
    "options": [
     "<bdi dir=\"ltr\">What?</bdi>",
     "<bdi dir=\"ltr\">Good evening, this is Coach Mohamed.</bdi>",
     "<bdi dir=\"ltr\">Hey!</bdi>"
    ],
    "answer": 1,
    "why": "تحية + تعريف."
   },
   {
    "q": "<bdi dir=\"ltr\">cancel</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">Good evening.</bdi> · <bdi dir=\"ltr\">Training is at seven.</bdi> · <bdi dir=\"ltr\">Thank you.</bdi>"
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
   "السؤال: <bdi dir=\"ltr\">Excuse me, where is the academy? / How do I get to the pitch?</bdi>",
   "الرد: <bdi dir=\"ltr\">Go straight, turn left, it is next to the bank.</bdi>",
   "أعد التأكيد: <bdi dir=\"ltr\">So, left at the corner?</bdi> — دي أهم خطوة عشان متتوهش."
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
    "pos": "اسم",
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
    "pos": "أداة ربط",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«excuse me»</bdi>؟",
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
     "<bdi dir=\"ltr\">excuse me</bdi>",
     "<bdi dir=\"ltr\">corner</bdi>",
     "<bdi dir=\"ltr\">get to</bdi>",
     "<bdi dir=\"ltr\">traffic light</bdi>"
    ],
    "answer": 2,
    "why": "أوصل لـ = get to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "do",
     "I",
     "get",
     "to",
     "the",
     "pitch?",
     "How"
    ],
    "answer": "How do I get to the pitch?",
    "ar": "أوصل للملعب إزاي؟",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Go straight.»</bdi> — إيه معناها؟",
    "options": [
     "هو ورا النادي.",
     "عن إذنك، فين البنك؟",
     "على طول، وبعدها شمال.",
     "روح على طول."
    ],
    "answer": 3,
    "why": "الجملة معناها: روح على طول."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ركن» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Turn left at the corner.</bdi>",
     "<bdi dir=\"ltr\">Excuse me, where is the academy?</bdi>",
     "<bdi dir=\"ltr\">How do I get to the pitch?</bdi>",
     "<bdi dir=\"ltr\">After the traffic light.</bdi>"
    ],
    "answer": 0,
    "why": "ركن = corner · Turn left at the corner."
   }
  ],
  "quiz": [
   {
    "q": "«أوصل إزاي؟» =؟",
    "options": [
     "<bdi dir=\"ltr\">How do I get to…?</bdi>",
     "<bdi dir=\"ltr\">Where is…?</bdi>",
     "<bdi dir=\"ltr\">What is…?</bdi>"
    ],
    "answer": 0,
    "why": "How do I get to = أوصل إزاي."
   },
   {
    "q": "<bdi dir=\"ltr\">opposite</bdi> معناها؟",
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">left, right, straight.</bdi>",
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
   "كلمات: <bdi dir=\"ltr\">won, lost, drew, scored, injured</bdi> — دي صيغة الماضي البسيط، وهتتشرح كاملة في أول وحدة <bdi dir=\"ltr\">A2 (U3-1).</bdi> هنا بتتعلمها ككلمة تقراها في نشرة أخبار.",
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«won»</bdi>؟",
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
     "<bdi dir=\"ltr\">won</bdi>",
     "<bdi dir=\"ltr\">drew</bdi>",
     "<bdi dir=\"ltr\">lost</bdi>",
     "<bdi dir=\"ltr\">scored</bdi>"
    ],
    "answer": 2,
    "why": "خسر = lost"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "scored",
     "in",
     "second",
     "He",
     "twice",
     "the",
     "half."
    ],
    "answer": "He scored twice in the second half.",
    "ar": "سجل مرتين في الشوط التاني.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«We won.»</bdi> — إيه معناها؟",
    "options": [
     "تعادلنا، بس لعبنا كويس.",
     "كسبوا 2-1.",
     "المباراة الجاية الجمعة.",
     "كسبنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: كسبنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تعادل» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">They drew 0-0.</bdi>",
     "<bdi dir=\"ltr\">They won 2-1.</bdi>",
     "<bdi dir=\"ltr\">We lost the match.</bdi>",
     "<bdi dir=\"ltr\">He scored twice.</bdi>"
    ],
    "answer": 0,
    "why": "تعادل = drew · They drew 0-0."
   }
  ],
  "quiz": [
   {
    "q": "<bdi dir=\"ltr\">drew</bdi> معناها؟",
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
     "<bdi dir=\"ltr\">He scored twice.</bdi>",
     "<bdi dir=\"ltr\">He score twice.</bdi>",
     "<bdi dir=\"ltr\">He scoring twice.</bdi>"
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
   "intro": "3 كلمات: <bdi dir=\"ltr\">won, lost, drew.</bdi>",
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
   "الأسعار: <bdi dir=\"ltr\">It costs 50 pounds. / That is 12 dollars.</bdi>",
   "الوقت: <bdi dir=\"ltr\">at half past six, in ten minutes, for two hours.</bdi>",
   "الأرقام الكبيرة: <bdi dir=\"ltr\">150</bdi> = <bdi dir=\"ltr\">one hundred and fifty.</bdi>"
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
    "ar": "جنيه إسترليني",
    "pron": "پاوندز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Twenty pounds.",
     "a": "عشرين جنيه إسترليني"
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
    "pos": "حرف جر",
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
   "body": "<bdi dir=\"ltr\">It costs +</bdi> رقم + عملة. والوقت: <bdi dir=\"ltr\">at six / in ten minutes / for two hours.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«cost»</bdi>؟",
    "options": [
     "سعر",
     "تكلفة",
     "جنيه إسترليني",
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
     "<bdi dir=\"ltr\">cost</bdi>",
     "<bdi dir=\"ltr\">pounds</bdi>",
     "<bdi dir=\"ltr\">price</bdi>",
     "<bdi dir=\"ltr\">dollars</bdi>"
    ],
    "answer": 2,
    "why": "سعر = price"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "half.",
     "and",
     "one",
     "session",
     "a",
     "hour",
     "is",
     "The"
    ],
    "answer": "The session is one hour and a half.",
    "ar": "الحصة ساعة ونص.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Half an hour.»</bdi> — إيه معناها؟",
    "options": [
     "بنبدأ بعد عشر دقايق.",
     "تكلفتها عشرين جنيه.",
     "الأتوبيس بعد عشر دقايق.",
     "نص ساعة."
    ],
    "answer": 3,
    "why": "الجملة معناها: نص ساعة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «جنيه إسترليني» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Twenty pounds.</bdi>",
     "<bdi dir=\"ltr\">It costs 50 pounds.</bdi>",
     "<bdi dir=\"ltr\">The price is high.</bdi>",
     "<bdi dir=\"ltr\">Ten dollars.</bdi>"
    ],
    "answer": 0,
    "why": "جنيه إسترليني = pounds · Twenty pounds."
   }
  ],
  "quiz": [
   {
    "q": "«تكلفتها عشرين جنيه» =؟",
    "options": [
     "<bdi dir=\"ltr\">It is cost twenty pounds.</bdi>",
     "<bdi dir=\"ltr\">It costs twenty pounds.</bdi>",
     "<bdi dir=\"ltr\">It cost twenty pound.</bdi>"
    ],
    "answer": 1,
    "why": "costs + s."
   },
   {
    "q": "«بعد عشر دقايق» =؟",
    "options": [
     "<bdi dir=\"ltr\">For ten minutes.</bdi>",
     "<bdi dir=\"ltr\">At ten minutes.</bdi>",
     "<bdi dir=\"ltr\">In ten minutes.</bdi>"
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
     "back": "جنيه إسترليني"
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
    "<bdi dir=\"ltr\">It costs 20 pounds.</bdi> · <bdi dir=\"ltr\">In ten minutes.</bdi>"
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
   "البسيط للروتين: <bdi dir=\"ltr\">I coach every day.</bdi> والمستمر للحظة الحالية: <bdi dir=\"ltr\">I am coaching now.</bdi>",
   "الغلطة الشائعة: <bdi dir=\"ltr\">«I am coach every day»</bdi> — غلط. الروتين بالبسيط.",
   "المستمر: <bdi dir=\"ltr\">am/is/are +</bdi> فعل + <bdi dir=\"ltr\">ing.</bdi>"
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
   "body": "روتين/حقيقة → مضارع بسيط <bdi dir=\"ltr\">(I coach).</bdi> لحظة حالية → مستمر <bdi dir=\"ltr\">(I am coaching).</bdi>",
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
    "prompt": "صلّح: <bdi dir=\"ltr\">I am coach every day. / I coaching now.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«now»</bdi>؟",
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
     "<bdi dir=\"ltr\">now</bdi>",
     "<bdi dir=\"ltr\">at the moment</bdi>",
     "<bdi dir=\"ltr\">every day</bdi>",
     "<bdi dir=\"ltr\">usually</bdi>"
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
     "the",
     "is",
     "moment.",
     "training",
     "at"
    ],
    "answer": "He is training at the moment.",
    "ar": "هو بيتدرب في اللحظة دي.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am eating now.»</bdi> — إيه معناها؟",
    "options": [
     "بنتدرب مرتين في الأسبوع.",
     "باكل الساعة تمانية كل يوم.",
     "بدرّب دلوقتي.",
     "باكل دلوقتي."
    ],
    "answer": 3,
    "why": "الجملة معناها: باكل دلوقتي."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «في اللحظة دي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">He is training at the moment.</bdi>",
     "<bdi dir=\"ltr\">I am working now.</bdi>",
     "<bdi dir=\"ltr\">I coach every day.</bdi>",
     "<bdi dir=\"ltr\">I usually arrive early.</bdi>"
    ],
    "answer": 0,
    "why": "في اللحظة دي = at the moment · He is training at the moment."
   }
  ],
  "quiz": [
   {
    "q": "«بدرّب كل يوم» =؟",
    "options": [
     "<bdi dir=\"ltr\">I coach every day.</bdi>",
     "<bdi dir=\"ltr\">I am coaching every day.</bdi>",
     "<bdi dir=\"ltr\">I coaching every day.</bdi>"
    ],
    "answer": 0,
    "why": "الروتين بالبسيط."
   },
   {
    "q": "«بشتغل دلوقتي» =؟",
    "options": [
     "<bdi dir=\"ltr\">I am work now.</bdi>",
     "<bdi dir=\"ltr\">I am working now.</bdi>",
     "<bdi dir=\"ltr\">I work now.</bdi>"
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
   "الترحيب: <bdi dir=\"ltr\">Welcome! My name is… I am the coach here.</bdi>",
   "التعريف بالفريق: <bdi dir=\"ltr\">This is your group. We train on Tuesday and Thursday.</bdi>",
   "القواعد: <bdi dir=\"ltr\">Be on time. Bring water. Ask me anything.</bdi>",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«welcome»</bdi>؟",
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
     "<bdi dir=\"ltr\">welcome</bdi>",
     "<bdi dir=\"ltr\">on time</bdi>",
     "<bdi dir=\"ltr\">group</bdi>",
     "<bdi dir=\"ltr\">bring</bdi>"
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
     "Welcome",
     "group.",
     "your",
     "is",
     "This",
     "team.",
     "the"
    ],
    "answer": "Welcome to the team. This is your group.",
    "ar": "أهلاً بيك في الفريق. دي مجموعتك.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«Ask me anything.»</bdi> — إيه معناها؟",
    "options": [
     "خليك في الميعاد وهات مية.",
     "أهلاً بيك في بيتنا.",
     "أهلاً بيك في الفريق.",
     "اسألني أي حاجة."
    ],
    "answer": 3,
    "why": "الجملة معناها: اسألني أي حاجة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «في الميعاد» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Be on time.</bdi>",
     "<bdi dir=\"ltr\">Welcome to the team.</bdi>",
     "<bdi dir=\"ltr\">This is your group.</bdi>",
     "<bdi dir=\"ltr\">Bring water.</bdi>"
    ],
    "answer": 0,
    "why": "في الميعاد = on time · Be on time."
   }
  ],
  "quiz": [
   {
    "q": "أول جملة لاستقبال لاعب؟",
    "options": [
     "<bdi dir=\"ltr\">Where is the ball?</bdi>",
     "<bdi dir=\"ltr\">Run!</bdi>",
     "<bdi dir=\"ltr\">Welcome to the team.</bdi>"
    ],
    "answer": 2,
    "why": "الترحيب الأول."
   },
   {
    "q": "<bdi dir=\"ltr\">on time</bdi> معناها؟",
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
    "<bdi dir=\"ltr\">Welcome.</bdi> · <bdi dir=\"ltr\">My name is…</bdi> · <bdi dir=\"ltr\">This is your group.</bdi>"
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
  "goal": "اختبار نصفي <bdi dir=\"ltr\">A1.2</bdi> على الروتين والمهارات والتجهيز والصحة.",
  "minutes": 25,
  "explain": [
   "الاختبار بيجمع كل حاجة من <bdi dir=\"ltr\">A1.2:</bdi> الحاضر البسيط، الأسئلة، المهارات، الإصابات، الحياة اليومية.",
   "لو عدّيت، إنت جاهز لمرحلة <bdi dir=\"ltr\">A2 (</bdi>ماضي الحصة والمراكز والتخطيط)."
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
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I passed the exam.",
     "a": "نجحت في الامتحان"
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
   },
   {
    "en": "skill",
    "ar": "مهارة",
    "pron": "سكيل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Passing is a core skill.",
     "a": "التمرير مهارة أساسية"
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
     "e": "Your level is A1.2.",
     "a": "مستواك A1.2"
    },
    "pitch": ""
   },
   {
    "en": "ready",
    "ar": "جاهز",
    "pron": "ريدي",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I am ready for A2.",
     "a": "أنا جاهز لـA2"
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
    "prompt": "اتكلم <bdi dir=\"ltr\">60</bdi> ثانية عن شغلك",
    "model": "I am a coach. I work with young players. We train twice a week. Today we work on passing."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى <bdi dir=\"ltr\">«exam»</bdi>؟",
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
     "<bdi dir=\"ltr\">exam</bdi>",
     "<bdi dir=\"ltr\">result</bdi>",
     "<bdi dir=\"ltr\">pass</bdi>",
     "<bdi dir=\"ltr\">skill</bdi>"
    ],
    "answer": 2,
    "why": "ينجح = pass"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "twice",
     "train",
     "We",
     "week.",
     "a"
    ],
    "answer": "We train twice a week.",
    "ar": "بنتدرب مرتين في الأسبوع.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«I am ready.»</bdi> — إيه معناها؟",
    "options": [
     "عنده التواء في الكاحل.",
     "النتيجة كويسة.",
     "بدرّب كل يوم.",
     "أنا جاهز."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا جاهز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «نتيجة» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">The result is good.</bdi>",
     "<bdi dir=\"ltr\">This is a short exam.</bdi>",
     "<bdi dir=\"ltr\">I passed the exam.</bdi>",
     "<bdi dir=\"ltr\">Passing is a core skill.</bdi>"
    ],
    "answer": 0,
    "why": "نتيجة = result · The result is good."
   }
  ],
  "quiz": [
   {
    "q": "«بنتدرب مرتين في الأسبوع» =؟",
    "options": [
     "<bdi dir=\"ltr\">We trains twice a week.</bdi>",
     "<bdi dir=\"ltr\">We train twice a week.</bdi>",
     "<bdi dir=\"ltr\">We training twice a week.</bdi>"
    ],
    "answer": 1,
    "why": "we + فعل مجرد."
   },
   {
    "q": "«سدد من أول لمسة» =؟",
    "options": [
     "<bdi dir=\"ltr\">Shoot one time.</bdi>",
     "<bdi dir=\"ltr\">Shoot first touch.</bdi>",
     "<bdi dir=\"ltr\">Shoot first time.</bdi>"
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
    "<bdi dir=\"ltr\">I coach every day.</bdi> · <bdi dir=\"ltr\">Pass inside.</bdi> · <bdi dir=\"ltr\">He is injured.</bdi> · <bdi dir=\"ltr\">We train twice a week.</bdi>"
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
   "الخطة: 3 دروس من <bdi dir=\"ltr\">A2 +</bdi> مراجعة يومية + استخدام حقيقي في الملعب.",
   "الهدف القادم: مرحلة <bdi dir=\"ltr\">A2</bdi> — ماضي الحصة والمراكز والتخطيط.",
   "اكتب الخطة في ملاحظات التليفون وارجعلها كل يوم."
  ],
  "words": [
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "ظرف",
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
    "q": "إيه معنى <bdi dir=\"ltr\">«next week»</bdi>؟",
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
     "<bdi dir=\"ltr\">next week</bdi>",
     "<bdi dir=\"ltr\">daily</bdi>",
     "<bdi dir=\"ltr\">goal</bdi>",
     "<bdi dir=\"ltr\">review</bdi>"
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
     "training",
     "every",
     "day.",
     "Use",
     "English"
    ],
    "answer": "Use English in training every day.",
    "ar": "استخدم الإنجليزي في التدريب كل يوم.",
    "options": []
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: <bdi dir=\"ltr\">«My goal is A2.»</bdi> — إيه معناها؟",
    "options": [
     "راجع الحصة بعد التدريب.",
     "الأسبوع الجاي أبدأ <bdi dir=\"ltr\">A2.</bdi>",
     "مراجعة يومية.",
     "هدفي <bdi dir=\"ltr\">A2.</bdi>"
    ],
    "answer": 3,
    "why": "الجملة معناها: هدفي A2."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يومي» — أنهي جملة تقولها؟",
    "options": [
     "<bdi dir=\"ltr\">Daily review.</bdi>",
     "<bdi dir=\"ltr\">Next week, three lessons.</bdi>",
     "<bdi dir=\"ltr\">My goal is A2.</bdi>",
     "<bdi dir=\"ltr\">Review the mistakes.</bdi>"
    ],
    "answer": 0,
    "why": "يومي = daily · Daily review."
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
    "q": "<bdi dir=\"ltr\">goal</bdi> معناها؟",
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
