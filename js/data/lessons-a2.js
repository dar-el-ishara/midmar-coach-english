/* دروس a2 — 20 درسًا مكتوبًا */
window.LESSONS = Object.assign(window.LESSONS || {}, {
 "U3-1-L01": {
  "id": "U3-1-L01",
  "titleEn": "Regular past and its three sounds",
  "goal": "تحكي عن حصة فاتت بالماضي المنتظم وتنطق -ed صح.",
  "minutes": 24,
  "explain": [
   "الماضي المنتظم: + ed: pass → passed، train → trained.",
   "النطق 3 أنواع: /t/ بعد الأصوات المهموسة (passed)، /d/ بعد الصوتية (trained)، /ɪd/ بعد t/d (wanted).",
   "دي أهم قاعدة نطق في الماضي — لو غلطت فيها، اللاعب مش هيفهم الزمن."
  ],
  "words": [
   {
    "en": "passed",
    "ar": "مرّر (ماضي)",
    "pron": "پاست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He passed the ball.",
     "a": "مرّر الكورة"
    },
    "pitch": ""
   },
   {
    "en": "trained",
    "ar": "اتدرب (ماضي)",
    "pron": "تريند",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We trained on Tuesday.",
     "a": "اتدربنا يوم التلات"
    },
    "pitch": ""
   },
   {
    "en": "played",
    "ar": "لعب (ماضي)",
    "pron": "پلايد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They played well.",
     "a": "لعبوا كويس"
    },
    "pitch": ""
   },
   {
    "en": "wanted",
    "ar": "أراد (ماضي)",
    "pron": "وونتِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He wanted more.",
     "a": "هو عايز أكتر"
    },
    "pitch": ""
   },
   {
    "en": "started",
    "ar": "بدأ (ماضي)",
    "pron": "ستارتِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session started late.",
     "a": "الحصة بدأت متأخر"
    },
    "pitch": ""
   },
   {
    "en": "finished",
    "ar": "خلص (ماضي)",
    "pron": "فينشت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We finished at seven.",
     "a": "خلصنا الساعة سبعة"
    },
    "pitch": ""
   },
   {
    "en": "watched",
    "ar": "اتفرج (ماضي)",
    "pron": "واتشت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I watched the match.",
     "a": "اتفرجت على المباراة"
    },
    "pitch": ""
   },
   {
    "en": "stopped",
    "ar": "وقف (ماضي)",
    "pron": "ستوپت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The drill stopped early.",
     "a": "التمرين وقف بدري"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "نطق -ed",
   "body": "بعد /t/ أو /d/ → /ɪd/ (wanted). بعد الأصوات المهموسة → /t/ (passed). غير كده → /d/ (trained).",
   "examples": [
    {
     "e": "We trained yesterday.",
     "a": "اتدربنا إمبارح."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I worked all day.",
     "a": "اشتغلت طول اليوم."
    },
    {
     "e": "We walked to the shop.",
     "a": "مشينا للمحل."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He passed and moved.",
     "a": "مرّر واتحرك."
    },
    {
     "e": "The session started at six.",
     "a": "الحصة بدأت الساعة ستة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل ماضي منتظم",
    "model": "We trained on Tuesday. The session started at six. He passed the ball. We finished at seven."
   },
   {
    "type": "say",
    "prompt": "قول 5 أفعال ماضي وسمّع -ed",
    "model": "passed, trained, played, wanted, started"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «passed»؟",
    "options": [
     "مرّر (ماضي)",
     "اتدرب (ماضي)",
     "لعب (ماضي)",
     "أراد (ماضي)"
    ],
    "answer": 0,
    "why": "passed = مرّر (ماضي)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «اتدرب (ماضي)» — أنهي كلمة إنجليزية؟",
    "options": [
     "passed",
     "trained",
     "played",
     "wanted"
    ],
    "answer": 1,
    "why": "اتدرب (ماضي) = trained"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "He",
     "and",
     "passed",
     "moved."
    ],
    "answer": "He passed and moved.",
    "ar": "مرّر واتحرك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He passed and moved.» — إيه اللي بيطلبه؟",
    "options": [
     "لعب (ماضي)",
     "أراد (ماضي)",
     "مرّر واتحرك.",
     "اشتغلت طول اليوم."
    ],
    "answer": 2,
    "why": "الجملة معناها: مرّر واتحرك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «لعب (ماضي)» — تقول إيه في الملعب؟",
    "options": [
     "passed",
     "trained",
     "wanted",
     "played"
    ],
    "answer": 3,
    "why": "لعب (ماضي) = played"
   }
  ],
  "quiz": [
   {
    "q": "نطق passed؟",
    "options": [
     "/t/",
     "/d/",
     "/ɪd/"
    ],
    "answer": 0,
    "why": "بعد s مهموسة → /t/."
   },
   {
    "q": "«اتدربنا يوم التلات» =؟",
    "options": [
     "We trained on Tuesday.",
     "We train on Tuesday.",
     "We training Tuesday."
    ],
    "answer": 0,
    "why": "الماضي trained."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "passed",
     "back": "مرّر (ماضي)"
    },
    {
     "front": "trained",
     "back": "اتدرب (ماضي)"
    },
    {
     "front": "played",
     "back": "لعب (ماضي)"
    },
    {
     "front": "wanted",
     "back": "أراد (ماضي)"
    },
    {
     "front": "started",
     "back": "بدأ (ماضي)"
    },
    {
     "front": "finished",
     "back": "خلص (ماضي)"
    },
    {
     "front": "watched",
     "back": "اتفرج (ماضي)"
    },
    {
     "front": "stopped",
     "back": "وقف (ماضي)"
    }
   ],
   "prev": [
    "U2-5-L10"
   ]
  },
  "simpler": {
   "intro": "3 أفعال بس.",
   "bullets": [
    "train → trained · pass → passed · start → started"
   ],
   "examples": [
    {
     "e": "We trained.",
     "a": "اتدربنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The drill stopped early.",
    "a": "التمرين وقف بدري."
   }
  ]
 },
 "U3-1-L02": {
  "id": "U3-1-L02",
  "titleEn": "Thirty irregular verbs",
  "goal": "تحفظ 30 فعل شاذ في الماضي وتستخدمهم في الحكي.",
  "minutes": 26,
  "explain": [
   "أفعال الماضي الشاذة مش بتاخد ed: go → went، see → saw، take → took.",
   "دي الأكتر استخدامًا في الكورة: ran, won, lost, scored, made, gave.",
   "اتعلمها كأزواج: go/went · see/saw · take/took."
  ],
  "words": [
   {
    "en": "went",
    "ar": "راح",
    "pron": "وِنت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He went home.",
     "a": "راح البيت"
    },
    "pitch": ""
   },
   {
    "en": "saw",
    "ar": "شاف",
    "pron": "سو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I saw the match.",
     "a": "شفت المباراة"
    },
    "pitch": ""
   },
   {
    "en": "took",
    "ar": "خد",
    "pron": "توك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He took the ball.",
     "a": "خد الكورة"
    },
    "pitch": ""
   },
   {
    "en": "made",
    "ar": "عمل",
    "pron": "ميد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We made a plan.",
     "a": "عملنا خطة"
    },
    "pitch": ""
   },
   {
    "en": "gave",
    "ar": "إدّى",
    "pron": "جيڤ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He gave a pass.",
     "a": "إدّى تمريرة"
    },
    "pitch": ""
   },
   {
    "en": "came",
    "ar": "جه",
    "pron": "كيم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He came late.",
     "a": "جه متأخر"
    },
    "pitch": ""
   },
   {
    "en": "ran",
    "ar": "جرى",
    "pron": "ران",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He ran ten metres.",
     "a": "جرى عشر متر"
    },
    "pitch": ""
   },
   {
    "en": "won",
    "ar": "كسب",
    "pron": "وَن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We won 2-1.",
     "a": "كسبنا 2-1"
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
     "e": "We lost the ball.",
     "a": "فقدنا الكورة"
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
    "en": "got",
    "ar": "حصل على",
    "pron": "جوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He got the ball.",
     "a": "حصل على الكورة"
    },
    "pitch": ""
   },
   {
    "en": "said",
    "ar": "قال",
    "pron": "سيد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He said nothing.",
     "a": "قال ولا حاجة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "ماضي شاذ",
   "body": "go→went · see→saw · take→took · give→gave · come→came · run→ran · win→won · lose→lost · score→scored (منتظم).",
   "examples": [
    {
     "e": "He went home after training.",
     "a": "راح البيت بعد التدريب."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I went to the market.",
     "a": "رحت السوق."
    },
    {
     "e": "I saw my family.",
     "a": "شفت عيلتي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We won 2-1 and he scored twice.",
     "a": "كسبنا 2-1 وهو سجل مرتين."
    },
    {
     "e": "He took the ball and ran.",
     "a": "خد الكورة وجرى."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل بأفعال شاذة",
    "model": "We won the match. He scored twice. I saw the video. They went home."
   },
   {
    "type": "say",
    "prompt": "احكي مباراة في 3 جمل ماضي",
    "model": "We won 2-1. He scored twice. The team played well."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «went»؟",
    "options": [
     "راح",
     "شاف",
     "خد",
     "عمل"
    ],
    "answer": 0,
    "why": "went = راح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شاف» — أنهي كلمة إنجليزية؟",
    "options": [
     "went",
     "saw",
     "took",
     "made"
    ],
    "answer": 1,
    "why": "شاف = saw"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "he",
     "won",
     "2-1",
     "and",
     "scored",
     "twice."
    ],
    "answer": "We won 2-1 and he scored twice.",
    "ar": "كسبنا 2-1 وهو سجل مرتين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We won 2-1 and he scored twice.» — إيه اللي بيطلبه؟",
    "options": [
     "خد",
     "عمل",
     "كسبنا 2-1 وهو سجل مرتين.",
     "رحت السوق."
    ],
    "answer": 2,
    "why": "الجملة معناها: كسبنا 2-1 وهو سجل مرتين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خد» — تقول إيه في الملعب؟",
    "options": [
     "went",
     "saw",
     "made",
     "took"
    ],
    "answer": 3,
    "why": "خد = took"
   }
  ],
  "quiz": [
   {
    "q": "ماضي go؟",
    "options": [
     "went",
     "goed",
     "gone"
    ],
    "answer": 0,
    "why": "go → went."
   },
   {
    "q": "ماضي see؟",
    "options": [
     "saw",
     "seed",
     "seen"
    ],
    "answer": 0,
    "why": "see → saw."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "went",
     "back": "راح"
    },
    {
     "front": "saw",
     "back": "شاف"
    },
    {
     "front": "took",
     "back": "خد"
    },
    {
     "front": "made",
     "back": "عمل"
    },
    {
     "front": "gave",
     "back": "إدّى"
    },
    {
     "front": "came",
     "back": "جه"
    },
    {
     "front": "ran",
     "back": "جرى"
    },
    {
     "front": "won",
     "back": "كسب"
    }
   ],
   "prev": [
    "U3-1-L01"
   ]
  },
  "simpler": {
   "intro": "5 أفعال: went, saw, took, ran, won.",
   "bullets": [
    "راح · شاف · خد · جرى · كسب"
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
    "e": "He gave a pass.",
    "a": "إدّى تمريرة."
   }
  ]
 },
 "U3-1-L03": {
  "id": "U3-1-L03",
  "titleEn": "was/were and describing last session",
  "goal": "توصف حصة فاتت بـ was/were.",
  "minutes": 22,
  "explain": [
   "was للواحد (I/he/she/it) و were للجمع (we/you/they).",
   "The session was good. The players were tired. It was hot.",
   "دي أسهل طريقة تحكي عن حصة فاتت."
  ],
  "words": [
   {
    "en": "was",
    "ar": "كان (واحد)",
    "pron": "ووز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session was good.",
     "a": "الحصة كانت كويسة"
    },
    "pitch": ""
   },
   {
    "en": "were",
    "ar": "كانوا",
    "pron": "وير",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The players were tired.",
     "a": "اللاعيبة كانوا تعبانين"
    },
    "pitch": ""
   },
   {
    "en": "tired",
    "ar": "تعبان",
    "pron": "تايرد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They were tired.",
     "a": "كانوا تعبانين"
    },
    "pitch": ""
   },
   {
    "en": "hot",
    "ar": "حر",
    "pron": "هوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "It was hot.",
     "a": "كان الجو حر"
    },
    "pitch": ""
   },
   {
    "en": "cold",
    "ar": "برد",
    "pron": "كولد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "It was cold.",
     "a": "كان الجو برد"
    },
    "pitch": ""
   },
   {
    "en": "good",
    "ar": "كويس",
    "pron": "جود",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The drill was good.",
     "a": "التمرين كان كويس"
    },
    "pitch": ""
   },
   {
    "en": "bad",
    "ar": "وحش",
    "pron": "باد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The pitch was bad.",
     "a": "الملعب كان وحش"
    },
    "pitch": ""
   },
   {
    "en": "hard",
    "ar": "صعب",
    "pron": "هارد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session was hard.",
     "a": "الحصة كانت صعبة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "was / were",
   "body": "I/he/she/it was · we/you/they were. النفي: wasn't / weren't.",
   "examples": [
    {
     "e": "The players were tired.",
     "a": "اللاعيبة كانوا تعبانين."
    },
    {
     "e": "It was hot.",
     "a": "كان الجو حر."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "It was a long day.",
     "a": "كان يوم طويل."
    },
    {
     "e": "They were at home.",
     "a": "كانوا في البيت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The session was good but hard.",
     "a": "الحصة كانت كويسة بس صعبة."
    },
    {
     "e": "The players were tired.",
     "a": "اللاعيبة كانوا تعبانين."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن حصة فاتت",
    "model": "The session was good. The players were tired. It was hot."
   },
   {
    "type": "say",
    "prompt": "احكي عن حصة إمبارح",
    "model": "Yesterday the session was hard. The players were tired but happy."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «was»؟",
    "options": [
     "كان (واحد)",
     "كانوا",
     "تعبان",
     "حر"
    ],
    "answer": 0,
    "why": "was = كان (واحد)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كانوا» — أنهي كلمة إنجليزية؟",
    "options": [
     "was",
     "were",
     "tired",
     "hot"
    ],
    "answer": 1,
    "why": "كانوا = were"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "was",
     "but",
     "good",
     "hard.",
     "session"
    ],
    "answer": "The session was good but hard.",
    "ar": "الحصة كانت كويسة بس صعبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The session was good but hard.» — إيه اللي بيطلبه؟",
    "options": [
     "تعبان",
     "حر",
     "الحصة كانت كويسة بس صعبة.",
     "كان يوم طويل."
    ],
    "answer": 2,
    "why": "الجملة معناها: الحصة كانت كويسة بس صعبة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تعبان» — تقول إيه في الملعب؟",
    "options": [
     "was",
     "were",
     "hot",
     "tired"
    ],
    "answer": 3,
    "why": "تعبان = tired"
   }
  ],
  "quiz": [
   {
    "q": "«اللاعيبة كانوا تعبانين» =؟",
    "options": [
     "The players were tired.",
     "The players was tired.",
     "The players are tired."
    ],
    "answer": 0,
    "why": "جمع → were."
   },
   {
    "q": "«الحصة كانت كويسة» =؟",
    "options": [
     "The session was good.",
     "The session were good.",
     "The session is good."
    ],
    "answer": 0,
    "why": "واحد → was."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "was",
     "back": "كان (واحد)"
    },
    {
     "front": "were",
     "back": "كانوا"
    },
    {
     "front": "tired",
     "back": "تعبان"
    },
    {
     "front": "hot",
     "back": "حر"
    },
    {
     "front": "cold",
     "back": "برد"
    },
    {
     "front": "good",
     "back": "كويس"
    },
    {
     "front": "bad",
     "back": "وحش"
    },
    {
     "front": "hard",
     "back": "صعب"
    }
   ],
   "prev": [
    "U3-1-L02"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "It was good. · They were tired."
   ],
   "examples": [
    {
     "e": "It was good.",
     "a": "كان كويس."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It was cold.",
    "a": "كان الجو برد."
   }
  ]
 },
 "U3-1-L04": {
  "id": "U3-1-L04",
  "titleEn": "did questions and negatives",
  "goal": "تسأل وتنفي في الماضي بـ did.",
  "minutes": 22,
  "explain": [
   "السؤال: Did you train yesterday? والفعل بيرجع مجرد.",
   "النفي: We didn't win. / He didn't score.",
   "غلطة شائعة: «Did you trained?» — غلط."
  ],
  "words": [
   {
    "en": "did",
    "ar": "هل (ماضي)",
    "pron": "ديد",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Did you train?",
     "a": "اتدربت؟"
    },
    "pitch": ""
   },
   {
    "en": "didn't",
    "ar": "لم (نفي)",
    "pron": "ديدنت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "We didn't win.",
     "a": "ما كسبناش"
    },
    "pitch": ""
   },
   {
    "en": "yesterday",
    "ar": "إمبارح",
    "pron": "يستردي",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "We trained yesterday.",
     "a": "اتدربنا إمبارح"
    },
    "pitch": ""
   },
   {
    "en": "last week",
    "ar": "الأسبوع اللي فات",
    "pron": "لاست ويك",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Last week we won.",
     "a": "الأسبوع اللي فات كسبنا"
    },
    "pitch": ""
   },
   {
    "en": "last night",
    "ar": "إمبارح بالليل",
    "pron": "لاست نايت",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "I watched it last night.",
     "a": "اتفرجت عليه إمبارح بالليل"
    },
    "pitch": ""
   },
   {
    "en": "ago",
    "ar": "قبل (مدة)",
    "pron": "أجو",
    "pos": "تعبير",
    "ipa": "",
    "ex": {
     "e": "Two days ago.",
     "a": "من يومين"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "did + فعل مجرد",
   "body": "Did + فاعل + فعل مجرد؟ · didn't + فعل مجرد. الفعل مش بياخد ed بعد did.",
   "examples": [
    {
     "e": "Did you train yesterday?",
     "a": "اتدربت إمبارح؟"
    },
    {
     "e": "We didn't win.",
     "a": "ما كسبناش."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Did you eat?",
     "a": "أكلت؟"
    },
    {
     "e": "I didn't sleep well.",
     "a": "منمتش كويس."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Did the players arrive on time?",
     "a": "اللاعيبة وصلوا في الميعاد؟"
    },
    {
     "e": "We didn't score in the second half.",
     "a": "ما سجلناش في الشوط التاني."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اسأل وانفي في الماضي",
    "model": "Did you train yesterday? We didn't win."
   },
   {
    "type": "say",
    "prompt": "اسأل 3 أسئلة عن مباراة فاتت",
    "model": "Did we win? Did he score? Did the players play well?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «did»؟",
    "options": [
     "هل (ماضي)",
     "لم (نفي)",
     "إمبارح",
     "الأسبوع اللي فات"
    ],
    "answer": 0,
    "why": "did = هل (ماضي)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «لم (نفي)» — أنهي كلمة إنجليزية؟",
    "options": [
     "did",
     "didn't",
     "yesterday",
     "last week"
    ],
    "answer": 1,
    "why": "لم (نفي) = didn't"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "on",
     "Did",
     "the",
     "time?",
     "arrive",
     "players"
    ],
    "answer": "Did the players arrive on time?",
    "ar": "اللاعيبة وصلوا في الميعاد؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Did the players arrive on time?» — إيه اللي بيطلبه؟",
    "options": [
     "إمبارح",
     "الأسبوع اللي فات",
     "اللاعيبة وصلوا في الميعاد؟",
     "أكلت؟"
    ],
    "answer": 2,
    "why": "الجملة معناها: اللاعيبة وصلوا في الميعاد؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «إمبارح» — تقول إيه في الملعب؟",
    "options": [
     "did",
     "didn't",
     "last week",
     "yesterday"
    ],
    "answer": 3,
    "why": "إمبارح = yesterday"
   }
  ],
  "quiz": [
   {
    "q": "الصح:",
    "options": [
     "Did you train?",
     "Did you trained?",
     "Did you training?"
    ],
    "answer": 0,
    "why": "بعد did الفعل مجرد."
   },
   {
    "q": "«ما كسبناش» =؟",
    "options": [
     "We didn't win.",
     "We not won.",
     "We don't won."
    ],
    "answer": 0,
    "why": "didn't + فعل مجرد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "did",
     "back": "هل (ماضي)"
    },
    {
     "front": "didn't",
     "back": "لم (نفي)"
    },
    {
     "front": "yesterday",
     "back": "إمبارح"
    },
    {
     "front": "last week",
     "back": "الأسبوع اللي فات"
    },
    {
     "front": "last night",
     "back": "إمبارح بالليل"
    },
    {
     "front": "ago",
     "back": "قبل (مدة)"
    }
   ],
   "prev": [
    "U3-1-L03"
   ]
  },
  "simpler": {
   "intro": "صيغتين.",
   "bullets": [
    "Did you…? · I didn't…"
   ],
   "examples": [
    {
     "e": "Did you train?",
     "a": "اتدربت؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Two days ago.",
    "a": "من يومين."
   }
  ]
 },
 "U3-1-L05": {
  "id": "U3-1-L05",
  "titleEn": "Narrating a session in five sentences",
  "goal": "تحكي حصة كاملة في 5 جمل متسلسلة بالماضي.",
  "minutes": 24,
  "explain": [
   "الترتيب: بداية → الإحماء → التمرين → الملاحظة → النهاية.",
   "استخدم: first, then, after that, finally + الماضي.",
   "دي مهارة هتحتاجها في تقرير الحصة والاجتماع."
  ],
  "words": [
   {
    "en": "began",
    "ar": "بدأ",
    "pron": "بجان",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session began at six.",
     "a": "الحصة بدأت الساعة ستة"
    },
    "pitch": ""
   },
   {
    "en": "arrived",
    "ar": "وصل",
    "pron": "أرايڤد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The players arrived early.",
     "a": "اللاعيبة وصلوا بدري"
    },
    "pitch": ""
   },
   {
    "en": "worked",
    "ar": "اشتغل",
    "pron": "ووركت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We worked on passing.",
     "a": "اشتغلنا على التمرير"
    },
    "pitch": ""
   },
   {
    "en": "noticed",
    "ar": "لاحظ",
    "pron": "نوتِست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I noticed a problem.",
     "a": "لاحظت مشكلة"
    },
    "pitch": ""
   },
   {
    "en": "ended",
    "ar": "انتهى",
    "pron": "إندِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The session ended at seven.",
     "a": "الحصة انتهت الساعة سبعة"
    },
    "pitch": ""
   },
   {
    "en": "improved",
    "ar": "اتحسن",
    "pron": "إمپروڤد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The passing improved.",
     "a": "التمرير اتحسن"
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
     "e": "I worked late.",
     "a": "اشتغلت متأخر."
    },
    {
     "e": "It ended early.",
     "a": "خلص بدري."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We worked on passing and it improved.",
     "a": "اشتغلنا على التمرير واتحسن."
    },
    {
     "e": "I noticed the team was tired.",
     "a": "لاحظت إن الفريق كان تعبان."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل عن حصة فاتت",
    "model": "The session began at six. The players arrived early. We worked on passing. I noticed the team was tired. The session ended at seven."
   },
   {
    "type": "say",
    "prompt": "احكي الحصة في 5 جمل",
    "model": "The session began at six. We started with a warm-up. Then we worked on passing. After that we played a game. Finally we cooled down."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «began»؟",
    "options": [
     "بدأ",
     "وصل",
     "اشتغل",
     "لاحظ"
    ],
    "answer": 0,
    "why": "began = بدأ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «وصل» — أنهي كلمة إنجليزية؟",
    "options": [
     "began",
     "arrived",
     "worked",
     "noticed"
    ],
    "answer": 1,
    "why": "وصل = arrived"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "on",
     "it",
     "and",
     "worked",
     "passing",
     "improved."
    ],
    "answer": "We worked on passing and it improved.",
    "ar": "اشتغلنا على التمرير واتحسن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We worked on passing and it improved.» — إيه اللي بيطلبه؟",
    "options": [
     "اشتغل",
     "لاحظ",
     "اشتغلنا على التمرير واتحسن.",
     "اشتغلت متأخر."
    ],
    "answer": 2,
    "why": "الجملة معناها: اشتغلنا على التمرير واتحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «اشتغل» — تقول إيه في الملعب؟",
    "options": [
     "began",
     "arrived",
     "noticed",
     "worked"
    ],
    "answer": 3,
    "why": "اشتغل = worked"
   }
  ],
  "quiz": [
   {
    "q": "أول جملة في الحكي؟",
    "options": [
     "بداية الحصة",
     "النهاية",
     "الملاحظة"
    ],
    "answer": 0,
    "why": "ابدأ بالبداية."
   },
   {
    "q": "«الحصة بدأت الساعة ستة» =؟",
    "options": [
     "The session began at six.",
     "The session begin at six.",
     "The session begins at six."
    ],
    "answer": 0,
    "why": "الماضي began."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "began",
     "back": "بدأ"
    },
    {
     "front": "arrived",
     "back": "وصل"
    },
    {
     "front": "worked",
     "back": "اشتغل"
    },
    {
     "front": "noticed",
     "back": "لاحظ"
    },
    {
     "front": "ended",
     "back": "انتهى"
    },
    {
     "front": "improved",
     "back": "اتحسن"
    }
   ],
   "prev": [
    "U3-1-L04"
   ]
  },
  "simpler": {
   "intro": "3 جمل بس.",
   "bullets": [
    "بدأت · اشتغلنا · خلصت"
   ],
   "examples": [
    {
     "e": "The session began at six.",
     "a": "الحصة بدأت ستة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The passing improved.",
    "a": "التمرير اتحسن."
   }
  ]
 },
 "U3-1-L06": {
  "id": "U3-1-L06",
  "titleEn": "Past tense in a match report",
  "goal": "تكتب فقرات تقرير مباراة بالماضي.",
  "minutes": 24,
  "explain": [
   "تقرير المباراة كله ماضي: We started well. They scored first. We equalised.",
   "أفعال التقرير: scored, conceded, equalised, dominated, missed.",
   "الترتيب الزمني هو اللي بيخلي التقرير مفهوم."
  ],
  "words": [
   {
    "en": "started",
    "ar": "بدأ",
    "pron": "ستارتِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We started well.",
     "a": "بدأنا كويس"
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
     "e": "They scored first.",
     "a": "هم سجلوا الأول"
    },
    "pitch": ""
   },
   {
    "en": "conceded",
    "ar": "استقبل هدف",
    "pron": "كونسيدِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We conceded early.",
     "a": "استقبلنا هدف بدري"
    },
    "pitch": ""
   },
   {
    "en": "equalised",
    "ar": "تعادل",
    "pron": "إيكوالايزد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We equalised in the second half.",
     "a": "تعادلنا في الشوط التاني"
    },
    "pitch": ""
   },
   {
    "en": "dominated",
    "ar": "سيطر",
    "pron": "دومينيتِد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We dominated possession.",
     "a": "سيطرنا على الاستحواذ"
    },
    "pitch": ""
   },
   {
    "en": "missed",
    "ar": "أهدر",
    "pron": "ميست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He missed a chance.",
     "a": "أهدر فرصة"
    },
    "pitch": ""
   },
   {
    "en": "changed",
    "ar": "غيّر",
    "pron": "تشينجد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We changed the shape.",
     "a": "غيّرنا الشكل"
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
     "e": "We lost 1-0.",
     "a": "خسرنا 1-0"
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
     "e": "I missed the bus.",
     "a": "فاتني الأتوبيس."
    },
    {
     "e": "We changed the plan.",
     "a": "غيّرنا الخطة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We conceded early and equalised late.",
     "a": "استقبلنا بدري وتعادلنا متأخر."
    },
    {
     "e": "We dominated but missed chances.",
     "a": "سيطرنا لكن أهدرنا فرص."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل تقرير مباراة",
    "model": "We started well. They scored first. We equalised in the second half. We dominated but missed chances."
   },
   {
    "type": "say",
    "prompt": "احكي المباراة في 4 جمل",
    "model": "We started well. They scored first. We changed the shape and equalised. We lost on a late goal."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «started»؟",
    "options": [
     "بدأ",
     "سجل",
     "استقبل هدف",
     "تعادل"
    ],
    "answer": 0,
    "why": "started = بدأ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «سجل» — أنهي كلمة إنجليزية؟",
    "options": [
     "started",
     "scored",
     "conceded",
     "equalised"
    ],
    "answer": 1,
    "why": "سجل = scored"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "and",
     "early",
     "late.",
     "conceded",
     "equalised"
    ],
    "answer": "We conceded early and equalised late.",
    "ar": "استقبلنا بدري وتعادلنا متأخر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We conceded early and equalised late.» — إيه اللي بيطلبه؟",
    "options": [
     "استقبل هدف",
     "تعادل",
     "استقبلنا بدري وتعادلنا متأخر.",
     "فاتني الأتوبيس."
    ],
    "answer": 2,
    "why": "الجملة معناها: استقبلنا بدري وتعادلنا متأخر."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «استقبل هدف» — تقول إيه في الملعب؟",
    "options": [
     "started",
     "scored",
     "equalised",
     "conceded"
    ],
    "answer": 3,
    "why": "استقبل هدف = conceded"
   }
  ],
  "quiz": [
   {
    "q": "conceded معناها؟",
    "options": [
     "استقبل هدف",
     "سجل",
     "أهدر"
    ],
    "answer": 0,
    "why": "conceded = استقبل هدف."
   },
   {
    "q": "«سيطرنا على الاستحواذ» =؟",
    "options": [
     "We dominated possession.",
     "We dominate possession.",
     "We dominating possession."
    ],
    "answer": 0,
    "why": "الماضي dominated."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "started",
     "back": "بدأ"
    },
    {
     "front": "scored",
     "back": "سجل"
    },
    {
     "front": "conceded",
     "back": "استقبل هدف"
    },
    {
     "front": "equalised",
     "back": "تعادل"
    },
    {
     "front": "dominated",
     "back": "سيطر"
    },
    {
     "front": "missed",
     "back": "أهدر"
    },
    {
     "front": "changed",
     "back": "غيّر"
    },
    {
     "front": "lost",
     "back": "خسر"
    }
   ],
   "prev": [
    "U3-1-L05"
   ]
  },
  "simpler": {
   "intro": "3 أفعال: scored, conceded, equalised.",
   "bullets": [
    "سجل · استقبل · تعادل"
   ],
   "examples": [
    {
     "e": "They scored first.",
     "a": "هم سجلوا الأول."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He missed a chance.",
    "a": "أهدر فرصة."
   }
  ]
 },
 "U3-1-L07": {
  "id": "U3-1-L07",
  "titleEn": "Daily life: talking about yesterday",
  "goal": "تحكي عن يومك إمبارح بجمل بسيطة.",
  "minutes": 20,
  "explain": [
   "استخدم الماضي: I woke up at six. I went to the pitch. I met the players.",
   "اربط بـ then و after that.",
   "دي أسهل طريقة تتدرب على الماضي كل يوم."
  ],
  "words": [
   {
    "en": "woke up",
    "ar": "صحيت",
    "pron": "ووك أپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I woke up at six.",
     "a": "صحيت الساعة ستة"
    },
    "pitch": ""
   },
   {
    "en": "met",
    "ar": "قابلت",
    "pron": "ميت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I met the players.",
     "a": "قابلت اللاعيبة"
    },
    "pitch": ""
   },
   {
    "en": "ate",
    "ar": "أكلت",
    "pron": "إيت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I ate at eight.",
     "a": "أكلت الساعة تمانية"
    },
    "pitch": ""
   },
   {
    "en": "drank",
    "ar": "شربت",
    "pron": "درانك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I drank water.",
     "a": "شربت مية"
    },
    "pitch": ""
   },
   {
    "en": "bought",
    "ar": "اشتريت",
    "pron": "بوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I bought a ball.",
     "a": "اشتريت كورة"
    },
    "pitch": ""
   },
   {
    "en": "slept",
    "ar": "نمت",
    "pron": "سليپت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I slept at eleven.",
     "a": "نمt الساعة حداشر"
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
     "e": "I woke up late.",
     "a": "صحيت متأخر."
    },
    {
     "e": "I bought bread.",
     "a": "اشتريت عيش."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I met the new player yesterday.",
     "a": "قابلت اللاعب الجديد إمبارح."
    },
    {
     "e": "I drank water after training.",
     "a": "شربت مية بعد التدريب."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 جمل عن إمبارح",
    "model": "I woke up at six. I went to the pitch. I met the players. I coached for one hour. I slept at eleven."
   },
   {
    "type": "say",
    "prompt": "احكي يومك إمبارح",
    "model": "I woke up at six. I went to the pitch and met the players. I coached for one hour. Then I went home."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «woke up»؟",
    "options": [
     "صحيت",
     "قابلت",
     "أكلت",
     "شربت"
    ],
    "answer": 0,
    "why": "woke up = صحيت"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «قابلت» — أنهي كلمة إنجليزية؟",
    "options": [
     "woke up",
     "met",
     "ate",
     "drank"
    ],
    "answer": 1,
    "why": "قابلت = met"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "met",
     "the",
     "new",
     "player",
     "yesterday."
    ],
    "answer": "I met the new player yesterday.",
    "ar": "قابلت اللاعب الجديد إمبارح."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I met the new player yesterday.» — إيه اللي بيطلبه؟",
    "options": [
     "أكلت",
     "شربت",
     "قابلت اللاعب الجديد إمبارح.",
     "صحيت متأخر."
    ],
    "answer": 2,
    "why": "الجملة معناها: قابلت اللاعب الجديد إمبارح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «أكلت» — تقول إيه في الملعب؟",
    "options": [
     "woke up",
     "met",
     "drank",
     "ate"
    ],
    "answer": 3,
    "why": "أكلت = ate"
   }
  ],
  "quiz": [
   {
    "q": "ماضي eat؟",
    "options": [
     "ate",
     "eated",
     "eaten"
    ],
    "answer": 0,
    "why": "eat → ate."
   },
   {
    "q": "«اشتريت كورة» =؟",
    "options": [
     "I bought a ball.",
     "I buy a ball.",
     "I bought ball."
    ],
    "answer": 0,
    "why": "bought + a."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "woke up",
     "back": "صحيت"
    },
    {
     "front": "met",
     "back": "قابلت"
    },
    {
     "front": "ate",
     "back": "أكلت"
    },
    {
     "front": "drank",
     "back": "شربت"
    },
    {
     "front": "bought",
     "back": "اشتريت"
    },
    {
     "front": "slept",
     "back": "نمت"
    }
   ],
   "prev": [
    "U3-1-L06"
   ]
  },
  "simpler": {
   "intro": "3 أفعال: woke up, went, met.",
   "bullets": [
    "صحيت · رحت · قابلت"
   ],
   "examples": [
    {
     "e": "I woke up at six.",
     "a": "صحيت ستة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I slept at eleven.",
    "a": "نمt حداشر."
   }
  ]
 },
 "U3-1-L08": {
  "id": "U3-1-L08",
  "titleEn": "Listening: a coach recounts a session",
  "goal": "تسمع مدرب بيحكي حصة وتطلع الأحداث بالترتيب.",
  "minutes": 20,
  "explain": [
   "الحكي فيه: بداية، مشكلة، تصحيح، نتيجة.",
   "كلمات مفتاحية: we started, they were tired, I changed, it improved.",
   "اسمع الأفعال الماضية — هي العمود الفقري."
  ],
  "words": [
   {
    "en": "recount",
    "ar": "يحكي",
    "pron": "ريكَونت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recount the session.",
     "a": "احكي الحصة"
    },
    "pitch": ""
   },
   {
    "en": "problem",
    "ar": "مشكلة",
    "pron": "پرابلَم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One problem today.",
     "a": "مشكلة واحدة النهاردة"
    },
    "pitch": ""
   },
   {
    "en": "solution",
    "ar": "حل",
    "pron": "سوليوشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The solution was simple.",
     "a": "الحل كان بسيط"
    },
    "pitch": ""
   },
   {
    "en": "improved",
    "ar": "اتحسن",
    "pron": "إمپروڤد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "It improved after that.",
     "a": "اتحسن بعد كده"
    },
    "pitch": ""
   },
   {
    "en": "because",
    "ar": "لأن",
    "pron": "بيكوز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Because they were tired.",
     "a": "لأنهم كانوا تعبانين"
    },
    "pitch": ""
   },
   {
    "en": "so",
    "ar": "عشان كده",
    "pron": "سو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "So I changed the drill.",
     "a": "عشان كده غيّرت التمرين"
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
     "e": "One problem, one solution.",
     "a": "مشكلة واحدة، حل واحد."
    },
    {
     "e": "It improved.",
     "a": "اتحسن."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The players were tired, so I changed the drill.",
     "a": "اللاعيبة كانوا تعبانين، عشان كده غيّرت التمرين."
    },
    {
     "e": "It improved after that.",
     "a": "اتحسن بعد كده."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب مشكلة وحل في 3 جمل",
    "model": "The players were tired. So I changed the drill. The passing improved."
   },
   {
    "type": "say",
    "prompt": "احكي حصة بمشكلة وحل",
    "model": "We started with passing. The players were tired, so I changed the drill. It improved after that."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «recount»؟",
    "options": [
     "يحكي",
     "مشكلة",
     "حل",
     "اتحسن"
    ],
    "answer": 0,
    "why": "recount = يحكي"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مشكلة» — أنهي كلمة إنجليزية؟",
    "options": [
     "recount",
     "problem",
     "solution",
     "improved"
    ],
    "answer": 1,
    "why": "مشكلة = problem"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "I",
     "so",
     "The",
     "the",
     "were",
     "tired,",
     "drill.",
     "players",
     "changed"
    ],
    "answer": "The players were tired, so I changed the drill.",
    "ar": "اللاعيبة كانوا تعبانين، عشان كده غيّرت التمرين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The players were tired, so I changed the drill.» — إيه اللي بيطلبه؟",
    "options": [
     "حل",
     "اتحسن",
     "اللاعيبة كانوا تعبانين، عشان كده غيّرت التمرين.",
     "مشكلة واحدة، حل واحد."
    ],
    "answer": 2,
    "why": "الجملة معناها: اللاعيبة كانوا تعبانين، عشان كده غيّرت التمرين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «حل» — تقول إيه في الملعب؟",
    "options": [
     "recount",
     "problem",
     "improved",
     "solution"
    ],
    "answer": 3,
    "why": "حل = solution"
   }
  ],
  "quiz": [
   {
    "q": "so معناها؟",
    "options": [
     "عشان كده",
     "لأن",
     "لكن"
    ],
    "answer": 0,
    "why": "so = عشان كده (نتيجة)."
   },
   {
    "q": "because معناها؟",
    "options": [
     "لأن",
     "عشان كده",
     "بعد"
    ],
    "answer": 0,
    "why": "because = السبب."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "recount",
     "back": "يحكي"
    },
    {
     "front": "problem",
     "back": "مشكلة"
    },
    {
     "front": "solution",
     "back": "حل"
    },
    {
     "front": "improved",
     "back": "اتحسن"
    },
    {
     "front": "because",
     "back": "لأن"
    },
    {
     "front": "so",
     "back": "عشان كده"
    }
   ],
   "prev": [
    "U3-1-L07"
   ]
  },
  "simpler": {
   "intro": "جملتين.",
   "bullets": [
    "They were tired, so I changed. · It improved."
   ],
   "examples": [
    {
     "e": "It improved.",
     "a": "اتحسن."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The solution was simple.",
    "a": "الحل كان بسيط."
   }
  ]
 },
 "U3-1-L09": {
  "id": "U3-1-L09",
  "titleEn": "Writing: six-line session report",
  "goal": "تكتب تقرير حصة في 6 جمل بالماضي.",
  "minutes": 24,
  "explain": [
   "التقرير: الهدف → الحضور → ما تم → المشكلة → الحل → الخطة القادمة.",
   "كله ماضي ما عدا الخطة القادمة (مستقبل بسيط بـ will).",
   "ده الشكل اللي الأكاديمية بتطلبه."
  ],
  "words": [
   {
    "en": "attendance",
    "ar": "الحضور",
    "pron": "أتندنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Attendance was good.",
     "a": "الحضور كان كويس"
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
     "e": "The aim was passing.",
     "a": "الهدف كان التمرير"
    },
    "pitch": ""
   },
   {
    "en": "problem",
    "ar": "مشكلة",
    "pron": "پرابلَم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One problem: first touch.",
     "a": "مشكلة واحدة: اللمسة الأولى"
    },
    "pitch": ""
   },
   {
    "en": "solution",
    "ar": "حل",
    "pron": "سوليوشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The solution: more reps.",
     "a": "الحل: تكرارات أكتر"
    },
    "pitch": ""
   },
   {
    "en": "next session",
    "ar": "الحصة الجاية",
    "pron": "نيكست سيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Next session we work on shooting.",
     "a": "الحصة الجاية هنشتغل على التسديد"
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
     "e": "A short report.",
     "a": "تقرير قصير"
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
     "e": "Attendance was good.",
     "a": "الحضور كان كويس."
    },
    {
     "e": "Next week, same time.",
     "a": "الأسبوع الجاي، نفس الوقت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The aim was passing under pressure.",
     "a": "الهدف كان التمرير تحت الضغط."
    },
    {
     "e": "Next session we work on shooting.",
     "a": "الحصة الجاية هنشتغل على التسديد."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقرير حصة في 6 جمل",
    "model": "The aim was passing. Attendance was good. We worked on short passes. The problem was the first touch. The solution was more reps. Next session we work on shooting."
   },
   {
    "type": "say",
    "prompt": "اقرا التقرير بصوت عالي",
    "model": "The aim was passing. We worked on short passes. The first touch was the problem. Next session we work on shooting."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «attendance»؟",
    "options": [
     "الحضور",
     "هدف",
     "مشكلة",
     "حل"
    ],
    "answer": 0,
    "why": "attendance = الحضور"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هدف» — أنهي كلمة إنجليزية؟",
    "options": [
     "attendance",
     "aim",
     "problem",
     "solution"
    ],
    "answer": 1,
    "why": "هدف = aim"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "aim",
     "was",
     "under",
     "passing",
     "pressure."
    ],
    "answer": "The aim was passing under pressure.",
    "ar": "الهدف كان التمرير تحت الضغط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The aim was passing under pressure.» — إيه اللي بيطلبه؟",
    "options": [
     "مشكلة",
     "حل",
     "الهدف كان التمرير تحت الضغط.",
     "الحضور كان كويس."
    ],
    "answer": 2,
    "why": "الجملة معناها: الهدف كان التمرير تحت الضغط."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «مشكلة» — تقول إيه في الملعب؟",
    "options": [
     "attendance",
     "aim",
     "solution",
     "problem"
    ],
    "answer": 3,
    "why": "مشكلة = problem"
   }
  ],
  "quiz": [
   {
    "q": "التقرير كله في أي زمن؟",
    "options": [
     "الماضي (ما عدا الخطة)",
     "الحاضر",
     "المستقبل"
    ],
    "answer": 0,
    "why": "الماضي للحكي، والمستقبل للخطة."
   },
   {
    "q": "attendance معناها؟",
    "options": [
     "الحضور",
     "الهدف",
     "الحل"
    ],
    "answer": 0,
    "why": "attendance = الحضور."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "attendance",
     "back": "الحضور"
    },
    {
     "front": "aim",
     "back": "هدف"
    },
    {
     "front": "problem",
     "back": "مشكلة"
    },
    {
     "front": "solution",
     "back": "حل"
    },
    {
     "front": "next session",
     "back": "الحصة الجاية"
    },
    {
     "front": "report",
     "back": "تقرير"
    }
   ],
   "prev": [
    "U3-1-L08"
   ]
  },
  "simpler": {
   "intro": "3 سطور بس.",
   "bullets": [
    "Aim · problem · next session"
   ],
   "examples": [
    {
     "e": "The aim was passing.",
     "a": "الهدف كان التمرير."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Next session we work on shooting.",
    "a": "الحصة الجاية التسديد."
   }
  ]
 },
 "U3-1-L10": {
  "id": "U3-1-L10",
  "titleEn": "Review and test",
  "goal": "مراجعة وحدة الماضي: منتظم، شاذ، was/were، did، تقرير الحصة والمباراة.",
  "minutes": 22,
  "explain": [
   "الوحدة دي خلّتك تحكي أي حاجة حصلت — حصة أو مباراة أو يومك.",
   "الاختبار بيقيس الأفعال والنطق والترتيب."
  ],
  "words": [
   {
    "en": "yesterday",
    "ar": "إمبارح",
    "pron": "يستردي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is yesterday.",
     "a": "إمبارح"
    },
    "pitch": ""
   },
   {
    "en": "last week",
    "ar": "الأسبوع اللي فات",
    "pron": "لاست ويك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "This is last week.",
     "a": "الأسبوع اللي فات"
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
     "e": "This is report.",
     "a": "تقرير"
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
     "e": "This is result.",
     "a": "نتيجة"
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
     "e": "This is match.",
     "a": "مباراة"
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
     "e": "This is session.",
     "a": "حصة"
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
     "e": "Yesterday was long.",
     "a": "إمبارح كان طويل."
    },
    {
     "e": "Last week was busy.",
     "a": "الأسبوع اللي فات كان مشغول."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We trained and the passing improved.",
     "a": "اتدربنا والتمرير اتحسن."
    },
    {
     "e": "We conceded early and lost.",
     "a": "استقبلنا بدري وخسرنا."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل ماضي عن حصة ومباراة",
    "model": "We trained on Tuesday. The session was hard. We played a match on Friday. We won 2-1."
   },
   {
    "type": "say",
    "prompt": "احكي أسبوعك الماضي",
    "model": "We trained twice last week. The sessions were hard. We played on Friday and we won."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «yesterday»؟",
    "options": [
     "إمبارح",
     "الأسبوع اللي فات",
     "تقرير",
     "نتيجة"
    ],
    "answer": 0,
    "why": "yesterday = إمبارح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الأسبوع اللي فات» — أنهي كلمة إنجليزية؟",
    "options": [
     "yesterday",
     "last week",
     "report",
     "result"
    ],
    "answer": 1,
    "why": "الأسبوع اللي فات = last week"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "and",
     "the",
     "trained",
     "passing",
     "improved."
    ],
    "answer": "We trained and the passing improved.",
    "ar": "اتدربنا والتمرير اتحسن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We trained and the passing improved.» — إيه اللي بيطلبه؟",
    "options": [
     "تقرير",
     "نتيجة",
     "اتدربنا والتمرير اتحسن.",
     "إمبارح كان طويل."
    ],
    "answer": 2,
    "why": "الجملة معناها: اتدربنا والتمرير اتحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «تقرير» — تقول إيه في الملعب؟",
    "options": [
     "yesterday",
     "last week",
     "result",
     "report"
    ],
    "answer": 3,
    "why": "تقرير = report"
   }
  ],
  "quiz": [
   {
    "q": "الصح:",
    "options": [
     "Did you train yesterday?",
     "Did you trained yesterday?",
     "Did you training yesterday?"
    ],
    "answer": 0,
    "why": "بعد did فعل مجرد."
   },
   {
    "q": "«الحصة كانت صعبة» =؟",
    "options": [
     "The session was hard.",
     "The session were hard.",
     "The session is hard."
    ],
    "answer": 0,
    "why": "was للواحد."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "yesterday",
     "back": "إمبارح"
    },
    {
     "front": "last week",
     "back": "الأسبوع اللي فات"
    },
    {
     "front": "report",
     "back": "تقرير"
    },
    {
     "front": "result",
     "back": "نتيجة"
    },
    {
     "front": "match",
     "back": "مباراة"
    },
    {
     "front": "session",
     "back": "حصة"
    }
   ],
   "prev": [
    "U3-1-L01",
    "U3-1-L02",
    "U3-1-L03",
    "U3-1-L04",
    "U3-1-L05",
    "U3-1-L06",
    "U3-1-L07",
    "U3-1-L08",
    "U3-1-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 4 حاجات.",
   "bullets": [
    "went · was · Did you…? · didn't"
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
    "e": "The passing improved.",
    "a": "التمرير اتحسن."
   }
  ]
 },
 "U3-2-L01": {
  "id": "U3-2-L01",
  "titleEn": "The eleven positions",
  "goal": "تسمّي المراكز الأحد عشر بالإنجليزي وتشرح دور كل واحد.",
  "minutes": 24,
  "explain": [
   "المراكز: goalkeeper, right-back, centre-back, left-back, defensive midfielder, central midfielder, attacking midfielder, right winger, left winger, striker.",
   "الاختصارات اللي هتسمعها: GK, RB, CB, LB, DM, CM, AM, RW, LW, ST.",
   "معرفة الاسم الصح بتخليك تفهم أي خطة بسرعة."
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
    "en": "right-back",
    "ar": "ظهير أيمن",
    "pron": "رايت باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The right-back overlaps.",
     "a": "الظهير الأيمن بيطلع"
    },
    "pitch": ""
   },
   {
    "en": "centre-back",
    "ar": "قلب دفاع",
    "pron": "سنتر باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two centre-backs.",
     "a": "قلبي دفاع"
    },
    "pitch": ""
   },
   {
    "en": "left-back",
    "ar": "ظهير أيسر",
    "pron": "ليفت باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The left-back is fast.",
     "a": "الظهير الأيسر سريع"
    },
    "pitch": ""
   },
   {
    "en": "defensive midfielder",
    "ar": "وسط مدافع",
    "pron": "ديفنسيڤ ميدفيلدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The defensive midfielder covers.",
     "a": "الوسط المدافع بيغطي"
    },
    "pitch": ""
   },
   {
    "en": "central midfielder",
    "ar": "وسط ملعب",
    "pron": "سنترال ميدفيلدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The central midfielder passes.",
     "a": "وسط الملعب بيمرر"
    },
    "pitch": ""
   },
   {
    "en": "attacking midfielder",
    "ar": "وسط مهاجم",
    "pron": "أتاكينج ميدفيلدر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The attacking midfielder creates.",
     "a": "الوسط المهاجم بيصنع"
    },
    "pitch": ""
   },
   {
    "en": "winger",
    "ar": "جناح",
    "pron": "وينجر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The winger goes wide.",
     "a": "الجناح بيخرج للجنب"
    },
    "pitch": ""
   },
   {
    "en": "striker",
    "ar": "مهاجم",
    "pron": "سترايكر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The striker finishes.",
     "a": "المهاجم بينهي"
    },
    "pitch": ""
   },
   {
    "en": "full-back",
    "ar": "ظهير",
    "pron": "فول باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The full-backs push up.",
     "a": "الظهيرين بيطلعوا"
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
     "e": "He plays as a striker.",
     "a": "بيلعب مهاجم."
    },
    {
     "e": "My position is midfield.",
     "a": "مركزي الوسط."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The right-back overlaps the winger.",
     "a": "الظهير الأيمن بيطلع ورا الجناح."
    },
    {
     "e": "The striker stays central.",
     "a": "المهاجم بيفضل في النص."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 6 مراكز",
    "model": "goalkeeper, right-back, centre-back, midfielder, winger, striker"
   },
   {
    "type": "say",
    "prompt": "اشرح مركزين ودورهم",
    "model": "The defensive midfielder covers the centre. The striker finishes the attacks."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «goalkeeper»؟",
    "options": [
     "حارس مرمى",
     "ظهير أيمن",
     "قلب دفاع",
     "ظهير أيسر"
    ],
    "answer": 0,
    "why": "goalkeeper = حارس مرمى"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ظهير أيمن» — أنهي كلمة إنجليزية؟",
    "options": [
     "goalkeeper",
     "right-back",
     "centre-back",
     "left-back"
    ],
    "answer": 1,
    "why": "ظهير أيمن = right-back"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "The",
     "the",
     "winger.",
     "overlaps",
     "right-back"
    ],
    "answer": "The right-back overlaps the winger.",
    "ar": "الظهير الأيمن بيطلع ورا الجناح."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The right-back overlaps the winger.» — إيه اللي بيطلبه؟",
    "options": [
     "قلب دفاع",
     "ظهير أيسر",
     "الظهير الأيمن بيطلع ورا الجناح.",
     "بيلعب مهاجم."
    ],
    "answer": 2,
    "why": "الجملة معناها: الظهير الأيمن بيطلع ورا الجناح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «قلب دفاع» — تقول إيه في الملعب؟",
    "options": [
     "goalkeeper",
     "right-back",
     "left-back",
     "centre-back"
    ],
    "answer": 3,
    "why": "قلب دفاع = centre-back"
   }
  ],
  "quiz": [
   {
    "q": "striker معناها؟",
    "options": [
     "مهاجم",
     "مدافع",
     "جناح"
    ],
    "answer": 0,
    "why": "striker = مهاجم."
   },
   {
    "q": "«وسط مدافع» =؟",
    "options": [
     "defensive midfielder",
     "attacking midfielder",
     "centre-back"
    ],
    "answer": 0,
    "why": "defensive midfielder."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "goalkeeper",
     "back": "حارس مرمى"
    },
    {
     "front": "right-back",
     "back": "ظهير أيمن"
    },
    {
     "front": "centre-back",
     "back": "قلب دفاع"
    },
    {
     "front": "left-back",
     "back": "ظهير أيسر"
    },
    {
     "front": "defensive midfielder",
     "back": "وسط مدافع"
    },
    {
     "front": "central midfielder",
     "back": "وسط ملعب"
    },
    {
     "front": "attacking midfielder",
     "back": "وسط مهاجم"
    },
    {
     "front": "winger",
     "back": "جناح"
    }
   ],
   "prev": [
    "U3-1-L10"
   ]
  },
  "simpler": {
   "intro": "4 مراكز: GK, CB, CM, ST.",
   "bullets": [
    "حارس · قلب دفاع · وسط · مهاجم"
   ],
   "examples": [
    {
     "e": "He is a striker.",
     "a": "هو مهاجم."
    }
   ]
  },
  "altExamples": [
   {
    "e": "The winger goes wide.",
    "a": "الجناح بيخرج للجنب."
   }
  ]
 },
 "U3-2-L02": {
  "id": "U3-2-L02",
  "titleEn": "Formations",
  "goal": "تشرح التشكيلات: 4-4-2 و 4-3-3 و 4-2-3-1.",
  "minutes": 24,
  "explain": [
   "التشكيل بيتقال بالأرقام: four-four-two، four-three-three، four-two-three-one.",
   "كل رقم = عدد اللاعيبة في خط: دفاع، وسط، هجوم.",
   "أوامر: Play four-four-two. Switch to four-three-three."
  ],
  "words": [
   {
    "en": "formation",
    "ar": "تشكيل",
    "pron": "فورميشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We play 4-4-2.",
     "a": "بنلعب 4-4-2"
    },
    "pitch": ""
   },
   {
    "en": "shape",
    "ar": "شكل",
    "pron": "شيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep your shape.",
     "a": "حافظ على شكلكم"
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
     "e": "The back line is high.",
     "a": "خط الدفاع عالي"
    },
    "pitch": ""
   },
   {
    "en": "back four",
    "ar": "الرباعي الدفاعي",
    "pron": "باك فور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The back four is compact.",
     "a": "الرباعي الدفاعي قريب"
    },
    "pitch": ""
   },
   {
    "en": "midfield three",
    "ar": "تلاتة وسط",
    "pron": "ميدفيلد ثري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A midfield three.",
     "a": "تلاتة في الوسط"
    },
    "pitch": ""
   },
   {
    "en": "front three",
    "ar": "تلاتة هجوم",
    "pron": "فرونت ثري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The front three press.",
     "a": "التلاتة الهجوم بيضغطوا"
    },
    "pitch": ""
   },
   {
    "en": "switch",
    "ar": "يغيّر",
    "pron": "سويتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Switch to 4-3-3.",
     "a": "غيّر لـ4-3-3"
    },
    "pitch": ""
   },
   {
    "en": "compact",
    "ar": "قريب/متلاصق",
    "pron": "كومپاكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Stay compact.",
     "a": "خليكوا قريبين"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "قراءة التشكيل",
   "body": "4-4-2 = 4 دفاع · 4 وسط · 2 هجوم. وبتتقال: four-four-two.",
   "examples": [
    {
     "e": "We play four-three-three.",
     "a": "بنلعب 4-3-3."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "Switch to plan B.",
     "a": "غيّر لخطة ب."
    },
    {
     "e": "Keep your shape.",
     "a": "حافظ على شكلك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Play four-four-two and stay compact.",
     "a": "العبوا 4-4-2 وخليكوا قريبين."
    },
    {
     "e": "The front three press high.",
     "a": "التلاتة الهجوم بيضغطوا عالي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تشكيلات بالحروف",
    "model": "four-four-two, four-three-three, four-two-three-one"
   },
   {
    "type": "say",
    "prompt": "اشرح التشكيل والدور",
    "model": "We play four-three-three. The front three press and the back four stays compact."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «formation»؟",
    "options": [
     "تشكيل",
     "شكل",
     "خط",
     "الرباعي الدفاعي"
    ],
    "answer": 0,
    "why": "formation = تشكيل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شكل» — أنهي كلمة إنجليزية؟",
    "options": [
     "formation",
     "shape",
     "line",
     "back four"
    ],
    "answer": 1,
    "why": "شكل = shape"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "Play",
     "stay",
     "compact.",
     "four-four-two"
    ],
    "answer": "Play four-four-two and stay compact.",
    "ar": "العبوا 4-4-2 وخليكوا قريبين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Play four-four-two and stay compact.» — إيه اللي بيطلبه؟",
    "options": [
     "خط",
     "الرباعي الدفاعي",
     "العبوا 4-4-2 وخليكوا قريبين.",
     "غيّر لخطة ب."
    ],
    "answer": 2,
    "why": "الجملة معناها: العبوا 4-4-2 وخليكوا قريبين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خط» — تقول إيه في الملعب؟",
    "options": [
     "formation",
     "shape",
     "back four",
     "line"
    ],
    "answer": 3,
    "why": "خط = line"
   }
  ],
  "quiz": [
   {
    "q": "4-3-3 فيها كام في الوسط؟",
    "options": [
     "3",
     "4",
     "2"
    ],
    "answer": 0,
    "why": "الرقم التاني = الوسط."
   },
   {
    "q": "compact معناها؟",
    "options": [
     "قريب/متلاصق",
     "واسع",
     "سريع"
    ],
    "answer": 0,
    "why": "compact = متلاصق."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "formation",
     "back": "تشكيل"
    },
    {
     "front": "shape",
     "back": "شكل"
    },
    {
     "front": "line",
     "back": "خط"
    },
    {
     "front": "back four",
     "back": "الرباعي الدفاعي"
    },
    {
     "front": "midfield three",
     "back": "تلاتة وسط"
    },
    {
     "front": "front three",
     "back": "تلاتة هجوم"
    },
    {
     "front": "switch",
     "back": "يغيّر"
    },
    {
     "front": "compact",
     "back": "قريب/متلاصق"
    }
   ],
   "prev": [
    "U3-2-L01"
   ]
  },
  "simpler": {
   "intro": "تشكيل واحد: 4-4-2.",
   "bullets": [
    "four-four-two"
   ],
   "examples": [
    {
     "e": "We play 4-4-2.",
     "a": "بنلعب 4-4-2."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Switch to 4-3-3.",
    "a": "غيّر لـ4-3-3."
   }
  ]
 },
 "U3-2-L03": {
  "id": "U3-2-L03",
  "titleEn": "Modals for instructions",
  "goal": "تستخدم can / must / should في التعليمات والتحليل.",
  "minutes": 22,
  "explain": [
   "can = يقدر · must = لازم · should = يفضل/الأفضل.",
   "أمثلة: You can pass first time. You must stay compact. You should scan before the ball.",
   "دي لغة التدريب المحترف: مش أوامر بس، لكن توجيه."
  ],
  "words": [
   {
    "en": "can",
    "ar": "يقدر",
    "pron": "كان",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "You can pass first time.",
     "a": "تقدر تمرر من أول لمسة"
    },
    "pitch": ""
   },
   {
    "en": "must",
    "ar": "لازم",
    "pron": "مَست",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "You must stay compact.",
     "a": "لازم تفضلوا قريبين"
    },
    "pitch": ""
   },
   {
    "en": "should",
    "ar": "يفضل",
    "pron": "شود",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "You should scan early.",
     "a": "يفضل تبص بدري"
    },
    "pitch": ""
   },
   {
    "en": "have to",
    "ar": "مضطر",
    "pron": "هاڤ تو",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "We have to win.",
     "a": "لازم نكسب"
    },
    "pitch": ""
   },
   {
    "en": "need to",
    "ar": "محتاج",
    "pron": "نيد تو",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "We need to press.",
     "a": "محتاجين نضغط"
    },
    "pitch": ""
   },
   {
    "en": "allowed",
    "ar": "مسموح",
    "pron": "ألاود",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "You are not allowed to dive in.",
     "a": "مش مسموح تتدخل بسرعة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "can / must / should",
   "body": "can (قدرة) · must (إلزام) · should (نصيحة) + فعل مجرد.",
   "examples": [
    {
     "e": "You must stay compact.",
     "a": "لازم تفضلوا قريبين."
    },
    {
     "e": "You should scan.",
     "a": "يفضل تبص."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "You should rest.",
     "a": "يفضل ترتاح."
    },
    {
     "e": "You must be on time.",
     "a": "لازم تكون في الميعاد."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "You must hold the line.",
     "a": "لازم تحافظوا على الخط."
    },
    {
     "e": "You can play out from the back.",
     "a": "تقرروا تطلعوا بالكورة من ورا."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات بـ can/must/should",
    "model": "You can pass first time. You must stay compact. You should scan early."
   },
   {
    "type": "say",
    "prompt": "ادي 3 تعليمات للفريق",
    "model": "You must stay compact. You should press together. You can play out from the back."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «can»؟",
    "options": [
     "يقدر",
     "لازم",
     "يفضل",
     "مضطر"
    ],
    "answer": 0,
    "why": "can = يقدر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «لازم» — أنهي كلمة إنجليزية؟",
    "options": [
     "can",
     "must",
     "should",
     "have to"
    ],
    "answer": 1,
    "why": "لازم = must"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "You",
     "the",
     "must",
     "hold",
     "line."
    ],
    "answer": "You must hold the line.",
    "ar": "لازم تحافظوا على الخط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «You must hold the line.» — إيه اللي بيطلبه؟",
    "options": [
     "يفضل",
     "مضطر",
     "لازم تحافظوا على الخط.",
     "يفضل ترتاح."
    ],
    "answer": 2,
    "why": "الجملة معناها: لازم تحافظوا على الخط."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يفضل» — تقول إيه في الملعب؟",
    "options": [
     "can",
     "must",
     "have to",
     "should"
    ],
    "answer": 3,
    "why": "يفضل = should"
   }
  ],
  "quiz": [
   {
    "q": "«لازم» =؟",
    "options": [
     "must",
     "can",
     "should"
    ],
    "answer": 0,
    "why": "must = لازم."
   },
   {
    "q": "«يفضل» =؟",
    "options": [
     "should",
     "must",
     "can"
    ],
    "answer": 0,
    "why": "should = نصيحة."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "can",
     "back": "يقدر"
    },
    {
     "front": "must",
     "back": "لازم"
    },
    {
     "front": "should",
     "back": "يفضل"
    },
    {
     "front": "have to",
     "back": "مضطر"
    },
    {
     "front": "need to",
     "back": "محتاج"
    },
    {
     "front": "allowed",
     "back": "مسموح"
    }
   ],
   "prev": [
    "U3-2-L02"
   ]
  },
  "simpler": {
   "intro": "كلمتين: must / should.",
   "bullets": [
    "لازم · يفضل"
   ],
   "examples": [
    {
     "e": "You must stay compact.",
     "a": "لازم تفضلوا قريبين."
    }
   ]
  },
  "altExamples": [
   {
    "e": "You can pass first time.",
    "a": "تقدر تمرر من أول لمسة."
   }
  ]
 },
 "U3-2-L04": {
  "id": "U3-2-L04",
  "titleEn": "Principles of play",
  "goal": "تشرح مبادئ اللعب: العرض، العمق، الاختراق.",
  "minutes": 24,
  "explain": [
   "المبادئ: width (عرض), depth (عمق), penetration (اختراق), mobility (حركة), support (مساندة).",
   "الجمل: Create width. Play with depth. Penetrate the line.",
   "دي لغة التحليل التكتيكي الأولى."
  ],
  "words": [
   {
    "en": "width",
    "ar": "عرض",
    "pron": "ويدث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Create width on the right.",
     "a": "اعمل عرض على اليمين"
    },
    "pitch": ""
   },
   {
    "en": "depth",
    "ar": "عمق",
    "pron": "ديبث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Play with depth.",
     "a": "العب بعمق"
    },
    "pitch": ""
   },
   {
    "en": "penetration",
    "ar": "اختراق",
    "pron": "پِنِتريشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Penetration through the middle.",
     "a": "اختراق من النص"
    },
    "pitch": ""
   },
   {
    "en": "mobility",
    "ar": "حركة",
    "pron": "موبيليتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Mobility off the ball.",
     "a": "حركة بدون كرة"
    },
    "pitch": ""
   },
   {
    "en": "support",
    "ar": "مساندة",
    "pron": "سوپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Support the player with the ball.",
     "a": "ساند اللاعب اللي معاه الكورة"
    },
    "pitch": ""
   },
   {
    "en": "space",
    "ar": "مساحة",
    "pron": "سپيس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use the space.",
     "a": "استخدم المساحة"
    },
    "pitch": ""
   },
   {
    "en": "overload",
    "ar": "زيادة عددية",
    "pron": "أوڤرلود",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Create an overload.",
     "a": "اعمل زيادة عددية"
    },
    "pitch": ""
   },
   {
    "en": "switch play",
    "ar": "تغيير اتجاه اللعب",
    "pron": "سويتش پلاي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Switch play to the far side.",
     "a": "غيّر اللعب للناحية البعيدة"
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
     "e": "Use the space.",
     "a": "استخدم المساحة."
    },
    {
     "e": "Support each other.",
     "a": "ساندوا بعض."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Create width and play with depth.",
     "a": "اعملوا عرض والعبوا بعمق."
    },
    {
     "e": "Support the ball carrier.",
     "a": "ساندوا اللي معاه الكورة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 مبادئ لعب",
    "model": "width, depth, penetration, support"
   },
   {
    "type": "say",
    "prompt": "اشرح 3 مبادئ بجمل",
    "model": "Create width on the right. Play with depth. Support the ball carrier."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «width»؟",
    "options": [
     "عرض",
     "عمق",
     "اختراق",
     "حركة"
    ],
    "answer": 0,
    "why": "width = عرض"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عمق» — أنهي كلمة إنجليزية؟",
    "options": [
     "width",
     "depth",
     "penetration",
     "mobility"
    ],
    "answer": 1,
    "why": "عمق = depth"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "play",
     "with",
     "width",
     "Create",
     "depth."
    ],
    "answer": "Create width and play with depth.",
    "ar": "اعملوا عرض والعبوا بعمق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Create width and play with depth.» — إيه اللي بيطلبه؟",
    "options": [
     "اختراق",
     "حركة",
     "اعملوا عرض والعبوا بعمق.",
     "استخدم المساحة."
    ],
    "answer": 2,
    "why": "الجملة معناها: اعملوا عرض والعبوا بعمق."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «اختراق» — تقول إيه في الملعب؟",
    "options": [
     "width",
     "depth",
     "mobility",
     "penetration"
    ],
    "answer": 3,
    "why": "اختراق = penetration"
   }
  ],
  "quiz": [
   {
    "q": "width معناها؟",
    "options": [
     "عرض",
     "عمق",
     "اختراق"
    ],
    "answer": 0,
    "why": "width = عرض."
   },
   {
    "q": "«ساند اللاعب» =؟",
    "options": [
     "Support the player.",
     "Penetrate the player.",
     "Overload the player."
    ],
    "answer": 0,
    "why": "support = ساند."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "width",
     "back": "عرض"
    },
    {
     "front": "depth",
     "back": "عمق"
    },
    {
     "front": "penetration",
     "back": "اختراق"
    },
    {
     "front": "mobility",
     "back": "حركة"
    },
    {
     "front": "support",
     "back": "مساندة"
    },
    {
     "front": "space",
     "back": "مساحة"
    },
    {
     "front": "overload",
     "back": "زيادة عددية"
    },
    {
     "front": "switch play",
     "back": "تغيير اتجاه اللعب"
    }
   ],
   "prev": [
    "U3-2-L03"
   ]
  },
  "simpler": {
   "intro": "3 مبادئ: width, depth, support.",
   "bullets": [
    "عرض · عمق · مساندة"
   ],
   "examples": [
    {
     "e": "Create width.",
     "a": "اعمل عرض."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Switch play to the far side.",
    "a": "غيّر اللعب للناحية البعيدة."
   }
  ]
 },
 "U3-2-L05": {
  "id": "U3-2-L05",
  "titleEn": "Pressing and defending as a unit",
  "goal": "تشرح الضغط والدفاع الجماعي بلغة دقيقة.",
  "minutes": 24,
  "explain": [
   "الضغط مش فردي: press together, cover, balance.",
   "مصطلحات: press trigger, cover shadow, compact block, counter-press.",
   "أوامر: Press together! Cover the centre! Don't dive in!"
  ],
  "words": [
   {
    "en": "press",
    "ar": "يضغط",
    "pron": "پريس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Press together!",
     "a": "اضغطوا مع بعض!"
    },
    "pitch": ""
   },
   {
    "en": "cover",
    "ar": "يغطي",
    "pron": "كَوَر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Cover the centre.",
     "a": "غطي الوسط"
    },
    "pitch": ""
   },
   {
    "en": "balance",
    "ar": "توازن",
    "pron": "بالانس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Keep the balance.",
     "a": "حافظ على التوازن"
    },
    "pitch": ""
   },
   {
    "en": "press trigger",
    "ar": "مُحفّز الضغط",
    "pron": "پريس تريجَر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The press trigger is a bad touch.",
     "a": "محفّز الضغط لمسة غلط"
    },
    "pitch": ""
   },
   {
    "en": "cover shadow",
    "ar": "ظل التغطية",
    "pron": "كَوَر شادو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Stand in the cover shadow.",
     "a": "قف في ظل التغطية"
    },
    "pitch": ""
   },
   {
    "en": "compact block",
    "ar": "كتلة قريبة",
    "pron": "كومپاكت بلوك",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A compact block of eight.",
     "a": "كتلة قريبة من تمانية"
    },
    "pitch": ""
   },
   {
    "en": "counter-press",
    "ar": "ضغط بعد الفقد",
    "pron": "كاونتر پريس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Counter-press immediately.",
     "a": "اضغط فورًا بعد الفقد"
    },
    "pitch": ""
   },
   {
    "en": "delay",
    "ar": "يأخر",
    "pron": "ديلاي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Delay the attack.",
     "a": "أخر الهجمة"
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
     "e": "Work together.",
     "a": "اشتغلوا مع بعض."
    },
    {
     "e": "Keep your balance.",
     "a": "حافظ على توازنك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Press together and cover the centre.",
     "a": "اضغطوا مع بعض وغطوا الوسط."
    },
    {
     "e": "Counter-press immediately after losing the ball.",
     "a": "اضغطوا فورًا بعد فقد الكورة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعليمات ضغط",
    "model": "Press together. Cover the centre. Counter-press immediately."
   },
   {
    "type": "say",
    "prompt": "اشرح خطة الضغط",
    "model": "When they pass back, press together. Cover the centre and stay compact."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «press»؟",
    "options": [
     "يضغط",
     "يغطي",
     "توازن",
     "مُحفّز الضغط"
    ],
    "answer": 0,
    "why": "press = يضغط"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يغطي» — أنهي كلمة إنجليزية؟",
    "options": [
     "press",
     "cover",
     "balance",
     "press trigger"
    ],
    "answer": 1,
    "why": "يغطي = cover"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "the",
     "Press",
     "cover",
     "centre.",
     "together"
    ],
    "answer": "Press together and cover the centre.",
    "ar": "اضغطوا مع بعض وغطوا الوسط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Press together and cover the centre.» — إيه اللي بيطلبه؟",
    "options": [
     "توازن",
     "مُحفّز الضغط",
     "اضغطوا مع بعض وغطوا الوسط.",
     "اشتغلوا مع بعض."
    ],
    "answer": 2,
    "why": "الجملة معناها: اضغطوا مع بعض وغطوا الوسط."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «توازن» — تقول إيه في الملعب؟",
    "options": [
     "press",
     "cover",
     "press trigger",
     "balance"
    ],
    "answer": 3,
    "why": "توازن = balance"
   }
  ],
  "quiz": [
   {
    "q": "counter-press معناها؟",
    "options": [
     "ضغط فوري بعد فقد الكورة",
     "دفاع عميق",
     "تبديل",
     "هجمة مرتدة"
    ],
    "answer": 0,
    "why": "counter-press = الضغط بعد الفقد."
   },
   {
    "q": "«غطي الوسط» =؟",
    "options": [
     "Cover the centre.",
     "Press the centre.",
     "Delay the centre."
    ],
    "answer": 0,
    "why": "cover = غطي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "press",
     "back": "يضغط"
    },
    {
     "front": "cover",
     "back": "يغطي"
    },
    {
     "front": "balance",
     "back": "توازن"
    },
    {
     "front": "press trigger",
     "back": "مُحفّز الضغط"
    },
    {
     "front": "cover shadow",
     "back": "ظل التغطية"
    },
    {
     "front": "compact block",
     "back": "كتلة قريبة"
    },
    {
     "front": "counter-press",
     "back": "ضغط بعد الفقد"
    },
    {
     "front": "delay",
     "back": "يأخر"
    }
   ],
   "prev": [
    "U3-2-L04"
   ]
  },
  "simpler": {
   "intro": "كلمتين: press, cover.",
   "bullets": [
    "اضغط · غطي"
   ],
   "examples": [
    {
     "e": "Press together!",
     "a": "اضغطوا مع بعض!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Stay compact.",
    "a": "خليكوا قريبين."
   }
  ]
 },
 "U3-2-L06": {
  "id": "U3-2-L06",
  "titleEn": "Transitions",
  "goal": "تشرح التحول من الهجوم للدفاع والعكس.",
  "minutes": 24,
  "explain": [
   "transition = لحظة تغيير الحالة: من هجوم لدفاع أو العكس.",
   "الجمل: On transition, we press. We lose shape after transition.",
   "الفريق الكبير بيكسب في التحولات."
  ],
  "words": [
   {
    "en": "transition",
    "ar": "تحول",
    "pron": "ترانزيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "On transition, we press.",
     "a": "في التحول بنضغط"
    },
    "pitch": ""
   },
   {
    "en": "counter-attack",
    "ar": "هجمة مرتدة",
    "pron": "كاونتر أتاك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A quick counter-attack.",
     "a": "هجمة مرتدة سريعة"
    },
    "pitch": ""
   },
   {
    "en": "recover",
    "ar": "يستعيد",
    "pron": "ريكَوَر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recover the ball fast.",
     "a": "استعيد الكورة بسرعة"
    },
    "pitch": ""
   },
   {
    "en": "recycle",
    "ar": "يعيد التدوير",
    "pron": "ريسايكل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Recycle the ball.",
     "a": "دوّر الكورة تاني"
    },
    "pitch": ""
   },
   {
    "en": "rest defence",
    "ar": "الدفاع الاحتياطي",
    "pron": "ريست ديفنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep two players for rest defence.",
     "a": "سيب لاعيبة للدفاع الاحتياطي"
    },
    "pitch": ""
   },
   {
    "en": "lose shape",
    "ar": "يفقد الشكل",
    "pron": "لوز شيپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We lose shape after transition.",
     "a": "بنفقد الشكل بعد التحول"
    },
    "pitch": ""
   },
   {
    "en": "quick break",
    "ar": "خروج سريع",
    "pron": "كويك بريك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Go on a quick break.",
     "a": "اطلع في هجمة سريعة"
    },
    "pitch": ""
   },
   {
    "en": "regain",
    "ar": "يستعيد",
    "pron": "ريجين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Regain possession high.",
     "a": "استعيد الحيازة عالي"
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
     "e": "Recover fast.",
     "a": "استعيد بسرعة."
    },
    {
     "e": "Stay organised.",
     "a": "خليك منظم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "On transition, press the ball.",
     "a": "في التحول اضغطوا على الكورة."
    },
    {
     "e": "Keep two players for rest defence.",
     "a": "سيبوا لاعبين للدفاع الاحتياطي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن التحولات",
    "model": "On transition, we press. We recover the ball fast. We go on a quick break."
   },
   {
    "type": "say",
    "prompt": "اشرح خطة التحول",
    "model": "When we lose the ball, we press together. If we win it, we go on a quick break."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «transition»؟",
    "options": [
     "تحول",
     "هجمة مرتدة",
     "يستعيد",
     "يعيد التدوير"
    ],
    "answer": 0,
    "why": "transition = تحول"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هجمة مرتدة» — أنهي كلمة إنجليزية؟",
    "options": [
     "transition",
     "counter-attack",
     "recover",
     "recycle"
    ],
    "answer": 1,
    "why": "هجمة مرتدة = counter-attack"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "On",
     "the",
     "press",
     "ball.",
     "transition,"
    ],
    "answer": "On transition, press the ball.",
    "ar": "في التحول اضغطوا على الكورة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «On transition, press the ball.» — إيه اللي بيطلبه؟",
    "options": [
     "يستعيد",
     "يعيد التدوير",
     "في التحول اضغطوا على الكورة.",
     "استعيد بسرعة."
    ],
    "answer": 2,
    "why": "الجملة معناها: في التحول اضغطوا على الكورة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «يستعيد» — تقول إيه في الملعب؟",
    "options": [
     "transition",
     "counter-attack",
     "recycle",
     "recover"
    ],
    "answer": 3,
    "why": "يستعيد = recover"
   }
  ],
  "quiz": [
   {
    "q": "transition معناها؟",
    "options": [
     "تحول",
     "تمريرة",
     "تسلل",
     "تسديدة"
    ],
    "answer": 0,
    "why": "transition = تحول."
   },
   {
    "q": "«هجمة مرتدة» =؟",
    "options": [
     "counter-attack",
     "rest defence",
     "recycle"
    ],
    "answer": 0,
    "why": "counter-attack."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "transition",
     "back": "تحول"
    },
    {
     "front": "counter-attack",
     "back": "هجمة مرتدة"
    },
    {
     "front": "recover",
     "back": "يستعيد"
    },
    {
     "front": "recycle",
     "back": "يعيد التدوير"
    },
    {
     "front": "rest defence",
     "back": "الدفاع الاحتياطي"
    },
    {
     "front": "lose shape",
     "back": "يفقد الشكل"
    },
    {
     "front": "quick break",
     "back": "خروج سريع"
    },
    {
     "front": "regain",
     "back": "يستعيد"
    }
   ],
   "prev": [
    "U3-2-L05"
   ]
  },
  "simpler": {
   "intro": "كلمة واحدة: transition.",
   "bullets": [
    "لحظة التحول"
   ],
   "examples": [
    {
     "e": "On transition, we press.",
     "a": "في التحول بنضغط."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Regain possession high.",
    "a": "استعيد الحيازة عالي."
   }
  ]
 },
 "U3-2-L07": {
  "id": "U3-2-L07",
  "titleEn": "Daily life: asking the way",
  "goal": "تسأل عن طريق وتوصف مكان بالإنجليزي.",
  "minutes": 22,
  "explain": [
   "السؤال: Excuse me, how do I get to the stadium? Where is the nearest metro?",
   "الوصف: Go straight. Turn left. It's opposite the mosque. It's next to the bank.",
   "دي أول لغة تحتاجها في أي مدينة بره مصر."
  ],
  "words": [
   {
    "en": "excuse me",
    "ar": "لو سمحت",
    "pron": "إكسكيوز مي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Excuse me, where is the station?",
     "a": "لو سمحت، المحطة فين؟"
    },
    "pitch": ""
   },
   {
    "en": "go straight",
    "ar": "امشي على طول",
    "pron": "جو سترايت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Go straight for 200 metres.",
     "a": "امشي على طول 200 متر"
    },
    "pitch": ""
   },
   {
    "en": "turn left",
    "ar": "خد شمال",
    "pron": "تَرن ليفت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Turn left at the lights.",
     "a": "خد شمال عند الإشارة"
    },
    "pitch": ""
   },
   {
    "en": "opposite",
    "ar": "قصاد",
    "pron": "أوپوزيت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "It's opposite the stadium.",
     "a": "قصاد الاستاد"
    },
    "pitch": ""
   },
   {
    "en": "next to",
    "ar": "جنب",
    "pron": "نيكست تو",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "It's next to the bank.",
     "a": "جنب البنك"
    },
    "pitch": ""
   },
   {
    "en": "nearby",
    "ar": "قريب",
    "pron": "نيرباي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Is there a café nearby?",
     "a": "في كافيه قريب؟"
    },
    "pitch": ""
   },
   {
    "en": "corner",
    "ar": "ناصية",
    "pron": "كورنَر",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "At the corner.",
     "a": "عند الناصية"
    },
    "pitch": ""
   },
   {
    "en": "far",
    "ar": "بعيد",
    "pron": "فار",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "It's not far.",
     "a": "مش بعيد"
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
     "e": "How do I get to the stadium?",
     "a": "أوصل للاستاد إزاي؟"
    },
    {
     "e": "Is it far from here?",
     "a": "بعيد من هنا؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The changing room is next to the pitch.",
     "a": "غرفة الملابس جنب الملعب."
    },
    {
     "e": "Turn left to the training ground.",
     "a": "خد شمال للملعب التدريبي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب سؤالين عن الطريق وجوابين",
    "model": "Excuse me, how do I get to the stadium? Go straight and turn left. It's opposite the mosque."
   },
   {
    "type": "say",
    "prompt": "وصف الطريق للملعب في 3 جمل",
    "model": "Go straight for 200 metres. Turn right at the lights. The stadium is next to the bank."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «excuse me»؟",
    "options": [
     "لو سمحت",
     "امشي على طول",
     "خد شمال",
     "قصاد"
    ],
    "answer": 0,
    "why": "excuse me = لو سمحت"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «امشي على طول» — أنهي كلمة إنجليزية؟",
    "options": [
     "excuse me",
     "go straight",
     "turn left",
     "opposite"
    ],
    "answer": 1,
    "why": "امشي على طول = go straight"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "to",
     "The",
     "the",
     "room",
     "next",
     "pitch.",
     "changing"
    ],
    "answer": "The changing room is next to the pitch.",
    "ar": "غرفة الملابس جنب الملعب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «The changing room is next to the pitch.» — إيه اللي بيطلبه؟",
    "options": [
     "خد شمال",
     "قصاد",
     "غرفة الملابس جنب الملعب.",
     "أوصل للاستاد إزاي؟"
    ],
    "answer": 2,
    "why": "الجملة معناها: غرفة الملابس جنب الملعب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «خد شمال» — تقول إيه في الملعب؟",
    "options": [
     "excuse me",
     "go straight",
     "opposite",
     "turn left"
    ],
    "answer": 3,
    "why": "خد شمال = turn left"
   }
  ],
  "quiz": [
   {
    "q": "«قصاد» =؟",
    "options": [
     "opposite",
     "next to",
     "behind"
    ],
    "answer": 0,
    "why": "opposite = قصاد."
   },
   {
    "q": "Turn left معناها؟",
    "options": [
     "خد شمال",
     "خد يمين",
     "امشي على طول"
    ],
    "answer": 0,
    "why": "left = شمال."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "excuse me",
     "back": "لو سمحت"
    },
    {
     "front": "go straight",
     "back": "امشي على طول"
    },
    {
     "front": "turn left",
     "back": "خد شمال"
    },
    {
     "front": "opposite",
     "back": "قصاد"
    },
    {
     "front": "next to",
     "back": "جنب"
    },
    {
     "front": "nearby",
     "back": "قريب"
    },
    {
     "front": "corner",
     "back": "ناصية"
    },
    {
     "front": "far",
     "back": "بعيد"
    }
   ],
   "prev": [
    "U3-2-L06"
   ]
  },
  "simpler": {
   "intro": "3 عبارات: go straight, turn left, turn right.",
   "bullets": [
    "على طول · شمال · يمين"
   ],
   "examples": [
    {
     "e": "Go straight.",
     "a": "امشي على طول."
    }
   ]
  },
  "altExamples": [
   {
    "e": "It's not far.",
    "a": "مش بعيد."
   }
  ]
 },
 "U3-2-L08": {
  "id": "U3-2-L08",
  "titleEn": "Listening: a coach explains a game plan",
  "goal": "تفهم مدرب بيشرح خطة بلغة إنجليزي طبيعية.",
  "minutes": 26,
  "explain": [
   "هتسمع جمل زي: We play a high line. We press their left side. Keep it simple.",
   "ركّز على: الأفعال (press, drop, switch) والأسماء (line, side, block).",
   "اسمع الجملة، كررها، بعدين اكتب معناها."
  ],
  "words": [
   {
    "en": "game plan",
    "ar": "خطة المباراة",
    "pron": "جيم پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Here is the game plan.",
     "a": "دي خطة المباراة"
    },
    "pitch": ""
   },
   {
    "en": "high line",
    "ar": "خط دفاع عالي",
    "pron": "هاي لاين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We play a high line.",
     "a": "بنلعب بخط عالي"
    },
    "pitch": ""
   },
   {
    "en": "drop",
    "ar": "ينزل لورا",
    "pron": "دروپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The block drops.",
     "a": "الكتلة بتنزل"
    },
    "pitch": ""
   },
   {
    "en": "side",
    "ar": "ناحية",
    "pron": "سايد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Press their left side.",
     "a": "اضغطوا على ناحيتهم الشمال"
    },
    "pitch": ""
   },
   {
    "en": "simple",
    "ar": "بسيط",
    "pron": "سيمپل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep it simple.",
     "a": "خليها بسيطة"
    },
    "pitch": ""
   },
   {
    "en": "first touch",
    "ar": "أول لمسة",
    "pron": "فيرست تاتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good first touch.",
     "a": "أول لمسة كويسة"
    },
    "pitch": ""
   },
   {
    "en": "second ball",
    "ar": "الكورة التانية",
    "pron": "سيكند بول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Win the second ball.",
     "a": "اكسب الكورة التانية"
    },
    "pitch": ""
   },
   {
    "en": "set piece",
    "ar": "كرة ثابتة",
    "pron": "سِت پيس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We work on set pieces.",
     "a": "بنشتغل على الكرات الثابتة"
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
     "e": "Keep it simple.",
     "a": "خليها بسيطة."
    },
    {
     "e": "What's the plan?",
     "a": "إيه الخطة؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We press their left side and win the second ball.",
     "a": "بنضغط على ناحيتهم الشمال ونكسب الكورة التانية."
    },
    {
     "e": "Good first touch, keep it simple.",
     "a": "أول لمسة كويسة، خليها بسيطة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة 4 جمل",
    "model": "We play a high line. We press their left side. We win the second ball. Keep it simple."
   },
   {
    "type": "say",
    "prompt": "اشرح الخطة بصوت عالي",
    "model": "We play a high line and press their left side. When we win the ball, keep it simple."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «game plan»؟",
    "options": [
     "خطة المباراة",
     "خط دفاع عالي",
     "ينزل لورا",
     "ناحية"
    ],
    "answer": 0,
    "why": "game plan = خطة المباراة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خط دفاع عالي» — أنهي كلمة إنجليزية؟",
    "options": [
     "game plan",
     "high line",
     "drop",
     "side"
    ],
    "answer": 1,
    "why": "خط دفاع عالي = high line"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "We",
     "and",
     "win",
     "the",
     "left",
     "side",
     "press",
     "their",
     "ball.",
     "second"
    ],
    "answer": "We press their left side and win the second ball.",
    "ar": "بنضغط على ناحيتهم الشمال ونكسب الكورة التانية."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We press their left side and win the second ball.» — إيه اللي بيطلبه؟",
    "options": [
     "ينزل لورا",
     "ناحية",
     "بنضغط على ناحيتهم الشمال ونكسب الكورة التانية.",
     "خليها بسيطة."
    ],
    "answer": 2,
    "why": "الجملة معناها: بنضغط على ناحيتهم الشمال ونكسب الكورة التانية."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «ينزل لورا» — تقول إيه في الملعب؟",
    "options": [
     "game plan",
     "high line",
     "side",
     "drop"
    ],
    "answer": 3,
    "why": "ينزل لورا = drop"
   }
  ],
  "quiz": [
   {
    "q": "high line معناها؟",
    "options": [
     "خط دفاع عالي",
     "خط هجوم",
     "خط وسط"
    ],
    "answer": 0,
    "why": "high line = خط عالي."
   },
   {
    "q": "«الكورة التانية» =؟",
    "options": [
     "second ball",
     "set piece",
     "first touch"
    ],
    "answer": 0,
    "why": "second ball."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "game plan",
     "back": "خطة المباراة"
    },
    {
     "front": "high line",
     "back": "خط دفاع عالي"
    },
    {
     "front": "drop",
     "back": "ينزل لورا"
    },
    {
     "front": "side",
     "back": "ناحية"
    },
    {
     "front": "simple",
     "back": "بسيط"
    },
    {
     "front": "first touch",
     "back": "أول لمسة"
    },
    {
     "front": "second ball",
     "back": "الكورة التانية"
    },
    {
     "front": "set piece",
     "back": "كرة ثابتة"
    }
   ],
   "prev": [
    "U3-2-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: plan, press, simple.",
   "bullets": [
    "خطة · اضغط · بسيط"
   ],
   "examples": [
    {
     "e": "Keep it simple.",
     "a": "خليها بسيطة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "We work on set pieces.",
    "a": "بنشتغل على الكرات الثابتة."
   }
  ]
 },
 "U3-2-L09": {
  "id": "U3-2-L09",
  "titleEn": "Writing: explaining a formation",
  "goal": "تكتب 6 جمل تشرح تشكيل بترتيب واضح.",
  "minutes": 26,
  "explain": [
   "الترتيب: 1) التشكيل. 2) خط الدفاع. 3) الوسط. 4) الهجوم. 5) الضغط. 6) نقطة قوة.",
   "استخدم: We play…, The back four…, The front three…, We press…",
   "دي مهارة الكتابة التكتيكية الأولى."
  ],
  "words": [
   {
    "en": "explain",
    "ar": "يشرح",
    "pron": "إكسپلين",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Let me explain the shape.",
     "a": "خليني أشرح الشكل"
    },
    "pitch": ""
   },
   {
    "en": "first",
    "ar": "أولًا",
    "pron": "فيرست",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "First, we play 4-3-3.",
     "a": "أولًا بنلعب 4-3-3"
    },
    "pitch": ""
   },
   {
    "en": "then",
    "ar": "بعد كده",
    "pron": "ثِن",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Then, the front three press.",
     "a": "بعد كده التلاتة الهجوم بيضغطوا"
    },
    "pitch": ""
   },
   {
    "en": "finally",
    "ar": "أخيرًا",
    "pron": "فاينالي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Finally, we stay compact.",
     "a": "أخيرًا بنفضل قريبين"
    },
    "pitch": ""
   },
   {
    "en": "because",
    "ar": "لأن",
    "pron": "بيكوز",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "We press because they pass back.",
     "a": "بنضغط لأنهم بيمرروا لورا"
    },
    "pitch": ""
   },
   {
    "en": "strong point",
    "ar": "نقطة قوة",
    "pron": "سترونج پوينت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Our strong point is width.",
     "a": "نقطة قوتنا العرض"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "ترتيب الشرح",
   "body": "First… Then… Finally… + because للسبب.",
   "examples": [
    {
     "e": "First, we play 4-3-3. Finally, we stay compact.",
     "a": "أولًا بنلعب 4-3-3. أخيرًا بنفضل قريبين."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "First, I check the time.",
     "a": "أولًا بأشوف الوقت."
    },
    {
     "e": "Finally, I go home.",
     "a": "أخيرًا بروح البيت."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "First, we play 4-3-3. The back four stays compact. The front three press because they pass back. Finally, we keep our shape.",
     "a": "أولًا 4-3-3. الرباعي الدفاعي قريب. التلاتة الهجوم بيضغطوا لأنهم بيمرروا لورا. أخيرًا بنحافظ على الشكل."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 6 جمل تشرح تشكيل",
    "model": "First, we play 4-3-3. The back four stays compact. The midfield three covers the centre. The front three press high. We press because they pass back. Finally, our strong point is width."
   },
   {
    "type": "say",
    "prompt": "اقرأ الشرح بصوت عالي",
    "model": "First, we play 4-3-3. Finally, our strong point is width."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «explain»؟",
    "options": [
     "يشرح",
     "أولًا",
     "بعد كده",
     "أخيرًا"
    ],
    "answer": 0,
    "why": "explain = يشرح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أولًا» — أنهي كلمة إنجليزية؟",
    "options": [
     "explain",
     "first",
     "then",
     "finally"
    ],
    "answer": 1,
    "why": "أولًا = first"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "we",
     "we",
     "The",
     "The",
     "our",
     "play",
     "back",
     "four",
     "they",
     "pass",
     "keep",
     "stays",
     "front",
     "three",
     "press",
     "back.",
     "First,",
     "4-3-3.",
     "shape.",
     "because",
     "compact.",
     "Finally,"
    ],
    "answer": "First, we play 4-3-3. The back four stays compact. The front three press because they pass back. Finally, we keep our shape.",
    "ar": "أولًا 4-3-3. الرباعي الدفاعي قريب. التلاتة الهجوم بيضغطوا لأنهم بيمرروا لورا. أخيرًا بنحافظ على الشكل."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «First, we play 4-3-3. The back four stays compact. The front three press because they pass back. Finally, we keep our shape.» — إيه اللي بيطلبه؟",
    "options": [
     "بعد كده",
     "أخيرًا",
     "أولًا 4-3-3. الرباعي الدفاعي قريب. التلاتة الهجوم بيضغطوا لأنهم بيمرروا لورا. أخيرًا بنحافظ على الشكل.",
     "أولًا بأشوف الوقت."
    ],
    "answer": 2,
    "why": "الجملة معناها: أولًا 4-3-3. الرباعي الدفاعي قريب. التلاتة الهجوم بيضغطوا لأنهم بيمرروا لورا. أخيرًا بنحافظ على الشكل."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «بعد كده» — تقول إيه في الملعب؟",
    "options": [
     "explain",
     "first",
     "finally",
     "then"
    ],
    "answer": 3,
    "why": "بعد كده = then"
   }
  ],
  "quiz": [
   {
    "q": "«نقطة قوة» =؟",
    "options": [
     "strong point",
     "set piece",
     "high line"
    ],
    "answer": 0,
    "why": "strong point."
   },
   {
    "q": "because معناها؟",
    "options": [
     "لأن",
     "لكن",
     "بعد كده"
    ],
    "answer": 0,
    "why": "because = لأن."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "explain",
     "back": "يشرح"
    },
    {
     "front": "first",
     "back": "أولًا"
    },
    {
     "front": "then",
     "back": "بعد كده"
    },
    {
     "front": "finally",
     "back": "أخيرًا"
    },
    {
     "front": "because",
     "back": "لأن"
    },
    {
     "front": "strong point",
     "back": "نقطة قوة"
    }
   ],
   "prev": [
    "U3-2-L08"
   ]
  },
  "simpler": {
   "intro": "3 كلمات ربط: first, then, finally.",
   "bullets": [
    "أولًا · بعد كده · أخيرًا"
   ],
   "examples": [
    {
     "e": "First, we play 4-3-3.",
     "a": "أولًا بنلعب 4-3-3."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Our strong point is width.",
    "a": "نقطة قوتنا العرض."
   }
  ]
 },
 "U3-2-L10": {
  "id": "U3-2-L10",
  "titleEn": "Review and test",
  "goal": "تراجع كل حاجة في الوحدة وتختبر نفسك.",
  "minutes": 20,
  "explain": [
   "مراجعة: المراكز، التشكيلات، can/must/should، المبادئ، الضغط، التحولات، الطريق، الاستماع، الكتابة.",
   "اختبر نفسك: اشرح تشكيل في 6 جمل من غير ما تبص.",
   "لو عرفت، انت جاهز للوحدة الجاية."
  ],
  "words": [
   {
    "en": "review",
    "ar": "مراجعة",
    "pron": "رِڤيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Let's review the unit.",
     "a": "خلينا نراجع الوحدة"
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
     "e": "A short test.",
     "a": "اختبار قصير"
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
     "e": "I'm ready.",
     "a": "أنا جاهز"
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
     "e": "You improved a lot.",
     "a": "اتحسنت كتير"
    },
    "pitch": ""
   },
   {
    "en": "mistake",
    "ar": "غلطة",
    "pron": "ميستيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Learn from mistakes.",
     "a": "اتعلم من الغلطات"
    },
    "pitch": ""
   },
   {
    "en": "confident",
    "ar": "واثق",
    "pron": "كونفيدنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I feel confident.",
     "a": "حاسس بثقة"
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
     "e": "I'm ready.",
     "a": "أنا جاهز."
    },
    {
     "e": "I feel confident.",
     "a": "حاسس بثقة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Let's review the game plan.",
     "a": "خلينا نراجع خطة المباراة."
    },
    {
     "e": "Learn from mistakes.",
     "a": "اتعلم من الغلطات."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 مصطلحات من الوحدة",
    "model": "formation, pressing, transition, width, striker"
   },
   {
    "type": "say",
    "prompt": "اشرح تشكيل في 6 جمل",
    "model": "First, we play 4-4-2. The back four stays compact. The midfield four covers the centre. The front two press high. We press because they pass back. Finally, our strong point is width."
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
     "جاهز",
     "يتحسن"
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
     "ready",
     "improve"
    ],
    "answer": 1,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "game",
     "Let's",
     "plan.",
     "review"
    ],
    "answer": "Let's review the game plan.",
    "ar": "خلينا نراجع خطة المباراة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Let's review the game plan.» — إيه اللي بيطلبه؟",
    "options": [
     "جاهز",
     "يتحسن",
     "خلينا نراجع خطة المباراة.",
     "أنا جاهز."
    ],
    "answer": 2,
    "why": "الجملة معناها: خلينا نراجع خطة المباراة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "اللاعب محتاج «جاهز» — تقول إيه في الملعب؟",
    "options": [
     "review",
     "test",
     "improve",
     "ready"
    ],
    "answer": 3,
    "why": "جاهز = ready"
   }
  ],
  "quiz": [
   {
    "q": "transition =؟",
    "options": [
     "تحول",
     "تشكيل",
     "عرض"
    ],
    "answer": 0,
    "why": "تحول."
   },
   {
    "q": "«لازم» =؟",
    "options": [
     "must",
     "should",
     "can"
    ],
    "answer": 0,
    "why": "must."
   },
   {
    "q": "opposite =؟",
    "options": [
     "قصاد",
     "جنب",
     "بعيد"
    ],
    "answer": 0,
    "why": "قصاد."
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
     "front": "ready",
     "back": "جاهز"
    },
    {
     "front": "improve",
     "back": "يتحسن"
    },
    {
     "front": "mistake",
     "back": "غلطة"
    },
    {
     "front": "confident",
     "back": "واثق"
    }
   ],
   "prev": [
    "U3-2-L09"
   ]
  },
  "simpler": {
   "intro": "راجع 3 كلمات: formation, press, transition.",
   "bullets": [
    "تشكيل · ضغط · تحول"
   ],
   "examples": [
    {
     "e": "We press together.",
     "a": "بنضغط مع بعض."
    }
   ]
  },
  "altExamples": [
   {
    "e": "You improved a lot.",
    "a": "اتحسنت كتير."
   }
  ]
 }
});
