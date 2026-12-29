# توقيع APK إنجليزي المدرب — سجل المفتاح

> كلمة سر المفتاح **مش موجودة هنا ولا في أي ملف في الريبو**. مكانها الـvault فقط:
> العنصر «MIDMAR COACH ENGLISH — APK signing key».

| البند | القيمة |
|---|---|
| اسم ملف المفتاح | `mce-signing-key-DO-NOT-SHARE.jks` |
| مكانه | جذر Google Drive (حساب `mohamedali12122010@gmail.com`) |
| Drive file id | `121Ob_caRMufcOS4gMSNeZHtEFjwkHxDn` |
| SHA-256 لملف المفتاح | `1421c69a82acd8a53513efc92e2fb72d6805af9664f71c720715c76e979fefc5` |
| Alias | `midmar` |
| الخوارزمية | RSA 4096 · SHA384withRSA · صلاحية ١٠٩٥٠ يوم (لحد ٢٠٥٦) |
| شهادة — SHA-256 | `E6:CD:3F:DF:52:83:D4:C6:42:08:D0:E9:60:D9:36:27:F7:F0:CE:49:A3:3F:42:70:C0:16:3F:7D:9D:63:16:1B` |
| شهادة — SHA-1 | `7C:8A:E0:F1:31:8A:C1:11:0B:73:3A:05:BF:6E:66:DB:39:3D:A7:43` |
| شهادة — MD5 | `5C:F7:2E:B8:0D:0C:49:65:D0:3B:80:58:34:91:E8:62` |
| اسم الحزمة | `com.darelishara.midmarcoachenglish` |
| أول نسخة | 1.0.0 (versionCode 1) |
| SHA-256 للـAPK المنشور | `e3d5f7a248f86108848c72b802a05ac3ca97e2d6866c09139aa9cd0cf5c4a24e` |
| كلمة السر | عنصر الـvault «مفتاح توقيع إنجليزي المدرب (keystore v2)» |

## التوقيع

```bash
apksigner sign --ks mce-signing-key-DO-NOT-SHARE.jks --ks-key-alias midmar \
  --out midmar-coach-english-<ver>.apk aligned.apk
```

مخططات التوقيع المستخدمة: v1 + v2 + v3.

كلمة السر تُقرأ من الـvault إلى ملف مؤقت (`tools vault write-file`) وتُمرَّر بـ`--ks-pass file:<path>`،
وبعد التوقيع يتمسح الملف. apksigner بياخد كلمة سر المفتاح من نفس كلمة سر المخزن (مفيش `--key-pass` منفصل).

> ملاحظة تاريخية: أول بناء استخدم مفتاحًا مؤقتًا ضاعت كلمة سرّه (ملف مؤقت اتمسح قبل الحفظ)،
> فاتلغى واتوقّع الـAPK من جديد بالمفتاح المسجّل هنا. البصمة القديمة `02:E7:A4:A6:…:9C:B5` ملغاة ومتستخدمهاش.

## تحذير

لو المفتاح أو كلمة سرّه ضاعوا، أي تحديث بعده لازم يتثبت بإزالة التطبيق القديم أول،
وده معناه ضياع تقدم محمد المحفوظ جوه التطبيق. المفتاح لازم يفضل في مكانين:
Drive + الـvault (كلمة السر).
