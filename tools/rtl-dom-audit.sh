#!/bin/bash
# فحص اتجاه النص من الـDOM الحقيقي: بيرسم كل درس وكل مصطلح وكل موقف واختبار،
# وبيدور على أي حرف لاتيني ظاهر بره عزل (bdi dir=ltr أو عنصر direction:ltr)،
# وبيحفظ النتيجة في docs/rtl-dom-audit.json.
set -u
cd "$(dirname "$0")/.."
pkill -f "http.server 8811" 2>/dev/null
(python3 -m http.server 8811 >/tmp/httpd.log 2>&1 &)
sleep 1
timeout 180 google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=60000 \
  --dump-dom "http://localhost:8811/rtl-audit.html" 2>/tmp/rtl-audit.err > /tmp/rtl-audit.html
python3 - <<'PY'
import re, json, datetime
d = open("/tmp/rtl-audit.html", encoding="utf-8").read()
m = re.search(r"RESULT (\{.*\})", d)
if not m:
    print("NO RESULT")
    raise SystemExit(1)
res = json.loads(m.group(1))
res["generated"] = datetime.datetime.now().isoformat(timespec="seconds")
open("docs/rtl-dom-audit.json", "w", encoding="utf-8").write(json.dumps(res, ensure_ascii=False, indent=1))
print(json.dumps(res, ensure_ascii=False))
PY
