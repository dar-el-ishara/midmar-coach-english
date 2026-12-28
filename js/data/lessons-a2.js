/* دروس a2 — 60 درسًا مكتوبًا */
window.LESSONS = Object.assign(window.LESSONS || {}, {
 "U3-1-L01": {
  "id": "U3-1-L01",
  "titleEn": "Regular past and its three sounds",
  "goal": "تحكي عن حصة فاتت بالماضي المنتظم وتنطق -ed صح.",
  "minutes": 24,
  "explain": [
   "الماضي المنتظم: + ed: pass → passed، train → trained.",
   "النطق 3 أنواع: /t/ بعد الأصوات المهموسة (passed)، /d/ بعد الصوتية (trained)، /ɪd/ بعد t/d (wanted).",
   "دي قاعدة نطق مهمة في الماضي — لو غلطت فيها، الكلمة تبقى غريبة على ودنه."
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
     "a": "كان عايز أكتر"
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
     "اتدرب (ماضي)",
     "مرّر (ماضي)",
     "لعب (ماضي)",
     "أراد (ماضي)"
    ],
    "answer": 1,
    "why": "passed = مرّر (ماضي)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «اتدرب (ماضي)» — أنهي كلمة إنجليزية؟",
    "options": [
     "passed",
     "played",
     "trained",
     "wanted"
    ],
    "answer": 2,
    "why": "اتدرب (ماضي) = trained"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "moved.",
     "and",
     "passed",
     "He"
    ],
    "answer": "He passed and moved.",
    "ar": "مرّر واتحرك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We trained.» — إيه معناها؟",
    "options": [
     "الحصة بدأت الساعة ستة.",
     "اشتغلت طول اليوم.",
     "مشينا للمحل.",
     "اتدربنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتدربنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «لعب (ماضي)» — أنهي جملة تقولها؟",
    "options": [
     "They played well.",
     "He passed the ball.",
     "We trained on Tuesday.",
     "He wanted more."
    ],
    "answer": 0,
    "why": "لعب (ماضي) = played · They played well."
   }
  ],
  "quiz": [
   {
    "q": "نطق passed؟",
    "options": [
     "/d/",
     "/ɪd/",
     "/t/"
    ],
    "answer": 2,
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
  "titleEn": "Twelve core irregular verbs",
  "goal": "تحفظ 12 فعل شاذ أساسي في الماضي وتستخدمهم في الحكي.",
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
     "e": "He ran ten meters.",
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
     "a": "ضيّعنا الكورة"
    },
    "pitch": ""
   },
   {
    "en": "kept",
    "ar": "حافظ على",
    "pron": "كيپت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He kept the ball.",
     "a": "حافظ على الكورة"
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
     "شاف",
     "راح",
     "خد",
     "عمل"
    ],
    "answer": 1,
    "why": "went = راح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شاف» — أنهي كلمة إنجليزية؟",
    "options": [
     "went",
     "took",
     "saw",
     "made"
    ],
    "answer": 2,
    "why": "شاف = saw"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "2-1",
     "and",
     "he",
     "scored",
     "twice.",
     "We",
     "won"
    ],
    "answer": "We won 2-1 and he scored twice.",
    "ar": "كسبنا 2-1 وهو سجل مرتين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We won.» — إيه معناها؟",
    "options": [
     "خد الكورة وجرى.",
     "رحت السوق.",
     "شفت عيلتي.",
     "كسبنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: كسبنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خد» — أنهي جملة تقولها؟",
    "options": [
     "He took the ball.",
     "He went home.",
     "I saw the match.",
     "We made a plan."
    ],
    "answer": 0,
    "why": "خد = took · He took the ball."
   }
  ],
  "quiz": [
   {
    "q": "ماضي go؟",
    "options": [
     "gone",
     "went",
     "goed"
    ],
    "answer": 1,
    "why": "go → went."
   },
   {
    "q": "ماضي see؟",
    "options": [
     "seed",
     "seen",
     "saw"
    ],
    "answer": 2,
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "pos": "صفة",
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
     "كانوا",
     "كان (واحد)",
     "تعبان",
     "حر"
    ],
    "answer": 1,
    "why": "was = كان (واحد)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كانوا» — أنهي كلمة إنجليزية؟",
    "options": [
     "was",
     "tired",
     "were",
     "hot"
    ],
    "answer": 2,
    "why": "كانوا = were"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "session",
     "hard.",
     "was",
     "good",
     "The",
     "but"
    ],
    "answer": "The session was good but hard.",
    "ar": "الحصة كانت كويسة بس صعبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It was good.» — إيه معناها؟",
    "options": [
     "اللاعيبة كانوا تعبانين.",
     "كان يوم طويل.",
     "كانوا في البيت.",
     "كان كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: كان كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تعبان» — أنهي جملة تقولها؟",
    "options": [
     "They were tired.",
     "The session was good.",
     "The players were tired.",
     "It was hot."
    ],
    "answer": 0,
    "why": "تعبان = tired · They were tired."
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
     "The session is good.",
     "The session was good.",
     "The session were good."
    ],
    "answer": 1,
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
     "e": "Did you train yesterday?",
     "a": "اتدربت إمبارح؟"
    },
    "pitch": ""
   },
   {
    "en": "didn't",
    "ar": "ما…ش (نفي)",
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
    "pos": "ظرف",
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
    "pos": "ظرف",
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
     "ما…ش (نفي)",
     "هل (ماضي)",
     "إمبارح",
     "الأسبوع اللي فات"
    ],
    "answer": 1,
    "why": "did = هل (ماضي)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ما…ش (نفي)» — أنهي كلمة إنجليزية؟",
    "options": [
     "did",
     "yesterday",
     "didn't",
     "last week"
    ],
    "answer": 2,
    "why": "ما…ش (نفي) = didn't"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players",
     "arrive",
     "on",
     "Did",
     "time?",
     "the"
    ],
    "answer": "Did the players arrive on time?",
    "ar": "اللاعيبة وصلوا في الميعاد؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Did you eat?» — إيه معناها؟",
    "options": [
     "ما سجلناش في الشوط التاني.",
     "منمتش كويس.",
     "من يومين.",
     "أكلت؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: أكلت؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «إمبارح» — أنهي جملة تقولها؟",
    "options": [
     "We trained yesterday.",
     "Did you train?",
     "We didn't win.",
     "Last week we won."
    ],
    "answer": 0,
    "why": "إمبارح = yesterday · We trained yesterday."
   }
  ],
  "quiz": [
   {
    "q": "الصح:",
    "options": [
     "Did you trained?",
     "Did you training?",
     "Did you train?"
    ],
    "answer": 2,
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
     "back": "ما…ش (نفي)"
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
     "وصل",
     "بدأ",
     "اشتغل",
     "لاحظ"
    ],
    "answer": 1,
    "why": "began = بدأ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «وصل» — أنهي كلمة إنجليزية؟",
    "options": [
     "began",
     "worked",
     "arrived",
     "noticed"
    ],
    "answer": 2,
    "why": "وصل = arrived"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "worked",
     "passing",
     "it",
     "We",
     "on",
     "and",
     "improved."
    ],
    "answer": "We worked on passing and it improved.",
    "ar": "اشتغلنا على التمرير واتحسن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It ended early.» — إيه معناها؟",
    "options": [
     "لاحظت إن الفريق كان تعبان.",
     "اشتغلت متأخر.",
     "التمرير اتحسن.",
     "خلص بدري."
    ],
    "answer": 3,
    "why": "الجملة معناها: خلص بدري."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «اشتغل» — أنهي جملة تقولها؟",
    "options": [
     "We worked on passing.",
     "The session began at six.",
     "The players arrived early.",
     "I noticed a problem."
    ],
    "answer": 0,
    "why": "اشتغل = worked · We worked on passing."
   }
  ],
  "quiz": [
   {
    "q": "أول جملة في الحكي؟",
    "options": [
     "الملاحظة",
     "بداية الحصة",
     "النهاية"
    ],
    "answer": 1,
    "why": "ابدأ بالبداية."
   },
   {
    "q": "«الحصة بدأت الساعة ستة» =؟",
    "options": [
     "The session begin at six.",
     "The session begins at six.",
     "The session began at six."
    ],
    "answer": 2,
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
     "a": "الحصة بدأت الساعة ستة."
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
    "ar": "عدّل النتيجة",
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
     "سجل",
     "بدأ",
     "استقبل هدف",
     "عدّل النتيجة"
    ],
    "answer": 1,
    "why": "started = بدأ"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «سجل» — أنهي كلمة إنجليزية؟",
    "options": [
     "started",
     "conceded",
     "scored",
     "equalised"
    ],
    "answer": 2,
    "why": "سجل = scored"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "equalised",
     "We",
     "late.",
     "conceded",
     "early"
    ],
    "answer": "We conceded early and equalised late.",
    "ar": "استقبلنا بدري وتعادلنا متأخر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He missed a chance.» — إيه معناها؟",
    "options": [
     "سيطرنا لكن أهدرنا فرص.",
     "فاتني الأتوبيس.",
     "غيّرنا الخطة.",
     "أهدر فرصة."
    ],
    "answer": 3,
    "why": "الجملة معناها: أهدر فرصة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «استقبل هدف» — أنهي جملة تقولها؟",
    "options": [
     "We conceded early.",
     "We started well.",
     "They scored first.",
     "We equalised in the second half."
    ],
    "answer": 0,
    "why": "استقبل هدف = conceded · We conceded early."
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
     "We dominating possession.",
     "We dominated possession.",
     "We dominate possession."
    ],
    "answer": 1,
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
     "back": "عدّل النتيجة"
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
     "a": "نمت الساعة حداشر"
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
     "قابلت",
     "صحيت",
     "أكلت",
     "شربت"
    ],
    "answer": 1,
    "why": "woke up = صحيت"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «قابلت» — أنهي كلمة إنجليزية؟",
    "options": [
     "woke up",
     "ate",
     "met",
     "drank"
    ],
    "answer": 2,
    "why": "قابلت = met"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "player",
     "I",
     "yesterday.",
     "met",
     "the",
     "new"
    ],
    "answer": "I met the new player yesterday.",
    "ar": "قابلت اللاعب الجديد إمبارح."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I woke up at six.» — إيه معناها؟",
    "options": [
     "شربت مية بعد التدريب.",
     "صحيت متأخر.",
     "اشتريت عيش.",
     "صحيت ستة."
    ],
    "answer": 3,
    "why": "الجملة معناها: صحيت ستة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أكلت» — أنهي جملة تقولها؟",
    "options": [
     "I ate at eight.",
     "I woke up at six.",
     "I met the players.",
     "I drank water."
    ],
    "answer": 0,
    "why": "أكلت = ate · I ate at eight."
   }
  ],
  "quiz": [
   {
    "q": "ماضي eat؟",
    "options": [
     "eated",
     "eaten",
     "ate"
    ],
    "answer": 2,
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
    "a": "نمت الساعة حداشر."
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
    "ar": "يحكي / يوصف",
    "pron": "ريكَونت",
    "pos": "فعل",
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
    "pos": "فعل",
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
    "pos": "أداة ربط",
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
    "pos": "أداة ربط",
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
     "مشكلة",
     "يحكي / يوصف",
     "حل",
     "اتحسن"
    ],
    "answer": 1,
    "why": "recount = يحكي / يوصف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مشكلة» — أنهي كلمة إنجليزية؟",
    "options": [
     "recount",
     "solution",
     "problem",
     "improved"
    ],
    "answer": 2,
    "why": "مشكلة = problem"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players",
     "were",
     "tired,",
     "so",
     "I",
     "changed",
     "the",
     "drill.",
     "The"
    ],
    "answer": "The players were tired, so I changed the drill.",
    "ar": "اللاعيبة كانوا تعبانين، عشان كده غيّرت التمرين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It improved.» — إيه معناها؟",
    "options": [
     "اتحسن بعد كده.",
     "مشكلة واحدة، حل واحد.",
     "الحل كان بسيط.",
     "اتحسن."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «حل» — أنهي جملة تقولها؟",
    "options": [
     "The solution was simple.",
     "Recount the session.",
     "One problem today.",
     "It improved after that."
    ],
    "answer": 0,
    "why": "حل = solution · The solution was simple."
   }
  ],
  "quiz": [
   {
    "q": "so معناها؟",
    "options": [
     "لكن",
     "عشان كده",
     "لأن"
    ],
    "answer": 1,
    "why": "so = عشان كده (نتيجة)."
   },
   {
    "q": "because معناها؟",
    "options": [
     "عشان كده",
     "بعد",
     "لأن"
    ],
    "answer": 2,
    "why": "because = السبب."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "recount",
     "back": "يحكي / يوصف"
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
     "e": "The solution: more repetitions.",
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
     "هدف",
     "الحضور",
     "مشكلة",
     "حل"
    ],
    "answer": 1,
    "why": "attendance = الحضور"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هدف» — أنهي كلمة إنجليزية؟",
    "options": [
     "attendance",
     "problem",
     "aim",
     "solution"
    ],
    "answer": 2,
    "why": "هدف = aim"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "was",
     "pressure.",
     "The",
     "passing",
     "aim",
     "under"
    ],
    "answer": "The aim was passing under pressure.",
    "ar": "الهدف كان التمرير تحت الضغط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Attendance was good.» — إيه معناها؟",
    "options": [
     "الحصة الجاية هنشتغل على التسديد.",
     "الأسبوع الجاي، نفس الوقت.",
     "الهدف كان التمرير.",
     "الحضور كان كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: الحضور كان كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مشكلة» — أنهي جملة تقولها؟",
    "options": [
     "One problem: first touch.",
     "Attendance was good.",
     "The aim was passing.",
     "The solution: more repetitions."
    ],
    "answer": 0,
    "why": "مشكلة = problem · One problem: first touch."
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
     "الحل",
     "الحضور",
     "الهدف"
    ],
    "answer": 1,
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
    "a": "الحصة الجاية هنشتغل على التسديد."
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
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Yesterday was long.",
     "a": "إمبارح كان طويل"
    },
    "pitch": ""
   },
   {
    "en": "last week",
    "ar": "الأسبوع اللي فات",
    "pron": "لاست ويك",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Last week was busy.",
     "a": "الأسبوع اللي فات كان مشغول"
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
     "e": "Write the report.",
     "a": "اكتب التقرير"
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
     "e": "The result was good.",
     "a": "النتيجة كانت كويسة"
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
     "e": "We have a match on Friday.",
     "a": "عندنا مباراة يوم الجمعة"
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
     "e": "The session was hard.",
     "a": "الحصة كانت صعبة"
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
     "الأسبوع اللي فات",
     "إمبارح",
     "تقرير",
     "نتيجة"
    ],
    "answer": 1,
    "why": "yesterday = إمبارح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الأسبوع اللي فات» — أنهي كلمة إنجليزية؟",
    "options": [
     "yesterday",
     "report",
     "last week",
     "result"
    ],
    "answer": 2,
    "why": "الأسبوع اللي فات = last week"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "improved.",
     "the",
     "trained",
     "passing",
     "and",
     "We"
    ],
    "answer": "We trained and the passing improved.",
    "ar": "اتدربنا والتمرير اتحسن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We won.» — إيه معناها؟",
    "options": [
     "استقبلنا بدري وخسرنا.",
     "إمبارح كان طويل.",
     "الأسبوع اللي فات كان مشغول.",
     "كسبنا."
    ],
    "answer": 3,
    "why": "الجملة معناها: كسبنا."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تقرير» — أنهي جملة تقولها؟",
    "options": [
     "Write the report.",
     "Yesterday was long.",
     "Last week was busy.",
     "The result was good."
    ],
    "answer": 0,
    "why": "تقرير = report · Write the report."
   }
  ],
  "quiz": [
   {
    "q": "الصح:",
    "options": [
     "Did you trained yesterday?",
     "Did you training yesterday?",
     "Did you train yesterday?"
    ],
    "answer": 2,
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
   "المراكز: goalkeeper, right-back, center-back, left-back, defensive midfielder, central midfielder, attacking midfielder, right winger, left winger, striker.",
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
    "en": "center-back",
    "ar": "قلب دفاع",
    "pron": "سنتر باك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two center-backs.",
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
    "en": "right winger",
    "ar": "جناح أيمن",
    "pron": "رايت وينجر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The right winger goes wide.",
     "a": "الجناح الأيمن بيخرج للجنب"
    },
    "pitch": ""
   },
   {
    "en": "left winger",
    "ar": "جناح أيسر",
    "pron": "ليفت وينجر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The left winger cuts inside.",
     "a": "الجناح الأيسر بيدخل للوسط"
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
    "model": "goalkeeper, right-back, center-back, midfielder, winger, striker"
   },
   {
    "type": "say",
    "prompt": "اشرح مركزين ودورهم",
    "model": "The defensive midfielder covers the center. The striker finishes the attacks."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «goalkeeper»؟",
    "options": [
     "ظهير أيمن",
     "حارس مرمى",
     "قلب دفاع",
     "ظهير أيسر"
    ],
    "answer": 1,
    "why": "goalkeeper = حارس مرمى"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ظهير أيمن» — أنهي كلمة إنجليزية؟",
    "options": [
     "goalkeeper",
     "center-back",
     "right-back",
     "left-back"
    ],
    "answer": 2,
    "why": "ظهير أيمن = right-back"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "right-back",
     "winger.",
     "overlaps",
     "The",
     "the"
    ],
    "answer": "The right-back overlaps the winger.",
    "ar": "الظهير الأيمن بيطلع ورا الجناح."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He is a striker.» — إيه معناها؟",
    "options": [
     "المهاجم بيفضل في النص.",
     "بيلعب مهاجم.",
     "مركزي الوسط.",
     "هو مهاجم."
    ],
    "answer": 3,
    "why": "الجملة معناها: هو مهاجم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «قلب دفاع» — أنهي جملة تقولها؟",
    "options": [
     "Two center-backs.",
     "The goalkeeper is ready.",
     "The right-back overlaps.",
     "The left-back is fast."
    ],
    "answer": 0,
    "why": "قلب دفاع = center-back · Two center-backs."
   }
  ],
  "quiz": [
   {
    "q": "striker معناها؟",
    "options": [
     "جناح",
     "مهاجم",
     "مدافع"
    ],
    "answer": 1,
    "why": "striker = مهاجم."
   },
   {
    "q": "«وسط مدافع» =؟",
    "options": [
     "attacking midfielder",
     "center-back",
     "defensive midfielder"
    ],
    "answer": 2,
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
     "front": "center-back",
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
     "front": "right winger",
     "back": "جناح أيمن"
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
    "pos": "أمر",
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
     "a": "التلاتة الهجومية بيضغطوا عالي."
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
     "شكل",
     "تشكيل",
     "خط",
     "الرباعي الدفاعي"
    ],
    "answer": 1,
    "why": "formation = تشكيل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شكل» — أنهي كلمة إنجليزية؟",
    "options": [
     "formation",
     "line",
     "shape",
     "back four"
    ],
    "answer": 2,
    "why": "شكل = shape"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "four-four-two",
     "and",
     "stay",
     "compact.",
     "Play"
    ],
    "answer": "Play four-four-two and stay compact.",
    "ar": "العبوا 4-4-2 وخليكوا قريبين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Switch to plan B.» — إيه معناها؟",
    "options": [
     "التلاتة الهجومية بيضغطوا عالي.",
     "حافظ على شكلك.",
     "غيّر لـ4-3-3.",
     "غيّر لخطة ب."
    ],
    "answer": 3,
    "why": "الجملة معناها: غيّر لخطة ب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خط» — أنهي جملة تقولها؟",
    "options": [
     "The back line is high.",
     "We play 4-4-2.",
     "Keep your shape.",
     "The back four is compact."
    ],
    "answer": 0,
    "why": "خط = line · The back line is high."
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
     "سريع",
     "قريب/متلاصق",
     "واسع"
    ],
    "answer": 1,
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
    "pos": "صفة",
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
     "a": "تقدروا تطلعوا بالكورة من الخلف."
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
     "لازم",
     "يقدر",
     "يفضل",
     "مضطر"
    ],
    "answer": 1,
    "why": "can = يقدر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «لازم» — أنهي كلمة إنجليزية؟",
    "options": [
     "can",
     "should",
     "must",
     "have to"
    ],
    "answer": 2,
    "why": "لازم = must"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "line.",
     "the",
     "hold",
     "must",
     "You"
    ],
    "answer": "You must hold the line.",
    "ar": "لازم تحافظوا على الخط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «You should rest.» — إيه معناها؟",
    "options": [
     "تقدروا تطلعوا بالكورة من الخلف.",
     "لازم تكون في الميعاد.",
     "تقدر تمرر من أول لمسة.",
     "يفضل ترتاح."
    ],
    "answer": 3,
    "why": "الجملة معناها: يفضل ترتاح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يفضل» — أنهي جملة تقولها؟",
    "options": [
     "You should scan early.",
     "You can pass first time.",
     "You must stay compact.",
     "We have to win."
    ],
    "answer": 0,
    "why": "يفضل = should · You should scan early."
   }
  ],
  "quiz": [
   {
    "q": "«لازم» =؟",
    "options": [
     "can",
     "should",
     "must"
    ],
    "answer": 2,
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
     "عمق",
     "عرض",
     "اختراق",
     "حركة"
    ],
    "answer": 1,
    "why": "width = عرض"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عمق» — أنهي كلمة إنجليزية؟",
    "options": [
     "width",
     "penetration",
     "depth",
     "mobility"
    ],
    "answer": 2,
    "why": "عمق = depth"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "width",
     "Create",
     "depth.",
     "with",
     "play"
    ],
    "answer": "Create width and play with depth.",
    "ar": "اعملوا عرض والعبوا بعمق."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Create width.» — إيه معناها؟",
    "options": [
     "ساندوا اللي معاه الكورة.",
     "استخدم المساحة.",
     "ساندوا بعض.",
     "اعمل عرض."
    ],
    "answer": 3,
    "why": "الجملة معناها: اعمل عرض."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «اختراق» — أنهي جملة تقولها؟",
    "options": [
     "Penetration through the middle.",
     "Create width on the right.",
     "Play with depth.",
     "Mobility off the ball."
    ],
    "answer": 0,
    "why": "اختراق = penetration · Penetration through the middle."
   }
  ],
  "quiz": [
   {
    "q": "width معناها؟",
    "options": [
     "اختراق",
     "عرض",
     "عمق"
    ],
    "answer": 1,
    "why": "width = عرض."
   },
   {
    "q": "«ساند اللاعب» =؟",
    "options": [
     "Penetrate the player.",
     "Overload the player.",
     "Support the player."
    ],
    "answer": 2,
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
   "أوامر: Press together! Cover the center! Don't dive in!"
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
     "e": "Cover the center.",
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "pos": "اسم",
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
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Counter-press immediately.",
     "a": "اضغط فورًا بعد الفقد"
    },
    "pitch": ""
   },
   {
    "en": "delay",
    "ar": "يؤخّر",
    "pron": "ديلاي",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Delay the attack.",
     "a": "أخّر الهجمة"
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
     "e": "Press together and cover the center.",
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
    "model": "Press together. Cover the center. Counter-press immediately."
   },
   {
    "type": "say",
    "prompt": "اشرح خطة الضغط",
    "model": "When they pass back, press together. Cover the center and stay compact."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «press»؟",
    "options": [
     "يغطي",
     "يضغط",
     "توازن",
     "مُحفّز الضغط"
    ],
    "answer": 1,
    "why": "press = يضغط"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يغطي» — أنهي كلمة إنجليزية؟",
    "options": [
     "press",
     "balance",
     "cover",
     "press trigger"
    ],
    "answer": 2,
    "why": "يغطي = cover"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "together",
     "center.",
     "Press",
     "the",
     "cover",
     "and"
    ],
    "answer": "Press together and cover the center.",
    "ar": "اضغطوا مع بعض وغطوا الوسط."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Stay compact.» — إيه معناها؟",
    "options": [
     "اضغطوا فورًا بعد فقد الكورة.",
     "اشتغلوا مع بعض.",
     "حافظ على توازنك.",
     "خليكوا قريبين."
    ],
    "answer": 3,
    "why": "الجملة معناها: خليكوا قريبين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «توازن» — أنهي جملة تقولها؟",
    "options": [
     "Keep the balance.",
     "Press together!",
     "Cover the center.",
     "The press trigger is a bad touch."
    ],
    "answer": 0,
    "why": "توازن = balance · Keep the balance."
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
     "Delay the center.",
     "Cover the center.",
     "Press the center."
    ],
    "answer": 1,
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
     "back": "يؤخّر"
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
    "en": "rest defense",
    "ar": "الدفاع الاحتياطي",
    "pron": "ريست ديفنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Keep two players for rest defense.",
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
    "ar": "يسترجع الحيازة",
    "pron": "ريجين",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Regain possession high.",
     "a": "استرجع الحيازة في ملعبهم"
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
     "e": "Stay organized.",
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
     "e": "Keep two players for rest defense.",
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
     "هجمة مرتدة",
     "تحول",
     "يستعيد",
     "يعيد التدوير"
    ],
    "answer": 1,
    "why": "transition = تحول"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هجمة مرتدة» — أنهي كلمة إنجليزية؟",
    "options": [
     "transition",
     "recover",
     "counter-attack",
     "recycle"
    ],
    "answer": 2,
    "why": "هجمة مرتدة = counter-attack"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "press",
     "the",
     "On",
     "ball.",
     "transition,"
    ],
    "answer": "On transition, press the ball.",
    "ar": "في التحول اضغطوا على الكورة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Stay organized.» — إيه معناها؟",
    "options": [
     "سيبوا لاعبين للدفاع الاحتياطي.",
     "استعيد بسرعة.",
     "استرجع الحيازة في ملعبهم.",
     "خليك منظم."
    ],
    "answer": 3,
    "why": "الجملة معناها: خليك منظم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يستعيد» — أنهي جملة تقولها؟",
    "options": [
     "Recover the ball fast.",
     "On transition, we press.",
     "A quick counter-attack.",
     "Recycle the ball."
    ],
    "answer": 0,
    "why": "يستعيد = recover · Recover the ball fast."
   }
  ],
  "quiz": [
   {
    "q": "transition معناها؟",
    "options": [
     "تسلل",
     "تسديدة",
     "تحول",
     "تمريرة"
    ],
    "answer": 2,
    "why": "transition = تحول."
   },
   {
    "q": "«هجمة مرتدة» =؟",
    "options": [
     "counter-attack",
     "rest defense",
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
     "front": "rest defense",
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
     "back": "يسترجع الحيازة"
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
    "a": "استرجع الحيازة في ملعبهم."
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
     "e": "Go straight for 200 meters.",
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
    "ar": "ركن / ركنية",
    "pron": "كورنَر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "At the corner.",
     "a": "عند الركن"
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
    "model": "Go straight for 200 meters. Turn right at the lights. The stadium is next to the bank."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «excuse me»؟",
    "options": [
     "امشي على طول",
     "لو سمحت",
     "خد شمال",
     "قصاد"
    ],
    "answer": 1,
    "why": "excuse me = لو سمحت"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «امشي على طول» — أنهي كلمة إنجليزية؟",
    "options": [
     "excuse me",
     "turn left",
     "go straight",
     "opposite"
    ],
    "answer": 2,
    "why": "امشي على طول = go straight"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "next",
     "The",
     "to",
     "changing",
     "the",
     "room",
     "pitch."
    ],
    "answer": "The changing room is next to the pitch.",
    "ar": "غرفة الملابس جنب الملعب."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «It's not far.» — إيه معناها؟",
    "options": [
     "خد شمال للملعب التدريبي.",
     "أوصل للاستاد إزاي؟",
     "بعيد من هنا؟",
     "مش بعيد."
    ],
    "answer": 3,
    "why": "الجملة معناها: مش بعيد."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خد شمال» — أنهي جملة تقولها؟",
    "options": [
     "Turn left at the lights.",
     "Excuse me, where is the station?",
     "Go straight for 200 meters.",
     "It's opposite the stadium."
    ],
    "answer": 0,
    "why": "خد شمال = turn left · Turn left at the lights."
   }
  ],
  "quiz": [
   {
    "q": "«قصاد» =؟",
    "options": [
     "behind",
     "opposite",
     "next to"
    ],
    "answer": 1,
    "why": "opposite = قصاد."
   },
   {
    "q": "Turn left معناها؟",
    "options": [
     "خد يمين",
     "امشي على طول",
     "خد شمال"
    ],
    "answer": 2,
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
     "back": "ركن / ركنية"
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
    "pos": "فعل",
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
     "خط دفاع عالي",
     "خطة المباراة",
     "ينزل لورا",
     "ناحية"
    ],
    "answer": 1,
    "why": "game plan = خطة المباراة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خط دفاع عالي» — أنهي كلمة إنجليزية؟",
    "options": [
     "game plan",
     "drop",
     "high line",
     "side"
    ],
    "answer": 2,
    "why": "خط دفاع عالي = high line"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "simple.",
     "Good",
     "touch,",
     "it",
     "first",
     "keep"
    ],
    "answer": "Good first touch, keep it simple.",
    "ar": "أول لمسة كويسة، خليها بسيطة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «What's the plan?» — إيه معناها؟",
    "options": [
     "بنضغط على ناحيتهم الشمال ونكسب الكورة التانية.",
     "خليها بسيطة.",
     "بنشتغل على الكرات الثابتة.",
     "إيه الخطة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: إيه الخطة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ينزل لورا» — أنهي جملة تقولها؟",
    "options": [
     "The block drops.",
     "Here is the game plan.",
     "We play a high line.",
     "Press their left side."
    ],
    "answer": 0,
    "why": "ينزل لورا = drop · The block drops."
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
     "first touch",
     "second ball",
     "set piece"
    ],
    "answer": 1,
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
    "pos": "فعل",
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
    "pos": "ظرف",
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
     "a": "بعد كده التلاتة الهجومية بيضغطوا"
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
    "pos": "أداة ربط",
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
    "model": "First, we play 4-3-3. The back four stays compact. The midfield three covers the center. The front three press high. We press because they pass back. Finally, our strong point is width."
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
     "أولًا",
     "يشرح",
     "بعد كده",
     "أخيرًا"
    ],
    "answer": 1,
    "why": "explain = يشرح"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أولًا» — أنهي كلمة إنجليزية؟",
    "options": [
     "explain",
     "then",
     "first",
     "finally"
    ],
    "answer": 2,
    "why": "أولًا = first"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "check",
     "I",
     "First,",
     "time.",
     "the"
    ],
    "answer": "First, I check the time.",
    "ar": "أولًا بأشوف الوقت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Our strong point is width.» — إيه معناها؟",
    "options": [
     "أولًا 4-3-3. الرباعي الدفاعي قريب. التلاتة الهجوم بيضغطوا لأنهم بيمرروا لورا. أخيرًا بنحافظ على الشكل.",
     "أخيرًا بروح البيت.",
     "أولًا بنلعب 4-3-3.",
     "نقطة قوتنا العرض."
    ],
    "answer": 3,
    "why": "الجملة معناها: نقطة قوتنا العرض."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بعد كده» — أنهي جملة تقولها؟",
    "options": [
     "Then, the front three press.",
     "Let me explain the shape.",
     "First, we play 4-3-3.",
     "Finally, we stay compact."
    ],
    "answer": 0,
    "why": "بعد كده = then · Then, the front three press."
   }
  ],
  "quiz": [
   {
    "q": "«نقطة قوة» =؟",
    "options": [
     "set piece",
     "high line",
     "strong point"
    ],
    "answer": 2,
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
    "pos": "صفة",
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
    "pos": "صفة",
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
    "model": "First, we play 4-4-2. The back four stays compact. The midfield four covers the center. The front two press high. We press because they pass back. Finally, our strong point is width."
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
     "جاهز",
     "يتحسن"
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
     "ready",
     "test",
     "improve"
    ],
    "answer": 2,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "review",
     "the",
     "game",
     "plan.",
     "Let's"
    ],
    "answer": "Let's review the game plan.",
    "ar": "خلينا نراجع خطة المباراة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I'm ready.» — إيه معناها؟",
    "options": [
     "اتعلم من الغلطات.",
     "حاسس بثقة.",
     "اتحسنت كتير.",
     "أنا جاهز."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا جاهز."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «جاهز» — أنهي جملة تقولها؟",
    "options": [
     "I'm ready.",
     "Let's review the unit.",
     "A short test.",
     "You improved a lot."
    ],
    "answer": 0,
    "why": "جاهز = ready · I'm ready."
   }
  ],
  "quiz": [
   {
    "q": "transition =؟",
    "options": [
     "عرض",
     "تحول",
     "تشكيل"
    ],
    "answer": 1,
    "why": "تحول."
   },
   {
    "q": "«لازم» =؟",
    "options": [
     "should",
     "can",
     "must"
    ],
    "answer": 2,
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
 },
 "U3-3-L01": {
  "id": "U3-3-L01",
  "titleEn": "Writing session objectives",
  "goal": "تكتب هدف الحصة بجملة إنجليزي واضحة.",
  "minutes": 24,
  "explain": [
   "الصيغة: By the end of the session, players will be able to…",
   "مثال: By the end of the session, players will be able to press in pairs.",
   "هدف واحد واضح أفضل من عشرة."
  ],
  "words": [
   {
    "en": "objective",
    "ar": "هدف",
    "pron": "أوبجيكتيف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One clear objective.",
     "a": "هدف واحد واضح"
    },
    "pitch": ""
   },
   {
    "en": "by the end of",
    "ar": "بنهاية",
    "pron": "باي ذي إند أوف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "By the end of the session…",
     "a": "بنهاية الحصة…"
    },
    "pitch": ""
   },
   {
    "en": "be able to",
    "ar": "يقدر",
    "pron": "بي إيبل تو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Players will be able to pass.",
     "a": "اللاعيبة هيقدروا يمرروا"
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
     "e": "A 60-minute session.",
     "a": "حصة 60 دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "focus on",
    "ar": "يركز على",
    "pron": "فوكَس أون",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We focus on pressing.",
     "a": "بنركز على الضغط"
    },
    "pitch": ""
   },
   {
    "en": "outcome",
    "ar": "نتيجة",
    "pron": "أوتكَم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The outcome is clear.",
     "a": "النتيجة واضحة"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "صيغة الهدف",
   "body": "By the end of the session, players will be able to + فعل.",
   "examples": [
    {
     "e": "By the end of the session, players will be able to press in pairs.",
     "a": "بنهاية الحصة اللاعيبة هيقدروا يضغطوا في أزواج."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "By the end of the day, I finish the report.",
     "a": "بنهاية اليوم بخلص التقرير."
    },
    {
     "e": "I focus on one thing.",
     "a": "بركز على حاجة واحدة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The objective is to keep the ball.",
     "a": "الهدف هو الاحتفاظ بالكورة."
    },
    {
     "e": "We focus on the first touch.",
     "a": "بنركز على أول لمسة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب هدف حصة واحدة",
    "model": "By the end of the session, players will be able to pass with the first touch."
   },
   {
    "type": "say",
    "prompt": "قول الهدف بصوت عالي",
    "model": "By the end of the session, players will be able to press in pairs."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «objective»؟",
    "options": [
     "بنهاية",
     "هدف",
     "يقدر",
     "حصة"
    ],
    "answer": 1,
    "why": "objective = هدف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بنهاية» — أنهي كلمة إنجليزية؟",
    "options": [
     "objective",
     "be able to",
     "by the end of",
     "session"
    ],
    "answer": 2,
    "why": "بنهاية = by the end of"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "is",
     "objective",
     "The",
     "ball.",
     "the",
     "keep",
     "to"
    ],
    "answer": "The objective is to keep the ball.",
    "ar": "الهدف هو الاحتفاظ بالكورة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «One clear objective.» — إيه معناها؟",
    "options": [
     "بنركز على أول لمسة.",
     "بنهاية اليوم بخلص التقرير.",
     "بركز على حاجة واحدة.",
     "هدف واحد واضح."
    ],
    "answer": 3,
    "why": "الجملة معناها: هدف واحد واضح."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يقدر» — أنهي جملة تقولها؟",
    "options": [
     "Players will be able to pass.",
     "One clear objective.",
     "By the end of the session…",
     "A 60-minute session."
    ],
    "answer": 0,
    "why": "يقدر = be able to · Players will be able to pass."
   }
  ],
  "quiz": [
   {
    "q": "objective معناها؟",
    "options": [
     "ملعب",
     "هدف",
     "تمرين"
    ],
    "answer": 1,
    "why": "objective = هدف."
   },
   {
    "q": "«بنهاية الحصة» =؟",
    "options": [
     "At the start of the session",
     "After the session",
     "By the end of the session"
    ],
    "answer": 2,
    "why": "By the end of the session."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "objective",
     "back": "هدف"
    },
    {
     "front": "by the end of",
     "back": "بنهاية"
    },
    {
     "front": "be able to",
     "back": "يقدر"
    },
    {
     "front": "session",
     "back": "حصة"
    },
    {
     "front": "focus on",
     "back": "يركز على"
    },
    {
     "front": "outcome",
     "back": "نتيجة"
    }
   ],
   "prev": [
    "U3-2-L10"
   ]
  },
  "simpler": {
   "intro": "هدفك: By the end of the session…",
   "bullets": [
    "بنهاية الحصة…"
   ],
   "examples": [
    {
     "e": "By the end of the session, players can pass.",
     "a": "بنهاية الحصة اللاعيبة بتعرف تمرر."
    }
   ]
  },
  "altExamples": [
   {
    "e": "One clear objective.",
    "a": "هدف واحد واضح."
   }
  ]
 },
 "U3-3-L02": {
  "id": "U3-3-L02",
  "titleEn": "Structuring a 60-minute session",
  "goal": "تقسم حصة 60 دقيقة لأجزاء بأسمائها الإنجليزي.",
  "minutes": 26,
  "explain": [
   "التقسيم: warm-up (10) · technical (15) · tactical (15) · game (15) · cool-down (5).",
   "الجمل: Start with a warm-up. Finish with a cool-down.",
   "كل جزء له هدف صغير."
  ],
  "words": [
   {
    "en": "warm-up",
    "ar": "إحماء",
    "pron": "وورم أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten-minute warm-up.",
     "a": "إحماء عشر دقايق"
    },
    "pitch": ""
   },
   {
    "en": "technical",
    "ar": "فني",
    "pron": "تكنيكال",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Technical part: passing.",
     "a": "الجزء الفني: التمرير"
    },
    "pitch": ""
   },
   {
    "en": "tactical",
    "ar": "تكتيكي",
    "pron": "تكتيكال",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Tactical part: pressing.",
     "a": "الجزء التكتيكي: الضغط"
    },
    "pitch": ""
   },
   {
    "en": "cool-down",
    "ar": "تبريد",
    "pron": "كول داون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Finish with a cool-down.",
     "a": "اختم بتبريد"
    },
    "pitch": ""
   },
   {
    "en": "block",
    "ar": "جزء",
    "pron": "بلوك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The last block is a game.",
     "a": "آخر جزء لعبة"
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
     "e": "Fifteen minutes.",
     "a": "خمستاشر دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "start with",
    "ar": "ابدأ بـ",
    "pron": "ستارت ويث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Start with a warm-up.",
     "a": "ابدأ بتسخين"
    },
    "pitch": ""
   },
   {
    "en": "finish with",
    "ar": "اختم بـ",
    "pron": "فينش ويث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Finish with a cool-down.",
     "a": "اختم بتبريد"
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
     "e": "Start with a warm-up.",
     "a": "ابدأ بتسخين."
    },
    {
     "e": "Finish with a cool-down.",
     "a": "اختم بتبريد."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Technical for fifteen minutes, then tactical.",
     "a": "فني خمستاشر دقيقة، بعدين تكتيكي."
    },
    {
     "e": "The last block is a game.",
     "a": "آخر جزء لعبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقسيم حصة 60 دقيقة",
    "model": "Warm-up 10 minutes. Technical 15 minutes. Tactical 15 minutes. Game 15 minutes. Cool-down 5 minutes."
   },
   {
    "type": "say",
    "prompt": "اشرح التقسيم",
    "model": "We start with a ten-minute warm-up. Then technical work, tactical work and a game. We finish with a cool-down."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «warm-up»؟",
    "options": [
     "فني",
     "إحماء",
     "تكتيكي",
     "تبريد"
    ],
    "answer": 1,
    "why": "warm-up = إحماء"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «فني» — أنهي كلمة إنجليزية؟",
    "options": [
     "warm-up",
     "tactical",
     "technical",
     "cool-down"
    ],
    "answer": 2,
    "why": "فني = technical"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "tactical.",
     "minutes,",
     "for",
     "then",
     "fifteen",
     "Technical"
    ],
    "answer": "Technical for fifteen minutes, then tactical.",
    "ar": "فني خمستاشر دقيقة، بعدين تكتيكي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Start with a warm-up.» — إيه معناها؟",
    "options": [
     "آخر جزء لعبة.",
     "اختم بتبريد.",
     "تسخين عشر دقايق.",
     "ابدأ بتسخين."
    ],
    "answer": 3,
    "why": "الجملة معناها: ابدأ بتسخين."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تكتيكي» — أنهي جملة تقولها؟",
    "options": [
     "Tactical part: pressing.",
     "Ten-minute warm-up.",
     "Technical part: passing.",
     "Finish with a cool-down."
    ],
    "answer": 0,
    "why": "تكتيكي = tactical · Tactical part: pressing."
   }
  ],
  "quiz": [
   {
    "q": "warm-up معناها؟",
    "options": [
     "تسخين",
     "تبريد",
     "تمرين"
    ],
    "answer": 0,
    "why": "warm-up = تسخين."
   },
   {
    "q": "«اختم بتبريد» =؟",
    "options": [
     "Finish with a game.",
     "Finish with a cool-down.",
     "Start with a cool-down."
    ],
    "answer": 1,
    "why": "finish with a cool-down."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "warm-up",
     "back": "إحماء"
    },
    {
     "front": "technical",
     "back": "فني"
    },
    {
     "front": "tactical",
     "back": "تكتيكي"
    },
    {
     "front": "cool-down",
     "back": "تبريد"
    },
    {
     "front": "block",
     "back": "جزء"
    },
    {
     "front": "minutes",
     "back": "دقايق"
    },
    {
     "front": "start with",
     "back": "ابدأ بـ"
    },
    {
     "front": "finish with",
     "back": "اختم بـ"
    }
   ],
   "prev": [
    "U3-3-L01"
   ]
  },
  "simpler": {
   "intro": "3 أجزاء: warm-up, practice, game.",
   "bullets": [
    "تسخين · تمرين · لعبة"
   ],
   "examples": [
    {
     "e": "Start with a warm-up.",
     "a": "ابدأ بتسخين."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Ten-minute warm-up.",
    "a": "تسخين عشر دقايق."
   }
  ]
 },
 "U3-3-L03": {
  "id": "U3-3-L03",
  "titleEn": "Progression from drill to game",
  "goal": "تشرح التدرج من تمرين مغلق للعبة كاملة.",
  "minutes": 24,
  "explain": [
   "التدرج: unopposed → passive → semi-opposed → game.",
   "الجمل: Start unopposed, then add a defender. Finish with a game.",
   "التدرج الصح بيخلي اللاعب يتعلم من غير ما يتوه."
  ],
  "words": [
   {
    "en": "drill",
    "ar": "تمرين",
    "pron": "دريل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A simple drill.",
     "a": "تمرين بسيط"
    },
    "pitch": ""
   },
   {
    "en": "progression",
    "ar": "تدرج",
    "pron": "پروجريشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The progression is clear.",
     "a": "التدرج واضح"
    },
    "pitch": ""
   },
   {
    "en": "unopposed",
    "ar": "بدون مقاومة",
    "pron": "أنوپوزد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Start unopposed.",
     "a": "ابدأ بدون مقاومة"
    },
    "pitch": ""
   },
   {
    "en": "passive",
    "ar": "مقاومة سلبية",
    "pron": "پاسيڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Then passive defending.",
     "a": "بعدين دفاع سلبي"
    },
    "pitch": ""
   },
   {
    "en": "semi-opposed",
    "ar": "نصف مقاومة",
    "pron": "سيمي أوبوزد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Semi-opposed practice.",
     "a": "تمرين نصف مقاومة"
    },
    "pitch": ""
   },
   {
    "en": "add a defender",
    "ar": "ضيف مدافع",
    "pron": "آد أ ديفندَر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Add a defender.",
     "a": "ضيف مدافع"
    },
    "pitch": ""
   },
   {
    "en": "game-related",
    "ar": "مرتبط باللعبة",
    "pron": "جيم ريليتد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A game-related practice.",
     "a": "تمرين مرتبط باللعبة"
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
     "e": "Start easy, then harder.",
     "a": "ابدأ سهل، بعدين أصعب."
    },
    {
     "e": "Step by step.",
     "a": "خطوة بخطوة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Start unopposed, then semi-opposed, then a game.",
     "a": "ابدأ بدون مقاومة، بعدين نصف مقاومة، بعدين لعبة."
    },
    {
     "e": "Add a defender after five minutes.",
     "a": "ضيف مدافع بعد 5 دقايق."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 خطوات تدرج",
    "model": "Start unopposed. Then passive defending. Finish with a game."
   },
   {
    "type": "say",
    "prompt": "اشرح التدرج",
    "model": "We start unopposed and add a defender. Then semi-opposed, and finish with a game."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «drill»؟",
    "options": [
     "تدرج",
     "تمرين",
     "بدون مقاومة",
     "مقاومة سلبية"
    ],
    "answer": 1,
    "why": "drill = تمرين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تدرج» — أنهي كلمة إنجليزية؟",
    "options": [
     "drill",
     "unopposed",
     "progression",
     "passive"
    ],
    "answer": 2,
    "why": "تدرج = progression"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Start",
     "then",
     "unopposed,",
     "a",
     "then",
     "game.",
     "semi-opposed,"
    ],
    "answer": "Start unopposed, then semi-opposed, then a game.",
    "ar": "ابدأ بدون مقاومة، بعدين نصف مقاومة، بعدين لعبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Step by step.» — إيه معناها؟",
    "options": [
     "ضيف مدافع بعد 5 دقايق.",
     "ابدأ سهل، بعدين أصعب.",
     "اختم بلعبة.",
     "خطوة بخطوة."
    ],
    "answer": 3,
    "why": "الجملة معناها: خطوة بخطوة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بدون مقاومة» — أنهي جملة تقولها؟",
    "options": [
     "Start unopposed.",
     "A simple drill.",
     "The progression is clear.",
     "Then passive defending."
    ],
    "answer": 0,
    "why": "بدون مقاومة = unopposed · Start unopposed."
   }
  ],
  "quiz": [
   {
    "q": "unopposed معناها؟",
    "options": [
     "بمقاومة كاملة",
     "لعبة",
     "بدون مقاومة"
    ],
    "answer": 2,
    "why": "unopposed = بدون مقاومة."
   },
   {
    "q": "progression =؟",
    "options": [
     "تدرج",
     "تمرين",
     "مقاومة"
    ],
    "answer": 0,
    "why": "progression = تدرج."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "drill",
     "back": "تمرين"
    },
    {
     "front": "progression",
     "back": "تدرج"
    },
    {
     "front": "unopposed",
     "back": "بدون مقاومة"
    },
    {
     "front": "passive",
     "back": "مقاومة سلبية"
    },
    {
     "front": "semi-opposed",
     "back": "نصف مقاومة"
    },
    {
     "front": "add a defender",
     "back": "ضيف مدافع"
    },
    {
     "front": "game-related",
     "back": "مرتبط باللعبة"
    }
   ],
   "prev": [
    "U3-3-L02"
   ]
  },
  "simpler": {
   "intro": "3 خطوات: easy, harder, game.",
   "bullets": [
    "سهل · أصعب · لعبة"
   ],
   "examples": [
    {
     "e": "Start unopposed.",
     "a": "ابدأ بدون مقاومة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Finish with a game.",
    "a": "اختم بلعبة."
   }
  ]
 },
 "U3-3-L04": {
  "id": "U3-3-L04",
  "titleEn": "Numbers and areas in planning",
  "goal": "تستخدم الأرقام والمساحات في تخطيط الحصة.",
  "minutes": 22,
  "explain": [
   "الأرقام: twenty by twenty meters · thirty by forty · half a pitch.",
   "الجمل: Set up a 20x20 area. Use half the pitch.",
   "المساحة الصح بتخلي التمرين يشتغل."
  ],
  "words": [
   {
    "en": "area",
    "ar": "مساحة",
    "pron": "إيريا",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Set up a 20x20 area.",
     "a": "جهز مساحة 20×20"
    },
    "pitch": ""
   },
   {
    "en": "meters",
    "ar": "متر",
    "pron": "ميتَرز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Twenty meters wide.",
     "a": "عشرين متر عرض"
    },
    "pitch": ""
   },
   {
    "en": "half a pitch",
    "ar": "نص الملعب",
    "pron": "هاف أ پيتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Use half a pitch.",
     "a": "استخدم نص الملعب"
    },
    "pitch": ""
   },
   {
    "en": "set up",
    "ar": "جهّز",
    "pron": "سِت أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Set up two areas.",
     "a": "جهز مساحتين"
    },
    "pitch": ""
   },
   {
    "en": "cone",
    "ar": "مخروط",
    "pron": "كون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Four cones.",
     "a": "أربع مخاريط"
    },
    "pitch": ""
   },
   {
    "en": "wide",
    "ar": "عرض",
    "pron": "وايد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten meters wide.",
     "a": "عشرة متر عرض"
    },
    "pitch": ""
   },
   {
    "en": "square",
    "ar": "مربع",
    "pron": "سكوير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A small square.",
     "a": "مربع صغير"
    },
    "pitch": ""
   },
   {
    "en": "size",
    "ar": "حجم",
    "pron": "سايز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The size is important.",
     "a": "الحجم مهم"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الأرقام",
   "body": "نقول: twenty by twenty meters (20×20). و20 = twenty، 30 = thirty.",
   "examples": [
    {
     "e": "Set up a twenty by twenty area.",
     "a": "جهز مساحة 20×20."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "The room is four by five meters.",
     "a": "الأوضة أربعة في خمسة متر."
    },
    {
     "e": "It's ten meters wide.",
     "a": "عرضها عشرة متر."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Set up a twenty by thirty area with four cones.",
     "a": "جهز مساحة 20×30 بأربع كونات."
    },
    {
     "e": "Use half a pitch for the game.",
     "a": "استخدم نص الملعب للعبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب مساحتين بالقياسات",
    "model": "Set up a 20x20 area. Use half a pitch for the game."
   },
   {
    "type": "say",
    "prompt": "اشرح تجهيز المساحة",
    "model": "Set up a twenty by twenty area with four cones. Use half a pitch for the game."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «area»؟",
    "options": [
     "متر",
     "مساحة",
     "نص الملعب",
     "جهّز"
    ],
    "answer": 1,
    "why": "area = مساحة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «متر» — أنهي كلمة إنجليزية؟",
    "options": [
     "area",
     "half a pitch",
     "meters",
     "set up"
    ],
    "answer": 2,
    "why": "متر = meters"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "a",
     "pitch",
     "for",
     "the",
     "game.",
     "Use",
     "half"
    ],
    "answer": "Use half a pitch for the game.",
    "ar": "استخدم نص الملعب للعبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Set up an area.» — إيه معناها؟",
    "options": [
     "جهز مساحة 20×30 بأربع كونات.",
     "الأوضة أربعة في خمسة متر.",
     "عرضها عشرة متر.",
     "جهز مساحة."
    ],
    "answer": 3,
    "why": "الجملة معناها: جهز مساحة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «نص الملعب» — أنهي جملة تقولها؟",
    "options": [
     "Use half a pitch.",
     "Set up a 20x20 area.",
     "Twenty meters wide.",
     "Set up two areas."
    ],
    "answer": 0,
    "why": "نص الملعب = half a pitch · Use half a pitch."
   }
  ],
  "quiz": [
   {
    "q": "«نص الملعب» =؟",
    "options": [
     "a square",
     "half a pitch",
     "a full pitch"
    ],
    "answer": 1,
    "why": "half a pitch."
   },
   {
    "q": "cone معناها؟",
    "options": [
     "كورة",
     "شبكة",
     "مخروط"
    ],
    "answer": 2,
    "why": "cone = مخروط."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "area",
     "back": "مساحة"
    },
    {
     "front": "meters",
     "back": "متر"
    },
    {
     "front": "half a pitch",
     "back": "نص الملعب"
    },
    {
     "front": "set up",
     "back": "جهّز"
    },
    {
     "front": "cone",
     "back": "مخروط"
    },
    {
     "front": "wide",
     "back": "عرض"
    },
    {
     "front": "square",
     "back": "مربع"
    },
    {
     "front": "size",
     "back": "حجم"
    }
   ],
   "prev": [
    "U3-3-L03"
   ]
  },
  "simpler": {
   "intro": "كلمتين: area, half a pitch.",
   "bullets": [
    "مساحة · نص الملعب"
   ],
   "examples": [
    {
     "e": "Set up an area.",
     "a": "جهز مساحة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Ten meters wide.",
    "a": "عرضها عشرة متر."
   }
  ]
 },
 "U3-3-L05": {
  "id": "U3-3-L05",
  "titleEn": "A full session plan model",
  "goal": "تشوف خطة حصة كاملة وتفهم كل جزء فيها.",
  "minutes": 28,
  "explain": [
   "الخطة الكاملة: objective · warm-up · technical · tactical · game · cool-down · equipment.",
   "دي الخطة اللي هتكتبها بنفسك في الدرس الجاي.",
   "اقرأها بصوت عالي وافهم كل سطر."
  ],
  "words": [
   {
    "en": "plan",
    "ar": "خطة",
    "pron": "پلان",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A full session plan.",
     "a": "خطة حصة كاملة"
    },
    "pitch": ""
   },
   {
    "en": "equipment",
    "ar": "أدوات",
    "pron": "إكوپمنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Equipment: balls, cones, bibs.",
     "a": "الأدوات: كور، كونات، بِيبات"
    },
    "pitch": ""
   },
   {
    "en": "bibs",
    "ar": "فيستات (قمصان تدريب)",
    "pron": "بيبز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Twelve bibs.",
     "a": "اتناشر فيست"
    },
    "pitch": ""
   },
   {
    "en": "grid",
    "ar": "شبكة/مساحة",
    "pron": "جريد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Four grids.",
     "a": "أربع مساحات"
    },
    "pitch": ""
   },
   {
    "en": "duration",
    "ar": "المدة",
    "pron": "ديوريشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The duration is 60 minutes.",
     "a": "المدة 60 دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "notes",
    "ar": "ملاحظات",
    "pron": "نوتس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Add notes after the session.",
     "a": "ضيف ملاحظات بعد الحصة"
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
     "e": "What's the plan?",
     "a": "إيه الخطة؟"
    },
    {
     "e": "Write some notes.",
     "a": "اكتب ملاحظات."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Objective, warm-up, technical, tactical, game, cool-down.",
     "a": "هدف، تسخين، فني، تكتيكي، لعبة، تبريد."
    },
    {
     "e": "Equipment: twelve balls, twenty cones, twelve bibs.",
     "a": "الأدوات: 12 كورة، 20 كون، 12 بيبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة حصة مختصرة بـ6 سطور",
    "model": "Objective: press in pairs. Warm-up 10 minutes. Technical 15 minutes. Tactical 15 minutes. Game 15 minutes. Cool-down 5 minutes."
   },
   {
    "type": "say",
    "prompt": "اقرأ خطتك بصوت عالي",
    "model": "The objective is to press in pairs. We start with a warm-up and finish with a game."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «plan»؟",
    "options": [
     "أدوات",
     "خطة",
     "فيستات (قمصان تدريب)",
     "شبكة/مساحة"
    ],
    "answer": 1,
    "why": "plan = خطة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أدوات» — أنهي كلمة إنجليزية؟",
    "options": [
     "plan",
     "bibs",
     "equipment",
     "grid"
    ],
    "answer": 2,
    "why": "أدوات = equipment"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "tactical,",
     "cool-down.",
     "Objective,",
     "technical,",
     "game,",
     "warm-up,"
    ],
    "answer": "Objective, warm-up, technical, tactical, game, cool-down.",
    "ar": "هدف، تسخين، فني، تكتيكي، لعبة، تبريد."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «What's the plan?» — إيه معناها؟",
    "options": [
     "الأدوات: 12 كورة، 20 كون، 12 بيبة.",
     "اكتب ملاحظات.",
     "ضيف ملاحظات بعد الحصة.",
     "إيه الخطة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: إيه الخطة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «فيستات (قمصان تدريب)» — أنهي جملة تقولها؟",
    "options": [
     "Twelve bibs.",
     "A full session plan.",
     "Equipment: balls, cones, bibs.",
     "Four grids."
    ],
    "answer": 0,
    "why": "فيستات (قمصان تدريب) = bibs · Twelve bibs."
   }
  ],
  "quiz": [
   {
    "q": "equipment معناها؟",
    "options": [
     "أدوات",
     "خطة",
     "مدة"
    ],
    "answer": 0,
    "why": "equipment = أدوات."
   },
   {
    "q": "bibs =؟",
    "options": [
     "مخاريط",
     "فيستات",
     "كور"
    ],
    "answer": 1,
    "why": "bibs = فيستات (قمصان تدريب)."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "equipment",
     "back": "أدوات"
    },
    {
     "front": "bibs",
     "back": "فيستات (قمصان تدريب)"
    },
    {
     "front": "grid",
     "back": "شبكة/مساحة"
    },
    {
     "front": "duration",
     "back": "المدة"
    },
    {
     "front": "notes",
     "back": "ملاحظات"
    }
   ],
   "prev": [
    "U3-3-L04"
   ]
  },
  "simpler": {
   "intro": "خطة = objective + warm-up + game.",
   "bullets": [
    "هدف · تسخين · لعبة"
   ],
   "examples": [
    {
     "e": "A full session plan.",
     "a": "خطة حصة كاملة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Add notes after the session.",
    "a": "ضيف ملاحظات بعد الحصة."
   }
  ]
 },
 "U3-3-L06": {
  "id": "U3-3-L06",
  "titleEn": "Adapting the plan mid-session",
  "goal": "تعدّل خطتك أثناء الحصة بلغة إنجليزي.",
  "minutes": 24,
  "explain": [
   "الجمل: Let's change the exercise. Make the area bigger. Take a water break.",
   "التعديل مهارة: الخطة مش مقدسة.",
   "استخدم: change, make it easier/harder, stop, repeat."
  ],
  "words": [
   {
    "en": "change",
    "ar": "يغيّر",
    "pron": "تشينج",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Let's change the exercise.",
     "a": "خلينا نغير التمرين"
    },
    "pitch": ""
   },
   {
    "en": "make it easier",
    "ar": "سهّلها",
    "pron": "ميك إت إيزيَر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Make it easier.",
     "a": "سهّلها."
    },
    "pitch": ""
   },
   {
    "en": "make it harder",
    "ar": "صعّبها",
    "pron": "ميك إت هاردَر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Make it harder.",
     "a": "صعّبها."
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
     "e": "Stop and listen.",
     "a": "قف واسمع"
    },
    "pitch": ""
   },
   {
    "en": "repeat",
    "ar": "يكرر",
    "pron": "رِپيت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Repeat the drill.",
     "a": "كرر التمرين"
    },
    "pitch": ""
   },
   {
    "en": "water break",
    "ar": "استراحة مياه",
    "pron": "ووتَر بريك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Two-minute water break.",
     "a": "استراحة مياه دقيقتين"
    },
    "pitch": ""
   },
   {
    "en": "too easy",
    "ar": "سهل زيادة",
    "pron": "تو إيزي",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "It's too easy.",
     "a": "سهل زيادة"
    },
    "pitch": ""
   },
   {
    "en": "adjust",
    "ar": "يعدّل",
    "pron": "أدجَست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Adjust the area.",
     "a": "عدّل المساحة"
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
     "e": "Let's change the plan.",
     "a": "خلينا نغير الخطة."
    },
    {
     "e": "Take a break.",
     "a": "خد استراحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Make the area bigger and add a defender.",
     "a": "كبّر المساحة وضيف مدافع."
    },
    {
     "e": "It's too easy, make it harder.",
     "a": "سهل زيادة، صعّبها."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 تعديلات",
    "model": "Make the area bigger. Add a defender. Take a two-minute water break."
   },
   {
    "type": "say",
    "prompt": "عدّل الخطة بصوت عالي",
    "model": "Let's change the exercise. Make the area bigger and make it harder."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «change»؟",
    "options": [
     "سهّلها",
     "يغيّر",
     "صعّبها",
     "يوقف"
    ],
    "answer": 1,
    "why": "change = يغيّر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «سهّلها» — أنهي كلمة إنجليزية؟",
    "options": [
     "change",
     "make it harder",
     "make it easier",
     "stop"
    ],
    "answer": 2,
    "why": "سهّلها = make it easier"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "area",
     "a",
     "the",
     "add",
     "Make",
     "and",
     "bigger",
     "defender."
    ],
    "answer": "Make the area bigger and add a defender.",
    "ar": "كبّر المساحة وضيف مدافع."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Make it easier.» — إيه معناها؟",
    "options": [
     "سهل زيادة، صعّبها.",
     "خلينا نغير الخطة.",
     "خد استراحة.",
     "سهّلها."
    ],
    "answer": 3,
    "why": "الجملة معناها: سهّلها."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «صعّبها» — أنهي جملة تقولها؟",
    "options": [
     "Make it harder.",
     "Let's change the exercise.",
     "Make it easier.",
     "Stop and listen."
    ],
    "answer": 0,
    "why": "صعّبها = make it harder · Make it harder."
   }
  ],
  "quiz": [
   {
    "q": "«صعّبها» =؟",
    "options": [
     "Make it easier.",
     "Stop it.",
     "Make it harder."
    ],
    "answer": 2,
    "why": "harder = أصعب."
   },
   {
    "q": "adjust معناها؟",
    "options": [
     "يعدّل",
     "يوقف",
     "يكرر"
    ],
    "answer": 0,
    "why": "adjust = يعدّل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "change",
     "back": "يغيّر"
    },
    {
     "front": "make it easier",
     "back": "سهّلها"
    },
    {
     "front": "make it harder",
     "back": "صعّبها"
    },
    {
     "front": "stop",
     "back": "يوقف"
    },
    {
     "front": "repeat",
     "back": "يكرر"
    },
    {
     "front": "water break",
     "back": "استراحة مياه"
    },
    {
     "front": "too easy",
     "back": "سهل زيادة"
    },
    {
     "front": "adjust",
     "back": "يعدّل"
    }
   ],
   "prev": [
    "U3-3-L05"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: change, easier, harder.",
   "bullets": [
    "غيّر · سهّل · صعّب"
   ],
   "examples": [
    {
     "e": "Make it easier.",
     "a": "سهّلها."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Repeat the drill.",
    "a": "كرر التمرين."
   }
  ]
 },
 "U3-3-L07": {
  "id": "U3-3-L07",
  "titleEn": "Daily life: airport and travel",
  "goal": "تتعامل في المطار والسفر بالإنجليزي.",
  "minutes": 24,
  "explain": [
   "الجمل: Where is the check-in desk? I have one bag. My flight is delayed.",
   "الكلمات: boarding pass, gate, passport, luggage, delay.",
   "السفر للتدريب أو الدورات محتاج اللغة دي."
  ],
  "words": [
   {
    "en": "airport",
    "ar": "مطار",
    "pron": "إيرپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The airport is far.",
     "a": "المطار بعيد"
    },
    "pitch": ""
   },
   {
    "en": "flight",
    "ar": "رحلة",
    "pron": "فلايت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "My flight is delayed.",
     "a": "رحلتي متأخرة"
    },
    "pitch": ""
   },
   {
    "en": "boarding pass",
    "ar": "بطاقة صعود",
    "pron": "بوردينج پاس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Show your boarding pass.",
     "a": "ورّي بطاقة الصعود"
    },
    "pitch": ""
   },
   {
    "en": "gate",
    "ar": "بوابة",
    "pron": "جيت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Gate twelve.",
     "a": "بوابة 12"
    },
    "pitch": ""
   },
   {
    "en": "passport",
    "ar": "جواز سفر",
    "pron": "پاسپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Your passport, please.",
     "a": "جواز سفرك، لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "luggage",
    "ar": "شنط",
    "pron": "لَگِج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "One piece of luggage.",
     "a": "شنطة واحدة"
    },
    "pitch": ""
   },
   {
    "en": "check-in desk",
    "ar": "كاونتر التسجيل",
    "pron": "تشيك إن ديسك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Where is the check-in desk?",
     "a": "كاونتر التسجيل فين؟"
    },
    "pitch": ""
   },
   {
    "en": "delayed",
    "ar": "متأخر",
    "pron": "ديلايد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The flight is delayed.",
     "a": "الرحلة متأخرة"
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
     "e": "Where is gate twelve?",
     "a": "بوابة 12 فين؟"
    },
    {
     "e": "I have one bag.",
     "a": "معايا شنطة واحدة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The team travels tomorrow.",
     "a": "الفريق بيسافر بكرة."
    },
    {
     "e": "Our flight is at seven.",
     "a": "رحلتنا الساعة 7."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل في المطار",
    "model": "Where is the check-in desk? I have one piece of luggage. My flight is delayed."
   },
   {
    "type": "say",
    "prompt": "اعمل حوار في المطار",
    "model": "Excuse me, where is gate twelve? Here is my boarding pass. Thank you."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «airport»؟",
    "options": [
     "رحلة",
     "مطار",
     "بطاقة صعود",
     "بوابة"
    ],
    "answer": 1,
    "why": "airport = مطار"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «رحلة» — أنهي كلمة إنجليزية؟",
    "options": [
     "airport",
     "boarding pass",
     "flight",
     "gate"
    ],
    "answer": 2,
    "why": "رحلة = flight"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "travels",
     "team",
     "The",
     "tomorrow."
    ],
    "answer": "The team travels tomorrow.",
    "ar": "الفريق بيسافر بكرة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «One piece of luggage.» — إيه معناها؟",
    "options": [
     "رحلتنا الساعة 7.",
     "بوابة 12 فين؟",
     "معايا شنطة واحدة.",
     "شنطة واحدة."
    ],
    "answer": 3,
    "why": "الجملة معناها: شنطة واحدة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بطاقة صعود» — أنهي جملة تقولها؟",
    "options": [
     "Show your boarding pass.",
     "The airport is far.",
     "My flight is delayed.",
     "Gate twelve."
    ],
    "answer": 0,
    "why": "بطاقة صعود = boarding pass · Show your boarding pass."
   }
  ],
  "quiz": [
   {
    "q": "boarding pass =؟",
    "options": [
     "شنطة",
     "بطاقة صعود",
     "جواز سفر"
    ],
    "answer": 1,
    "why": "boarding pass."
   },
   {
    "q": "«الرحلة متأخرة» =؟",
    "options": [
     "The flight is early.",
     "The gate is closed.",
     "The flight is delayed."
    ],
    "answer": 2,
    "why": "delayed = متأخر."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "airport",
     "back": "مطار"
    },
    {
     "front": "flight",
     "back": "رحلة"
    },
    {
     "front": "boarding pass",
     "back": "بطاقة صعود"
    },
    {
     "front": "gate",
     "back": "بوابة"
    },
    {
     "front": "passport",
     "back": "جواز سفر"
    },
    {
     "front": "luggage",
     "back": "شنط"
    },
    {
     "front": "check-in desk",
     "back": "كاونتر التسجيل"
    },
    {
     "front": "delayed",
     "back": "متأخر"
    }
   ],
   "prev": [
    "U3-3-L06"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: airport, gate, passport.",
   "bullets": [
    "مطار · بوابة · جواز"
   ],
   "examples": [
    {
     "e": "Where is the gate?",
     "a": "البوابة فين؟"
    }
   ]
  },
  "altExamples": [
   {
    "e": "One piece of luggage.",
    "a": "شنطة واحدة."
   }
  ]
 },
 "U3-3-L08": {
  "id": "U3-3-L08",
  "titleEn": "Listening: a coach presents his plan",
  "goal": "تفهم مدرب بيقدم خطته لفريقه.",
  "minutes": 26,
  "explain": [
   "هتسمع: Today we work on pressing. First, a warm-up. Then a technical part.",
   "ركّز على ترتيب الأجزاء والوقت.",
   "بعد السماع، اكتب الخطة من الذاكرة."
  ],
  "words": [
   {
    "en": "present",
    "ar": "يقدّم",
    "pron": "پريزنت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I present the plan.",
     "a": "بقدم الخطة"
    },
    "pitch": ""
   },
   {
    "en": "today",
    "ar": "النهاردة",
    "pron": "توداي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Today we work on pressing.",
     "a": "النهاردة بنشتغل على الضغط"
    },
    "pitch": ""
   },
   {
    "en": "first",
    "ar": "أولًا",
    "pron": "فيرست",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "First, a warm-up.",
     "a": "أولًا تسخين"
    },
    "pitch": ""
   },
   {
    "en": "after that",
    "ar": "بعد كده",
    "pron": "آفتَر ذات",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "After that, a game.",
     "a": "بعد كده لعبة"
    },
    "pitch": ""
   },
   {
    "en": "explain",
    "ar": "يشرح",
    "pron": "إكسپلين",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "I explain the drill.",
     "a": "بشرح التمرين"
    },
    "pitch": ""
   },
   {
    "en": "questions",
    "ar": "أسئلة",
    "pron": "كوِسچنز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Any questions?",
     "a": "في أسئلة؟"
    },
    "pitch": ""
   },
   {
    "en": "listen",
    "ar": "يسمع",
    "pron": "ليسِن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Listen carefully.",
     "a": "اسمع كويس"
    },
    "pitch": ""
   },
   {
    "en": "understand",
    "ar": "يفهم",
    "pron": "أندَرستاند",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Do you understand?",
     "a": "فاهم؟"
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
     "a": "في أسئلة؟"
    },
    {
     "e": "I understand.",
     "a": "أنا فاهم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Today we work on pressing. First, a warm-up. After that, a tactical part.",
     "a": "النهاردة بنشتغل على الضغط. أولًا تسخين. بعد كده جزء تكتيكي."
    },
    {
     "e": "Any questions? Do you understand?",
     "a": "في أسئلة؟ فاهمين؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة من 4 جمل بأدوات الترتيب",
    "model": "Today we work on pressing. First, a warm-up. After that, a technical part. Then a game."
   },
   {
    "type": "say",
    "prompt": "قدّم الخطة للفريق",
    "model": "Today we work on pressing. First, a warm-up. After that, a tactical part. Any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «present»؟",
    "options": [
     "النهاردة",
     "يقدّم",
     "أولًا",
     "بعد كده"
    ],
    "answer": 1,
    "why": "present = يقدّم"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «النهاردة» — أنهي كلمة إنجليزية؟",
    "options": [
     "present",
     "first",
     "today",
     "after that"
    ],
    "answer": 2,
    "why": "النهاردة = today"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "understand?",
     "you",
     "Do",
     "questions?",
     "Any"
    ],
    "answer": "Any questions? Do you understand?",
    "ar": "في أسئلة؟ فاهمين؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Any questions?» — إيه معناها؟",
    "options": [
     "النهاردة بنشتغل على الضغط. أولًا تسخين. بعد كده جزء تكتيكي.",
     "أنا فاهم.",
     "اسمع كويس.",
     "في أسئلة؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: في أسئلة؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أولًا» — أنهي جملة تقولها؟",
    "options": [
     "First, a warm-up.",
     "I present the plan.",
     "Today we work on pressing.",
     "After that, a game."
    ],
    "answer": 0,
    "why": "أولًا = first · First, a warm-up."
   }
  ],
  "quiz": [
   {
    "q": "present معناها هنا؟",
    "options": [
     "يقدّم",
     "يلعب",
     "يوقف"
    ],
    "answer": 0,
    "why": "present = يقدّم."
   },
   {
    "q": "«في أسئلة؟» =؟",
    "options": [
     "Any balls?",
     "Any questions?",
     "Any water?"
    ],
    "answer": 1,
    "why": "Any questions?"
   }
  ],
  "review": {
   "cards": [
    {
     "front": "present",
     "back": "يقدّم"
    },
    {
     "front": "today",
     "back": "النهاردة"
    },
    {
     "front": "first",
     "back": "أولًا"
    },
    {
     "front": "after that",
     "back": "بعد كده"
    },
    {
     "front": "explain",
     "back": "يشرح"
    },
    {
     "front": "questions",
     "back": "أسئلة"
    },
    {
     "front": "listen",
     "back": "يسمع"
    },
    {
     "front": "understand",
     "back": "يفهم"
    }
   ],
   "prev": [
    "U3-3-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: today, first, after that.",
   "bullets": [
    "النهاردة · أولًا · بعد كده"
   ],
   "examples": [
    {
     "e": "First, a warm-up.",
     "a": "أولًا تسخين."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Listen carefully.",
    "a": "اسمع كويس."
   }
  ]
 },
 "U3-3-L09": {
  "id": "U3-3-L09",
  "titleEn": "Writing a 60-minute session plan",
  "goal": "تكتب خطة حصة 60 دقيقة كاملة لوحدك.",
  "minutes": 30,
  "explain": [
   "اكتب: objective · warm-up · technical · tactical · game · cool-down · equipment.",
   "كل جزء بوقته وبمساحته.",
   "دي أهم مهارة عملية في المستوى ده."
  ],
  "words": [
   {
    "en": "write",
    "ar": "يكتب",
    "pron": "رايت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Write the plan.",
     "a": "اكتب الخطة"
    },
    "pitch": ""
   },
   {
    "en": "include",
    "ar": "يشمل",
    "pron": "إنكلود",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Include the equipment.",
     "a": "اشمل الأدوات"
    },
    "pitch": ""
   },
   {
    "en": "time",
    "ar": "وقت",
    "pron": "تايم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Time for each part.",
     "a": "وقت لكل جزء"
    },
    "pitch": ""
   },
   {
    "en": "part",
    "ar": "جزء",
    "pron": "پارت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The first part is a warm-up.",
     "a": "الجزء الأول تسخين"
    },
    "pitch": ""
   },
   {
    "en": "complete",
    "ar": "كامل",
    "pron": "كومپليت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A complete plan.",
     "a": "خطة كاملة"
    },
    "pitch": ""
   },
   {
    "en": "clear",
    "ar": "واضح",
    "pron": "كليَر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Keep it clear.",
     "a": "خليها واضحة"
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
     "e": "Write it down.",
     "a": "اكتبها."
    },
    {
     "e": "Keep it clear.",
     "a": "خليها واضحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Include the time for each part.",
     "a": "اشمل وقت كل جزء."
    },
    {
     "e": "A complete plan for sixty minutes.",
     "a": "خطة كاملة لستين دقيقة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة 60 دقيقة كاملة",
    "model": "Objective: press in pairs. Warm-up 10 minutes in a 20x20 area. Technical 15 minutes. Tactical 15 minutes on half a pitch. Game 15 minutes. Cool-down 5 minutes. Equipment: 12 balls, 20 cones, 12 bibs."
   },
   {
    "type": "say",
    "prompt": "اقرأ خطتك كاملة",
    "model": "The objective is to press in pairs. Warm-up ten minutes. Technical fifteen minutes. Game fifteen minutes. Cool-down five minutes."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «write»؟",
    "options": [
     "يشمل",
     "يكتب",
     "وقت",
     "جزء"
    ],
    "answer": 1,
    "why": "write = يكتب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يشمل» — أنهي كلمة إنجليزية؟",
    "options": [
     "write",
     "time",
     "include",
     "part"
    ],
    "answer": 2,
    "why": "يشمل = include"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "each",
     "for",
     "time",
     "the",
     "Include",
     "part."
    ],
    "answer": "Include the time for each part.",
    "ar": "اشمل وقت كل جزء."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Write it down.» — إيه معناها؟",
    "options": [
     "خطة كاملة لستين دقيقة.",
     "خليها واضحة.",
     "وقت لكل جزء.",
     "اكتبها."
    ],
    "answer": 3,
    "why": "الجملة معناها: اكتبها."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «وقت» — أنهي جملة تقولها؟",
    "options": [
     "Time for each part.",
     "Write the plan.",
     "Include the equipment.",
     "The first part is a warm-up."
    ],
    "answer": 0,
    "why": "وقت = time · Time for each part."
   }
  ],
  "quiz": [
   {
    "q": "include معناها؟",
    "options": [
     "يكتب",
     "يوقف",
     "يشمل"
    ],
    "answer": 2,
    "why": "include = يشمل."
   },
   {
    "q": "«خطة كاملة» =؟",
    "options": [
     "A complete plan",
     "A short plan",
     "A new plan"
    ],
    "answer": 0,
    "why": "complete = كامل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "write",
     "back": "يكتب"
    },
    {
     "front": "include",
     "back": "يشمل"
    },
    {
     "front": "time",
     "back": "وقت"
    },
    {
     "front": "part",
     "back": "جزء"
    },
    {
     "front": "complete",
     "back": "كامل"
    },
    {
     "front": "clear",
     "back": "واضح"
    }
   ],
   "prev": [
    "U3-3-L08"
   ]
  },
  "simpler": {
   "intro": "اكتب 3 سطور: objective, game, cool-down.",
   "bullets": [
    "هدف · لعبة · تبريد"
   ],
   "examples": [
    {
     "e": "Write the plan.",
     "a": "اكتب الخطة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Time for each part.",
    "a": "وقت لكل جزء."
   }
  ]
 },
 "U3-3-L10": {
  "id": "U3-3-L10",
  "titleEn": "Review and test",
  "goal": "تراجع الوحدة وتختبر نفسك في كتابة خطة.",
  "minutes": 20,
  "explain": [
   "مراجعة: objective, warm-up, technical, tactical, game, cool-down, equipment, adaptations, travel words.",
   "اختبر نفسك: اكتب خطة 60 دقيقة في 6 سطور من غير ما تبص.",
   "لو عرفت، انت جاهز لمصطلحات المباراة."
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
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I'm ready.",
     "a": "أنا جاهز"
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
    "en": "practice",
    "ar": "تمرين/ممارسة",
    "pron": "پراكتِس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Practice every day.",
     "a": "اتمرن كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "confident",
    "ar": "واثق",
    "pron": "كونفيدنت",
    "pos": "صفة",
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
     "e": "Practice every day.",
     "a": "اتمرن كل يوم."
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
     "e": "Let's review the plan.",
     "a": "خلينا نراجع الخطة."
    },
    {
     "e": "You made good progress.",
     "a": "عملت تقدم كويس."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة 60 دقيقة في 6 سطور",
    "model": "Objective: press in pairs. Warm-up 10 minutes. Technical 15 minutes. Tactical 15 minutes. Game 15 minutes. Cool-down 5 minutes."
   },
   {
    "type": "say",
    "prompt": "قدّم خطتك في دقيقة",
    "model": "The objective is to press in pairs. We start with a warm-up and finish with a cool-down."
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
     "جاهز",
     "تقدم"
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
     "ready",
     "test",
     "progress"
    ],
    "answer": 2,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "plan.",
     "Let's",
     "review",
     "the"
    ],
    "answer": "Let's review the plan.",
    "ar": "خلينا نراجع الخطة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Good progress.» — إيه معناها؟",
    "options": [
     "عملت تقدم كويس.",
     "اتمرن كل يوم.",
     "خطة حصة كاملة.",
     "تقدم كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: تقدم كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «جاهز» — أنهي جملة تقولها؟",
    "options": [
     "I'm ready.",
     "Let's review the unit.",
     "A short test.",
     "Good progress."
    ],
    "answer": 0,
    "why": "جاهز = ready · I'm ready."
   }
  ],
  "quiz": [
   {
    "q": "cool-down =؟",
    "options": [
     "لعبة",
     "تبريد",
     "تسخين"
    ],
    "answer": 1,
    "why": "cool-down = تبريد."
   },
   {
    "q": "«أدوات» =؟",
    "options": [
     "objective",
     "duration",
     "equipment"
    ],
    "answer": 2,
    "why": "equipment."
   },
   {
    "q": "adapt =؟",
    "options": [
     "يعدّل",
     "يكتب",
     "يلعب"
    ],
    "answer": 0,
    "why": "adapt = يعدّل."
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
     "front": "progress",
     "back": "تقدم"
    },
    {
     "front": "practice",
     "back": "تمرين/ممارسة"
    },
    {
     "front": "confident",
     "back": "واثق"
    }
   ],
   "prev": [
    "U3-3-L09"
   ]
  },
  "simpler": {
   "intro": "راجع: plan, warm-up, game.",
   "bullets": [
    "خطة · تسخين · لعبة"
   ],
   "examples": [
    {
     "e": "A full session plan.",
     "a": "خطة حصة كاملة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Practice every day.",
    "a": "اتمرن كل يوم."
   }
  ]
 },
 "U3-4-L01": {
  "id": "U3-4-L01",
  "titleEn": "Match vocabulary",
  "goal": "تستخدم مصطلحات المباراة: score, half, extra time.",
  "minutes": 22,
  "explain": [
   "first half = الشوط الأول · second half = الشوط التاني · extra time = وقت إضافي · injury time = وقت بدل ضايع.",
   "الجمل: The score is two-one. We play the second half.",
   "لغة المباراة أساس أي تحليل."
  ],
  "words": [
   {
    "en": "score",
    "ar": "نتيجة",
    "pron": "سكور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The score is two-one.",
     "a": "النتيجة 2-1"
    },
    "pitch": ""
   },
   {
    "en": "first half",
    "ar": "الشوط الأول",
    "pron": "فيرست هاف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We pressed in the first half.",
     "a": "ضغطنا في الشوط الأول"
    },
    "pitch": ""
   },
   {
    "en": "second half",
    "ar": "الشوط التاني",
    "pron": "سيكند هاف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The second half starts now.",
     "a": "الشوط التاني بيبدأ دلوقتي"
    },
    "pitch": ""
   },
   {
    "en": "extra time",
    "ar": "وقت إضافي",
    "pron": "إكسترا تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We play extra time.",
     "a": "بنلعب وقت إضافي"
    },
    "pitch": ""
   },
   {
    "en": "injury time",
    "ar": "وقت بدل ضايع",
    "pron": "إنجَري تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Four minutes of injury time.",
     "a": "أربع دقايق وقت بدل ضايع"
    },
    "pitch": ""
   },
   {
    "en": "full time",
    "ar": "نهاية المباراة",
    "pron": "فول تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Full time: two-one.",
     "a": "نهاية المباراة: 2-1"
    },
    "pitch": ""
   },
   {
    "en": "kick-off",
    "ar": "بداية المباراة",
    "pron": "كيك أوف",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Kick-off is at eight.",
     "a": "بداية المباراة الساعة 8"
    },
    "pitch": ""
   },
   {
    "en": "draw",
    "ar": "تعادل",
    "pron": "درو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The match ended in a draw.",
     "a": "المباراة انتهت بتعادل"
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
     "e": "What's the score?",
     "a": "النتيجة كام؟"
    },
    {
     "e": "The match is at eight.",
     "a": "الماتش الساعة 8."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We pressed in the first half and scored in the second half.",
     "a": "ضغطنا في الشوط الأول وسجلنا في التاني."
    },
    {
     "e": "Four minutes of injury time.",
     "a": "أربع دقايق وقت بدل ضايع."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 مصطلحات مباراة",
    "model": "first half, second half, extra time, injury time"
   },
   {
    "type": "say",
    "prompt": "وصف نتيجة المباراة",
    "model": "The score is two-one at full time. We scored in the second half."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «score»؟",
    "options": [
     "الشوط الأول",
     "نتيجة",
     "الشوط التاني",
     "وقت إضافي"
    ],
    "answer": 1,
    "why": "score = نتيجة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الشوط الأول» — أنهي كلمة إنجليزية؟",
    "options": [
     "score",
     "second half",
     "first half",
     "extra time"
    ],
    "answer": 2,
    "why": "الشوط الأول = first half"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "minutes",
     "of",
     "injury",
     "time.",
     "Four"
    ],
    "answer": "Four minutes of injury time.",
    "ar": "أربع دقايق وقت بدل ضايع."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «What's the score?» — إيه معناها؟",
    "options": [
     "ضغطنا في الشوط الأول وسجلنا في التاني.",
     "الماتش الساعة 8.",
     "بداية المباراة الساعة 8.",
     "النتيجة كام؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: النتيجة كام؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «الشوط التاني» — أنهي جملة تقولها؟",
    "options": [
     "The second half starts now.",
     "The score is two-one.",
     "We pressed in the first half.",
     "We play extra time."
    ],
    "answer": 0,
    "why": "الشوط التاني = second half · The second half starts now."
   }
  ],
  "quiz": [
   {
    "q": "injury time =؟",
    "options": [
     "الشوط الأول",
     "وقت بدل ضايع",
     "وقت إضافي"
    ],
    "answer": 1,
    "why": "injury time."
   },
   {
    "q": "«تعادل» =؟",
    "options": [
     "score",
     "kick-off",
     "draw"
    ],
    "answer": 2,
    "why": "draw = تعادل."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "score",
     "back": "نتيجة"
    },
    {
     "front": "first half",
     "back": "الشوط الأول"
    },
    {
     "front": "second half",
     "back": "الشوط التاني"
    },
    {
     "front": "extra time",
     "back": "وقت إضافي"
    },
    {
     "front": "injury time",
     "back": "وقت بدل ضايع"
    },
    {
     "front": "full time",
     "back": "نهاية المباراة"
    },
    {
     "front": "kick-off",
     "back": "بداية المباراة"
    },
    {
     "front": "draw",
     "back": "تعادل"
    }
   ],
   "prev": [
    "U3-3-L10"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: score, half, full time.",
   "bullets": [
    "نتيجة · شوط · نهاية"
   ],
   "examples": [
    {
     "e": "The score is two-one.",
     "a": "النتيجة 2-1."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Kick-off is at eight.",
    "a": "بداية المباراة الساعة 8."
   }
  ]
 },
 "U3-4-L02": {
  "id": "U3-4-L02",
  "titleEn": "Match events",
  "goal": "توصف أحداث المباراة: goal, assist, foul, card.",
  "minutes": 24,
  "explain": [
   "goal · assist · foul · yellow card · red card · penalty · free kick · corner.",
   "الجمل: He scored from a corner. That was a foul. The referee gave a yellow card.",
   "دي اللغة اللي هتشرح بيها أي مباراة."
  ],
  "words": [
   {
    "en": "goal",
    "ar": "هدف",
    "pron": "جول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A great goal.",
     "a": "هدف جميل"
    },
    "pitch": ""
   },
   {
    "en": "assist",
    "ar": "صناعة هدف",
    "pron": "أسِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He got an assist.",
     "a": "عمل أسيست"
    },
    "pitch": ""
   },
   {
    "en": "foul",
    "ar": "خطأ",
    "pron": "فاول",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "That was a foul.",
     "a": "ده كان فاول"
    },
    "pitch": ""
   },
   {
    "en": "yellow card",
    "ar": "كارت أصفر",
    "pron": "يلو كارد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The referee gave a yellow card.",
     "a": "الحكم أدى كارت أصفر"
    },
    "pitch": ""
   },
   {
    "en": "red card",
    "ar": "كارت أحمر",
    "pron": "ريد كارد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A red card.",
     "a": "كارت أحمر"
    },
    "pitch": ""
   },
   {
    "en": "penalty",
    "ar": "ضربة جزاء",
    "pron": "پينالتي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A penalty for us.",
     "a": "ضربة جزاء لينا"
    },
    "pitch": ""
   },
   {
    "en": "free kick",
    "ar": "ضربة حرة",
    "pron": "فري كيك",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A free kick near the box.",
     "a": "ضربة حرة قريب من المنطقة"
    },
    "pitch": ""
   },
   {
    "en": "corner",
    "ar": "ضربة ركنية",
    "pron": "كورنَر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He scored from a corner.",
     "a": "سجل من ركنية"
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
     "e": "That was a mistake.",
     "a": "ده كان غلط."
    },
    {
     "e": "He got a warning.",
     "a": "خد إنذار."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He scored from a corner and got an assist.",
     "a": "سجل من ركنية وعمل أسيست."
    },
    {
     "e": "The referee gave a penalty.",
     "a": "الحكم أدى ضربة جزاء."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 أحداث مباراة بجمل",
    "model": "He scored a goal. He got an assist. That was a foul. The referee gave a yellow card."
   },
   {
    "type": "say",
    "prompt": "اشرح آخر 5 دقايق",
    "model": "There was a foul near the box. The referee gave a free kick. Then we scored from a corner."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «goal»؟",
    "options": [
     "صناعة هدف",
     "هدف",
     "خطأ",
     "كارت أصفر"
    ],
    "answer": 1,
    "why": "goal = هدف"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «صناعة هدف» — أنهي كلمة إنجليزية؟",
    "options": [
     "goal",
     "foul",
     "assist",
     "yellow card"
    ],
    "answer": 2,
    "why": "صناعة هدف = assist"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "got",
     "scored",
     "assist.",
     "a",
     "and",
     "He",
     "an",
     "from",
     "corner"
    ],
    "answer": "He scored from a corner and got an assist.",
    "ar": "سجل من ركنية وعمل أسيست."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He scored a goal.» — إيه معناها؟",
    "options": [
     "الحكم أدى ضربة جزاء.",
     "ده كان غلط.",
     "خد إنذار.",
     "سجل هدف."
    ],
    "answer": 3,
    "why": "الجملة معناها: سجل هدف."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خطأ» — أنهي جملة تقولها؟",
    "options": [
     "That was a foul.",
     "A great goal.",
     "He got an assist.",
     "The referee gave a yellow card."
    ],
    "answer": 0,
    "why": "خطأ = foul · That was a foul."
   }
  ],
  "quiz": [
   {
    "q": "assist =؟",
    "options": [
     "صناعة هدف",
     "هدف",
     "خطأ"
    ],
    "answer": 0,
    "why": "assist = أسيست."
   },
   {
    "q": "«ضربة جزاء» =؟",
    "options": [
     "free kick",
     "penalty",
     "corner"
    ],
    "answer": 1,
    "why": "penalty."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "goal",
     "back": "هدف"
    },
    {
     "front": "assist",
     "back": "صناعة هدف"
    },
    {
     "front": "foul",
     "back": "خطأ"
    },
    {
     "front": "yellow card",
     "back": "كارت أصفر"
    },
    {
     "front": "red card",
     "back": "كارت أحمر"
    },
    {
     "front": "penalty",
     "back": "ضربة جزاء"
    },
    {
     "front": "free kick",
     "back": "ضربة حرة"
    },
    {
     "front": "corner",
     "back": "ضربة ركنية"
    }
   ],
   "prev": [
    "U3-4-L01"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: goal, foul, card.",
   "bullets": [
    "هدف · خطأ · كارت"
   ],
   "examples": [
    {
     "e": "He scored a goal.",
     "a": "سجل هدف."
    }
   ]
  },
  "altExamples": [
   {
    "e": "A free kick near the box.",
    "a": "ضربة حرة قريب من المنطقة."
   }
  ]
 },
 "U3-4-L03": {
  "id": "U3-4-L03",
  "titleEn": "Comparatives",
  "goal": "تقارن بين لاعبين أو فريقين: better, worse, more than.",
  "minutes": 24,
  "explain": [
   "better (أحسن) · worse (أوحش) · faster (أسرع) · stronger (أقوى).",
   "more than = أكتر من · less than = أقل من.",
   "الجمل: They are better on the ball. We are stronger in the air."
  ],
  "words": [
   {
    "en": "better",
    "ar": "أحسن",
    "pron": "بيتَر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "They are better on the ball.",
     "a": "هم أحسن بالكورة"
    },
    "pitch": ""
   },
   {
    "en": "worse",
    "ar": "أوحش",
    "pron": "وِرس",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "We were worse in the second half.",
     "a": "كنا أوحش في الشوط التاني"
    },
    "pitch": ""
   },
   {
    "en": "faster",
    "ar": "أسرع",
    "pron": "فاستَر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is faster.",
     "a": "هو أسرع"
    },
    "pitch": ""
   },
   {
    "en": "stronger",
    "ar": "أقوى",
    "pron": "سترونجَر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "We are stronger in the air.",
     "a": "إحنا أقوى في الهوا"
    },
    "pitch": ""
   },
   {
    "en": "more than",
    "ar": "أكتر من",
    "pron": "مور ذان",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "More possession than them.",
     "a": "حيازة أكتر منهم"
    },
    "pitch": ""
   },
   {
    "en": "less than",
    "ar": "أقل من",
    "pron": "ليس ذان",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Less than forty percent.",
     "a": "أقل من 40%"
    },
    "pitch": ""
   },
   {
    "en": "the same as",
    "ar": "زي",
    "pron": "ذي سيم آز",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "The same as last week.",
     "a": "زي الأسبوع اللي فات"
    },
    "pitch": ""
   },
   {
    "en": "best",
    "ar": "الأحسن",
    "pron": "بيست",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Our best player.",
     "a": "أحسن لاعب عندنا"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "المقارنة",
   "body": "صفة قصيرة + er (faster) · صفة طويلة: more + صفة (more compact) · شواذ: good→better, bad→worse.",
   "examples": [
    {
     "e": "He is faster than me.",
     "a": "هو أسرع مني."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "This is better.",
     "a": "ده أحسن."
    },
    {
     "e": "It's cheaper than that one.",
     "a": "ده أرخص من ده."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "They are better on the ball but we are stronger in the air.",
     "a": "هم أحسن بالكورة بس إحنا أقوى في الهوا."
    },
    {
     "e": "We had more possession than them.",
     "a": "كان عندنا حيازة أكتر منهم."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 مقارنات",
    "model": "They are better on the ball. We are stronger in the air. He is faster than their striker."
   },
   {
    "type": "say",
    "prompt": "قارن فريقين",
    "model": "They are better on the ball, but we are stronger in the air and we press more."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «better»؟",
    "options": [
     "أوحش",
     "أحسن",
     "أسرع",
     "أقوى"
    ],
    "answer": 1,
    "why": "better = أحسن"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أوحش» — أنهي كلمة إنجليزية؟",
    "options": [
     "better",
     "faster",
     "worse",
     "stronger"
    ],
    "answer": 2,
    "why": "أوحش = worse"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "them.",
     "We",
     "possession",
     "had",
     "than",
     "more"
    ],
    "answer": "We had more possession than them.",
    "ar": "كان عندنا حيازة أكتر منهم."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «This is better.» — إيه معناها؟",
    "options": [
     "هم أحسن بالكورة بس إحنا أقوى في الهوا.",
     "ده أرخص من ده.",
     "أقل من 40%.",
     "ده أحسن."
    ],
    "answer": 3,
    "why": "الجملة معناها: ده أحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أسرع» — أنهي جملة تقولها؟",
    "options": [
     "He is faster.",
     "They are better on the ball.",
     "We were worse in the second half.",
     "We are stronger in the air."
    ],
    "answer": 0,
    "why": "أسرع = faster · He is faster."
   }
  ],
  "quiz": [
   {
    "q": "worse معناها؟",
    "options": [
     "أحسن",
     "أسرع",
     "أوحش"
    ],
    "answer": 2,
    "why": "worse = أوحش."
   },
   {
    "q": "«أقوى» =؟",
    "options": [
     "stronger",
     "faster",
     "better"
    ],
    "answer": 0,
    "why": "stronger."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "better",
     "back": "أحسن"
    },
    {
     "front": "worse",
     "back": "أوحش"
    },
    {
     "front": "faster",
     "back": "أسرع"
    },
    {
     "front": "stronger",
     "back": "أقوى"
    },
    {
     "front": "more than",
     "back": "أكتر من"
    },
    {
     "front": "less than",
     "back": "أقل من"
    },
    {
     "front": "the same as",
     "back": "زي"
    },
    {
     "front": "best",
     "back": "الأحسن"
    }
   ],
   "prev": [
    "U3-4-L02"
   ]
  },
  "simpler": {
   "intro": "كلمتين: better, worse.",
   "bullets": [
    "أحسن · أوحش"
   ],
   "examples": [
    {
     "e": "This is better.",
     "a": "ده أحسن."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Less than forty percent.",
    "a": "أقل من 40%."
   }
  ]
 },
 "U3-4-L04": {
  "id": "U3-4-L04",
  "titleEn": "Basic match statistics",
  "goal": "تقرأ وتشرح إحصاءات المباراة.",
  "minutes": 24,
  "explain": [
   "possession · shots · shots on target · passes · pass accuracy · duels won.",
   "الجمل: We had 55 percent possession. They had three shots on target.",
   "الإحصاء بيدي كلام دقيق في التحليل."
  ],
  "words": [
   {
    "en": "possession",
    "ar": "حيازة",
    "pron": "پوزِشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "55 percent possession.",
     "a": "حيازة 55%"
    },
    "pitch": ""
   },
   {
    "en": "shots",
    "ar": "تسديدات",
    "pron": "شوتس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Ten shots.",
     "a": "عشر تسديدات"
    },
    "pitch": ""
   },
   {
    "en": "shots on target",
    "ar": "تسديدات على المرمى",
    "pron": "شوتس أون تارجت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Three shots on target.",
     "a": "تلات تسديدات على المرمى"
    },
    "pitch": ""
   },
   {
    "en": "passes",
    "ar": "تمريرات",
    "pron": "پاسِس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Four hundred passes.",
     "a": "400 تمريرة"
    },
    "pitch": ""
   },
   {
    "en": "pass accuracy",
    "ar": "دقة التمرير",
    "pron": "پاس أكيورَسي",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Eighty percent pass accuracy.",
     "a": "دقة تمرير 80%"
    },
    "pitch": ""
   },
   {
    "en": "duels won",
    "ar": "التحامات مكسوبة",
    "pron": "ديوَلز وون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We won the duels.",
     "a": "كسبنا التحامات"
    },
    "pitch": ""
   },
   {
    "en": "percent",
    "ar": "في المية",
    "pron": "پِرسِنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sixty percent.",
     "a": "ستين في المية"
    },
    "pitch": ""
   },
   {
    "en": "statistics",
    "ar": "إحصاءات",
    "pron": "ستاتيستِكس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Look at the statistics.",
     "a": "بص على الإحصاءات"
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
     "e": "Twenty percent off.",
     "a": "خصم 20%."
    },
    {
     "e": "The numbers are clear.",
     "a": "الأرقام واضحة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We had 55 percent possession and 80 percent pass accuracy.",
     "a": "كان عندنا حيازة 55% ودقة تمرير 80%."
    },
    {
     "e": "They had three shots on target.",
     "a": "كان عندهم 3 تسديدات على المرمى."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 إحصاءات",
    "model": "We had 55 percent possession. Ten shots. Three shots on target. 80 percent pass accuracy."
   },
   {
    "type": "say",
    "prompt": "اشرح الإحصاءات",
    "model": "We had more possession, but they had more shots on target."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «possession»؟",
    "options": [
     "تسديدات",
     "حيازة",
     "تسديدات على المرمى",
     "تمريرات"
    ],
    "answer": 1,
    "why": "possession = حيازة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تسديدات» — أنهي كلمة إنجليزية؟",
    "options": [
     "possession",
     "shots on target",
     "shots",
     "passes"
    ],
    "answer": 2,
    "why": "تسديدات = shots"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "They",
     "on",
     "had",
     "target.",
     "three",
     "shots"
    ],
    "answer": "They had three shots on target.",
    "ar": "كان عندهم 3 تسديدات على المرمى."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Twenty percent off.» — إيه معناها؟",
    "options": [
     "كان عندنا حيازة 55% ودقة تمرير 80%.",
     "الأرقام واضحة.",
     "بص على الإحصاءات.",
     "خصم 20%."
    ],
    "answer": 3,
    "why": "الجملة معناها: خصم 20%."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «تسديدات على المرمى» — أنهي جملة تقولها؟",
    "options": [
     "Three shots on target.",
     "55 percent possession.",
     "Ten shots.",
     "Four hundred passes."
    ],
    "answer": 0,
    "why": "تسديدات على المرمى = shots on target · Three shots on target."
   }
  ],
  "quiz": [
   {
    "q": "possession =؟",
    "options": [
     "تمرير",
     "حيازة",
     "تسديد"
    ],
    "answer": 1,
    "why": "possession = حيازة."
   },
   {
    "q": "«على المرمى» =؟",
    "options": [
     "off target",
     "in the box",
     "on target"
    ],
    "answer": 2,
    "why": "on target."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "possession",
     "back": "حيازة"
    },
    {
     "front": "shots",
     "back": "تسديدات"
    },
    {
     "front": "shots on target",
     "back": "تسديدات على المرمى"
    },
    {
     "front": "passes",
     "back": "تمريرات"
    },
    {
     "front": "pass accuracy",
     "back": "دقة التمرير"
    },
    {
     "front": "duels won",
     "back": "التحامات مكسوبة"
    },
    {
     "front": "percent",
     "back": "في المية"
    },
    {
     "front": "statistics",
     "back": "إحصاءات"
    }
   ],
   "prev": [
    "U3-4-L03"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: possession, shots, passes.",
   "bullets": [
    "حيازة · تسديدات · تمريرات"
   ],
   "examples": [
    {
     "e": "We had 55 percent possession.",
     "a": "كان عندنا حيازة 55%."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Look at the statistics.",
    "a": "بص على الإحصاءات."
   }
  ]
 },
 "U3-4-L05": {
  "id": "U3-4-L05",
  "titleEn": "Analyzing a half in five sentences",
  "goal": "تحلل شوط كامل في 5 جمل مرتبة.",
  "minutes": 26,
  "explain": [
   "الترتيب: 1) النتيجة. 2) الحيازة. 3) نقطة قوة. 4) نقطة ضعف. 5) التعديل.",
   "استخدم: In the first half…, We had…, Our problem was…, We need to…",
   "دي مهارة المدرب اللي بيفهم المباراة."
  ],
  "words": [
   {
    "en": "analyze",
    "ar": "يحلل",
    "pron": "أنالايز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Let's analyze the half.",
     "a": "خلينا نحلل الشوط"
    },
    "pitch": ""
   },
   {
    "en": "problem",
    "ar": "مشكلة",
    "pron": "پروبلم",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Our problem was the left side.",
     "a": "مشكلتنا كانت الناحية الشمال"
    },
    "pitch": ""
   },
   {
    "en": "need to",
    "ar": "محتاج",
    "pron": "نيد تو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We need to press earlier.",
     "a": "محتاجين نضغط بدري"
    },
    "pitch": ""
   },
   {
    "en": "chance",
    "ar": "فرصة",
    "pron": "تشانس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We had three chances.",
     "a": "كان عندنا 3 فرص"
    },
    "pitch": ""
   },
   {
    "en": "weakness",
    "ar": "نقطة ضعف",
    "pron": "ويكنس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Their weakness is the right side.",
     "a": "نقطة ضعفهم الناحية اليمين"
    },
    "pitch": ""
   },
   {
    "en": "control",
    "ar": "يتحكم",
    "pron": "كونترول",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "They control the middle.",
     "a": "هم بيتحكموا في الوسط"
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
     "e": "Our problem was time.",
     "a": "مشكلتنا كانت في الوقت."
    },
    {
     "e": "We need to start earlier.",
     "a": "محتاجين نبدأ بدري."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "In the first half we had possession but no chances.",
     "a": "في الشوط الأول كان عندنا حيازة بس من غير فرص."
    },
    {
     "e": "We need to press earlier in the second half.",
     "a": "محتاجين نضغط بدري في الشوط التاني."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "حلل شوط في 5 جمل",
    "model": "In the first half the score was zero-zero. We had 60 percent possession. Our strong point was the right side. Our problem was the final pass. We need to shoot earlier."
   },
   {
    "type": "say",
    "prompt": "قول التحليل للفريق",
    "model": "We had possession but no chances. Our problem was the final pass. We need to shoot earlier."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «analyze»؟",
    "options": [
     "مشكلة",
     "يحلل",
     "محتاج",
     "فرصة"
    ],
    "answer": 1,
    "why": "analyze = يحلل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مشكلة» — أنهي كلمة إنجليزية؟",
    "options": [
     "analyze",
     "need to",
     "problem",
     "chance"
    ],
    "answer": 2,
    "why": "مشكلة = problem"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "second",
     "earlier",
     "need",
     "the",
     "press",
     "half.",
     "We",
     "in",
     "to"
    ],
    "answer": "We need to press earlier in the second half.",
    "ar": "محتاجين نضغط بدري في الشوط التاني."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We need to start earlier.» — إيه معناها؟",
    "options": [
     "في الشوط الأول كان عندنا حيازة بس من غير فرص.",
     "مشكلتنا كانت في الوقت.",
     "هم بيتحكموا في الوسط.",
     "محتاجين نبدأ بدري."
    ],
    "answer": 3,
    "why": "الجملة معناها: محتاجين نبدأ بدري."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «محتاج» — أنهي جملة تقولها؟",
    "options": [
     "We need to press earlier.",
     "Let's analyze the half.",
     "Our problem was the left side.",
     "We had three chances."
    ],
    "answer": 0,
    "why": "محتاج = need to · We need to press earlier."
   }
  ],
  "quiz": [
   {
    "q": "weakness =؟",
    "options": [
     "نقطة ضعف",
     "نقطة قوة",
     "فرصة"
    ],
    "answer": 0,
    "why": "weakness = ضعف."
   },
   {
    "q": "«محتاجين نضغط بدري» =؟",
    "options": [
     "We need to drop.",
     "We need to press earlier.",
     "We need to press later."
    ],
    "answer": 1,
    "why": "need to press earlier."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "analyze",
     "back": "يحلل"
    },
    {
     "front": "problem",
     "back": "مشكلة"
    },
    {
     "front": "need to",
     "back": "محتاج"
    },
    {
     "front": "chance",
     "back": "فرصة"
    },
    {
     "front": "weakness",
     "back": "نقطة ضعف"
    },
    {
     "front": "control",
     "back": "يتحكم"
    }
   ],
   "prev": [
    "U3-4-L04"
   ]
  },
  "simpler": {
   "intro": "3 جمل: score, problem, need to.",
   "bullets": [
    "نتيجة · مشكلة · محتاج"
   ],
   "examples": [
    {
     "e": "We need to press earlier.",
     "a": "محتاجين نضغط بدري."
    }
   ]
  },
  "altExamples": [
   {
    "e": "They control the middle.",
    "a": "هم بيتحكموا في الوسط."
   }
  ]
 },
 "U3-4-L06": {
  "id": "U3-4-L06",
  "titleEn": "Future forms for plans",
  "goal": "تتكلم عن خططك بـ will و going to.",
  "minutes": 24,
  "explain": [
   "will = قرار لحظي أو توقع · going to = خطة متفق عليها.",
   "الجمل: We will press high. We are going to train tomorrow.",
   "في التحليل: They will attack on the left."
  ],
  "words": [
   {
    "en": "will",
    "ar": "هـ (مستقبل)",
    "pron": "ويل",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "We will press high.",
     "a": "هنضغط عالي"
    },
    "pitch": ""
   },
   {
    "en": "going to",
    "ar": "هـ (خطة)",
    "pron": "جوينج تو",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "We are going to train tomorrow.",
     "a": "هنتدرب بكرة"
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
     "e": "The match is tomorrow.",
     "a": "الماتش بكرة"
    },
    "pitch": ""
   },
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Next week we play away.",
     "a": "الأسبوع الجاي بنلعب بره"
    },
    "pitch": ""
   },
   {
    "en": "plan to",
    "ar": "مخطط لـ",
    "pron": "پلان تو",
    "pos": "فعل مساعد",
    "ipa": "",
    "ex": {
     "e": "We plan to change the shape.",
     "a": "مخططين نغير الشكل"
    },
    "pitch": ""
   },
   {
    "en": "probably",
    "ar": "غالبًا",
    "pron": "پروبابلي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "They will probably press.",
     "a": "غالبًا هيضغطوا"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "will / going to",
   "body": "will + فعل مجرد (توقع/قرار) · am/is/are going to + فعل (خطة).",
   "examples": [
    {
     "e": "We are going to train tomorrow.",
     "a": "هنتدرب بكرة."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I'm going to rest tomorrow.",
     "a": "هرتاح بكرة."
    },
    {
     "e": "I will call you.",
     "a": "هكلمك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We are going to press their left side.",
     "a": "هنضغط على ناحيتهم الشمال."
    },
    {
     "e": "They will probably play long balls.",
     "a": "غالبًا هيلعبوا كور طويلة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل عن خطة بكرة",
    "model": "We are going to train tomorrow. We will work on pressing. We will probably play a game."
   },
   {
    "type": "say",
    "prompt": "قول خطتك للأسبوع",
    "model": "Tomorrow we are going to train. Next week we will play away."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «will»؟",
    "options": [
     "هـ (خطة)",
     "هـ (مستقبل)",
     "بكرة",
     "الأسبوع الجاي"
    ],
    "answer": 1,
    "why": "will = هـ (مستقبل)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هـ (خطة)» — أنهي كلمة إنجليزية؟",
    "options": [
     "will",
     "tomorrow",
     "going to",
     "next week"
    ],
    "answer": 2,
    "why": "هـ (خطة) = going to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "side.",
     "going",
     "their",
     "We",
     "to",
     "left",
     "are",
     "press"
    ],
    "answer": "We are going to press their left side.",
    "ar": "هنضغط على ناحيتهم الشمال."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I will call you.» — إيه معناها؟",
    "options": [
     "غالبًا هيلعبوا كور طويلة.",
     "هرتاح بكرة.",
     "الأسبوع الجاي بنلعب بره.",
     "هكلمك."
    ],
    "answer": 3,
    "why": "الجملة معناها: هكلمك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بكرة» — أنهي جملة تقولها؟",
    "options": [
     "The match is tomorrow.",
     "We will press high.",
     "We are going to train tomorrow.",
     "Next week we play away."
    ],
    "answer": 0,
    "why": "بكرة = tomorrow · The match is tomorrow."
   }
  ],
  "quiz": [
   {
    "q": "«خطة متفق عليها» بتاخد؟",
    "options": [
     "will",
     "must",
     "going to"
    ],
    "answer": 2,
    "why": "going to للخطط."
   },
   {
    "q": "probably معناها؟",
    "options": [
     "غالبًا",
     "أكيد",
     "مستحيل"
    ],
    "answer": 0,
    "why": "probably = غالبًا."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "will",
     "back": "هـ (مستقبل)"
    },
    {
     "front": "going to",
     "back": "هـ (خطة)"
    },
    {
     "front": "tomorrow",
     "back": "بكرة"
    },
    {
     "front": "next week",
     "back": "الأسبوع الجاي"
    },
    {
     "front": "plan to",
     "back": "مخطط لـ"
    },
    {
     "front": "probably",
     "back": "غالبًا"
    }
   ],
   "prev": [
    "U3-4-L05"
   ]
  },
  "simpler": {
   "intro": "كلمتين: will, going to.",
   "bullets": [
    "هـ · هـ (خطة)"
   ],
   "examples": [
    {
     "e": "We will press.",
     "a": "هنضغط."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Next week we play away.",
    "a": "الأسبوع الجاي بنلعب بره."
   }
  ]
 },
 "U3-4-L07": {
  "id": "U3-4-L07",
  "titleEn": "Daily life: calling an academy",
  "goal": "تعمل مكالمة إنجليزي مع أكاديمية أو نادي.",
  "minutes": 24,
  "explain": [
   "البداية: Hello, this is Mohamed from Cairo. I'd like to ask about…",
   "الأسئلة: What time is the session? How much is it? Can I visit?",
   "النهاية: Thank you. I'll call again. Goodbye."
  ],
  "words": [
   {
    "en": "this is",
    "ar": "أنا (في التليفون)",
    "pron": "ذيس إز",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Hello, this is Mohamed.",
     "a": "ألو، أنا محمد"
    },
    "pitch": ""
   },
   {
    "en": "I'd like to",
    "ar": "عايز",
    "pron": "آيد لايك تو",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I'd like to ask about the sessions.",
     "a": "عايز أسأل عن الحصص"
    },
    "pitch": ""
   },
   {
    "en": "ask about",
    "ar": "يسأل عن",
    "pron": "آسك أباونت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I'm asking about prices.",
     "a": "بسأل عن الأسعار"
    },
    "pitch": ""
   },
   {
    "en": "price",
    "ar": "سعر",
    "pron": "برايس",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "What's the price?",
     "a": "السعر كام؟"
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
     "e": "Is it available on Friday?",
     "a": "متاح يوم الجمعة؟"
    },
    "pitch": ""
   },
   {
    "en": "visit",
    "ar": "يزور",
    "pron": "ڤيزيت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Can I visit the academy?",
     "a": "أقدر أزور الأكاديمية؟"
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
     "e": "I'll call back later.",
     "a": "هعاود الاتصال بعدين"
    },
    "pitch": ""
   },
   {
    "en": "goodbye",
    "ar": "مع السلامة",
    "pron": "جودباي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Thank you, goodbye.",
     "a": "شكرًا، مع السلامة"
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
     "e": "I'd like to ask about the price.",
     "a": "عايز أسأل عن السعر."
    },
    {
     "e": "Can I visit on Friday?",
     "a": "أقدر أزور يوم الجمعة؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Hello, this is Mohamed from Cairo. I'd like to ask about the under-14 sessions.",
     "a": "ألو، أنا محمد من القاهرة. عايز أسأل عن حصص تحت 14."
    },
    {
     "e": "Is the session available on Friday?",
     "a": "الحصة متاحة يوم الجمعة؟"
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 5 سطور لمكالمة",
    "model": "Hello, this is Mohamed. I'd like to ask about the sessions. What time is the session? What's the price? Thank you, goodbye."
   },
   {
    "type": "say",
    "prompt": "اعمل المكالمة بصوت عالي",
    "model": "Hello, this is Mohamed from Cairo. I'd like to ask about the under-14 sessions. Can I visit on Friday?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «this is»؟",
    "options": [
     "عايز",
     "أنا (في التليفون)",
     "يسأل عن",
     "سعر"
    ],
    "answer": 1,
    "why": "this is = أنا (في التليفون)"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «عايز» — أنهي كلمة إنجليزية؟",
    "options": [
     "this is",
     "ask about",
     "I'd like to",
     "price"
    ],
    "answer": 2,
    "why": "عايز = I'd like to"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Is",
     "available",
     "the",
     "on",
     "session",
     "Friday?"
    ],
    "answer": "Is the session available on Friday?",
    "ar": "الحصة متاحة يوم الجمعة؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Hello, this is Mohamed.» — إيه معناها؟",
    "options": [
     "ألو، أنا محمد من القاهرة. عايز أسأل عن حصص تحت 14.",
     "عايز أسأل عن السعر.",
     "أقدر أزور يوم الجمعة؟",
     "ألو، أنا محمد."
    ],
    "answer": 3,
    "why": "الجملة معناها: ألو، أنا محمد."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يسأل عن» — أنهي جملة تقولها؟",
    "options": [
     "I'm asking about prices.",
     "Hello, this is Mohamed.",
     "I'd like to ask about the sessions.",
     "What's the price?"
    ],
    "answer": 0,
    "why": "يسأل عن = ask about · I'm asking about prices."
   }
  ],
  "quiz": [
   {
    "q": "«عايز أسأل عن» =؟",
    "options": [
     "I need to pay",
     "I'd like to ask about",
     "I want to go"
    ],
    "answer": 1,
    "why": "I'd like to ask about."
   },
   {
    "q": "available معناها؟",
    "options": [
     "غالي",
     "بعيد",
     "متاح"
    ],
    "answer": 2,
    "why": "available = متاح."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "this is",
     "back": "أنا (في التليفون)"
    },
    {
     "front": "I'd like to",
     "back": "عايز"
    },
    {
     "front": "ask about",
     "back": "يسأل عن"
    },
    {
     "front": "price",
     "back": "سعر"
    },
    {
     "front": "available",
     "back": "متاح"
    },
    {
     "front": "visit",
     "back": "يزور"
    },
    {
     "front": "call back",
     "back": "يعاود الاتصال"
    },
    {
     "front": "goodbye",
     "back": "مع السلامة"
    }
   ],
   "prev": [
    "U3-4-L06"
   ]
  },
  "simpler": {
   "intro": "3 جمل: this is, I'd like, thank you.",
   "bullets": [
    "أنا · عايز · شكرًا"
   ],
   "examples": [
    {
     "e": "Hello, this is Mohamed.",
     "a": "ألو، أنا محمد."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I'll call back later.",
    "a": "هعاود الاتصال بعدين."
   }
  ]
 },
 "U3-4-L08": {
  "id": "U3-4-L08",
  "titleEn": "Listening: short match commentary",
  "goal": "تفهم تعليق مباراة قصير بالإنجليزي.",
  "minutes": 26,
  "explain": [
   "هتسمع: He plays it wide… a cross… and it's a goal!",
   "ركّز على الأفعال: plays, crosses, shoots, saves, scores.",
   "بعد السماع، اكتب 3 أحداث بالترتيب."
  ],
  "words": [
   {
    "en": "commentary",
    "ar": "تعليق",
    "pron": "كومنتری",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Short commentary.",
     "a": "تعليق قصير"
    },
    "pitch": ""
   },
   {
    "en": "plays it wide",
    "ar": "بيلعبها للجنب",
    "pron": "پليز إت وايد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He plays it wide.",
     "a": "بيلعبها للجنب"
    },
    "pitch": ""
   },
   {
    "en": "cross",
    "ar": "عرضية",
    "pron": "كروس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A cross into the box.",
     "a": "عرضية في المنطقة"
    },
    "pitch": ""
   },
   {
    "en": "shoots",
    "ar": "يسدد",
    "pron": "شوتس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He shoots!",
     "a": "بيسدد!"
    },
    "pitch": ""
   },
   {
    "en": "saves",
    "ar": "ينقذ",
    "pron": "سيڤز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The keeper saves.",
     "a": "الحارس بينقذ"
    },
    "pitch": ""
   },
   {
    "en": "scores",
    "ar": "يسجل",
    "pron": "سكورز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "And he scores!",
     "a": "وسجل!"
    },
    "pitch": ""
   },
   {
    "en": "header",
    "ar": "رأسية",
    "pron": "هيدَر",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "A header from the corner.",
     "a": "رأسية من الركنية"
    },
    "pitch": ""
   },
   {
    "en": "crowd",
    "ar": "الجمهور",
    "pron": "كرواد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "The crowd is loud.",
     "a": "الجمهور صوته عالي"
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
     "e": "He plays it safe.",
     "a": "بيلعبها بأمان."
    },
    {
     "e": "Great save!",
     "a": "إنقاذ رائع!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He plays it wide, the winger crosses, and the striker scores.",
     "a": "بيلعبها للجنب، الجناح بيعمل عرضية، والمهاجم بيسجل."
    },
    {
     "e": "The keeper saves with a header.",
     "a": "الحارس بينقذ رأسية."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 أحداث زي التعليق",
    "model": "He plays it wide. The winger crosses. The striker scores."
   },
   {
    "type": "say",
    "prompt": "علّق على هجمة في 4 جمل",
    "model": "He plays it wide. The winger crosses into the box. The striker shoots and scores. The crowd is loud."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «commentary»؟",
    "options": [
     "بيلعبها للجنب",
     "تعليق",
     "عرضية",
     "يسدد"
    ],
    "answer": 1,
    "why": "commentary = تعليق"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بيلعبها للجنب» — أنهي كلمة إنجليزية؟",
    "options": [
     "commentary",
     "cross",
     "plays it wide",
     "shoots"
    ],
    "answer": 2,
    "why": "بيلعبها للجنب = plays it wide"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "header.",
     "a",
     "with",
     "saves",
     "keeper",
     "The"
    ],
    "answer": "The keeper saves with a header.",
    "ar": "الحارس بينقذ رأسية."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Great save!» — إيه معناها؟",
    "options": [
     "بيلعبها للجنب، الجناح بيعمل عرضية، والمهاجم بيسجل.",
     "بيلعبها بأمان.",
     "رأسية من الركنية.",
     "إنقاذ رائع!"
    ],
    "answer": 3,
    "why": "الجملة معناها: إنقاذ رائع!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «عرضية» — أنهي جملة تقولها؟",
    "options": [
     "A cross into the box.",
     "Short commentary.",
     "He plays it wide.",
     "He shoots!"
    ],
    "answer": 0,
    "why": "عرضية = cross · A cross into the box."
   }
  ],
  "quiz": [
   {
    "q": "cross =؟",
    "options": [
     "عرضية",
     "رأسية",
     "تسديدة"
    ],
    "answer": 0,
    "why": "cross = عرضية."
   },
   {
    "q": "«بيسدد» =؟",
    "options": [
     "scores",
     "shoots",
     "saves"
    ],
    "answer": 1,
    "why": "shoots."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "commentary",
     "back": "تعليق"
    },
    {
     "front": "plays it wide",
     "back": "بيلعبها للجنب"
    },
    {
     "front": "cross",
     "back": "عرضية"
    },
    {
     "front": "shoots",
     "back": "يسدد"
    },
    {
     "front": "saves",
     "back": "ينقذ"
    },
    {
     "front": "scores",
     "back": "يسجل"
    },
    {
     "front": "header",
     "back": "رأسية"
    },
    {
     "front": "crowd",
     "back": "الجمهور"
    }
   ],
   "prev": [
    "U3-4-L07"
   ]
  },
  "simpler": {
   "intro": "3 أفعال: shoots, saves, scores.",
   "bullets": [
    "يسدد · ينقذ · يسجل"
   ],
   "examples": [
    {
     "e": "He shoots and scores.",
     "a": "بيسدد وبيسجل."
    }
   ]
  },
  "altExamples": [
   {
    "e": "A header from the corner.",
    "a": "رأسية من الركنية."
   }
  ]
 },
 "U3-4-L09": {
  "id": "U3-4-L09",
  "titleEn": "Writing a short match report",
  "goal": "تكتب تقرير مباراة قصير بأسلوب محترف.",
  "minutes": 28,
  "explain": [
   "التقرير: النتيجة · الهدف/الأهداف · أفضل لاعب · نقطة التحول · تعليق المدرب.",
   "الجمل: We won two-one. The turning point was the penalty.",
   "5 جمل كفاية لتقرير واضح."
  ],
  "words": [
   {
    "en": "match report",
    "ar": "تقرير مباراة",
    "pron": "ماتش رِپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A short match report.",
     "a": "تقرير مباراة قصير"
    },
    "pitch": ""
   },
   {
    "en": "won",
    "ar": "كسب",
    "pron": "وون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We won two-one.",
     "a": "كسبنا 2-1"
    },
    "pitch": ""
   },
   {
    "en": "lost",
    "ar": "خسر",
    "pron": "لوست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We lost one-nil.",
     "a": "خسرنا 1-0"
    },
    "pitch": ""
   },
   {
    "en": "turning point",
    "ar": "نقطة التحول",
    "pron": "تَرنينج پوينت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The turning point was the penalty.",
     "a": "نقطة التحول كانت ضربة الجزاء"
    },
    "pitch": ""
   },
   {
    "en": "man of the match",
    "ar": "أفضل لاعب",
    "pron": "مان أوف ذا ماتش",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He was man of the match.",
     "a": "كان أفضل لاعب"
    },
    "pitch": ""
   },
   {
    "en": "clean sheet",
    "ar": "شبكة نظيفة",
    "pron": "كلين شيت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We kept a clean sheet. The coach said we were compact.",
     "a": "المدرب قال إننا كنا قريبين"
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
     "e": "We won the contract.",
     "a": "كسبنا العقد."
    },
    {
     "e": "That was the turning point.",
     "a": "دي كانت نقطة التحول."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We won two-one. The turning point was the penalty. Our striker was man of the match.",
     "a": "كسبنا 2-1. نقطة التحول كانت ضربة الجزاء. مهاجمنا كان أفضل لاعب."
    },
    {
     "e": "The coach said we were compact.",
     "a": "المدرب قال إننا كنا قريبين."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقرير مباراة 5 جمل",
    "model": "We won two-one. We scored in the first half from a corner. They equalised from a penalty. The turning point was our second goal. Our striker was man of the match."
   },
   {
    "type": "say",
    "prompt": "اقرأ التقرير بصوت عالي",
    "model": "We won two-one. The turning point was our second goal. Our striker was man of the match."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «match report»؟",
    "options": [
     "كسب",
     "تقرير مباراة",
     "خسر",
     "نقطة التحول"
    ],
    "answer": 1,
    "why": "match report = تقرير مباراة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كسب» — أنهي كلمة إنجليزية؟",
    "options": [
     "match report",
     "lost",
     "won",
     "turning point"
    ],
    "answer": 2,
    "why": "كسب = won"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "coach",
     "The",
     "compact.",
     "were",
     "we",
     "said"
    ],
    "answer": "The coach said we were compact.",
    "ar": "المدرب قال إننا كنا قريبين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «We lost one-nil.» — إيه معناها؟",
    "options": [
     "كسبنا 2-1. نقطة التحول كانت ضربة الجزاء. مهاجمنا كان أفضل لاعب.",
     "كسبنا العقد.",
     "دي كانت نقطة التحول.",
     "خسرنا 1-0."
    ],
    "answer": 3,
    "why": "الجملة معناها: خسرنا 1-0."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «خسر» — أنهي جملة تقولها؟",
    "options": [
     "We lost one-nil.",
     "A short match report.",
     "We won two-one.",
     "The turning point was the penalty."
    ],
    "answer": 0,
    "why": "خسر = lost · We lost one-nil."
   }
  ],
  "quiz": [
   {
    "q": "turning point =؟",
    "options": [
     "أفضل لاعب",
     "النتيجة",
     "نقطة التحول"
    ],
    "answer": 2,
    "why": "turning point."
   },
   {
    "q": "«كسبنا» =؟",
    "options": [
     "We won",
     "We lost",
     "We drew"
    ],
    "answer": 0,
    "why": "won = كسبنا."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "match report",
     "back": "تقرير مباراة"
    },
    {
     "front": "won",
     "back": "كسب"
    },
    {
     "front": "lost",
     "back": "خسر"
    },
    {
     "front": "turning point",
     "back": "نقطة التحول"
    },
    {
     "front": "man of the match",
     "back": "أفضل لاعب"
    },
    {
     "front": "clean sheet",
     "back": "شبكة نظيفة"
    }
   ],
   "prev": [
    "U3-4-L08"
   ]
  },
  "simpler": {
   "intro": "3 عناصر: score, turning point, man of the match.",
   "bullets": [
    "نتيجة · تحول · أفضل لاعب"
   ],
   "examples": [
    {
     "e": "We won two-one.",
     "a": "كسبنا 2-1."
    }
   ]
  },
  "altExamples": [
   {
    "e": "We lost one-nil.",
    "a": "خسرنا 1-0."
   }
  ]
 },
 "U3-4-L10": {
  "id": "U3-4-L10",
  "titleEn": "Review and test",
  "goal": "تراجع الوحدة وتختبر نفسك في تحليل المباراة.",
  "minutes": 20,
  "explain": [
   "مراجعة: match words, events, comparatives, statistics, analysis, future, phone calls, commentary, report.",
   "اختبر نفسك: اكتب تقرير 5 جمل وإحصاءتين من غير ما تبص.",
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
    "pos": "صفة",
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
    "en": "confident",
    "ar": "واثق",
    "pron": "كونفيدنت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I feel confident.",
     "a": "حاسس بثقة"
    },
    "pitch": ""
   },
   {
    "en": "practice",
    "ar": "ممارسة",
    "pron": "پراكتِس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Practice every day.",
     "a": "اتمرن كل يوم"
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
     "e": "I'm ready for the next unit.",
     "a": "جاهز للوحدة الجاية."
    },
    {
     "e": "Practice every day.",
     "a": "اتمرن كل يوم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Let's review the match report.",
     "a": "خلينا نراجع تقرير المباراة."
    },
    {
     "e": "You improved a lot this month.",
     "a": "اتحسنت كتير الشهر ده."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب تقرير 5 جمل + إحصاءتين",
    "model": "We drew one-one. We had 60 percent possession but only two shots on target. Their goal came from a corner. Our problem was the final pass. Next week we are going to work on finishing."
   },
   {
    "type": "say",
    "prompt": "حلل المباراة في دقيقة",
    "model": "We drew one-one. We had possession but few shots on target. Next week we are going to work on finishing."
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
     "جاهز",
     "يتحسن"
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
     "ready",
     "test",
     "improve"
    ],
    "answer": 2,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "match",
     "report.",
     "Let's",
     "review",
     "the"
    ],
    "answer": "Let's review the match report.",
    "ar": "خلينا نراجع تقرير المباراة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «You improved a lot.» — إيه معناها؟",
    "options": [
     "اتحسنت كتير الشهر ده.",
     "جاهز للوحدة الجاية.",
     "اتمرن كل يوم.",
     "اتحسنت كتير."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتحسنت كتير."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «جاهز» — أنهي جملة تقولها؟",
    "options": [
     "I'm ready.",
     "Let's review the unit.",
     "A short test.",
     "You improved a lot."
    ],
    "answer": 0,
    "why": "جاهز = ready · I'm ready."
   }
  ],
  "quiz": [
   {
    "q": "possession =؟",
    "options": [
     "خطأ",
     "حيازة",
     "تسديد"
    ],
    "answer": 1,
    "why": "حيازة."
   },
   {
    "q": "«خطة متفق عليها» =؟",
    "options": [
     "will",
     "can",
     "going to"
    ],
    "answer": 2,
    "why": "going to."
   },
   {
    "q": "turning point =؟",
    "options": [
     "نقطة التحول",
     "النتيجة",
     "الحكم"
    ],
    "answer": 0,
    "why": "نقطة التحول."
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
     "front": "confident",
     "back": "واثق"
    },
    {
     "front": "practice",
     "back": "ممارسة"
    }
   ],
   "prev": [
    "U3-4-L09"
   ]
  },
  "simpler": {
   "intro": "راجع: score, shots, report.",
   "bullets": [
    "نتيجة · تسديدات · تقرير"
   ],
   "examples": [
    {
     "e": "We drew one-one.",
     "a": "تعادلنا 1-1."
    }
   ]
  },
  "altExamples": [
   {
    "e": "You improved a lot.",
    "a": "اتحسنت كتير."
   }
  ]
 },
 "U3-5-L01": {
  "id": "U3-5-L01",
  "titleEn": "Greeting a parent politely",
  "goal": "تحيي ولي الأمر بأدب وتفتح كلام.",
  "minutes": 22,
  "explain": [
   "التحية: Good evening, Mr Ahmed. Nice to see you. How are you?",
   "الفتح: Thanks for coming. I'd like to talk about Omar's progress.",
   "الأدب بيبني ثقة الأهل."
  ],
  "words": [
   {
    "en": "Good evening",
    "ar": "مساء الخير",
    "pron": "جود إيڤنينج",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Good evening, Mr Ahmed.",
     "a": "مساء الخير يا أستاذ أحمد"
    },
    "pitch": ""
   },
   {
    "en": "Mr",
    "ar": "أستاذ/سيد",
    "pron": "مِستَر",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Mr Ahmed.",
     "a": "أستاذ أحمد"
    },
    "pitch": ""
   },
   {
    "en": "nice to see you",
    "ar": "سعيد بشوفتك",
    "pron": "نايس تو سي يو",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Nice to see you.",
     "a": "سعيد بشوفتك"
    },
    "pitch": ""
   },
   {
    "en": "thanks for coming",
    "ar": "شكرًا لمجيئك",
    "pron": "ثانكس فور كَمينج",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Thanks for coming.",
     "a": "شكرًا لمجيئك"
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
     "e": "Omar's progress is good.",
     "a": "تقدم عمر كويس"
    },
    "pitch": ""
   },
   {
    "en": "please",
    "ar": "لو سمحت",
    "pron": "پليز",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Please, sit down.",
     "a": "لو سمحت، اقعد"
    },
    "pitch": ""
   },
   {
    "en": "welcome",
    "ar": "أهلًا",
    "pron": "ويلكَم",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Welcome to the academy.",
     "a": "أهلًا في الأكاديمية"
    },
    "pitch": ""
   },
   {
    "en": "talk about",
    "ar": "يتكلم عن",
    "pron": "توك أباونت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I'd like to talk about Omar.",
     "a": "عايز أتكلم عن عمر"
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
     "e": "Nice to see you.",
     "a": "سعيد بشوفتك."
    },
    {
     "e": "Thanks for coming.",
     "a": "شكرًا لمجيئك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Good evening, Mr Ahmed. Thanks for coming. I'd like to talk about Omar's progress.",
     "a": "مساء الخير يا أستاذ أحمد. شكرًا لمجيئك. عايز أتكلم عن تقدم عمر."
    },
    {
     "e": "Please, sit down. Welcome.",
     "a": "لو سمحت اقعد. أهلًا."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل تحية وفتح",
    "model": "Good evening, Mr Ahmed. Nice to see you. Thanks for coming. I'd like to talk about Omar's progress."
   },
   {
    "type": "say",
    "prompt": "استقبل ولي أمر بصوت عالي",
    "model": "Good evening. Thanks for coming. Please, sit down. How are you?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «Good evening»؟",
    "options": [
     "أستاذ/سيد",
     "مساء الخير",
     "سعيد بشوفتك",
     "شكرًا لمجيئك"
    ],
    "answer": 1,
    "why": "Good evening = مساء الخير"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «أستاذ/سيد» — أنهي كلمة إنجليزية؟",
    "options": [
     "Good evening",
     "nice to see you",
     "Mr",
     "thanks for coming"
    ],
    "answer": 2,
    "why": "أستاذ/سيد = Mr"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Welcome.",
     "down.",
     "sit",
     "Please,"
    ],
    "answer": "Please, sit down. Welcome.",
    "ar": "لو سمحت اقعد. أهلًا."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Nice to see you.» — إيه معناها؟",
    "options": [
     "مساء الخير يا أستاذ أحمد. شكرًا لمجيئك. عايز أتكلم عن تقدم عمر.",
     "شكرًا لمجيئك.",
     "أهلًا في الأكاديمية.",
     "سعيد بشوفتك."
    ],
    "answer": 3,
    "why": "الجملة معناها: سعيد بشوفتك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «سعيد بشوفتك» — أنهي جملة تقولها؟",
    "options": [
     "Nice to see you.",
     "Good evening, Mr Ahmed.",
     "Mr Ahmed.",
     "Thanks for coming."
    ],
    "answer": 0,
    "why": "سعيد بشوفتك = nice to see you · Nice to see you."
   }
  ],
  "quiz": [
   {
    "q": "«شكرًا لمجيئك» =؟",
    "options": [
     "Welcome back.",
     "Thanks for coming.",
     "Nice to see you."
    ],
    "answer": 1,
    "why": "Thanks for coming."
   },
   {
    "q": "progress معناها؟",
    "options": [
     "مشكلة",
     "مباراة",
     "تقدم"
    ],
    "answer": 2,
    "why": "progress = تقدم."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "Good evening",
     "back": "مساء الخير"
    },
    {
     "front": "Mr",
     "back": "أستاذ/سيد"
    },
    {
     "front": "nice to see you",
     "back": "سعيد بشوفتك"
    },
    {
     "front": "thanks for coming",
     "back": "شكرًا لمجيئك"
    },
    {
     "front": "progress",
     "back": "تقدم"
    },
    {
     "front": "please",
     "back": "لو سمحت"
    },
    {
     "front": "welcome",
     "back": "أهلًا"
    },
    {
     "front": "talk about",
     "back": "يتكلم عن"
    }
   ],
   "prev": [
    "U3-4-L10"
   ]
  },
  "simpler": {
   "intro": "3 جمل: Good evening, thanks, please.",
   "bullets": [
    "مساء الخير · شكرًا · لو سمحت"
   ],
   "examples": [
    {
     "e": "Good evening, Mr Ahmed.",
     "a": "مساء الخير يا أستاذ أحمد."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Welcome to the academy.",
    "a": "أهلًا في الأكاديمية."
   }
  ]
 },
 "U3-5-L02": {
  "id": "U3-5-L02",
  "titleEn": "Describing progress positively",
  "goal": "توصف تقدم اللاعب بكلام إيجابي ودقيق.",
  "minutes": 24,
  "explain": [
   "الجمل: He has improved a lot. He is more confident now. He needs to work on his left foot.",
   "الصيغة: نقطة قوة + نقطة تطوير.",
   "دايمًا ابدأ بالحلو."
  ],
  "words": [
   {
    "en": "improved",
    "ar": "اتحسن",
    "pron": "إمپروڤد",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He has improved a lot.",
     "a": "اتحسن كتير"
    },
    "pitch": ""
   },
   {
    "en": "confident",
    "ar": "واثق",
    "pron": "كونفيدنت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "He is more confident now.",
     "a": "بقى واثق أكتر"
    },
    "pitch": ""
   },
   {
    "en": "work on",
    "ar": "يشتغل على",
    "pron": "ويرك أون",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He needs to work on his left foot.",
     "a": "محتاج يشتغل على رجله الشمال"
    },
    "pitch": ""
   },
   {
    "en": "strong",
    "ar": "قوي",
    "pron": "سترونج",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "He is strong in the air.",
     "a": "قوي في الهوا"
    },
    "pitch": ""
   },
   {
    "en": "improve",
    "ar": "يحسن",
    "pron": "إمپروڤ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "We want to improve his first touch.",
     "a": "عايزين نحسن أول لمسة عنده"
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
     "e": "He improved a lot.",
     "a": "اتحسن كتير"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "صيغة التقدم",
   "body": "has + improved (اتحسن) · is more + صفة (بقى أكتر…) · needs to + فعل (محتاج).",
   "examples": [
    {
     "e": "He has improved a lot.",
     "a": "اتحسن كتير."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "You have improved a lot.",
     "a": "اتحسنت كتير."
    },
    {
     "e": "You need to work on your English.",
     "a": "محتاج تشتغل على إنجليزيك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Omar has improved a lot. He is more confident on the ball. He needs to work on his left foot.",
     "a": "عمر اتحسن كتير. بقى واثق أكتر بالكورة. محتاج يشتغل على رجله الشمال."
    },
    {
     "e": "He is strong in the air.",
     "a": "قوي في الهوا."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل تقدم للاعب",
    "model": "He has improved a lot. He is more confident now. He needs to work on his left foot."
   },
   {
    "type": "say",
    "prompt": "قول التقدم لولي الأمر",
    "model": "Omar has improved a lot. He is strong in the air. He needs to work on his first touch."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «improved»؟",
    "options": [
     "واثق",
     "اتحسن",
     "يشتغل على",
     "قوي"
    ],
    "answer": 1,
    "why": "improved = اتحسن"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «واثق» — أنهي كلمة إنجليزية؟",
    "options": [
     "improved",
     "work on",
     "confident",
     "strong"
    ],
    "answer": 2,
    "why": "واثق = confident"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "strong",
     "is",
     "air.",
     "He",
     "the",
     "in"
    ],
    "answer": "He is strong in the air.",
    "ar": "قوي في الهوا."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He has improved a lot.» — إيه معناها؟",
    "options": [
     "عمر اتحسن كتير. بقى واثق أكتر بالكورة. محتاج يشتغل على رجله الشمال.",
     "اتحسنت كتير.",
     "محتاج تشتغل على إنجليزيك.",
     "اتحسن كتير."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتحسن كتير."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يشتغل على» — أنهي جملة تقولها؟",
    "options": [
     "He needs to work on his left foot.",
     "He has improved a lot.",
     "He is more confident now.",
     "He is strong in the air."
    ],
    "answer": 0,
    "why": "يشتغل على = work on · He needs to work on his left foot."
   }
  ],
  "quiz": [
   {
    "q": "«محتاج يشتغل على» =؟",
    "options": [
     "He needs to work on",
     "He has improved",
     "He is strong in"
    ],
    "answer": 0,
    "why": "needs to work on."
   },
   {
    "q": "confident معناها؟",
    "options": [
     "سريع",
     "واثق",
     "متعب"
    ],
    "answer": 1,
    "why": "confident = واثق."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "improved",
     "back": "اتحسن"
    },
    {
     "front": "confident",
     "back": "واثق"
    },
    {
     "front": "work on",
     "back": "يشتغل على"
    },
    {
     "front": "strong",
     "back": "قوي"
    },
    {
     "front": "improve",
     "back": "يحسن"
    },
    {
     "front": "a lot",
     "back": "كتير"
    }
   ],
   "prev": [
    "U3-5-L01"
   ]
  },
  "simpler": {
   "intro": "3 جمل: improved, confident, needs to.",
   "bullets": [
    "اتحسن · واثق · محتاج"
   ],
   "examples": [
    {
     "e": "He has improved a lot.",
     "a": "اتحسن كتير."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He is strong in the air.",
    "a": "قوي في الهوا."
   }
  ]
 },
 "U3-5-L03": {
  "id": "U3-5-L03",
  "titleEn": "Polite requests and apologies",
  "goal": "تطلب بأدب وتعتذر بشكل محترم.",
  "minutes": 22,
  "explain": [
   "الطلب: Could you…? Would you mind…? Can I… please?",
   "الاعتذار: I'm sorry about… I apologize for… It won't happen again.",
   "الأدب بيمنع سوء الفهم."
  ],
  "words": [
   {
    "en": "Could you",
    "ar": "ممكن حضرتك",
    "pron": "كود يو",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Could you wait a moment?",
     "a": "ممكن تستنى لحظة؟"
    },
    "pitch": ""
   },
   {
    "en": "Would you mind",
    "ar": "ممكن لو مش مشكلة",
    "pron": "وود يو مايند",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Would you mind waiting?",
     "a": "ممكن تستنى؟"
    },
    "pitch": ""
   },
   {
    "en": "I'm sorry about",
    "ar": "آسف على",
    "pron": "آيم سوري أباونت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I'm sorry about the delay.",
     "a": "آسف على التأخير"
    },
    "pitch": ""
   },
   {
    "en": "apologize",
    "ar": "أعتذر",
    "pron": "أپولوجايز",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I apologize for the mistake.",
     "a": "أعتذر عن الغلط"
    },
    "pitch": ""
   },
   {
    "en": "won't happen again",
    "ar": "مش هيتكرر",
    "pron": "وونت هاپَن أجين",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "It won't happen again.",
     "a": "مش هيتكرر"
    },
    "pitch": ""
   },
   {
    "en": "excuse me",
    "ar": "لو سمحت",
    "pron": "إكسكيوز مي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Excuse me, could I ask?",
     "a": "لو سمحت، ممكن أسأل؟"
    },
    "pitch": ""
   },
   {
    "en": "of course",
    "ar": "طبعًا",
    "pron": "أوف كورس",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Of course, no problem.",
     "a": "طبعًا، مفيش مشكلة"
    },
    "pitch": ""
   },
   {
    "en": "no problem",
    "ar": "مفيش مشكلة",
    "pron": "نو پروبلم",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "No problem at all.",
     "a": "مفيش مشكلة خالص"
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
     "e": "Could you repeat that, please?",
     "a": "ممكن تعيدها لو سمحت؟"
    },
    {
     "e": "I'm sorry about the delay.",
     "a": "آسف على التأخير."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Could you bring the cones, please?",
     "a": "ممكن تجيب الكونات لو سمحت؟"
    },
    {
     "e": "I apologize for the late start. It won't happen again.",
     "a": "أعتذر على البداية المتأخرة. مش هيتكرر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب طلبين واعتذار",
    "model": "Could you wait a moment, please? Would you mind waiting? I'm sorry about the delay. It won't happen again."
   },
   {
    "type": "say",
    "prompt": "اعتذر لولي أمر بصوت عالي",
    "model": "I'm sorry about the delay. It won't happen again. Of course, no problem."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «Could you»؟",
    "options": [
     "ممكن لو مش مشكلة",
     "ممكن حضرتك",
     "آسف على",
     "أعتذر"
    ],
    "answer": 1,
    "why": "Could you = ممكن حضرتك"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «ممكن لو مش مشكلة» — أنهي كلمة إنجليزية؟",
    "options": [
     "Could you",
     "I'm sorry about",
     "Would you mind",
     "apologize"
    ],
    "answer": 2,
    "why": "ممكن لو مش مشكلة = Would you mind"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Could",
     "please?",
     "cones,",
     "the",
     "bring",
     "you"
    ],
    "answer": "Could you bring the cones, please?",
    "ar": "ممكن تجيب الكونات لو سمحت؟"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I'm sorry about the delay.» — إيه معناها؟",
    "options": [
     "أعتذر على البداية المتأخرة. مش هيتكرر.",
     "ممكن تعيدها لو سمحت؟",
     "طبعًا، مفيش مشكلة.",
     "آسف على التأخير."
    ],
    "answer": 3,
    "why": "الجملة معناها: آسف على التأخير."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «آسف على» — أنهي جملة تقولها؟",
    "options": [
     "I'm sorry about the delay.",
     "Could you wait a moment?",
     "Would you mind waiting?",
     "I apologize for the mistake."
    ],
    "answer": 0,
    "why": "آسف على = I'm sorry about · I'm sorry about the delay."
   }
  ],
  "quiz": [
   {
    "q": "«مش هيتكرر» =؟",
    "options": [
     "I apologize.",
     "Of course.",
     "It won't happen again."
    ],
    "answer": 2,
    "why": "won't happen again."
   },
   {
    "q": "apologize =؟",
    "options": [
     "أعتذر",
     "أشكر",
     "أطلب"
    ],
    "answer": 0,
    "why": "apologize = أعتذر."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "Could you",
     "back": "ممكن حضرتك"
    },
    {
     "front": "Would you mind",
     "back": "ممكن لو مش مشكلة"
    },
    {
     "front": "I'm sorry about",
     "back": "آسف على"
    },
    {
     "front": "apologize",
     "back": "أعتذر"
    },
    {
     "front": "won't happen again",
     "back": "مش هيتكرر"
    },
    {
     "front": "excuse me",
     "back": "لو سمحت"
    },
    {
     "front": "of course",
     "back": "طبعًا"
    },
    {
     "front": "no problem",
     "back": "مفيش مشكلة"
    }
   ],
   "prev": [
    "U3-5-L02"
   ]
  },
  "simpler": {
   "intro": "3 عبارات: Could you, sorry, no problem.",
   "bullets": [
    "ممكن · آسف · مفيش مشكلة"
   ],
   "examples": [
    {
     "e": "Could you wait, please?",
     "a": "ممكن تستنى لو سمحت؟"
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
 "U3-5-L04": {
  "id": "U3-5-L04",
  "titleEn": "A three-minute parent meeting",
  "goal": "تدير اجتماع 3 دقايق مع ولي أمر.",
  "minutes": 26,
  "explain": [
   "الهيكل: تحية (30ث) · نقطة قوة (45ث) · نقطة تطوير (45ث) · خطة (30ث) · سؤال (30ث).",
   "الجمل: He is doing well. We are working on his first touch. Do you have any questions?",
   "الاجتماع القصير الواضح أفضل من الطويل."
  ],
  "words": [
   {
    "en": "meeting",
    "ar": "اجتماع",
    "pron": "ميتينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A short meeting.",
     "a": "اجتماع قصير"
    },
    "pitch": ""
   },
   {
    "en": "doing well",
    "ar": "بيقدم كويس",
    "pron": "دوينج ويل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He is doing well.",
     "a": "بيقدم كويس"
    },
    "pitch": ""
   },
   {
    "en": "working on",
    "ar": "بنشتغل على",
    "pron": "ويركينج أون",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We are working on his touch.",
     "a": "بنشتغل على لمساته"
    },
    "pitch": ""
   },
   {
    "en": "any questions",
    "ar": "أي أسئلة",
    "pron": "إني كوِسچنز",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Do you have any questions?",
     "a": "عندك أي أسئلة؟"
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
     "e": "The plan for next month.",
     "a": "خطة الشهر الجاي"
    },
    "pitch": ""
   },
   {
    "en": "support",
    "ar": "دعم",
    "pron": "سوپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We need your support at home.",
     "a": "محتاجين دعمك في البيت"
    },
    "pitch": ""
   },
   {
    "en": "thank you",
    "ar": "شكرًا",
    "pron": "ثانك يو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Thank you for your time.",
     "a": "شكرًا على وقتك"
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
     "e": "He is doing well at school.",
     "a": "بيقدم كويس في المدرسة."
    },
    {
     "e": "Do you have any questions?",
     "a": "عندك أي أسئلة؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Omar is doing well. We are working on his first touch. Do you have any questions?",
     "a": "عمر بيقدم كويس. بنشتغل على أول لمسة. عندك أي أسئلة؟"
    },
    {
     "e": "Thank you for your time.",
     "a": "شكرًا على وقتك."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب سكريبت اجتماع 5 سطور",
    "model": "Good evening. Omar is doing well. He is strong in the air. We are working on his first touch. Do you have any questions?"
   },
   {
    "type": "say",
    "prompt": "اعمل الاجتماع بصوت عالي",
    "model": "Good evening. Thanks for coming. Omar is doing well. We are working on his left foot. Do you have any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «meeting»؟",
    "options": [
     "بيقدم كويس",
     "اجتماع",
     "بنشتغل على",
     "أي أسئلة"
    ],
    "answer": 1,
    "why": "meeting = اجتماع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بيقدم كويس» — أنهي كلمة إنجليزية؟",
    "options": [
     "meeting",
     "working on",
     "doing well",
     "any questions"
    ],
    "answer": 2,
    "why": "بيقدم كويس = doing well"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Thank",
     "time.",
     "your",
     "for",
     "you"
    ],
    "answer": "Thank you for your time.",
    "ar": "شكرًا على وقتك."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He is doing well.» — إيه معناها؟",
    "options": [
     "عمر بيقدم كويس. بنشتغل على أول لمسة. عندك أي أسئلة؟",
     "بيقدم كويس في المدرسة.",
     "عندك أي أسئلة؟",
     "بيقدم كويس."
    ],
    "answer": 3,
    "why": "الجملة معناها: بيقدم كويس."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بنشتغل على» — أنهي جملة تقولها؟",
    "options": [
     "We are working on his touch.",
     "A short meeting.",
     "He is doing well.",
     "Do you have any questions?"
    ],
    "answer": 0,
    "why": "بنشتغل على = working on · We are working on his touch."
   }
  ],
  "quiz": [
   {
    "q": "doing well =؟",
    "options": [
     "غايب",
     "بيقدم كويس",
     "مريض"
    ],
    "answer": 1,
    "why": "doing well."
   },
   {
    "q": "«عندك أي أسئلة؟» =؟",
    "options": [
     "Do you have time?",
     "Do you play football?",
     "Do you have any questions?"
    ],
    "answer": 2,
    "why": "any questions."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "meeting",
     "back": "اجتماع"
    },
    {
     "front": "doing well",
     "back": "بيقدم كويس"
    },
    {
     "front": "working on",
     "back": "بنشتغل على"
    },
    {
     "front": "any questions",
     "back": "أي أسئلة"
    },
    {
     "front": "plan",
     "back": "خطة"
    },
    {
     "front": "support",
     "back": "دعم"
    },
    {
     "front": "thank you",
     "back": "شكرًا"
    }
   ],
   "prev": [
    "U3-5-L03"
   ]
  },
  "simpler": {
   "intro": "3 جمل: doing well, working on, questions.",
   "bullets": [
    "كويس · بنشتغل · أسئلة"
   ],
   "examples": [
    {
     "e": "He is doing well.",
     "a": "بيقدم كويس."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Thank you for your time.",
    "a": "شكرًا على وقتك."
   }
  ]
 },
 "U3-5-L05": {
  "id": "U3-5-L05",
  "titleEn": "The questions parents ask",
  "goal": "تفهم أسئلة الأهل وترد عليها بثقة.",
  "minutes": 24,
  "explain": [
   "أسئلة شائعة: Is he improving? Will he play? How can I help at home?",
   "الردود: Yes, he is improving. He will play on Friday. He can practice at home.",
   "الرد الواضح بيطمن الأهل."
  ],
  "words": [
   {
    "en": "Is he improving?",
    "ar": "بيتحسن؟",
    "pron": "إز هي إمپروڤينج",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Is he improving?",
     "a": "هو بيتحسن؟"
    },
    "pitch": ""
   },
   {
    "en": "Will he play?",
    "ar": "هيلعب؟",
    "pron": "ويل هي پلاي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Will he play on Friday?",
     "a": "هيلعب الجمعة؟"
    },
    "pitch": ""
   },
   {
    "en": "How can I help?",
    "ar": "أساعد إزاي؟",
    "pron": "هاو كان آي هيلپ",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "How can I help at home?",
     "a": "أساعد في البيت إزاي؟"
    },
    "pitch": ""
   },
   {
    "en": "practice",
    "ar": "يتمرن",
    "pron": "پراكتِس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "He can practice at home.",
     "a": "يقدر يتمرن في البيت"
    },
    "pitch": ""
   },
   {
    "en": "of course",
    "ar": "طبعًا",
    "pron": "أوف كورس",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Of course he will play.",
     "a": "طبعًا هيلعب"
    },
    "pitch": ""
   },
   {
    "en": "I think",
    "ar": "أنا شايف",
    "pron": "آي ثينك",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I think he is ready.",
     "a": "أنا شايف إنه جاهز"
    },
    "pitch": ""
   },
   {
    "en": "at home",
    "ar": "في البيت",
    "pron": "آت هوم",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Practice at home.",
     "a": "تمرين في البيت"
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
     "e": "Is he improving at school?",
     "a": "بيتحسن في المدرسة؟"
    },
    {
     "e": "How can I help?",
     "a": "أساعد إزاي؟"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Yes, he is improving. He will play on Friday.",
     "a": "أيوه بيتحسن. هيلعب الجمعة."
    },
    {
     "e": "He can practice his first touch at home.",
     "a": "يقدر يتمرن على أول لمسة في البيت."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 أسئلة و3 ردود",
    "model": "Is he improving? Yes, he is improving a lot. Will he play? He will play on Friday. How can I help? He can practice at home."
   },
   {
    "type": "say",
    "prompt": "رد على 3 أسئلة بصوت عالي",
    "model": "Yes, he is improving. Of course he will play. He can practice at home."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «Is he improving?»؟",
    "options": [
     "هيلعب؟",
     "بيتحسن؟",
     "أساعد إزاي؟",
     "يتمرن"
    ],
    "answer": 1,
    "why": "Is he improving? = بيتحسن؟"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «هيلعب؟» — أنهي كلمة إنجليزية؟",
    "options": [
     "Is he improving?",
     "How can I help?",
     "Will he play?",
     "practice"
    ],
    "answer": 2,
    "why": "هيلعب؟ = Will he play?"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "improving.",
     "He",
     "will",
     "play",
     "on",
     "Friday.",
     "Yes,",
     "he",
     "is"
    ],
    "answer": "Yes, he is improving. He will play on Friday.",
    "ar": "أيوه بيتحسن. هيلعب الجمعة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «How can I help?» — إيه معناها؟",
    "options": [
     "يقدر يتمرن على أول لمسة في البيت.",
     "بيتحسن في المدرسة؟",
     "أنا شايف إنه جاهز.",
     "أساعد إزاي؟"
    ],
    "answer": 3,
    "why": "الجملة معناها: أساعد إزاي؟"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أساعد إزاي؟» — أنهي جملة تقولها؟",
    "options": [
     "How can I help at home?",
     "Is he improving?",
     "Will he play on Friday?",
     "He can practice at home."
    ],
    "answer": 0,
    "why": "أساعد إزاي؟ = How can I help? · How can I help at home?"
   }
  ],
  "quiz": [
   {
    "q": "practice معناها؟",
    "options": [
     "يتمرن",
     "يلعب مباراة",
     "يستريح"
    ],
    "answer": 0,
    "why": "practice = يتمرن."
   },
   {
    "q": "«هيلعب؟» =؟",
    "options": [
     "Did he play?",
     "Will he play?",
     "Is he playing now?"
    ],
    "answer": 1,
    "why": "Will he play?"
   }
  ],
  "review": {
   "cards": [
    {
     "front": "Is he improving?",
     "back": "بيتحسن؟"
    },
    {
     "front": "Will he play?",
     "back": "هيلعب؟"
    },
    {
     "front": "How can I help?",
     "back": "أساعد إزاي؟"
    },
    {
     "front": "practice",
     "back": "يتمرن"
    },
    {
     "front": "of course",
     "back": "طبعًا"
    },
    {
     "front": "I think",
     "back": "أنا شايف"
    },
    {
     "front": "at home",
     "back": "في البيت"
    }
   ],
   "prev": [
    "U3-5-L04"
   ]
  },
  "simpler": {
   "intro": "3 ردود: yes, he will, at home.",
   "bullets": [
    "أيوه · هيلعب · في البيت"
   ],
   "examples": [
    {
     "e": "Yes, he is improving.",
     "a": "أيوه بيتحسن."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I think he is ready.",
    "a": "أنا شايف إنه جاهز."
   }
  ]
 },
 "U3-5-L06": {
  "id": "U3-5-L06",
  "titleEn": "Daily life: complaining and solving",
  "goal": "تشتكي من مشكلة وتحلها بلغة محترمة.",
  "minutes": 24,
  "explain": [
   "الشكوى: There is a problem with… The session started late. The pitch was closed.",
   "الحل: Can we change the time? I suggest we move the session.",
   "الشكوى الهادية بتوصل أسرع."
  ],
  "words": [
   {
    "en": "problem",
    "ar": "مشكلة",
    "pron": "پروبلم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "There is a problem with the pitch.",
     "a": "في مشكلة في الملعب"
    },
    "pitch": ""
   },
   {
    "en": "complaint",
    "ar": "شكوى",
    "pron": "كومپلينت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I have a complaint.",
     "a": "عندي شكوى"
    },
    "pitch": ""
   },
   {
    "en": "suggest",
    "ar": "أقترح",
    "pron": "سَجِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I suggest we change the time.",
     "a": "أقترح نغير الوقت"
    },
    "pitch": ""
   },
   {
    "en": "change the time",
    "ar": "نغير الوقت",
    "pron": "تشينج ذا تايم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Can we change the time?",
     "a": "نقدر نغير الوقت؟"
    },
    "pitch": ""
   },
   {
    "en": "sorry for",
    "ar": "آسف على",
    "pron": "سوري فور",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Sorry for the problem.",
     "a": "آسف على المشكلة"
    },
    "pitch": ""
   },
   {
    "en": "solve",
    "ar": "يحل",
    "pron": "سولڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We can solve this.",
     "a": "نقدر نحل ده"
    },
    "pitch": ""
   },
   {
    "en": "as soon as possible",
    "ar": "في أقرب وقت",
    "pron": "آز سون آز پوسبل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Please reply as soon as possible.",
     "a": "رد في أقرب وقت لو سمحت"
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
     "e": "There is a problem with my order.",
     "a": "في مشكلة في طلبي."
    },
    {
     "e": "I suggest we meet tomorrow.",
     "a": "أقترح نتقابل بكرة."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "There is a problem with the pitch. I suggest we move the session to Friday.",
     "a": "في مشكلة في الملعب. أقترح ننقل الحصة للجمعة."
    },
    {
     "e": "Sorry for the change. We can solve this.",
     "a": "آسف على التغيير. نقدر نحل ده."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب شكوى وحل",
    "model": "There is a problem with the pitch. The session started late. I suggest we change the time."
   },
   {
    "type": "say",
    "prompt": "اشتكي واقترح حل",
    "model": "There is a problem with the training area. I suggest we use the small pitch. Sorry for the change."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «problem»؟",
    "options": [
     "شكوى",
     "مشكلة",
     "أقترح",
     "نغير الوقت"
    ],
    "answer": 1,
    "why": "problem = مشكلة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «شكوى» — أنهي كلمة إنجليزية؟",
    "options": [
     "problem",
     "suggest",
     "complaint",
     "change the time"
    ],
    "answer": 2,
    "why": "شكوى = complaint"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Sorry",
     "change.",
     "solve",
     "for",
     "We",
     "this.",
     "the",
     "can"
    ],
    "answer": "Sorry for the change. We can solve this.",
    "ar": "آسف على التغيير. نقدر نحل ده."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «There is a problem.» — إيه معناها؟",
    "options": [
     "في مشكلة في الملعب. أقترح ننقل الحصة للجمعة.",
     "في مشكلة في طلبي.",
     "أقترح نتقابل بكرة.",
     "في مشكلة."
    ],
    "answer": 3,
    "why": "الجملة معناها: في مشكلة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أقترح» — أنهي جملة تقولها؟",
    "options": [
     "I suggest we change the time.",
     "There is a problem with the pitch.",
     "I have a complaint.",
     "Can we change the time?"
    ],
    "answer": 0,
    "why": "أقترح = suggest · I suggest we change the time."
   }
  ],
  "quiz": [
   {
    "q": "suggest =؟",
    "options": [
     "أشكو",
     "أحل",
     "أقترح"
    ],
    "answer": 2,
    "why": "suggest = أقترح."
   },
   {
    "q": "«في أقرب وقت» =؟",
    "options": [
     "as soon as possible",
     "as well as",
     "at the same time"
    ],
    "answer": 0,
    "why": "as soon as possible."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "problem",
     "back": "مشكلة"
    },
    {
     "front": "complaint",
     "back": "شكوى"
    },
    {
     "front": "suggest",
     "back": "أقترح"
    },
    {
     "front": "change the time",
     "back": "نغير الوقت"
    },
    {
     "front": "sorry for",
     "back": "آسف على"
    },
    {
     "front": "solve",
     "back": "يحل"
    },
    {
     "front": "as soon as possible",
     "back": "في أقرب وقت"
    }
   ],
   "prev": [
    "U3-5-L05"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: problem, suggest, solve.",
   "bullets": [
    "مشكلة · أقترح · حل"
   ],
   "examples": [
    {
     "e": "There is a problem.",
     "a": "في مشكلة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "We can solve this.",
    "a": "نقدر نحل ده."
   }
  ]
 },
 "U3-5-L07": {
  "id": "U3-5-L07",
  "titleEn": "Listening: a real parent meeting",
  "goal": "تفهم اجتماع ولي أمر كامل بالإنجليزي.",
  "minutes": 26,
  "explain": [
   "هتسمع: Thanks for coming… He is doing well… We are working on… Any questions?",
   "ركّز على الترتيب: تحية، تقدم، خطة، سؤال.",
   "بعد السماع، اكتب 4 جمل من الاجتماع."
  ],
  "words": [
   {
    "en": "parent",
    "ar": "ولي أمر",
    "pron": "پيرنت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A parent meeting.",
     "a": "اجتماع ولي أمر"
    },
    "pitch": ""
   },
   {
    "en": "hear",
    "ar": "يسمع",
    "pron": "هير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I hear you.",
     "a": "أنا سامعك"
    },
    "pitch": ""
   },
   {
    "en": "understand",
    "ar": "يفهم",
    "pron": "أندَرستاند",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I understand your point.",
     "a": "فاهم وجهة نظرك"
    },
    "pitch": ""
   },
   {
    "en": "point",
    "ar": "نقطة/رأي",
    "pron": "پوينت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Good point.",
     "a": "نقطة كويسة"
    },
    "pitch": ""
   },
   {
    "en": "agree",
    "ar": "يوافق",
    "pron": "أجري",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I agree with you.",
     "a": "أنا موافقك"
    },
    "pitch": ""
   },
   {
    "en": "next month",
    "ar": "الشهر الجاي",
    "pron": "نيكست مَنث",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Next month we work on finishing.",
     "a": "الشهر الجاي بنشتغل على الإنهاء"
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
     "e": "I understand your point.",
     "a": "فاهم وجهة نظرك."
    },
    {
     "e": "I agree with you.",
     "a": "أنا موافقك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I understand your point. Next month we work on finishing.",
     "a": "فاهم وجهة نظرك. الشهر الجاي بنشتغل على الإنهاء."
    },
    {
     "e": "Good point. We will add more shooting practice.",
     "a": "نقطة كويسة. هنضيف تمرين تسديد أكتر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل من الاجتماع",
    "model": "Thanks for coming. Omar is doing well. We are working on his first touch. Next month we work on finishing."
   },
   {
    "type": "say",
    "prompt": "لخص الاجتماع في 30 ثانية",
    "model": "Omar is doing well. He is strong in the air. We are working on his left foot. Any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «parent»؟",
    "options": [
     "يسمع",
     "ولي أمر",
     "يفهم",
     "نقطة/رأي"
    ],
    "answer": 1,
    "why": "parent = ولي أمر"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يسمع» — أنهي كلمة إنجليزية؟",
    "options": [
     "parent",
     "understand",
     "hear",
     "point"
    ],
    "answer": 2,
    "why": "يسمع = hear"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "point.",
     "We",
     "will",
     "add",
     "more",
     "shooting",
     "practice.",
     "Good"
    ],
    "answer": "Good point. We will add more shooting practice.",
    "ar": "نقطة كويسة. هنضيف تمرين تسديد أكتر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I agree with you.» — إيه معناها؟",
    "options": [
     "فاهم وجهة نظرك. الشهر الجاي بنشتغل على الإنهاء.",
     "فاهم وجهة نظرك.",
     "نقطة كويسة.",
     "أنا موافقك."
    ],
    "answer": 3,
    "why": "الجملة معناها: أنا موافقك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يفهم» — أنهي جملة تقولها؟",
    "options": [
     "I understand your point.",
     "A parent meeting.",
     "I hear you.",
     "Good point."
    ],
    "answer": 0,
    "why": "يفهم = understand · I understand your point."
   }
  ],
  "quiz": [
   {
    "q": "«أنا موافقك» =؟",
    "options": [
     "I understand.",
     "I agree with you.",
     "I hear you."
    ],
    "answer": 1,
    "why": "I agree with you."
   },
   {
    "q": "point معناها هنا؟",
    "options": [
     "ملعب",
     "كورة",
     "نقطة/رأي"
    ],
    "answer": 2,
    "why": "point = نقطة/رأي."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "parent",
     "back": "ولي أمر"
    },
    {
     "front": "hear",
     "back": "يسمع"
    },
    {
     "front": "understand",
     "back": "يفهم"
    },
    {
     "front": "point",
     "back": "نقطة/رأي"
    },
    {
     "front": "agree",
     "back": "يوافق"
    },
    {
     "front": "next month",
     "back": "الشهر الجاي"
    }
   ],
   "prev": [
    "U3-5-L06"
   ]
  },
  "simpler": {
   "intro": "3 عبارات: I hear you, I understand, I agree.",
   "bullets": [
    "سامعك · فاهم · موافق"
   ],
   "examples": [
    {
     "e": "I agree with you.",
     "a": "أنا موافقك."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Good point.",
    "a": "نقطة كويسة."
   }
  ]
 },
 "U3-5-L08": {
  "id": "U3-5-L08",
  "titleEn": "Writing a monthly progress note",
  "goal": "تكتب رسالة تقدم شهرية لولي الأمر.",
  "minutes": 28,
  "explain": [
   "الرسالة: تحية · ما اتحسن · ما بنشتغل عليه · خطة الشهر الجاي · شكر.",
   "الجمل: This month Omar improved his first touch. Next month we will work on shooting.",
   "5 سطور كفاية."
  ],
  "words": [
   {
    "en": "this month",
    "ar": "الشهر ده",
    "pron": "ذيس مَنث",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "This month he improved.",
     "a": "الشهر ده اتحسن"
    },
    "pitch": ""
   },
   {
    "en": "next month",
    "ar": "الشهر الجاي",
    "pron": "نيكست مَنث",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Next month we work on shooting.",
     "a": "الشهر الجاي بنشتغل على التسديد"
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
     "e": "He improved his first touch.",
     "a": "اتحسن في أول لمسة"
    },
    "pitch": ""
   },
   {
    "en": "work on",
    "ar": "نشتغل على",
    "pron": "ويرك أون",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "We will work on shooting.",
     "a": "هنشتغل على التسديد"
    },
    "pitch": ""
   },
   {
    "en": "keep going",
    "ar": "كمّل",
    "pron": "كيپ جوينج",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Keep going!",
     "a": "كمّل!"
    },
    "pitch": ""
   },
   {
    "en": "regards",
    "ar": "تحياتي",
    "pron": "ريجاردز",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Best regards, Mohamed.",
     "a": "تحياتي، محمد"
    },
    "pitch": ""
   },
   {
    "en": "report",
    "ar": "تقرير",
    "pron": "رِپورت",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "A monthly report.",
     "a": "تقرير شهري"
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
     "e": "This month was good.",
     "a": "الشهر ده كان كويس."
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
     "e": "This month Omar improved his first touch and his pressing. Next month we will work on shooting.",
     "a": "الشهر ده عمر اتحسن في أول لمسة والضغط. الشهر الجاي هنشتغل على التسديد."
    },
    {
     "e": "Best regards, Coach Mohamed.",
     "a": "تحياتي، كوتش محمد."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب رسالة تقدم 5 سطور",
    "model": "Dear Mr Ahmed, this month Omar improved his first touch. He is more confident on the ball. Next month we will work on shooting. Best regards, Coach Mohamed."
   },
   {
    "type": "say",
    "prompt": "اقرأ الرسالة بصوت عالي",
    "model": "Dear Mr Ahmed, Omar improved a lot this month. Next month we will work on shooting. Best regards."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «this month»؟",
    "options": [
     "الشهر الجاي",
     "الشهر ده",
     "اتحسن",
     "نشتغل على"
    ],
    "answer": 1,
    "why": "this month = الشهر ده"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الشهر الجاي» — أنهي كلمة إنجليزية؟",
    "options": [
     "this month",
     "improved",
     "next month",
     "work on"
    ],
    "answer": 2,
    "why": "الشهر الجاي = next month"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Coach",
     "Mohamed.",
     "Best",
     "regards,"
    ],
    "answer": "Best regards, Coach Mohamed.",
    "ar": "تحياتي، كوتش محمد."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Keep going!» — إيه معناها؟",
    "options": [
     "الشهر ده عمر اتحسن في أول لمسة والضغط. الشهر الجاي هنشتغل على التسديد.",
     "الشهر ده كان كويس.",
     "اتحسن كتير.",
     "كمّل!"
    ],
    "answer": 3,
    "why": "الجملة معناها: كمّل!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «اتحسن» — أنهي جملة تقولها؟",
    "options": [
     "He improved his first touch.",
     "This month he improved.",
     "Next month we work on shooting.",
     "We will work on shooting."
    ],
    "answer": 0,
    "why": "اتحسن = improved · He improved his first touch."
   }
  ],
  "quiz": [
   {
    "q": "«تحياتي» =؟",
    "options": [
     "Best regards",
     "Good evening",
     "Thank you"
    ],
    "answer": 0,
    "why": "Best regards."
   },
   {
    "q": "this month =؟",
    "options": [
     "الأسبوع ده",
     "الشهر ده",
     "الشهر الجاي"
    ],
    "answer": 1,
    "why": "this month."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "this month",
     "back": "الشهر ده"
    },
    {
     "front": "next month",
     "back": "الشهر الجاي"
    },
    {
     "front": "improved",
     "back": "اتحسن"
    },
    {
     "front": "work on",
     "back": "نشتغل على"
    },
    {
     "front": "keep going",
     "back": "كمّل"
    },
    {
     "front": "regards",
     "back": "تحياتي"
    },
    {
     "front": "report",
     "back": "تقرير"
    }
   ],
   "prev": [
    "U3-5-L07"
   ]
  },
  "simpler": {
   "intro": "3 عناصر: improved, next month, regards.",
   "bullets": [
    "اتحسن · الشهر الجاي · تحياتي"
   ],
   "examples": [
    {
     "e": "He improved a lot.",
     "a": "اتحسن كتير."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Keep going!",
    "a": "كمّل!"
   }
  ]
 },
 "U3-5-L09": {
  "id": "U3-5-L09",
  "titleEn": "Speaking: 90 seconds with a parent",
  "goal": "تتكلم 90 ثانية متواصلة مع ولي أمر.",
  "minutes": 28,
  "explain": [
   "الخطة: 20ث تحية · 30ث تقدم · 25ث خطة · 15ث سؤال.",
   "ممنوع تسكت: استخدم first, also, and, finally.",
   "التمرين ده بيبني الثقة في الكلام."
  ],
  "words": [
   {
    "en": "first",
    "ar": "أولًا",
    "pron": "فيرست",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "First, he improved his touch.",
     "a": "أولًا اتحسن في لمساته"
    },
    "pitch": ""
   },
   {
    "en": "also",
    "ar": "كمان",
    "pron": "أولسو",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "Also, he is stronger.",
     "a": "كمان بقى أقوى"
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
     "e": "Finally, any questions?",
     "a": "أخيرًا، أي أسئلة؟"
    },
    "pitch": ""
   },
   {
    "en": "in my opinion",
    "ar": "في رأيي",
    "pron": "إن ماي أوبينيون",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "In my opinion he is ready.",
     "a": "في رأيي هو جاهز"
    },
    "pitch": ""
   },
   {
    "en": "because",
    "ar": "لأن",
    "pron": "بيكوز",
    "pos": "أداة ربط",
    "ipa": "",
    "ex": {
     "e": "Because he works hard.",
     "a": "لأنه بيشتغل بجد"
    },
    "pitch": ""
   },
   {
    "en": "for example",
    "ar": "مثلًا",
    "pron": "فور إيجزآمپل",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "For example, his passing.",
     "a": "مثلًا تمريره"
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
     "e": "In my opinion, it's good.",
     "a": "في رأيي ده كويس."
    },
    {
     "e": "For example, yesterday.",
     "a": "مثلًا، إمبارح."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "First, Omar improved his first touch. Also, he is stronger in the air. In my opinion he is ready for the next level.",
     "a": "أولًا عمر اتحسن في أول لمسة. كمان بقى أقوى في الهوا. في رأيي هو جاهز للمستوى الجاي."
    },
    {
     "e": "For example, his passing is better.",
     "a": "مثلًا تمريره بقى أحسن."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب سكريبت 90 ثانية في 6 جمل",
    "model": "Good evening. First, Omar improved his first touch. Also, he is more confident. For example, his passing is better. In my opinion he is ready for the next level. Do you have any questions?"
   },
   {
    "type": "say",
    "prompt": "اتكلم 90 ثانية بصوت عالي",
    "model": "Good evening. First, Omar improved his first touch. Also, he is stronger in the air. Because he works hard, he is more confident. Finally, do you have any questions?"
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «first»؟",
    "options": [
     "كمان",
     "أولًا",
     "أخيرًا",
     "في رأيي"
    ],
    "answer": 1,
    "why": "first = أولًا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «كمان» — أنهي كلمة إنجليزية؟",
    "options": [
     "first",
     "finally",
     "also",
     "in my opinion"
    ],
    "answer": 2,
    "why": "كمان = also"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "his",
     "example,",
     "For",
     "better.",
     "is",
     "passing"
    ],
    "answer": "For example, his passing is better.",
    "ar": "مثلًا تمريره بقى أحسن."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «First, he improved.» — إيه معناها؟",
    "options": [
     "أولًا عمر اتحسن في أول لمسة. كمان بقى أقوى في الهوا. في رأيي هو جاهز للمستوى الجاي.",
     "في رأيي ده كويس.",
     "مثلًا، إمبارح.",
     "أولًا اتحسن."
    ],
    "answer": 3,
    "why": "الجملة معناها: أولًا اتحسن."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «أخيرًا» — أنهي جملة تقولها؟",
    "options": [
     "Finally, any questions?",
     "First, he improved his touch.",
     "Also, he is stronger.",
     "In my opinion he is ready."
    ],
    "answer": 0,
    "why": "أخيرًا = finally · Finally, any questions?"
   }
  ],
  "quiz": [
   {
    "q": "«في رأيي» =؟",
    "options": [
     "For example",
     "Because",
     "In my opinion"
    ],
    "answer": 2,
    "why": "In my opinion."
   },
   {
    "q": "also معناها؟",
    "options": [
     "كمان",
     "لكن",
     "أخيرًا"
    ],
    "answer": 0,
    "why": "also = كمان."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "first",
     "back": "أولًا"
    },
    {
     "front": "also",
     "back": "كمان"
    },
    {
     "front": "finally",
     "back": "أخيرًا"
    },
    {
     "front": "in my opinion",
     "back": "في رأيي"
    },
    {
     "front": "because",
     "back": "لأن"
    },
    {
     "front": "for example",
     "back": "مثلًا"
    }
   ],
   "prev": [
    "U3-5-L08"
   ]
  },
  "simpler": {
   "intro": "3 كلمات ربط: first, also, finally.",
   "bullets": [
    "أولًا · كمان · أخيرًا"
   ],
   "examples": [
    {
     "e": "First, he improved.",
     "a": "أولًا اتحسن."
    }
   ]
  },
  "altExamples": [
   {
    "e": "For example, his passing.",
    "a": "مثلًا تمريره."
   }
  ]
 },
 "U3-5-L10": {
  "id": "U3-5-L10",
  "titleEn": "Review and test",
  "goal": "تراجع الوحدة وتختبر نفسك في الكلام مع الأهل.",
  "minutes": 20,
  "explain": [
   "مراجعة: greetings, progress, polite requests, meetings, parent questions, complaints, listening, writing, speaking.",
   "اختبر نفسك: اعمل اجتماع 3 دقايق من غير ما تبص.",
   "لو عرفت، انت جاهز لمراجعة A2 الكبيرة."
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
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I'm ready.",
     "a": "أنا جاهز"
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
    "en": "confident",
    "ar": "واثق",
    "pron": "كونفيدنت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "I feel confident.",
     "a": "حاسس بثقة"
    },
    "pitch": ""
   },
   {
    "en": "practice",
    "ar": "ممارسة",
    "pron": "پراكتِس",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Practice every day.",
     "a": "اتمرن كل يوم"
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
     "e": "I'm ready for the next step.",
     "a": "جاهز للخطوة الجاية."
    },
    {
     "e": "Practice every day.",
     "a": "اتمرن كل يوم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Let's review the parent meeting.",
     "a": "خلينا نراجع اجتماع ولي الأمر."
    },
    {
     "e": "You are more confident now.",
     "a": "بقيت واثق أكتر."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب اجتماع 3 دقايق في 6 سطور",
    "model": "Good evening, Mr Ahmed. Thanks for coming. Omar is doing well. He improved his first touch. We are working on his left foot. Do you have any questions?"
   },
   {
    "type": "say",
    "prompt": "اعمل الاجتماع بصوت عالي",
    "model": "Good evening. Omar is doing well. He is strong in the air. Next month we will work on shooting. Thank you for your time."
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
     "جاهز",
     "تقدم"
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
     "ready",
     "test",
     "progress"
    ],
    "answer": 2,
    "why": "اختبار = test"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "parent",
     "meeting.",
     "Let's",
     "review"
    ],
    "answer": "Let's review the parent meeting.",
    "ar": "خلينا نراجع اجتماع ولي الأمر."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Practice every day.» — إيه معناها؟",
    "options": [
     "بقيت واثق أكتر.",
     "جاهز للخطوة الجاية.",
     "شكرًا على وقتك.",
     "اتمرن كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: اتمرن كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «جاهز» — أنهي جملة تقولها؟",
    "options": [
     "I'm ready.",
     "Let's review the unit.",
     "A short test.",
     "Good progress."
    ],
    "answer": 0,
    "why": "جاهز = ready · I'm ready."
   }
  ],
  "quiz": [
   {
    "q": "«شكرًا لمجيئك» =؟",
    "options": [
     "Best regards.",
     "Thanks for coming.",
     "Nice to see you."
    ],
    "answer": 1,
    "why": "Thanks for coming."
   },
   {
    "q": "improved =؟",
    "options": [
     "اتعب",
     "غاب",
     "اتحسن"
    ],
    "answer": 2,
    "why": "improved."
   },
   {
    "q": "suggest =؟",
    "options": [
     "أقترح",
     "أشكو",
     "أسأل"
    ],
    "answer": 0,
    "why": "أقترح."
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
     "front": "progress",
     "back": "تقدم"
    },
    {
     "front": "confident",
     "back": "واثق"
    },
    {
     "front": "practice",
     "back": "ممارسة"
    }
   ],
   "prev": [
    "U3-5-L09"
   ]
  },
  "simpler": {
   "intro": "راجع: greeting, progress, questions.",
   "bullets": [
    "تحية · تقدم · أسئلة"
   ],
   "examples": [
    {
     "e": "Omar is doing well.",
     "a": "عمر بيقدم كويس."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Thank you for your time.",
    "a": "شكرًا على وقتك."
   }
  ]
 },
 "U3-6-L01": {
  "id": "U3-6-L01",
  "titleEn": "Vocabulary review 400–800",
  "goal": "تراجع أهم كلمات A2 اللي هتحتاجها كل يوم.",
  "minutes": 26,
  "explain": [
   "المراجعة على 6 مجموعات: الملعب، الحصة، المباراة، الأهل، السفر، التحليل.",
   "لكل كلمة: معنى + مثال.",
   "المراجعة المنتظمة أهم من الحفظ مرة واحدة."
  ],
  "words": [
   {
    "en": "formation",
    "ar": "تشكيل",
    "pron": "فورميشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "We play 4-3-3.",
     "a": "بنلعب 4-3-3"
    },
    "pitch": ""
   },
   {
    "en": "warm-up",
    "ar": "تسخين",
    "pron": "وورم أپ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Start with a warm-up.",
     "a": "ابدأ بتسخين"
    },
    "pitch": ""
   },
   {
    "en": "possession",
    "ar": "حيازة",
    "pron": "پوزِشِن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "55 percent possession.",
     "a": "حيازة 55%"
    },
    "pitch": ""
   },
   {
    "en": "turning point",
    "ar": "نقطة التحول",
    "pron": "تَرنينج پوينت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The turning point was the goal.",
     "a": "نقطة التحول كان الهدف"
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
     "e": "He improved a lot.",
     "a": "اتحسن كتير"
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
     "e": "Is Friday available?",
     "a": "هل الجمعة مناسبة؟"
    },
    "pitch": ""
   },
   {
    "en": "suggest",
    "ar": "أقترح",
    "pron": "سَجِست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I suggest we press.",
     "a": "أقترح نضغط"
    },
    "pitch": ""
   },
   {
    "en": "delayed",
    "ar": "متأخر",
    "pron": "ديلايد",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The flight is delayed.",
     "a": "الرحلة متأخرة"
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
     "e": "Review five words a day.",
     "a": "راجع 5 كلمات كل يوم."
    },
    {
     "e": "Say them out loud.",
     "a": "قولهم بصوت عالي."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Formation, warm-up, possession, turning point.",
     "a": "تشكيل، تسخين، حيازة، نقطة تحول."
    },
    {
     "e": "We improved our pressing this month.",
     "a": "حسّنا ضغطنا الشهر ده."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 8 كلمات من المراجعة",
    "model": "formation, warm-up, possession, turning point, improved, available, suggest, delayed"
   },
   {
    "type": "say",
    "prompt": "قول 5 كلمات بجمل",
    "model": "We play 4-3-3. Start with a warm-up. We had 55 percent possession."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «formation»؟",
    "options": [
     "تسخين",
     "تشكيل",
     "حيازة",
     "نقطة التحول"
    ],
    "answer": 1,
    "why": "formation = تشكيل"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «تسخين» — أنهي كلمة إنجليزية؟",
    "options": [
     "formation",
     "possession",
     "warm-up",
     "turning point"
    ],
    "answer": 2,
    "why": "تسخين = warm-up"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Formation,",
     "point.",
     "warm-up,",
     "possession,",
     "turning"
    ],
    "answer": "Formation, warm-up, possession, turning point.",
    "ar": "تشكيل، تسخين، حيازة، نقطة تحول."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I suggest we press.» — إيه معناها؟",
    "options": [
     "حسّنا ضغطنا الشهر ده.",
     "راجع 5 كلمات كل يوم.",
     "قولهم بصوت عالي.",
     "أقترح نضغط."
    ],
    "answer": 3,
    "why": "الجملة معناها: أقترح نضغط."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «حيازة» — أنهي جملة تقولها؟",
    "options": [
     "55 percent possession.",
     "We play 4-3-3.",
     "Start with a warm-up.",
     "The turning point was the goal."
    ],
    "answer": 0,
    "why": "حيازة = possession · 55 percent possession."
   }
  ],
  "quiz": [
   {
    "q": "turning point =؟",
    "options": [
     "الحيازة",
     "نقطة التحول",
     "التسخين"
    ],
    "answer": 1,
    "why": "turning point."
   },
   {
    "q": "«متاح» =؟",
    "options": [
     "delayed",
     "improved",
     "available"
    ],
    "answer": 2,
    "why": "available."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "formation",
     "back": "تشكيل"
    },
    {
     "front": "warm-up",
     "back": "تسخين"
    },
    {
     "front": "possession",
     "back": "حيازة"
    },
    {
     "front": "turning point",
     "back": "نقطة التحول"
    },
    {
     "front": "improved",
     "back": "اتحسن"
    },
    {
     "front": "available",
     "back": "متاح"
    },
    {
     "front": "suggest",
     "back": "أقترح"
    },
    {
     "front": "delayed",
     "back": "متأخر"
    }
   ],
   "prev": [
    "U3-5-L10"
   ]
  },
  "simpler": {
   "intro": "راجع 4 كلمات: formation, warm-up, possession, improved.",
   "bullets": [
    "تشكيل · تسخين · حيازة · اتحسن"
   ],
   "examples": [
    {
     "e": "We play 4-3-3.",
     "a": "بنلعب 4-3-3."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I suggest we press.",
    "a": "أقترح نضغط."
   }
  ]
 },
 "U3-6-L02": {
  "id": "U3-6-L02",
  "titleEn": "Tense review",
  "goal": "تراجع الحاضر والماضي والمستقبل في جمل تدريبية.",
  "minutes": 26,
  "explain": [
   "حاضر: We press high every game. · حاضر مستمر: We are pressing now.",
   "ماضي: We pressed in the first half. · مستقبل: We will press on Friday.",
   "كل زمن له كلمة دالة: every, now, yesterday, tomorrow."
  ],
  "words": [
   {
    "en": "every game",
    "ar": "كل مباراة",
    "pron": "إڤري جيم",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We press every game.",
     "a": "بنضغط كل مباراة"
    },
    "pitch": ""
   },
   {
    "en": "now",
    "ar": "دلوقتي",
    "pron": "ناو",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We are pressing now.",
     "a": "بنضغط دلوقتي"
    },
    "pitch": ""
   },
   {
    "en": "yesterday",
    "ar": "إمبارح",
    "pron": "يستَرداي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We trained yesterday.",
     "a": "اتدربنا إمبارح"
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
     "e": "We play tomorrow.",
     "a": "بنلعب بكرة"
    },
    "pitch": ""
   },
   {
    "en": "last week",
    "ar": "الأسبوع اللي فات",
    "pron": "لاست ويك",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "We lost last week.",
     "a": "خسرنا الأسبوع اللي فات"
    },
    "pitch": ""
   },
   {
    "en": "already",
    "ar": "بالفعل",
    "pron": "أولريدي",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "He has already improved.",
     "a": "هو بالفعل اتحسن"
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "الأزمنة",
   "body": "present (every/always) · present continuous (now) · past (yesterday/last week) · future (tomorrow/will).",
   "examples": [
    {
     "e": "We pressed yesterday and we will press tomorrow.",
     "a": "ضغطنا إمبارح وهنضغط بكرة."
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
     "e": "I trained yesterday.",
     "a": "اتدربت إمبارح."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "We press every game. We pressed yesterday. We will press tomorrow.",
     "a": "بنضغط كل مباراة. ضغطنا إمبارح. هنضغط بكرة."
    },
    {
     "e": "We are pressing now.",
     "a": "بنضغط دلوقتي."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل بأربع أزمنة",
    "model": "We press every game. We are pressing now. We pressed yesterday. We will press tomorrow."
   },
   {
    "type": "say",
    "prompt": "قول الجمل بصوت عالي",
    "model": "We train every day. We are training now. We trained yesterday. We will train tomorrow."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «every game»؟",
    "options": [
     "دلوقتي",
     "كل مباراة",
     "إمبارح",
     "بكرة"
    ],
    "answer": 1,
    "why": "every game = كل مباراة"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «دلوقتي» — أنهي كلمة إنجليزية؟",
    "options": [
     "every game",
     "yesterday",
     "now",
     "tomorrow"
    ],
    "answer": 2,
    "why": "دلوقتي = now"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "are",
     "now.",
     "We",
     "pressing"
    ],
    "answer": "We are pressing now.",
    "ar": "بنضغط دلوقتي."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «I work every day.» — إيه معناها؟",
    "options": [
     "بنضغط كل مباراة. ضغطنا إمبارح. هنضغط بكرة.",
     "اتدربت إمبارح.",
     "هو بالفعل اتحسن.",
     "بشتغل كل يوم."
    ],
    "answer": 3,
    "why": "الجملة معناها: بشتغل كل يوم."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «إمبارح» — أنهي جملة تقولها؟",
    "options": [
     "We trained yesterday.",
     "We press every game.",
     "We are pressing now.",
     "We play tomorrow."
    ],
    "answer": 0,
    "why": "إمبارح = yesterday · We trained yesterday."
   }
  ],
  "quiz": [
   {
    "q": "«إمبارح» بتاخد أي زمن؟",
    "options": [
     "الماضي",
     "الحاضر",
     "المستقبل"
    ],
    "answer": 0,
    "why": "yesterday = ماضي."
   },
   {
    "q": "«دلوقتي» =؟",
    "options": [
     "soon",
     "now",
     "then"
    ],
    "answer": 1,
    "why": "now."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "every game",
     "back": "كل مباراة"
    },
    {
     "front": "now",
     "back": "دلوقتي"
    },
    {
     "front": "yesterday",
     "back": "إمبارح"
    },
    {
     "front": "tomorrow",
     "back": "بكرة"
    },
    {
     "front": "last week",
     "back": "الأسبوع اللي فات"
    },
    {
     "front": "already",
     "back": "بالفعل"
    }
   ],
   "prev": [
    "U3-6-L01"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: now, yesterday, tomorrow.",
   "bullets": [
    "دلوقتي · إمبارح · بكرة"
   ],
   "examples": [
    {
     "e": "We train now.",
     "a": "بنتدرب دلوقتي."
    }
   ]
  },
  "altExamples": [
   {
    "e": "He has already improved.",
    "a": "هو بالفعل اتحسن."
   }
  ]
 },
 "U3-6-L03": {
  "id": "U3-6-L03",
  "titleEn": "Reading: a foreign match report",
  "goal": "تقرأ تقرير مباراة إنجليزي وتفهم الفكرة.",
  "minutes": 28,
  "explain": [
   "نص قصير: City won 2-1 at home. They had 62 percent possession but only four shots on target. The turning point was a red card after sixty minutes. The coach said his team were compact and patient.",
   "اقرأ مرة بسرعة، بعدين مرة تانية وأنت بتدور على الأرقام.",
   "بعد القراءة، جاوب 3 أسئلة."
  ],
  "words": [
   {
    "en": "at home",
    "ar": "على أرضه",
    "pron": "آت هوم",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "They won at home.",
     "a": "كسبوا على أرضهم"
    },
    "pitch": ""
   },
   {
    "en": "patient",
    "ar": "صبور",
    "pron": "پيشنِت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "They were patient.",
     "a": "كانوا صابرين"
    },
    "pitch": ""
   },
   {
    "en": "after",
    "ar": "بعد",
    "pron": "آفتَر",
    "pos": "حرف جر",
    "ipa": "",
    "ex": {
     "e": "After sixty minutes.",
     "a": "بعد ستين دقيقة"
    },
    "pitch": ""
   },
   {
    "en": "report",
    "ar": "تقرير",
    "pron": "رِپورت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A match report.",
     "a": "تقرير مباراة"
    },
    "pitch": ""
   },
   {
    "en": "according to",
    "ar": "حسب",
    "pron": "أكوردينج تو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "According to the report…",
     "a": "حسب التقرير…"
    },
    "pitch": ""
   },
   {
    "en": "main idea",
    "ar": "الفكرة الرئيسية",
    "pron": "مين آيديا",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The main idea is pressing.",
     "a": "الفكرة الرئيسية الضغط"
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
     "e": "According to the news…",
     "a": "حسب الأخبار…"
    },
    {
     "e": "Be patient.",
     "a": "خليك صبور."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "The report says they were compact and patient.",
     "a": "التقرير بيقول إنهم كانوا قريبين وصابرين."
    },
    {
     "e": "The turning point was a red card after sixty minutes.",
     "a": "نقطة التحول كانت كارت أحمر بعد ستين دقيقة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 3 جمل تلخص التقرير",
    "model": "City won 2-1 at home. They had 62 percent possession. The turning point was a red card."
   },
   {
    "type": "say",
    "prompt": "لخص التقرير في 20 ثانية",
    "model": "City won two-one at home. They had possession but few shots on target. The turning point was a red card."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «at home»؟",
    "options": [
     "صبور",
     "على أرضه",
     "بعد",
     "تقرير"
    ],
    "answer": 1,
    "why": "at home = على أرضه"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «صبور» — أنهي كلمة إنجليزية؟",
    "options": [
     "at home",
     "after",
     "patient",
     "report"
    ],
    "answer": 2,
    "why": "صبور = patient"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "patient.",
     "and",
     "compact",
     "were",
     "they",
     "says",
     "report",
     "The"
    ],
    "answer": "The report says they were compact and patient.",
    "ar": "التقرير بيقول إنهم كانوا قريبين وصابرين."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Be patient.» — إيه معناها؟",
    "options": [
     "نقطة التحول كانت كارت أحمر بعد ستين دقيقة.",
     "حسب الأخبار…",
     "كانوا صابرين.",
     "خليك صبور."
    ],
    "answer": 3,
    "why": "الجملة معناها: خليك صبور."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «بعد» — أنهي جملة تقولها؟",
    "options": [
     "After sixty minutes.",
     "They won at home.",
     "They were patient.",
     "A match report."
    ],
    "answer": 0,
    "why": "بعد = after · After sixty minutes."
   }
  ],
  "quiz": [
   {
    "q": "«حسب التقرير» =؟",
    "options": [
     "After the report",
     "At home",
     "According to the report"
    ],
    "answer": 2,
    "why": "According to."
   },
   {
    "q": "patient =؟",
    "options": [
     "صبور",
     "سريع",
     "غاضب"
    ],
    "answer": 0,
    "why": "patient = صبور."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "at home",
     "back": "على أرضه"
    },
    {
     "front": "patient",
     "back": "صبور"
    },
    {
     "front": "after",
     "back": "بعد"
    },
    {
     "front": "report",
     "back": "تقرير"
    },
    {
     "front": "according to",
     "back": "حسب"
    },
    {
     "front": "main idea",
     "back": "الفكرة الرئيسية"
    }
   ],
   "prev": [
    "U3-6-L02"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: report, at home, after.",
   "bullets": [
    "تقرير · على أرضه · بعد"
   ],
   "examples": [
    {
     "e": "They won at home.",
     "a": "كسبوا على أرضهم."
    }
   ]
  },
  "altExamples": [
   {
    "e": "They were patient.",
    "a": "كانوا صابرين."
   }
  ]
 },
 "U3-6-L04": {
  "id": "U3-6-L04",
  "titleEn": "Listening: a whole recorded session",
  "goal": "تسمع حصة كاملة وتستخرج التعليمات.",
  "minutes": 28,
  "explain": [
   "هتسمع مدرب بيقول: Right, listen. Two lines. Pass and move. Good. Again. Stop. Water break.",
   "دوّن 6 تعليمات سمعتها.",
   "التعليمات القصيرة هي لغة التدريب الحقيقية."
  ],
  "words": [
   {
    "en": "listen",
    "ar": "اسمع",
    "pron": "ليسِن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Right, listen.",
     "a": "طيب، اسمعوا"
    },
    "pitch": ""
   },
   {
    "en": "two lines",
    "ar": "خطين",
    "pron": "تو لاينز",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Make two lines.",
     "a": "اعملوا خطين"
    },
    "pitch": ""
   },
   {
    "en": "pass and move",
    "ar": "مرر وتحرك",
    "pron": "پاس أند موڤ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Pass and move.",
     "a": "مرر وتحرك"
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
     "e": "Again!",
     "a": "تاني!"
    },
    "pitch": ""
   },
   {
    "en": "stop",
    "ar": "قف",
    "pron": "ستوپ",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Stop.",
     "a": "قف"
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
     "e": "Good, well done.",
     "a": "كويس، عمل جيد"
    },
    "pitch": ""
   },
   {
    "en": "well done",
    "ar": "عمل جيد",
    "pron": "ويل دَن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Well done, everyone.",
     "a": "عمل جيد يا جماعة"
    },
    "pitch": ""
   },
   {
    "en": "next",
    "ar": "بعد كده",
    "pron": "نيكست",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Next, a game.",
     "a": "بعد كده لعبة"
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
     "e": "Listen, please.",
     "a": "اسمع لو سمحت."
    },
    {
     "e": "Well done!",
     "a": "عمل جيد!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Two lines. Pass and move. Again. Well done.",
     "a": "خطين. مرر وتحرك. تاني. عمل جيد."
    },
    {
     "e": "Stop. Water break. Next, a game.",
     "a": "قف. استراحة مياه. بعد كده لعبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 6 تعليمات تدريب",
    "model": "Listen. Two lines. Pass and move. Again. Stop. Water break."
   },
   {
    "type": "say",
    "prompt": "ادي 6 تعليمات بصوت مدرب",
    "model": "Right, listen. Make two lines. Pass and move. Again. Well done. Stop."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «listen»؟",
    "options": [
     "خطين",
     "اسمع",
     "مرر وتحرك",
     "تاني"
    ],
    "answer": 1,
    "why": "listen = اسمع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «خطين» — أنهي كلمة إنجليزية؟",
    "options": [
     "listen",
     "pass and move",
     "two lines",
     "again"
    ],
    "answer": 2,
    "why": "خطين = two lines"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "and",
     "lines.",
     "Well",
     "move.",
     "Pass",
     "Two",
     "done.",
     "Again."
    ],
    "answer": "Two lines. Pass and move. Again. Well done.",
    "ar": "خطين. مرر وتحرك. تاني. عمل جيد."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Again!» — إيه معناها؟",
    "options": [
     "قف. استراحة مياه. بعد كده لعبة.",
     "اسمع لو سمحت.",
     "عمل جيد!",
     "تاني!"
    ],
    "answer": 3,
    "why": "الجملة معناها: تاني!"
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «مرر وتحرك» — أنهي جملة تقولها؟",
    "options": [
     "Pass and move.",
     "Right, listen.",
     "Make two lines.",
     "Again!"
    ],
    "answer": 0,
    "why": "مرر وتحرك = pass and move · Pass and move."
   }
  ],
  "quiz": [
   {
    "q": "«مرر وتحرك» =؟",
    "options": [
     "Pass and stop",
     "Pass and move",
     "Stop and listen"
    ],
    "answer": 1,
    "why": "Pass and move."
   },
   {
    "q": "well done =؟",
    "options": [
     "تاني",
     "قف",
     "عمل جيد"
    ],
    "answer": 2,
    "why": "well done."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "listen",
     "back": "اسمع"
    },
    {
     "front": "two lines",
     "back": "خطين"
    },
    {
     "front": "pass and move",
     "back": "مرر وتحرك"
    },
    {
     "front": "again",
     "back": "تاني"
    },
    {
     "front": "stop",
     "back": "قف"
    },
    {
     "front": "good",
     "back": "كويس"
    },
    {
     "front": "well done",
     "back": "عمل جيد"
    },
    {
     "front": "next",
     "back": "بعد كده"
    }
   ],
   "prev": [
    "U3-6-L03"
   ]
  },
  "simpler": {
   "intro": "3 تعليمات: listen, again, stop.",
   "bullets": [
    "اسمع · تاني · قف"
   ],
   "examples": [
    {
     "e": "Again!",
     "a": "تاني!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Well done, everyone.",
    "a": "عمل جيد يا جماعة."
   }
  ]
 },
 "U3-6-L05": {
  "id": "U3-6-L05",
  "titleEn": "Writing: ten sentences on my week",
  "goal": "تكتب 10 جمل عن أسبوعك كمدرّب.",
  "minutes": 26,
  "explain": [
   "غطّي: تدريبات، مباراة، مشكلة، تقدم، خطة.",
   "استخدم: On Monday… Then… We had… I think… Next week…",
   "10 جمل كفاية لبوست أو تقرير صغير."
  ],
  "words": [
   {
    "en": "On Monday",
    "ar": "يوم الاتنين",
    "pron": "أون مَنداي",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "On Monday we trained.",
     "a": "يوم الاتنين اتدربنا"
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
     "e": "Then we played a game.",
     "a": "بعد كده لعبنا ماتش"
    },
    "pitch": ""
   },
   {
    "en": "we had",
    "ar": "كان عندنا",
    "pron": "وي هاد",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "We had twelve players.",
     "a": "كان عندنا 12 لاعب"
    },
    "pitch": ""
   },
   {
    "en": "I think",
    "ar": "أنا شايف",
    "pron": "آي ثينك",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "I think we improved.",
     "a": "أنا شايف إننا اتحسنا"
    },
    "pitch": ""
   },
   {
    "en": "next week",
    "ar": "الأسبوع الجاي",
    "pron": "نيكست ويك",
    "pos": "ظرف",
    "ipa": "",
    "ex": {
     "e": "Next week we play away.",
     "a": "الأسبوع الجاي بنلعب بره"
    },
    "pitch": ""
   },
   {
    "en": "week",
    "ar": "أسبوع",
    "pron": "ويك",
    "pos": "عبارة",
    "ipa": "",
    "ex": {
     "e": "A busy week.",
     "a": "أسبوع مشغول"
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
     "e": "On Monday I work late.",
     "a": "يوم الاتنين بشتغل لوقت متأخر."
    },
    {
     "e": "A busy week.",
     "a": "أسبوع مشغول."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "On Monday we trained pressing. Then we played a small game. We had twelve players.",
     "a": "يوم الاتنين اتدربنا ضغط. بعد كده لعبنا ماتش صغير. كان عندنا 12 لاعب."
    },
    {
     "e": "I think we improved our shape.",
     "a": "أنا شايف إننا حسّنا شكلنا."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 10 جمل عن أسبوعك",
    "model": "On Monday we trained pressing. Then we played a small game. We had twelve players. On Wednesday we worked on finishing. We had a match on Friday. We won two-one. Our striker scored twice. I think we improved our shape. Next week we play away. I will work on the first touch."
   },
   {
    "type": "say",
    "prompt": "احكي أسبوعك في 45 ثانية",
    "model": "On Monday we trained pressing. On Friday we won two-one. I think we improved. Next week we play away."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «On Monday»؟",
    "options": [
     "بعد كده",
     "يوم الاتنين",
     "كان عندنا",
     "أنا شايف"
    ],
    "answer": 1,
    "why": "On Monday = يوم الاتنين"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «بعد كده» — أنهي كلمة إنجليزية؟",
    "options": [
     "On Monday",
     "we had",
     "then",
     "I think"
    ],
    "answer": 2,
    "why": "بعد كده = then"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "think",
     "I",
     "shape.",
     "our",
     "improved",
     "we"
    ],
    "answer": "I think we improved our shape.",
    "ar": "أنا شايف إننا حسّنا شكلنا."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «A busy week.» — إيه معناها؟",
    "options": [
     "يوم الاتنين اتدربنا ضغط. بعد كده لعبنا ماتش صغير. كان عندنا 12 لاعب.",
     "يوم الاتنين بشتغل لوقت متأخر.",
     "يوم الاتنين اتدربنا.",
     "أسبوع مشغول."
    ],
    "answer": 3,
    "why": "الجملة معناها: أسبوع مشغول."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «كان عندنا» — أنهي جملة تقولها؟",
    "options": [
     "We had twelve players.",
     "On Monday we trained.",
     "Then we played a game.",
     "I think we improved."
    ],
    "answer": 0,
    "why": "كان عندنا = we had · We had twelve players."
   }
  ],
  "quiz": [
   {
    "q": "«كان عندنا» =؟",
    "options": [
     "We had",
     "We have",
     "We will have"
    ],
    "answer": 0,
    "why": "We had."
   },
   {
    "q": "On Monday =؟",
    "options": [
     "الأسبوع الجاي",
     "يوم الاتنين",
     "يوم الجمعة"
    ],
    "answer": 1,
    "why": "On Monday."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "On Monday",
     "back": "يوم الاتنين"
    },
    {
     "front": "then",
     "back": "بعد كده"
    },
    {
     "front": "we had",
     "back": "كان عندنا"
    },
    {
     "front": "I think",
     "back": "أنا شايف"
    },
    {
     "front": "next week",
     "back": "الأسبوع الجاي"
    },
    {
     "front": "week",
     "back": "أسبوع"
    }
   ],
   "prev": [
    "U3-6-L04"
   ]
  },
  "simpler": {
   "intro": "3 بدايات: On Monday, Then, Next week.",
   "bullets": [
    "الاتنين · بعد كده · الأسبوع الجاي"
   ],
   "examples": [
    {
     "e": "On Monday we trained.",
     "a": "يوم الاتنين اتدربنا."
    }
   ]
  },
  "altExamples": [
   {
    "e": "A busy week.",
    "a": "أسبوع مشغول."
   }
  ]
 },
 "U3-6-L06": {
  "id": "U3-6-L06",
  "titleEn": "Speaking: running ten minutes of a session",
  "goal": "تدير 10 دقايق من حصة بالإنجليزي كامل.",
  "minutes": 28,
  "explain": [
   "الترتيب: نظّم اللاعيبة (1د) · اشرح التمرين (2د) · شغّل التمرين (5د) · صحّح (2د).",
   "جمل لازم تستخدمها: Everyone in. Listen. Two groups. Go. Well done. Stop.",
   "ده أقرب تمرين لشغلك الحقيقي."
  ],
  "words": [
   {
    "en": "everyone in",
    "ar": "كلكم هنا",
    "pron": "إڤري وَن إن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Everyone in, please.",
     "a": "كلكم هنا لو سمحت"
    },
    "pitch": ""
   },
   {
    "en": "two groups",
    "ar": "مجموعتين",
    "pron": "تو جروپس",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Make two groups.",
     "a": "اعملوا مجموعتين"
    },
    "pitch": ""
   },
   {
    "en": "go",
    "ar": "ابدأ",
    "pron": "جو",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Ready? Go!",
     "a": "جاهزين؟ ابدأوا!"
    },
    "pitch": ""
   },
   {
    "en": "well done",
    "ar": "عمل جيد",
    "pron": "ويل دَن",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Well done, Ali.",
     "a": "عمل جيد يا علي"
    },
    "pitch": ""
   },
   {
    "en": "correct",
    "ar": "يصحح",
    "pron": "كورِكت",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Correct his position.",
     "a": "صحح مركزه"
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
     "e": "Do it again.",
     "a": "اعملها تاني"
    },
    "pitch": ""
   },
   {
    "en": "spread out",
    "ar": "اتفرقوا",
    "pron": "سپريد آوت",
    "pos": "فعل",
    "ipa": "",
    "ex": {
     "e": "Spread out.",
     "a": "اتفرقوا"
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
     "e": "Everyone in, please.",
     "a": "كلكم هنا لو سمحت."
    },
    {
     "e": "Ready? Go!",
     "a": "جاهزين؟ ابدأوا!"
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Everyone in. Make two groups. Spread out. Ready? Go!",
     "a": "كلكم هنا. اعملوا مجموعتين. اتفرقوا. جاهزين؟ ابدأوا!"
    },
    {
     "e": "Well done. Do it again, but faster.",
     "a": "عمل جيد. اعملوها تاني، بس أسرع."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب سكريبت 10 دقايق في 6 سطور",
    "model": "Everyone in, please. Make two groups. Listen: pass and move. Ready? Go! Well done. Stop, water break."
   },
   {
    "type": "say",
    "prompt": "أدر 10 دقايق بصوت عالي",
    "model": "Everyone in. Make two groups. Spread out. Listen, pass and move. Ready? Go! Well done."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «everyone in»؟",
    "options": [
     "مجموعتين",
     "كلكم هنا",
     "ابدأ",
     "عمل جيد"
    ],
    "answer": 1,
    "why": "everyone in = كلكم هنا"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «مجموعتين» — أنهي كلمة إنجليزية؟",
    "options": [
     "everyone in",
     "go",
     "two groups",
     "well done"
    ],
    "answer": 2,
    "why": "مجموعتين = two groups"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "Go!",
     "Ready?",
     "out.",
     "Spread",
     "groups.",
     "two",
     "Make",
     "in.",
     "Everyone"
    ],
    "answer": "Everyone in. Make two groups. Spread out. Ready? Go!",
    "ar": "كلكم هنا. اعملوا مجموعتين. اتفرقوا. جاهزين؟ ابدأوا!"
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Do it again.» — إيه معناها؟",
    "options": [
     "عمل جيد. اعملوها تاني، بس أسرع.",
     "كلكم هنا لو سمحت.",
     "جاهزين؟ ابدأوا!",
     "اعملها تاني."
    ],
    "answer": 3,
    "why": "الجملة معناها: اعملها تاني."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «ابدأ» — أنهي جملة تقولها؟",
    "options": [
     "Ready? Go!",
     "Everyone in, please.",
     "Make two groups.",
     "Well done, Ali."
    ],
    "answer": 0,
    "why": "ابدأ = go · Ready? Go!"
   }
  ],
  "quiz": [
   {
    "q": "«اعملوا مجموعتين» =؟",
    "options": [
     "Make two lines.",
     "Spread out.",
     "Make two groups."
    ],
    "answer": 2,
    "why": "two groups."
   },
   {
    "q": "spread out =؟",
    "options": [
     "اتفرقوا",
     "اتجمعوا",
     "اقفوا"
    ],
    "answer": 0,
    "why": "spread out."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "everyone in",
     "back": "كلكم هنا"
    },
    {
     "front": "two groups",
     "back": "مجموعتين"
    },
    {
     "front": "go",
     "back": "ابدأ"
    },
    {
     "front": "well done",
     "back": "عمل جيد"
    },
    {
     "front": "correct",
     "back": "يصحح"
    },
    {
     "front": "again",
     "back": "تاني"
    },
    {
     "front": "spread out",
     "back": "اتفرقوا"
    }
   ],
   "prev": [
    "U3-6-L05"
   ]
  },
  "simpler": {
   "intro": "3 أوامر: everyone in, go, stop.",
   "bullets": [
    "كلكم هنا · ابدأ · قف"
   ],
   "examples": [
    {
     "e": "Ready? Go!",
     "a": "جاهزين؟ ابدأوا!"
    }
   ]
  },
  "altExamples": [
   {
    "e": "Do it again.",
    "a": "اعملها تاني."
   }
  ]
 },
 "U3-6-L07": {
  "id": "U3-6-L07",
  "titleEn": "Common A2 errors",
  "goal": "تتجنب أشهر أخطاء المصريين في الإنجليزي.",
  "minutes": 24,
  "explain": [
   "1) He play → He plays. 2) I am agree → I agree. 3) We have 3 player → 3 players. 4) Explain me → Explain to me.",
   "5) Since two years → for two years. 6) I didn't went → I didn't go.",
   "الغلطات دي بتتكرر كل يوم، وتصحيحها بيرفع مستواك بسرعة."
  ],
  "words": [
   {
    "en": "plays",
    "ar": "بيلعب",
    "pron": "پليز",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "He plays every week.",
     "a": "بيلعب كل أسبوع"
    },
    "pitch": ""
   },
   {
    "en": "agree",
    "ar": "يوافق",
    "pron": "أجري",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "I agree.",
     "a": "أنا موافق"
    },
    "pitch": ""
   },
   {
    "en": "players",
    "ar": "لاعيبة",
    "pron": "پلايَرز",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "Three players.",
     "a": "تلات لاعيبة"
    },
    "pitch": ""
   },
   {
    "en": "explain to",
    "ar": "يشرح لـ",
    "pron": "إكسپلين تو",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "Explain it to me.",
     "a": "اشرحه لي"
    },
    "pitch": ""
   },
   {
    "en": "for two years",
    "ar": "لمدة سنتين",
    "pron": "فور تو ييرز",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "I played for two years.",
     "a": "لعبت لمدة سنتين"
    },
    "pitch": ""
   },
   {
    "en": "didn't go",
    "ar": "ماروحتش",
    "pron": "ديدنت جو",
    "pos": "تصحيح",
    "ipa": "",
    "ex": {
     "e": "I didn't go yesterday.",
     "a": "ماروحتش إمبارح."
    },
    "pitch": ""
   }
  ],
  "sounds": [],
  "rule": {
   "title": "التصحيح",
   "body": "he/she/it + s · I agree (بدون am) · جمع + s · explain to me · for + مدة · didn't + فعل مجرد.",
   "examples": [
    {
     "e": "He plays. I agree. Explain it to me.",
     "a": "بيلعب. أنا موافق. اشرحه لي."
    }
   ]
  },
  "life": {
   "title": "في الحياة اليومية",
   "items": [
    {
     "e": "I agree with you.",
     "a": "أنا موافقك."
    },
    {
     "e": "I didn't go yesterday.",
     "a": "ماروحتش إمبارح."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "He plays as a striker and he agrees with the plan.",
     "a": "بيلعب مهاجم وهو موافق على الخطة."
    },
    {
     "e": "Explain the drill to the players.",
     "a": "اشرح التمرين للاعيبة."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "صحح 4 جمل غلط",
    "model": "He plays. I agree. Three players. Explain it to me."
   },
   {
    "type": "say",
    "prompt": "قول الجمل الصح بصوت عالي",
    "model": "He plays every week. I agree with you. Explain it to me. I didn't go."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «plays»؟",
    "options": [
     "يوافق",
     "بيلعب",
     "لاعيبة",
     "يشرح لـ"
    ],
    "answer": 1,
    "why": "plays = بيلعب"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يوافق» — أنهي كلمة إنجليزية؟",
    "options": [
     "plays",
     "players",
     "agree",
     "explain to"
    ],
    "answer": 2,
    "why": "يوافق = agree"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "players.",
     "the",
     "to",
     "drill",
     "the",
     "Explain"
    ],
    "answer": "Explain the drill to the players.",
    "ar": "اشرح التمرين للاعيبة."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «He plays.» — إيه معناها؟",
    "options": [
     "بيلعب مهاجم وهو موافق على الخطة.",
     "أنا موافقك.",
     "ماروحتش إمبارح.",
     "بيلعب."
    ],
    "answer": 3,
    "why": "الجملة معناها: بيلعب."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «لاعيبة» — أنهي جملة تقولها؟",
    "options": [
     "Three players.",
     "He plays every week.",
     "I agree.",
     "Explain it to me."
    ],
    "answer": 0,
    "why": "لاعيبة = players · Three players."
   }
  ],
  "quiz": [
   {
    "q": "الصح: He ___ every week.",
    "options": [
     "is play",
     "plays",
     "play"
    ],
    "answer": 1,
    "why": "he + s."
   },
   {
    "q": "الصح: I ___ with you.",
    "options": [
     "am agree",
     "agreeing",
     "agree"
    ],
    "answer": 2,
    "why": "I agree."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "plays",
     "back": "بيلعب"
    },
    {
     "front": "agree",
     "back": "يوافق"
    },
    {
     "front": "players",
     "back": "لاعيبة"
    },
    {
     "front": "explain to",
     "back": "يشرح لـ"
    },
    {
     "front": "for two years",
     "back": "لمدة سنتين"
    },
    {
     "front": "didn't go",
     "back": "ماروحتش"
    }
   ],
   "prev": [
    "U3-6-L06"
   ]
  },
  "simpler": {
   "intro": "3 تصحيحات: plays, I agree, players.",
   "bullets": [
    "بيلعب · موافق · لاعيبة"
   ],
   "examples": [
    {
     "e": "He plays.",
     "a": "بيلعب."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I didn't go.",
    "a": "ماروحتش."
   }
  ]
 },
 "U3-6-L08": {
  "id": "U3-6-L08",
  "titleEn": "Project: running a full session in English",
  "goal": "تجهز وتدير حصة كاملة بالإنجليزي كمشروع.",
  "minutes": 30,
  "explain": [
   "المشروع: خطة مكتوبة + سكريبت + تنفيذ 20 دقيقة + تقييم نفسك.",
   "المعايير: وضوح التعليمات، الوقت، تصحيح الأخطاء، اللغة.",
   "ده اختبارك الحقيقي قبل B1."
  ],
  "words": [
   {
    "en": "project",
    "ar": "مشروع",
    "pron": "پروجكت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A final project.",
     "a": "مشروع نهائي"
    },
    "pitch": ""
   },
   {
    "en": "prepare",
    "ar": "يجهز",
    "pron": "پريپير",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Prepare the plan.",
     "a": "جهز الخطة"
    },
    "pitch": ""
   },
   {
    "en": "run a session",
    "ar": "يدير حصة",
    "pron": "رَن أ سيشن",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I can run a session.",
     "a": "أقدر أدير حصة"
    },
    "pitch": ""
   },
   {
    "en": "evaluate",
    "ar": "يقيّم",
    "pron": "إڤاليويت",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Evaluate yourself.",
     "a": "قيّم نفسك"
    },
    "pitch": ""
   },
   {
    "en": "clear",
    "ar": "واضح",
    "pron": "كليَر",
    "pos": "صفة",
    "ipa": "",
    "ex": {
     "e": "Clear instructions.",
     "a": "تعليمات واضحة"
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
     "e": "Manage the time.",
     "a": "دير الوقت"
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
     "e": "Prepare before you start.",
     "a": "جهز قبل ما تبدأ."
    },
    {
     "e": "Evaluate your work.",
     "a": "قيّم شغلك."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "I prepare the plan, run the session and evaluate myself.",
     "a": "بجهز الخطة، بدير الحصة، وبقيّم نفسي."
    },
    {
     "e": "Clear instructions save time.",
     "a": "التعليمات الواضحة بتوفر وقت."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب خطة المشروع في 6 سطور",
    "model": "Objective: press in pairs. Warm-up 10 minutes. Technical 15 minutes. Tactical 15 minutes. Game 15 minutes. Cool-down 5 minutes."
   },
   {
    "type": "say",
    "prompt": "قدم المشروع في دقيقة",
    "model": "My objective is pressing in pairs. I start with a warm-up and finish with a cool-down. I evaluate myself after the session."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «project»؟",
    "options": [
     "يجهز",
     "مشروع",
     "يدير حصة",
     "يقيّم"
    ],
    "answer": 1,
    "why": "project = مشروع"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «يجهز» — أنهي كلمة إنجليزية؟",
    "options": [
     "project",
     "run a session",
     "prepare",
     "evaluate"
    ],
    "answer": 2,
    "why": "يجهز = prepare"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "save",
     "instructions",
     "Clear",
     "time."
    ],
    "answer": "Clear instructions save time.",
    "ar": "التعليمات الواضحة بتوفر وقت."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «Evaluate your work.» — إيه معناها؟",
    "options": [
     "بجهز الخطة، بدير الحصة، وبقيّم نفسي.",
     "جهز قبل ما تبدأ.",
     "تعليمات واضحة.",
     "قيّم شغلك."
    ],
    "answer": 3,
    "why": "الجملة معناها: قيّم شغلك."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «يدير حصة» — أنهي جملة تقولها؟",
    "options": [
     "I can run a session.",
     "A final project.",
     "Prepare the plan.",
     "Evaluate yourself."
    ],
    "answer": 0,
    "why": "يدير حصة = run a session · I can run a session."
   }
  ],
  "quiz": [
   {
    "q": "run a session =؟",
    "options": [
     "يدير حصة",
     "يحضر حصة",
     "يلغي حصة"
    ],
    "answer": 0,
    "why": "run a session."
   },
   {
    "q": "evaluate =؟",
    "options": [
     "يشرح",
     "يقيّم",
     "يجهز"
    ],
    "answer": 1,
    "why": "evaluate."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "project",
     "back": "مشروع"
    },
    {
     "front": "prepare",
     "back": "يجهز"
    },
    {
     "front": "run a session",
     "back": "يدير حصة"
    },
    {
     "front": "evaluate",
     "back": "يقيّم"
    },
    {
     "front": "clear",
     "back": "واضح"
    },
    {
     "front": "time",
     "back": "وقت"
    }
   ],
   "prev": [
    "U3-6-L07"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: prepare, run, evaluate.",
   "bullets": [
    "جهز · أدر · قيّم"
   ],
   "examples": [
    {
     "e": "I can run a session.",
     "a": "أقدر أدير حصة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Clear instructions.",
    "a": "تعليمات واضحة."
   }
  ]
 },
 "U3-6-L09": {
  "id": "U3-6-L09",
  "titleEn": "A2 mid-test, four skills",
  "goal": "تختبر نفسك في الأربع مهارات على مستوى A2.",
  "minutes": 30,
  "explain": [
   "القراءة: تقرير قصير. · الاستماع: تعليمات مدرب. · الكتابة: خطة حصة. · الكلام: 60 ثانية عن فريقك.",
   "الاختبار مش نهائي، هو قياس.",
   "لو عدّيت الاختبار، تبقى جاهز لـB1."
  ],
  "words": [
   {
    "en": "test",
    "ar": "اختبار",
    "pron": "تيست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "A four-skill test.",
     "a": "اختبار أربع مهارات"
    },
    "pitch": ""
   },
   {
    "en": "reading",
    "ar": "قراءة",
    "pron": "ريدينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Reading first.",
     "a": "القراءة أولًا"
    },
    "pitch": ""
   },
   {
    "en": "listening",
    "ar": "استماع",
    "pron": "ليسِنينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Listening second.",
     "a": "الاستماع تاني"
    },
    "pitch": ""
   },
   {
    "en": "writing",
    "ar": "كتابة",
    "pron": "رايتينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Writing third.",
     "a": "الكتابة تالت"
    },
    "pitch": ""
   },
   {
    "en": "speaking",
    "ar": "كلام",
    "pron": "سپيكينج",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Speaking last.",
     "a": "الكلام آخر"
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
     "e": "Your result is good.",
     "a": "نتيجتك كويسة"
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
     "e": "My result is good.",
     "a": "نتيجتي كويسة."
    },
    {
     "e": "I need more practice.",
     "a": "محتاج ممارسة أكتر."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "Reading, listening, writing and speaking are the four skills.",
     "a": "القراءة والاستماع والكتابة والكلام هم الأربع مهارات."
    },
    {
     "e": "My result is good, but I need more practice in listening.",
     "a": "نتيجتي كويسة، بس محتاج ممارسة أكتر في الاستماع."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب فقرة 5 جمل عن فريقك (اختبار الكتابة)",
    "model": "My team is under-14. We play 4-3-3. We press high and stay compact. Our strong point is width. Next month we will work on finishing."
   },
   {
    "type": "say",
    "prompt": "اتكلم 60 ثانية عن فريقك",
    "model": "My team is under-14. We play four-three-three. We press high. Our strong point is width."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «test»؟",
    "options": [
     "قراءة",
     "اختبار",
     "استماع",
     "كتابة"
    ],
    "answer": 1,
    "why": "test = اختبار"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «قراءة» — أنهي كلمة إنجليزية؟",
    "options": [
     "test",
     "listening",
     "reading",
     "writing"
    ],
    "answer": 2,
    "why": "قراءة = reading"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "skills.",
     "four",
     "the",
     "are",
     "speaking",
     "and",
     "writing",
     "listening,",
     "Reading,"
    ],
    "answer": "Reading, listening, writing and speaking are the four skills.",
    "ar": "القراءة والاستماع والكتابة والكلام هم الأربع مهارات."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My result is good.» — إيه معناها؟",
    "options": [
     "نتيجتي كويسة، بس محتاج ممارسة أكتر في الاستماع.",
     "محتاج ممارسة أكتر.",
     "اختبار — مش ده اللي اتقال",
     "نتيجتي كويسة."
    ],
    "answer": 3,
    "why": "الجملة معناها: نتيجتي كويسة."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «استماع» — أنهي جملة تقولها؟",
    "options": [
     "Listening second.",
     "A four-skill test.",
     "Reading first.",
     "Writing third."
    ],
    "answer": 0,
    "why": "استماع = listening · Listening second."
   }
  ],
  "quiz": [
   {
    "q": "«استماع» =؟",
    "options": [
     "reading",
     "speaking",
     "listening"
    ],
    "answer": 2,
    "why": "listening."
   },
   {
    "q": "result =؟",
    "options": [
     "نتيجة",
     "اختبار",
     "مهارة"
    ],
    "answer": 0,
    "why": "result."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "test",
     "back": "اختبار"
    },
    {
     "front": "reading",
     "back": "قراءة"
    },
    {
     "front": "listening",
     "back": "استماع"
    },
    {
     "front": "writing",
     "back": "كتابة"
    },
    {
     "front": "speaking",
     "back": "كلام"
    },
    {
     "front": "result",
     "back": "نتيجة"
    }
   ],
   "prev": [
    "U3-6-L08"
   ]
  },
  "simpler": {
   "intro": "4 مهارات: reading, listening, writing, speaking.",
   "bullets": [
    "قراءة · استماع · كتابة · كلام"
   ],
   "examples": [
    {
     "e": "My result is good.",
     "a": "نتيجتي كويسة."
    }
   ]
  },
  "altExamples": [
   {
    "e": "I need more practice.",
    "a": "محتاج ممارسة أكتر."
   }
  ]
 },
 "U3-6-L10": {
  "id": "U3-6-L10",
  "titleEn": "Plan for B1",
  "goal": "تعرف خطة B1 وتجهز نفسك للمستوى الجاي.",
  "minutes": 24,
  "explain": [
   "B1 = تقدر تشرح، تتناقش، وتفهم نص طويل.",
   "خطتك: 60 درس B1 · محادثات أطول · قراءة تقارير · كتابة خطط وتحليل.",
   "المستوى اللي جاي هيفتح لك فرص تدريب بره مصر."
  ],
  "words": [
   {
    "en": "level",
    "ar": "مستوى",
    "pron": "ليڤل",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "The next level.",
     "a": "المستوى الجاي"
    },
    "pitch": ""
   },
   {
    "en": "next",
    "ar": "الجاي",
    "pron": "نيكست",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Next stage: B1.",
     "a": "المرحلة الجاية: B1"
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
   },
   {
    "en": "improve",
    "ar": "يحسن",
    "pron": "إمپروڤ",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "I want to improve my speaking.",
     "a": "عايز أحسن كلامي"
    },
    "pitch": ""
   },
   {
    "en": "continue",
    "ar": "يكمل",
    "pron": "كونتينيو",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "Continue every day.",
     "a": "كمّل كل يوم"
    },
    "pitch": ""
   },
   {
    "en": "future",
    "ar": "مستقبل",
    "pron": "فيوتشر",
    "pos": "اسم",
    "ipa": "",
    "ex": {
     "e": "In the future I will coach abroad.",
     "a": "في المستقبل هدرب بره"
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
     "e": "My goal is B1.",
     "a": "هدفي B1."
    },
    {
     "e": "Continue every day.",
     "a": "كمّل كل يوم."
    }
   ]
  },
  "pitchUse": {
   "title": "في الملعب",
   "items": [
    {
     "e": "In the future I will coach abroad.",
     "a": "في المستقبل هدرب بره."
    },
    {
     "e": "My next goal is B1 English.",
     "a": "هدفي الجاي إنجليزي B1."
    }
   ]
  },
  "produce": [
   {
    "type": "write",
    "prompt": "اكتب 4 جمل عن خطتك لـB1",
    "model": "My goal is B1 English. I will study sixty lessons. I want to improve my speaking. In the future I will coach abroad."
   },
   {
    "type": "say",
    "prompt": "قول خطتك بصوت عالي",
    "model": "My goal is B1. I will continue every day and improve my speaking."
   }
  ],
  "drills": [
   {
    "dim": "meaning",
    "type": "mcq",
    "q": "إيه معنى «level»؟",
    "options": [
     "الجاي",
     "مستوى",
     "هدف",
     "يحسن"
    ],
    "answer": 1,
    "why": "level = مستوى"
   },
   {
    "dim": "word",
    "type": "mcq",
    "q": "عايز تقول «الجاي» — أنهي كلمة إنجليزية؟",
    "options": [
     "level",
     "goal",
     "next",
     "improve"
    ],
    "answer": 2,
    "why": "الجاي = next"
   },
   {
    "dim": "sentence",
    "type": "order",
    "q": "رتّب الجملة",
    "words": [
     "the",
     "coach",
     "In",
     "will",
     "I",
     "future",
     "abroad."
    ],
    "answer": "In the future I will coach abroad.",
    "ar": "في المستقبل هدرب بره."
   },
   {
    "dim": "conversation",
    "type": "mcq",
    "q": "المدرب قال: «My goal is B1.» — إيه معناها؟",
    "options": [
     "هدفي الجاي إنجليزي B1.",
     "كمّل كل يوم.",
     "مستوى — مش ده اللي اتقال",
     "هدفي B1."
    ],
    "answer": 3,
    "why": "الجملة معناها: هدفي B1."
   },
   {
    "dim": "pitch",
    "type": "mcq",
    "q": "إنت في التمرين وعايز تستخدم «هدف» — أنهي جملة تقولها؟",
    "options": [
     "My goal is B1.",
     "The next level.",
     "Next stage: B1.",
     "I want to improve my speaking."
    ],
    "answer": 0,
    "why": "هدف = goal · My goal is B1."
   }
  ],
  "quiz": [
   {
    "q": "level =؟",
    "options": [
     "مستقبل",
     "مستوى",
     "هدف"
    ],
    "answer": 1,
    "why": "level."
   },
   {
    "q": "«في المستقبل» =؟",
    "options": [
     "In the past",
     "Next week",
     "In the future"
    ],
    "answer": 2,
    "why": "In the future."
   }
  ],
  "review": {
   "cards": [
    {
     "front": "level",
     "back": "مستوى"
    },
    {
     "front": "next",
     "back": "الجاي"
    },
    {
     "front": "goal",
     "back": "هدف"
    },
    {
     "front": "improve",
     "back": "يحسن"
    },
    {
     "front": "continue",
     "back": "يكمل"
    },
    {
     "front": "future",
     "back": "مستقبل"
    }
   ],
   "prev": [
    "U3-6-L09"
   ]
  },
  "simpler": {
   "intro": "3 كلمات: level, goal, future.",
   "bullets": [
    "مستوى · هدف · مستقبل"
   ],
   "examples": [
    {
     "e": "My goal is B1.",
     "a": "هدفي B1."
    }
   ]
  },
  "altExamples": [
   {
    "e": "Continue every day.",
    "a": "كمّل كل يوم."
   }
  ]
 }
});
