# توقيع APK إنجليزي المدرب — سجل المفتاح

> كلمة سر المفتاح **مش موجودة هنا ولا في أي ملف في الريبو**. مكانها الـvault فقط:
> العنصر «MIDMAR COACH ENGLISH — APK signing key».

| البند | القيمة |
|---|---|
| اسم ملف المفتاح | `mce-signing-key-DO-NOT-SHARE.jks` |
| مكانه | جذر Google Drive (حساب `mohamedali12122010@gmail.com`) |
| Drive file id | `13L8EfjU9IHFo8uJY4rc3JzSAYgeRj_CG` |
| SHA-256 لملف المفتاح | `677849005520773210249e2627f45142b8b9983fd4d2834003db538f27fe4c94` |
| Alias | `midmar` |
| الخوارزمية | RSA 4096 · SHA384withRSA · صلاحية ١٠٩٥٠ يوم (لحد ٢٠٥٦) |
| شهادة — SHA-256 | `02:E7:A4:A6:42:ED:33:7A:81:E1:D0:BC:70:8D:35:C9:B1:0D:CE:D9:48:75:CA:E7:12:28:63:59:37:E9:9C:B5` |
| شهادة — SHA-1 | `78:71:A9:1C:98:C3:BB:26:1F:DE:F5:52:43:27:B5:77:84:B6:61:E1` |
| شهادة — MD5 | `72:11:A4:82:1D:66:85:31:35:AF:E6:FB:75:F9:4F:E9` |
| اسم الحزمة | `com.darelishara.midmarcoachenglish` |
| أول نسخة | 1.0.0 (versionCode 1) |

## التوقيع

```bash
apksigner sign --ks mce-signing-key-DO-NOT-SHARE.jks --ks-key-alias midmar \
  --out midmar-coach-english-<ver>.apk aligned.apk
```

مخططات التوقيع المستخدمة: v1 + v2 + v3.

## تحذير

لو المفتاح أو كلمة سرّه ضاعوا، أي تحديث بعده لازم يتثبت بإزالة التطبيق القديم أول،
وده معناه ضياع تقدم محمد المحفوظ جوه التطبيق. المفتاح لازم يفضل في مكانين:
Drive + الـvault (كلمة السر).
