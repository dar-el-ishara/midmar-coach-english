# سجل التعديلات — 28 ديسمبر 2026

كل تعديل هنا مكتوب قبل/بعد. النسخة اللي قبل أي تعديل محفوظة في:

- فرع وtag: `pre-fix-2026-12-28` عند commit `9a4ef86437af3f44189680a1b426a4997aa4e098`
- أرشيف: `pre-fix-2026-12-28.tar.gz` · 97 ملف · sha256 `b626e4b72fcb38c3fcca2030ac8b67dd8d43e30c3798127ae92f22385c5a0f9c`

## ١) مفتاح الإجابة في الاختبارات (694 سؤال)

**المشكلة:** كل الـ694 سؤال في `quiz` كان `answer: 0`، فالمتعلم ينجح بالضغط على أول خيار.

**الإصلاح:** في `tools/build.js` دالة `normaliseQuizKeys` بتدير ترتيب الخيارات إدارة دائرية بحيث الإجابة الصح تيجي في موضع متوازن (0، 1، 2 بالتتابع). الترتيب **حتمي** — نفس الدرس بيطلع نفس الترتيب في كل بناء، ومش عشوائي كل تحميل.

**ممنوع اتغير:** نص أي سؤال أو أي خيار. اللي بيتغير هو ترتيب الخيارات جوه المصفوفة + رقم `answer`.

| البند | قبل | بعد |
|---|---|---|
| توزيع `answer: 0` | 694 (100%) | 232 (33.4%) |
| توزيع `answer: 1` | 0 | 231 (33.3%) |
| توزيع `answer: 2` | 0 | 231 (33.3%) |
| عدد الاختبارات اللي اتغير ترتيبها | — | 462 من 694 |

ملاحظة مهمة: كل الأسئلة الـ694 عندها **3 خيارات** مش 4، فالتوزيع المتوازن هو 33.3% لكل موضع، مش 25%.
السجل الكامل لكل سؤال (الدرس، رقم السؤال، عدد الخيارات، الموضع قبل وبعد) في `docs/quiz-key-map.json`.

## ٢) جمل إنجليزية مكسورة وترجمات مبتورة (253 تعديل)

**المشكلة:** جمل زي `This is a apple` و`This is a shoot` (أداة غلط أو فعل مكان اسم)، وترجمة عربية كلمة واحدة لجملة كاملة.

**الإصلاح:** `tools/build.js` → `normaliseExamples`: قواعد ثابتة (a/an حسب الصوت، الأسماء غير المعدودة بدون أداة، الأفعال في جملة `I want to …`، الصفات في `It is …`) + جدول استثناءات في `content/fixes/examples-fix.json` (99 كلمة).

**بعد الإصلاح:** 0 خطأ في `a`/`an`، و0 ترجمة مبتورة (فضل 5 حالات ترجمتها كلمة واحدة وهي **ترجمة كاملة** للجملة القصيرة: `Make it easier.` → «سهّلها.» · `Do you understand?` → «فاهم؟» · `And he scores!` → «وسجل!» · `I will support you.` → «هساندك.»).

| # | الدرس | الكلمة | قبل (إنجليزي) | قبل (عربي) | بعد (إنجليزي) | بعد (عربي) |
|---|---|---|---|---|---|---|
| 1 | U0-1-L08 | ball | This is a ball. | ده كورة. | This is a ball. | دي كورة. |
| 2 | U0-1-L08 | team | This is a team. | ده فريق. | My team is ready. | فريقي جاهز. |
| 3 | U0-1-L08 | match | This is a match. | ده مباراة. | This is a match. | دي مباراة. |
| 4 | U0-1-L08 | pass | This is a pass. | ده تمرير. | Pass the ball. | مرّر الكورة. |
| 5 | U0-1-L08 | shoot | This is a shoot. | ده يسدد. | Shoot first time! | سدد من أول لمسة! |
| 6 | U0-1-L08 | run | This is a run. | ده اجري. | Run to the cone. | اجري للمخروط. |
| 7 | U0-1-L08 | stop | This is a stop. | ده قف. | Stop and listen. | قف واسمع. |
| 8 | U0-1-L08 | box | This is a box. | ده منطقة الجزاء. | This is a box. | دي منطقة الجزاء. |
| 9 | U0-1-L08 | net | This is a net. | ده شبكة. | This is a net. | دي شبكة. |
| 10 | U0-1-L08 | whistle | This is a whistle. | ده صافرة. | This is a whistle. | دي صافرة. |
| 11 | U0-1-L08 | warm-up | This is a warm-up. | ده إحماء. | We start with a warm-up. | بنبدأ بإحماء. |
| 12 | U0-1-L08 | training | This is a training. | ده تدريب. | Training starts at six. | التدريب بيبدأ الساعة ستة. |
| 13 | U0-2-L08 | Stand | Stand on the line. | قِف | Stand on the line. | قِف على الخط. |
| 14 | U0-2-L08 | Run | Run to the cone. | اجري | Run to the cone. | اجري للمخروط. |
| 15 | U0-2-L08 | Look | Look at the ball. | بُص | Look at the ball. | بُص على الكورة. |
| 16 | U0-2-L08 | Listen | Listen to me. | اسمع | Listen to me. | اسمع كلامي. |
| 17 | U0-3-L01 | pitch | This is the pitch. | ده الملعب. | This is a pitch. | ده الملعب. |
| 18 | U0-3-L01 | half | This is the half. | ده نص الملعب / شوط. | This is a half. | ده نص الملعب / شوط. |
| 19 | U0-3-L01 | line | This is the line. | ده خط. | This is a line. | ده خط. |
| 20 | U0-3-L01 | circle | This is the circle. | ده دايرة. | This is a circle. | دي دايرة. |
| 21 | U0-3-L01 | box | This is the box. | ده منطقة الجزاء. | This is a box. | دي منطقة الجزاء. |
| 22 | U0-3-L01 | goal | This is the goal. | ده مرمى / هدف. | This is a goal. | ده مرمى / هدف. |
| 23 | U0-3-L01 | net | This is the net. | ده شبكة. | This is a net. | دي شبكة. |
| 24 | U0-3-L01 | corner | This is the corner. | ده الركن / ضربة ركنية. | This is a corner. | دي الركن / ضربة ركنية. |
| 25 | U0-3-L01 | sideline | This is the sideline. | ده الخط الجانبي. | This is a sideline. | ده الخط الجانبي. |
| 26 | U0-3-L01 | centre spot | This is the centre spot. | ده نقطة المنتصف. | This is a centre spot. | ده نقطة المنتصف. |
| 27 | U0-3-L01 | penalty spot | This is the penalty spot. | ده نقطة الجزاء. | This is a penalty spot. | دي نقطة الجزاء. |
| 28 | U0-3-L01 | halfway line | This is the halfway line. | ده خط المنتصف. | This is a halfway line. | ده خط المنتصف. |
| 29 | U0-3-L05 | Pass | Pass the ball. | مرّر | Pass the ball. | مرّر الكورة. |
| 30 | U0-3-L05 | Shoot | Shoot first time. | سدد | Shoot first time. | سدد من أول لمسة. |
| 31 | U0-3-L05 | Run | Run to the cone. | اجري | Run to the cone. | اجري للمخروط. |
| 32 | U0-3-L05 | Jump | Jump and head the ball. | انط | Jump and head the ball. | انط واضرب الكورة برأسك. |
| 33 | U0-3-L05 | Throw | Throw the ball in. | ارمِ | Throw the ball in. | ارمِ الكورة من التماس. |
| 34 | U0-3-L05 | Catch | Catch the ball. | امسك | Catch the ball. | امسك الكورة. |
| 35 | U0-3-L05 | Wait | Wait for the pass. | استنى | Wait for the pass. | استنى التمريرة. |
| 36 | U0-3-L05 | Start | Start on my signal. | ابدأ | Start on my signal. | ابدأ على إشارتي. |
| 37 | U0-3-L05 | Finish | Finish the move. | خلّص | Finish the move. | خلّص الهجمة. |
| 38 | U0-3-L05 | Follow | Follow your pass. | اتبع | Follow your pass. | اتبع تمريرتك. |
| 39 | U0-3-L05 | Watch | Watch the far post. | راقب | Watch the far post. | راقب القائم البعيد. |
| 40 | U0-3-L05 | Take | Take one step back. | خُد | Take one step back. | خد خطوة لورا. |
| 41 | U0-3-L05 | Give | Give me the ball. | إدّي | Give me the ball. | إدّيني الكورة. |
| 42 | U0-3-L05 | Come | Come here, please. | تعالى | Come here, please. | تعالى هنا لو سمحت. |
| 43 | U0-4-L01 | session | This is session. | حصة تدريب | This is a session. | ده حصة تدريب. |
| 44 | U0-4-L01 | drill | This is drill. | تمرين | This is a drill. | ده تمرين. |
| 45 | U0-4-L01 | exercise | This is exercise. | تمرين بدني | This is an exercise. | ده تمرين بدني. |
| 46 | U0-4-L01 | warm-up | This is warm-up. | إحماء | We start with a warm-up. | بنبدأ بإحماء. |
| 47 | U0-4-L01 | cool-down | This is cool-down. | تهدئة | This is a cool-down. | دي تهدئة. |
| 48 | U0-4-L01 | stretching | This is stretching. | إطالة | This is stretching. | دي إطالة. |
| 49 | U0-4-L01 | fitness | This is fitness. | لياقة | This is fitness. | دي لياقة. |
| 50 | U0-4-L01 | strength | This is strength. | قوة | This is strength. | دي قوة. |
| 51 | U0-4-L01 | speed | This is speed. | سرعة | This is speed. | دي سرعة. |
| 52 | U0-4-L01 | agility | This is agility. | رشاقة | This is an agility. | دي رشاقة. |
| 53 | U0-4-L01 | technique | This is technique. | مهارة/تكنيك | This is technique. | ده مهارة/تكنيك. |
| 54 | U0-4-L01 | tactics | This is tactics. | تكتيك | We work on tactics every week. | بنشتغل على التكتيك كل أسبوع. |
| 55 | U0-4-L01 | formation | This is formation. | خطة/تشكيل | This is a formation. | ده خطة/تشكيل. |
| 56 | U0-4-L01 | position | This is position. | مركز/وضع | This is a position. | ده مركز/وضع. |
| 57 | U0-4-L01 | movement | This is movement. | تحرك | This is movement. | ده تحرك. |
| 58 | U0-4-L01 | recovery | This is recovery. | استشفاء | This is recovery. | دي استشفاء. |
| 59 | U0-4-L01 | injury | This is injury. | إصابة | This is injury. | دي إصابة. |
| 60 | U0-4-L01 | rest | This is rest. | راحة | This is rest. | دي راحة. |
| 61 | U0-4-L01 | intensity | This is intensity. | شدة | This is intensity. | دي شدة. |
| 62 | U0-4-L01 | load | This is load. | حمل | This is load. | ده حمل. |
| 63 | U0-4-L01 | plan | This is plan. | خطة | This is a plan. | دي خطة. |
| 64 | U0-4-L01 | goal | This is goal. | هدف | This is a goal. | ده هدف. |
| 65 | U0-4-L01 | target | This is target. | مستهدف | This is a target. | ده مستهدف. |
| 66 | U0-4-L01 | progress | This is progress. | تقدم | This is progress. | ده تقدم. |
| 67 | U0-4-L01 | level | This is level. | مستوى | This is a level. | ده مستوى. |
| 68 | U0-4-L01 | group | This is group. | مجموعة | This is your group. | دي مجموعتك. |
| 69 | U0-4-L01 | team | This is team. | فريق | My team is ready. | فريقي جاهز. |
| 70 | U0-4-L01 | player | This is player. | لاعب | This is a player. | ده لاعب. |
| 71 | U0-4-L01 | coach | This is coach. | مدرب | This is a coach. | ده مدرب. |
| 72 | U0-4-L01 | staff | This is staff. | جهاز فني | The staff meeting is at five. | اجتماع الجهاز الساعة خمسة. |
| 73 | U0-4-L02 | pass | This is pass. | تمريرة | Pass the ball. | مرّر الكورة. |
| 74 | U0-4-L02 | shot | This is shot. | تسديدة | This is a shot. | دي تسديدة. |
| 75 | U0-4-L02 | cross | This is cross. | عرضية | This is a cross. | دي عرضية. |
| 76 | U0-4-L02 | dribble | This is dribble. | مراوغة | This is a dribble. | دي مراوغة. |
| 77 | U0-4-L02 | tackle | This is tackle. | التحام/افتكاك | This is a tackle. | ده التحام/افتكاك. |
| 78 | U0-4-L02 | header | This is header. | ضربة رأس | This is a header. | ده ضربة رأس. |
| 79 | U0-4-L02 | save | This is save. | تصدي | This is a save. | ده تصدي. |
| 80 | U0-4-L02 | corner | This is corner. | ركنية | This is a corner. | دي ركنية. |
| 81 | U0-4-L02 | free kick | This is free kick. | ضربة حرة | We scored from a free kick. | سجلنا من ضربة حرة. |
| 82 | U0-4-L02 | penalty | This is penalty. | ضربة جزاء | This is a penalty. | دي ضربة جزاء. |
| 83 | U0-4-L02 | offside | This is offside. | تسلل | This is offside. | ده تسلل. |
| 84 | U0-4-L02 | foul | This is foul. | خطأ | This is a foul. | ده خطأ. |
| 85 | U0-4-L02 | card | This is card. | كارت | This is a card. | ده كارت. |
| 86 | U0-4-L02 | referee | This is referee. | حكم | This is a referee. | ده حكم. |
| 87 | U0-4-L02 | score | This is score. | نتيجة/يسجل | This is a score. | ده نتيجة/يسجل. |
| 88 | U0-4-L02 | assist | This is assist. | صناعة هدف | This is an assist. | ده صناعة هدف. |
| 89 | U0-4-L02 | possession | This is possession. | استحواذ | This is possession. | ده استحواذ. |
| 90 | U0-4-L02 | attack | This is attack. | هجوم | This is an attack. | ده هجوم. |
| 91 | U0-4-L02 | defence | This is defence. | دفاع | This is a defence. | ده دفاع. |
| 92 | U0-4-L02 | midfield | This is midfield. | وسط الملعب | This is a midfield. | ده وسط الملعب. |
| 93 | U0-4-L02 | wing | This is wing. | جناح | This is a wing. | ده جناح. |
| 94 | U0-4-L02 | counter | This is counter. | هجمة مرتدة | This is a counter. | دي هجمة مرتدة. |
| 95 | U0-4-L02 | pressure | This is pressure. | ضغط | This is pressure. | ده ضغط. |
| 96 | U0-4-L02 | space | This is space. | مساحة | This is space. | دي مساحة. |
| 97 | U0-4-L02 | first touch | This is first touch. | لمسة أولى | His first touch was excellent. | لمسته الأولى كانت ممتازة. |
| 98 | U0-4-L02 | second ball | This is second ball. | الكرة الثانية | We won the second ball. | كسبنا الكرة الثانية. |
| 99 | U0-4-L02 | duel | This is duel. | التحام ثنائي | This is a duel. | ده التحام ثنائي. |
| 100 | U0-4-L02 | tempo | This is tempo. | إيقاع | This is tempo. | ده إيقاع. |
| 101 | U0-4-L02 | build-up | This is build-up. | بناء الهجمة | This is a build-up. | دي بناء الهجمة. |
| 102 | U0-4-L02 | finish | This is finish. | إنهاء | This is a finish. | دي إنهاء. |
| 103 | U0-4-L03 | go | Go to the line. | روح | Go to the line. | روح على الخط. |
| 104 | U0-4-L03 | give | Give me the ball. | إدّي | Give me the ball. | إدّيني الكورة. |
| 105 | U0-4-L03 | take | Take a cone. | خُد | Take a cone. | خد مخروط. |
| 106 | U0-4-L03 | put | Put it here. | حط | Put it here. | حطها هنا. |
| 107 | U0-4-L03 | make | Make two lines. | اعمل | Make two lines. | اعمل خطين. |
| 108 | U0-4-L03 | hold | Hold the ball. | امسك | Hold the ball. | امسك الكورة. |
| 109 | U0-4-L04 | how are you | How are you today? | إزيك | How are you today? | إزيك النهاردة؟ |
| 110 | U0-4-L04 | see you | See you tomorrow. | أشوفك | See you tomorrow. | أشوفك بكرة. |
| 111 | U0-4-L05 | bread | I eat bread. | عيش | I eat bread. | بأكل عيش. |
| 112 | U0-4-L05 | rice | Rice and chicken. | رز | Rice and chicken. | رز وفراخ. |
| 113 | U0-4-L05 | meat | No meat today. | لحمة | No meat today. | مفيش لحمة النهاردة. |
| 114 | U0-4-L05 | fish | I like fish. | سمك | I like fish. | بحب السمك. |
| 115 | U0-4-L05 | milk | A glass of milk. | لبن | A glass of milk. | كوباية لبن. |
| 116 | U0-4-L05 | tea | Tea with milk. | شاي | Tea with milk. | شاي بلبن. |
| 117 | U0-4-L05 | coffee | One coffee, please. | قهوة | One coffee, please. | قهوة واحدة لو سمحت. |
| 118 | U0-4-L05 | fruit | Fruit is good. | فاكهة | Fruit is good. | الفاكهة كويسة. |
| 119 | U0-4-L05 | breakfast | Breakfast at seven. | فطار | Breakfast at seven. | الفطار الساعة سبعة. |
| 120 | U0-4-L07 | this | This is a cone. | ده مخروط. | This is my cone. | ده مخروطي. |
| 121 | U0-4-L08 | yes | Yes, it is. | أيوه. | Yes, it is. | أيوه، هو كده. |
| 122 | U1-1-L08 | cheap | This is cheap. | ده رخيص | This ball is cheap. | الكورة دي رخيصة. |
| 123 | U1-1-L10 | review | This is review. | مراجعة | This is a review. | دي مراجعة. |
| 124 | U1-1-L10 | test | This is test. | اختبار | This is a test. | ده اختبار. |
| 125 | U1-1-L10 | question | This is question. | سؤال | This is a question. | ده سؤال. |
| 126 | U1-1-L10 | answer | This is answer. | إجابة | This is an answer. | دي إجابة. |
| 127 | U1-1-L10 | remember | This is remember. | يتذكر | This is a remember. | ده يتذكر. |
| 128 | U1-1-L10 | practice | This is practice. | تدريب | This is practice. | ده تدريب. |
| 129 | U1-2-L10 | command | This is command. | أمر | This is a command. | ده أمر. |
| 130 | U1-2-L10 | instruction | This is instruction. | تعليمات | This is an instruction. | ده تعليمات. |
| 131 | U1-2-L10 | team talk | This is team talk. | كلام الفريق | The coach gave a team talk. | المدرب عمل كلام للفريق. |
| 132 | U1-2-L10 | whistle | This is whistle. | صافرة | This is a whistle. | دي صافرة. |
| 133 | U1-2-L10 | signal | This is signal. | إشارة | This is a signal. | دي إشارة. |
| 134 | U1-2-L10 | half-time | This is half-time. | بين الشوطين | This is a half-time. | ده بين الشوطين. |
| 135 | U1-3-L04 | Sunday | This is Sunday. | الأحد | Sunday is a rest day. | الحد يوم راحة. |
| 136 | U1-3-L04 | Monday | This is Monday. | الاتنين | Monday is a training day. | الاتنين يوم تدريب. |
| 137 | U1-3-L04 | Tuesday | This is Tuesday. | التلات | Tuesday is a training day. | التلات يوم تدريب. |
| 138 | U1-3-L04 | Wednesday | This is Wednesday. | الأربع | Wednesday is a training day. | الأربع يوم تدريب. |
| 139 | U1-3-L04 | Thursday | This is Thursday. | الخميس | Thursday is a training day. | الخميس يوم تدريب. |
| 140 | U1-3-L04 | Friday | This is Friday. | الجمعة | Friday is match day. | الجمعة يوم الماتش. |
| 141 | U1-3-L04 | Saturday | This is Saturday. | السبت | Saturday is match day. | السبت يوم الماتش. |
| 142 | U1-3-L04 | week | This is week. | أسبوع | This is a week. | ده أسبوع. |
| 143 | U1-3-L04 | today | This is today. | النهاردة | Today we work on passing. | النهاردة بنشتغل على التمرير. |
| 144 | U1-3-L04 | tomorrow | This is tomorrow. | بكرة | Tomorrow we play a match. | بكرة بنلعب ماتش. |
| 145 | U1-3-L04 | every | This is every. | كل | We train every day. | بنتدرب كل يوم. |
| 146 | U1-3-L04 | schedule | This is schedule. | جدول | This is schedule. | ده جدول. |
| 147 | U1-3-L04 | training day | This is training day. | يوم تدريب | Monday is a training day. | الاتنين يوم تدريب. |
| 148 | U1-3-L04 | rest day | This is rest day. | يوم راحة | Sunday is a rest day. | الحد يوم راحة. |
| 149 | U1-3-L10 | session plan | This is session plan. | خطة الحصة | I wrote the session plan. | كتبت خطة الحصة. |
| 150 | U1-3-L10 | duration | This is duration. | مدة | This is duration. | دي مدة. |
| 151 | U1-3-L10 | weekly | This is weekly. | أسبوعي | This is a weekly plan. | دي خطة أسبوعية. |
| 152 | U1-3-L10 | routine | This is routine. | روتين | This is routine. | ده روتين. |
| 153 | U1-3-L10 | organise | This is organise. | ينظّم | This is an organise. | ده ينظّم. |
| 154 | U1-3-L10 | check | This is check. | يتأكد | This is a check. | ده يتأكد. |
| 155 | U1-4-L09 | staff | This is the staff. | ده الجهاز الفني | The staff meeting is at five. | اجتماع الجهاز الساعة خمسة. |
| 156 | U1-4-L09 | team | This is my team. | ده فريقي | My team is ready. | فريقي جاهز. |
| 157 | U1-4-L10 | staff meeting | This is staff meeting. | اجتماع الجهاز | The staff meeting starts at five. | اجتماع الجهاز بيبدأ الساعة خمسة. |
| 158 | U1-4-L10 | report | This is report. | تقرير | This is a report. | ده تقرير. |
| 159 | U1-4-L10 | note | This is note. | ملاحظة | This is a note. | دي ملاحظة. |
| 160 | U1-4-L10 | list | This is list. | قائمة | This is a list. | دي قائمة. |
| 161 | U1-4-L10 | ready | This is ready. | جاهز | The team is ready. | الفريق جاهز. |
| 162 | U1-4-L10 | next week | This is next week. | الأسبوع الجاي | Next week we play away. | الأسبوع الجاي بنلعب بره. |
| 163 | U1-5-L01 | coach | This is coach. | مدرب | This is a coach. | ده مدرب. |
| 164 | U1-5-L01 | player | This is player. | لاعب | This is a player. | ده لاعب. |
| 165 | U1-5-L01 | team | This is team. | فريق | My team is ready. | فريقي جاهز. |
| 166 | U1-5-L01 | match | This is match. | مباراة | This is a match. | دي مباراة. |
| 167 | U1-5-L01 | pitch | This is pitch. | ملعب | This is a pitch. | ده ملعب. |
| 168 | U1-5-L01 | ball | This is ball. | كورة | This is a ball. | دي كورة. |
| 169 | U1-5-L01 | pass | This is pass. | تمرير | Pass the ball. | مرّر الكورة. |
| 170 | U1-5-L01 | shoot | This is shoot. | يسدد | Shoot first time! | سدد من أول لمسة! |
| 171 | U1-5-L01 | goal | This is goal. | هدف/مرمى | This is a goal. | ده هدف/مرمى. |
| 172 | U1-5-L01 | training | This is training. | تدريب | Training starts at six. | التدريب بيبدأ الساعة ستة. |
| 173 | U1-5-L01 | session | This is session. | حصة | This is a session. | دي حصة. |
| 174 | U1-5-L01 | drill | This is drill. | تمرين | This is a drill. | ده تمرين. |
| 175 | U1-5-L01 | warm-up | This is warm-up. | إحماء | We start with a warm-up. | بنبدأ بإحماء. |
| 176 | U1-5-L01 | player position | This is player position. | مركز اللاعب | His position is central midfield. | مركزه وسط الملعب. |
| 177 | U1-5-L01 | fitness | This is fitness. | لياقة | This is fitness. | دي لياقة. |
| 178 | U1-5-L01 | speed | This is speed. | سرعة | This is speed. | دي سرعة. |
| 179 | U1-5-L01 | strength | This is strength. | قوة | This is strength. | دي قوة. |
| 180 | U1-5-L01 | recovery | This is recovery. | استشفاء | This is recovery. | دي استشفاء. |
| 181 | U1-5-L01 | injury | This is injury. | إصابة | This is injury. | دي إصابة. |
| 182 | U1-5-L01 | plan | This is plan. | خطة | This is a plan. | دي خطة. |
| 183 | U1-5-L07 | wrong | This is wrong. | ده غلط | This is a wrong. | ده غلط. |
| 184 | U1-5-L08 | project | This is my project. | ده مشروعي | This is a project. | ده مشروع. |
| 185 | U2-1-L10 | routine | This is routine. | روتين | This is routine. | ده روتين. |
| 186 | U2-1-L10 | daily | This is daily. | يومي | This is a daily routine. | ده روتين يومي. |
| 187 | U2-1-L10 | plan | This is plan. | خطة | This is a plan. | دي خطة. |
| 188 | U2-1-L10 | task | This is task. | مهمة | This is a task. | دي مهمة. |
| 189 | U2-1-L10 | finish | This is finish. | ينتهي | This is a finish. | ده ينتهي. |
| 190 | U2-1-L10 | start | This is start. | يبدأ | This is a start. | ده يبدأ. |
| 191 | U2-2-L09 | enough | Is it enough? | كفاية؟ | We have enough balls. | عندنا كور كفاية. |
| 192 | U2-2-L10 | equipment list | This is equipment list. | قائمة معدات | I wrote the equipment list. | كتبت قائمة المعدات. |
| 193 | U2-2-L10 | set-up | This is set-up. | تجهيز | This is a set-up. | ده تجهيز. |
| 194 | U2-2-L10 | check | This is check. | يتأكد | This is a check. | ده يتأكد. |
| 195 | U2-2-L10 | safe | This is safe. | آمن | The area is safe. | المساحة آمنة. |
| 196 | U2-2-L10 | enough | This is enough. | كفاية | We have enough balls. | عندنا كور كفاية. |
| 197 | U2-2-L10 | ready | This is ready. | جاهز | The team is ready. | الفريق جاهز. |
| 198 | U2-3-L03 | take on | Take him on! | واجهه! | Take him on! | واجهه في واحد ضد واحد! |
| 199 | U2-3-L10 | skill | This is skill. | مهارة | This is skill. | دي مهارة. |
| 200 | U2-3-L10 | technique | This is technique. | تكنيك | This is technique. | ده تكنيك. |
| 201 | U2-3-L10 | practice | This is practice. | تدريب | This is practice. | ده تدريب. |
| 202 | U2-3-L10 | improve | This is improve. | يتحسن | This is an improve. | ده يتحسن. |
| 203 | U2-3-L10 | session focus | This is session focus. | تركيز الحصة | Today's session focus is passing. | تركيز حصة النهاردة التمرير. |
| 204 | U2-3-L10 | quality | This is quality. | جودة | This is quality. | دي جودة. |
| 205 | U2-4-L10 | injury report | This is injury report. | تقرير إصابة | I sent the injury report. | بعتّ تقرير الإصابة. |
| 206 | U2-4-L10 | first aid | This is first aid. | إسعاف أولي | He needs first aid. | محتاج إسعاف أولي. |
| 207 | U2-4-L10 | physio | This is physio. | أخصائي تأهيل | This is a physio. | ده أخصائي تأهيل. |
| 208 | U2-4-L10 | rest | This is rest. | راحة | This is rest. | دي راحة. |
| 209 | U2-4-L10 | return | This is return. | رجوع | This is a return. | ده رجوع. |
| 210 | U2-4-L10 | assessment | This is assessment. | تقييم | This is assessment. | ده تقييم. |
| 211 | U2-5-L01 | session plan | This is session plan. | خطة الحصة | I wrote the session plan. | كتبت خطة الحصة. |
| 212 | U2-5-L01 | warm-up | This is warm-up. | إحماء | We start with a warm-up. | بنبدأ بإحماء. |
| 213 | U2-5-L01 | drill | This is drill. | تمرين | This is a drill. | ده تمرين. |
| 214 | U2-5-L01 | intensity | This is intensity. | شدة | This is intensity. | دي شدة. |
| 215 | U2-5-L01 | first touch | This is first touch. | لمسة أولى | His first touch was excellent. | لمسته الأولى كانت ممتازة. |
| 216 | U2-5-L01 | inside foot | This is inside foot. | باطن القدم | Pass with the inside foot. | مرّر بباطن القدم. |
| 217 | U2-5-L01 | through ball | This is through ball. | بينية | He played a through ball. | لعب بينية. |
| 218 | U2-5-L01 | finish | This is finish. | إنهاء | This is a finish. | دي إنهاء. |
| 219 | U2-5-L01 | sprain | This is sprain. | التواء | This is a sprain. | دي التواء. |
| 220 | U2-5-L01 | strain | This is strain. | شد | This is a strain. | ده شد. |
| 221 | U2-5-L01 | hamstring | This is hamstring. | العضلة الخلفية | This is a hamstring. | دي العضلة الخلفية. |
| 222 | U2-5-L01 | physio | This is physio. | أخصائي تأهيل | This is a physio. | ده أخصائي تأهيل. |
| 223 | U2-5-L01 | head coach | This is head coach. | المدرب الرئيسي | The head coach leads the session. | المدرب الرئيسي بيقود الحصة. |
| 224 | U2-5-L01 | director | This is director. | مدير | This is a director. | ده مدير. |
| 225 | U2-5-L01 | booking | This is booking. | حجز | This is a booking. | ده حجز. |
| 226 | U2-5-L01 | receipt | This is receipt. | إيصال | This is a receipt. | ده إيصال. |
| 227 | U2-5-L01 | enough | This is enough. | كفاية | We have enough balls. | عندنا كور كفاية. |
| 228 | U2-5-L01 | set up | This is set up. | يجهّز | We set up the area before training. | بنجهز المساحة قبل التدريب. |
| 229 | U2-5-L01 | safe | This is safe. | آمن | The area is safe. | المساحة آمنة. |
| 230 | U2-5-L01 | report | This is report. | تقرير | This is a report. | ده تقرير. |
| 231 | U2-5-L08 | group | This is your group. | دي مجموعتك | This is your group. | دي مجموعتك. |
| 232 | U2-5-L09 | exam | This is exam. | امتحان | This is an exam. | ده امتحان. |
| 233 | U2-5-L09 | pass | This is pass. | ينجح | Pass the ball. | مرّر الكورة. |
| 234 | U2-5-L09 | result | This is result. | نتيجة | This is a result. | دي نتيجة. |
| 235 | U2-5-L09 | skill | This is skill. | مهارة | This is skill. | دي مهارة. |
| 236 | U2-5-L09 | level | This is level. | مستوى | This is a level. | ده مستوى. |
| 237 | U2-5-L09 | ready | This is ready. | جاهز | The team is ready. | الفريق جاهز. |
| 238 | U3-1-L04 | did | Did you train? | اتدربت؟ | Did you train yesterday? | اتدربت إمبارح؟ |
| 239 | U3-1-L10 | yesterday | This is yesterday. | إمبارح | Yesterday we trained at six. | إمبارح اتدربنا الساعة ستة. |
| 240 | U3-1-L10 | last week | This is last week. | الأسبوع اللي فات | Last week we won two-one. | الأسبوع اللي فات كسبنا 2-1. |
| 241 | U3-1-L10 | report | This is report. | تقرير | This is a report. | ده تقرير. |
| 242 | U3-1-L10 | result | This is result. | نتيجة | This is a result. | دي نتيجة. |
| 243 | U3-1-L10 | match | This is match. | مباراة | This is a match. | دي مباراة. |
| 244 | U3-1-L10 | session | This is session. | حصة | This is a session. | دي حصة. |
| 245 | U3-3-L06 | make it easier | Make it easier. | سهّلها | Make it easier. | سهّلها. |
| 246 | U3-3-L06 | make it harder | Make it harder. | صعّبها | Make it harder. | صعّبها. |
| 247 | U3-3-L08 | understand | Do you understand? | فاهمين؟ | Do you understand? | فاهم؟ |
| 248 | U3-5-L05 | Is he improving? | Is he improving? | بيتحسن؟ | Is he improving? | هو بيتحسن؟ |
| 249 | U3-6-L07 | didn't go | I didn't go. | ماروحتش | I didn't go yesterday. | ماروحتش إمبارح. |
| 250 | U4-1-L03 | will improve | He will improve. | هيتحسن | He will improve. | هو هيتحسن. |
| 251 | U5-1-L02 | support | I will support you. | هساندك | I will support you. | هساندك. |
| 252 | U5-1-L04 | warning | This is your warning. | ده إنذارك | This is your last warning. | ده إنذارك الأخير. |
| 253 | U5-2-L06 | urgent | This is urgent. | ده عاجل | This is an urgent. | ده عاجل. |

## ٣) تعارض «شوط»

**المشكلة:** `shoot` كان مترجم «شوط» في 4 مواضع، والتطبيق بيعرّف `half` = «شوط» كمان — تعارض في المعنى.

| الملف | قبل | بعد |
|---|---|---|
| `content/datasets/coach-words.json` (أوامر) | shoot = شوط | shoot = سدد |
| `content/lessons/s0b.js` (جدول ar20) | shoot: «شوط» | shoot: «يسدد» |
| `content/lessons/s1h.js` | ["shoot", "شوط", "شوت"] | ["shoot", "يسدد", "شوت"] |
| `content/lessons/s0a.js` (مثال) | { e: "shoot", a: "شوط" } | { e: "shoot", a: "يسدد" } |
| `content/lessons/s0a.js` (جملة) | Shoot! Shoot now! = «شوط! شوط دلوقتي!» | «سدد! سدد دلوقتي!» |
| `content/lessons/s0a.js` (مهمة) | اكتب كلمة «شوط» بالإنجليزي | اكتب كلمة «يسدد» بالإنجليزي |

**التحقق:** 0 كلمة `shoot` معناها «شوط» بعد البناء. و`half` فضل «نص/شوط» زي ما هو.

## ٤) أمثلة الأصوات في `letters.json`

| الحرف | قبل | بعد | السبب |
|---|---|---|---|
| S | word: `shoot` (صوتها /ʃ/ مش /s/) | word: `sun` · شمس · سَن | المثال لازم يكون كلمة بصوت /s/ |
| O | word: `out` مع صوت معروض /ɒ/ | word: `on` (/ɒn/) · على · أون | `out` صوتها /aʊ/ مش /ɒ/ |

## ٥) حاجات مش اتغيرت

- نصوص الأسئلة والخيارات في الاختبارات: زي ما هي حرفيًا.
- عدد الدروس (320) وعدد الكلمات (2379) والتدريبات (1600).
- معاني المعجم الـ1861: مش من نطاق الإصلاح ده.

## ٦) محرك التقييم واختبارات الخروج (٢٨ ديسمبر — بعد قرارات محمد)

**نسخة قبل التعديل:** فرع وtag `pre-assessment-2026-12-28` عند commit `4432b23` · أرشيف `pre-assessment-2026-12-28.tar.gz` (101 ملف · sha256 `319e6c3a251180f9363dddbed6cbe43c744e9fd553e2288248ca2b424f65304e`).

| البند | قبل | بعد |
|---|---|---|
| معادلة الإتقان | متوسط ٥ أبعاد تدريب فقط (الإنتاج بصفر وزن) | التدريبات ٦٠٪ + الاختبار ١٥٪ + الإنتاج ٢٥٪ |
| شرط «متقن» | كل بُعد ≥٨٠٪ + الاختبار ≥٦٦٪ | + الإنتاج ≥٦٠٪ |
| تصحيح الكتابة | مطابقة حرفية للنموذج (صح/غلط) | ٥ معايير: صحة اللغة · وضوح المعنى · طبيعية التعبير · ملاءمة المصطلح الكروي · القدرة على التواصل + تحديد إمتى الحالة محتاجة تقييم بشري |
| نموذج الإجابة | ظاهر تحت كل مهمة إنتاج قبل ما المتعلم يحاول | مخفي — زر «ورّيني النموذج» مقفول لحد ما يحاول |
| بُعد الجملة وبُعد المحادثة | نفس الجملة في ٣٢٠ درس | جملتين مختلفتين في ٣٢٠ درس (٠ تطابق) |
| خيارات المحادثة | الإجابة الصح هي الجملة الوحيدة الطويلة | خيارات من جمل بنفس الطول — ٠ حالة «الصح هو الطويل الوحيد» |
| اختبارات الخروج | غير موجودة | ٦ اختبارات (S0–S5) × ٦ أقسام × ١٧ بند = ١٠٢ بند |
| General Life English | مفيش قسم مستقل | قسم مستقل في المعجم: ٦٦١ مصطلح (مصنّف بالمجال: D02/D03/D04) |
| السيلفتست | ١٢ فحص | ٢١ فحص |

**تفاصيل اختبارات الخروج:** كل اختبار فيه استماع (٤ بنود بصوت المتصفح) · كلام (مهمة + تشيك ليست ٤ بنود) · قراءة (فقرة من جمل المرحلة + ٣ أسئلة) · كتابة (مهمة + تقييم ٥ معايير) · إنجليزي عام (٤) · إنجليزي كروي (٤). معيار النجاح معلن: كل قسم ٦٠٪ + الإجمالي ٦٥٪. ومكتوب صريح إن إكمال الدروس مش دليل وصول المستوى.

**اختبار وظيفي حقيقي (end-to-end):** اتحقن الاختبار في متصفح حقيقي (headless) واتضغطت كل الخيارات والـchecklist واتكتبت إجابة، والنتيجة: إجابات صح = ٩٨٪ «نجحت» · إجابات غلط = ١٨٪ «لسه».

## ٧) تحويل الإنجليزي البريطاني → الأمريكي (قرار محمد)

**قبل:** ٣١٤ كلمة إنجليزي بريطاني في البيانات المبنية (centre ٥٧ · licence ٥٤ · metres ٥٠ · defence ٤٠ · practise ٣٩ · organised ٢٤ · analyse ١٧ · organise ١١ · favourite ١١ · analysed ٤ · colour ٤ · metre ٣).

**بعد:** **صفر** كلمة بريطاني في `content/` و`js/data/` وواجهة التطبيق.

**إزاي:** (١) تحويل مباشر في ملفات المصدر: **١٧٨ تحويل** في ٥١ ملف (السجل الكامل في `docs/spelling-changes.json`). (٢) تحويل وقت البناء في `tools/americanize-lib.js` مطبّق على `curriculum.js` و`glossary.js` و`exittests.js` — عشان أي نص جاي من الـCSV المعتمد أو من المعجم القديم يتحول تلقائيًا.

**مثال التحويلات:** licence→license · centre→center · metres→meters · defence→defense · practise→practice · organised→organized · analyse→analyze · favourite→favorite · colour→color · behaviour→behavior · programme→program · travelling→traveling · apologise→apologize · grey→gray.

## ٨) بنود الاستماع في اختبارات الخروج

**المشكلة:** خيارات كل بند استماع كانت معاني جمل من المرحلة كلها (خليط)، فالمتعلم يقدر يستبعد بالإحساس العام.

**الإصلاح:** خيارات كل بند بقت من معاني **الجمل الأربع الصوتية في نفس القسم** بالظبط.

**التحقق:** ٢٤ بند استماع (٤ × ٦ مراحل) · كل بند عنده نص صوت فعلي (٠ بند من غير صوت) · ٠ خيار مكرر · كل خيار معنى جملة من نفس المجموعة.

## ٩) المعجم والنطق وقسم الأخطاء الشائعة (٢٨ ديسمبر — إعادة بناء)

**نسخة قبل التعديل:** tag `pre-glossary-rebuild-2026-12-28` عند commit `63a50df`.

| البند | قبل | بعد |
|---|---|---|
| عدد المداخل | ١٨٥٩ | ١٨٤٧ (١٢ مكرر اتدموا، والمرادفات بتفتح بالاسم القديم) |
| نطق بحروف لاتينية (الأرقام) | ٣٦ | ٠ |
| نطق بحروف فارسية | ١٧ | ٠ |
| «ب» مكان «پ» / «ف» مكان «ڤ» | ٢٣٥ | ٠ |
| IPA موجود | ٣٠ (١.٦٪) | ١٨٣٨ (٩٩.٥٪) — من CMUdict + letters.json، والمصدر مكتوب جوه المدخل |
| نوع الكلمة غلط | ١٠٧ | ٠ من النوع اللي اتقاس (١١٠ تغيير) |
| مصطلح مش كروي في القسم الكروي | ٤٢+ | ٦٦ اتنقلوا لـGeneral Life English |
| أمثلة افتراضية «This is X» | ٥٠ | ٢ (جمل سليمة مقصودة) |
| مجموعات بنفس الترجمة بالحرف | ٧٠ | ٠ (١٢ دمج + الباقي اتفرّق بمعنى أدق) |
| «أخطاء شائعة» من قوالب | ٦٦٠ حقل من ٤ قوالب | ٨ أنواع مكتوبة · ٥٦ بند · ٩٠٩ مدخل عنده خطأ خاص بيه |
| فرق بريطاني/أمريكي | ٠ | ١٢ كلمة (ويكاموس) |
| الاختبار الذاتي | ٢١ فحص | ٣٣ فحص · ٣٣ ناجح / ٠ فاشل |

التفاصيل الكاملة والأدلة والمصادر: `docs/glossary-rebuild.md` · السجل قبل/بعد: `docs/glossary-fix-log.json` · ورقة الصوت: `docs/glossary-audio-manifest.json`.

## ١٠) دروس الاستماع الـ٣٠ (نص + تدريبات + أوفلاين)

**المشكلة:** ٣٠ درس عنوانهم «الاستماع» مفيهمش نص مسموع ولا تدريب سماع. أطول نص إنجليزي في شرحهم ٠–٢١ كلمة، ودايمًا مكتوب قدام المتعلم.

**الإصلاح:** لكل درس نص مسموع جديد في `content/listening/scripts/<ID>.txt` + تدريبات استماع في `content/listening/meta/*.json` + قسم «الاستماع» في صفحة الدرس (`js/views.js`) + معالجة الإجابات (`js/boot.js`) + بيانات مبنية (`js/data/listening.js`).

| البند | قبل | بعد |
|---|---|---|
| دروس فيها نص مسموع | ٠ | ٣٠ |
| كلمات مسموعة | ٠ | ٦٬٨٩٣ |
| مدة صوت متوقعة | ٠ | ٤٨:٠٥ |
| تدريبات استماع | ٠ | ١٧٨ |
| أنواع التدريبات | — | اختيار ٩٩ · تكميل ٣٠ · صح/غلط ٣٠ · ترتيب ١٩ |
| أبعاد في كل درس | — | المعنى الإجمالي · معلومة محددة · رقم · نية المتكلم |

**مش اتغير:** الشرح والكلمات والاختبارات القديمة في الـ٣٠ درس. مفيش حذف محتوى.

**الصوت:** النصوص بس + `content/listening/manifest.json` (سرعة، مدة، متكلمين، تعليمات صوت). ملفات `audio/listening/*.mp3` بيتولّدها البنّاء. مفيش ملف صوت مزيف في الريبو.

**السجل الكامل قبل/بعد:** `docs/listening-before-after.json` · التقرير: `listening-rebuild.md`.

**باج قديم مكتشف أثناء الاختبار (مش من شغل الاستماع):** في `js/boot.js` الدالتين `answerDrill` و`answerQuiz` بتنادي `classList.add("")` على الخيارات اللي مش صح وليست المختارة، ودي بترمي `SyntaxError` فبعد أول ضغطة على أي تدريب/سؤال عادي **مفيش feedback ولا تعطيل للخيارات**. اتصلح في كود الاستماع (إضافة شرطية)، واتصلح كمان في الكود الأصلي بعد كده (commit `4ffad84`: دالة `mark()` + فحصين selftest بيضغطوا زرار حقيقي).

## ١١) دمج شغل الوكيلين + إصلاح باج الـfeedback (٢٨ ديسمبر)

**النسخة قبل الدمج:** tag `pre-merge-agents-2026-12-28` (commit `4ffad84`) + نسخة `/workspace/pre-merge-agents-2026-12-28.tar.gz` (sha256 يبدأ `077e80a9f8847166`).

| الخطوة | النتيجة |
|---|---|
| باج الـfeedback (`classList.add("")`) | اتصلح في ٤ مواضع بدالة `mark()` · commit `4ffad84` · +فحصين selftest بيضغطوا زرار حقيقي |
| باتش المعجم `0001-feat-glossary-79228323.patch` | اتطبّق فوق `4ffad84` · **تعارض واحد في `index.html`** (قايمة الـscripts) — اتحل بأخذ نسخة الوكيل + إضافة `js/data/listening.js` من شغل الاستماع |
| باتش الاستماع `listening-rebuild-a2ca42e0.patch` | اتطبّق بعد المعجم · **تعارض في `index.html`** (نفس السبب) و**`docs/change-log.md`** (القسمين ٩) — اتحل بدمج القسمين: ٩ المعجم و١٠ الاستماع، مع تحديث السطر اللي كان بيقول «محتاج قرار من البنّاء» لأنه اتحل |
| `js/boot.js` بعد الدمج | اتأكدت إن `classList.add("")` مش راجع: `grep` = ٠ مطابقة للباج، ودالة `mark()` موجودة |
| ترتيب البناء | زاد `tools/apply-glossary-fixes.js` (لازم بعد `build-glossary.js` وإلا المعجم يرجع ١٨٥٩ بدل ١٨٤٧) و`tools/build-mistakes.js` و`tools/build-listening.js` |
| الاختبار الذاتي | **٣٥ فحص · ٣٥ ناجح · ٠ فاشل** (كان ٢٥) |
| الطابور | ١٠٠٣١ نص · كله جاهز · ٠ موقوف (دروس الاستماع اتفتحت بعد الدمج) |

## ١٢) توحيد صوت أوامر الملعب مع صوت شرح المدرب (٢٨ ديسمبر — قرار محمد)

| البند | قبل | بعد |
|---|---|---|
| صوت دور `pitch` (أوامر الملعب) | Orus | **Charon** (نفس صوت شرح المدرب) |
| عدد الأصوات | ٥ | ٤ (Charon · Leda · Erinome · Sadachbia) |
| وصف الأداء | نبرة أمر · سرعة ١٫٠٥ · أمريكي | زي ما هو (نبرة أمر · سرعة ١٫٠٥ · أمريكي) |
| بنود الطابور المتأثرة | ٨٧٤ بند دور `pitch` | نفس الـ٨٧٤ بند، بقت تتولّد بصوت Charon |

**ملاحظة:** الأدوار في الكود زي ما هي (`coach` · `pitch` · `player` · `pron` · `arabic`) عشان التطبيق والطابور مايتكسروش؛ اللي اتغير هو الصوت المرتبط بدور `pitch` بس.

## ١٣) سرعة الشرح العربي (٢٨ ديسمبر — قرار محمد)

| البند | قبل | بعد |
|---|---|---|
| سرعة دور `arabic` (Sadachbia) | ٠٫٩٥ · «١١٠ كلمة/دقيقة» | **١٫٠ · سرعة عادية** (من غير «slow» ولا ١١٠ كلمة/دقيقة) |
| سرعة الأدوار الإنجليزية (Charon · Leda · Erinome) | ١١٠ كلمة/دقيقة | **زي ما هي** — ١١٠ كلمة/دقيقة |
| بنود الطابور المتأثرة | ١٧٠٩ بند دور `arabic` | نفس الـ١٧٠٩، بوصف سرعة عادية |

**التحقق:** أي عينة عربية جديدة لازم تطلع بالسرعة دي؛ الوصف في `tools/build-audio.js` → `ROLES.arabic.instructions` هو المصدر الوحيد للسرعة.

## ١٤) إصلاح نحوي في مثال مصطلح (٢٨ ديسمبر)

| المصطلح | قبل | بعد | السبب |
|---|---|---|---|
| Expected Goals (`ex_life`) | «Expected goals **shows** chance quality, not only the score.» | «Expected goals **show** chance quality, not only the score.» | الفاعل جمع (expected goals) فالفعل يبقى show. سكربت `apply-glossary-audit-fixes.js` كان بيستهدف جملة تانية (`was` → `were`) فسجّل `value-differs`؛ الجملة الحالية كانت فيها نفس نوع الخطأ. |

## ١٥) دمج جولة الإصلاح الثانية + تصحيحين بريطانيين باقيين (٢٨ ديسمبر)

| البند | قبل | بعد | المصدر |
|---|---|---|---|
| `say.text` في مدخل `organisation` | «organisation. Organisation: two lines.» | «organization. Organization: two lines.» | مفتش American English: الـ`en` كان اتصلح بس نص الصوت لسه بريطاني |
| `ex_life` في Expected Goals | «Expected goals **shows** …» | «Expected goals **show** …» | اتفاق الفاعل والجمع (رجع تاني بعد الدمج، اتعاد تطبيقه) |

**الدمج:** `audit-fix2` (commit `bbc45bd`) فوق `e8a1de5`. تعارضات: `index.html` (قايمة scripts — أخدت HEAD) · `docs/STATUS.json` (مولّد — أخدت HEAD وأعدت التوليد) · `js/data/glossary.js` (أخدت نسخة الوكيل لأنها فيها تصحيحات المراجعة، وأعدت تطبيق تصحيحي فوقها).
**اتأكد:** المعجم ١٨٤٧ مدخل · **٠ domain اتغير** · المعرّفات فريدة · مفيش `organisation` في أي نص ظاهر للمستخدم (الـid الداخلي سايبه زي ما هو عشان الروابط ماتتكسرش).

## ١٦ — سجل استضافة الصوت من مصدر الحقيقة (٢٨/١٢)
- **المشكلة:** `audio/hosting.tsv` كان ٢١٦٣ سطر (١٠٠٠ اسم مكرر). البناء كان بياخد آخر سطر → `tag=audio-v2` على ١١٠٣ ملف، و١٠٠٠ منهم على v1 → ١٠٠٠ رابط ٤٠٤.
- **قبل:** hosting ٢١٦٣ سطر · ١٠٠٠ تكرار · خريطة: v2=١١٠٣ · v1=٠.
- **بعد:** hosting ١٢٥٣ سطر · ٠ تكرار · خريطة: v1=١٠٠٠ · v2=٢٥٣ · بلا تاج=٠.
- **الدليل:** طلب HTTP حقيقي (Range 0-0) على كل رابط release: **١٢٥٣/١٢٥٣ → ٢٠٠/٢٠٦ · ٠ مكسور**.
- **التغييرات:** `tools/audio-hosting-sync.sh` (جديد، مصدر الحقيقة من GitHub API) · `build-audio.js` أول سطر يكسب · `release-upload.sh` تحقق قبل الكتابة + sync في الآخر · `audio-batch.sh` بقى يفهم خريطة (id · voice · text).
- **دفعات المعجم ١٥–٢٠:** ١٨٠ ملف · الإجمالي المولّد ١٢٨٣/١٠٢٥٦ · مصطلحات ١٨١/١٨١٤.

## ١٧ — دمج B2 + اتجاه النص (٢٨/١٢)
- باندل `coach-english-b2-grammar` (الجولة ٣ + DEPTH-01): ٣٢٨ درس · ٣٤ وحدة · ١٢١ بند اختبار · ١٤/١٤ في audit-8items · selftest على اللايف ٣٦/٠.
- باندل `coach-english-rtl2`: ٣٩ موضع escT في views.js · فحص ١٧٠٥٥ نص · leaked ٠ · ترقيم غير معزول ٢.
- **فجوة مفتوحة:** نصوص الدروس نفسها (HTML جاهز) مش بتعدّي على escT، و`js/data` فيه صفر `<bdi>` → جملة U4-7-L01 ظاهرة على اللايف بالقوس بره العزل.

## ١٨ — آخر دفعة صوت + المتبقي الحقيقي (٢٩/١٢)
- **b182:** ٤٤ ملف · بوابة ٤٤/٤٤ · رفع ٤٤/٤٤ على audio-v20 · hosting ١٠٢٧٦ → ١٠٣٢٠ سطر · ٠ تكرار.
- **المسح الكامل:** مزامنة كاملة من GitHub API = الإضافة بالحرف (١٠٣٢٠ سطر · فرق صفر) · كل ١٠١٩٨ ملف في الخريطة موجود في قائمة الـrelease (٠ ناقص).
- **المنشور:** ١٠١٩٨/١٠٢٥٨ · **فاضل ٦٠ معرّف** (٤٦ coach · ١٤ pron) — دول السطور ٦١–١٢٠ في `mce-missing-ids.tsv`، وهم مش موجودين في أي دفعة وصلت (b179=١–٦٠ · b180=١٢١–١٨٠ · b181=١٨١–٢٤٠ · b182=٢٤١–٢٨٤).
- **القائمة:** `docs/mce-missing-60.tsv` (id · role · tier · where · text).
- **مفيش سماع بشري:** كل الفحص آلي (`docs/audio-qa.md`).

## ١٩ — إغلاق التوليد: ١٠٢٥٨/١٠٢٥٨ (٢٩/١٢)
- **b183:** ٦٠ معرّف (٣٢+٦+٢٢ على ٣ أجزاء) · بوابة ٦٠/٦٠ · رفع ٦٠/٦٠ على audio-v20 · hosting ١٠٣٢٠ → ١٠٣٨٠ سطر · ٠ تكرار.
- **الخريطة:** `generated` = ١٠٢٥٨ · كل ١٠٢٥٨ معرّف ليه ملف · كل ١٠٢٥٨ ملف موجود في قائمة الـrelease (٠ ناقص).
- **المسح الكامل:** مزامنة كاملة = الإضافة بالحرف (١٠٣٨٠ سطر · فرق صفر).
- **الـ٤ ملفات الطوال:** 27cb0cce88ad ١٦٨٫٥ · f3695e00191d ١٦٩٫٣ · 304e093e629b ١٥٦٫٧ · 51c41ad7688f ١٠١٫٤ كلمة/دقيقة — كلهم فوق أرضية ٧٥ وجوه توزيع الـcoach نفسه (وسيط ١٣٩٫٦ · p90 ١٦٩٫٣)، فمفيش إعادة توليد.
- **مفيش سماع بشري:** كل الفحص آلي (`docs/audio-qa.md`).

## ٢٠ — المسح النهائي على الـ١٠٢٥٨ رابط + ٣ ملفات تالفة (٢٩/١٢)
- **طلب HTTP فعلي على كل الـ١٠٢٥٨ رابط** (Range 0-3، متابعة الـredirect): ١٠٢٥٨/١٠٢٥٨ ردّوا ٢٠٦ ببايتات حقيقية · ٠ رابط مكسور · ٠ غير ٢٠٠/٢٠٦.
- **فحص محتوى كامل:** تنزيل كل ملف ومقارنة sha256 بالملف المحلي → **١٠٢٥٥ مطابق** و**٣ مخالف**، كلهم على `audio-v1`:
  - `7cf49e082312` (player): البعيد ٣٫٣٦ث / المحلي ٥٫٦٨ث — نسخة قديمة أقصر.
  - `ea8968e3702a` (coach): البعيد ١٠١٤٢١ بايت **كلها أصفار** — ملف مش مقروء أصلًا (ffprobe بيفشل).
  - `1a0dce98f106` (coach): البعيد ٩٫٧٦ث / المحلي ١٤٫١٦ث — نسخة قديمة أقصر.
- **الإصلاح:** `tools/audio-replace-batch.sh /tmp/rep3.zip --publish` → ٣ نسخ جديدة بأسماء `-r2` على audio-v20 · الخريطة اتحدثت · الملفات القديمة التالفة فضلت في `audio-v1` بس مفيش حاجة بتشاور عليها.
- **بعد الإصلاح:** تنزيل الـ٣ ومقارنة sha256 = **مطابق بالحرف** للنسخ المحلية · hosting ١٠٣٨٠ → ١٠٣٨٣ سطر · `generated` ١٠٢٥٨.
- **السكربتات الجديدة:** `tools/audio-url-sweep.js` (فحص الروابط) · `tools/audio-hash-check.js` (مقارنة المحتوى sha256).
- **مفيش سماع بشري:** الفحص كله آلي.
