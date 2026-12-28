#!/usr/bin/env bash
# مصدر الحقيقة لسجل الاستضافة: بيقرا أصول كل release (audio-vN … audio-v30) من GitHub
# ويكتب audio/hosting.tsv من جديد — سطر واحد لكل ملف، بالتاج اللي الملف مرفوع عليه فعلًا.
#   bash tools/audio-hosting-sync.sh          # يفحص من v1 (كامل)
#   bash tools/audio-hosting-sync.sh 15       # يفحص من v15 (أسرع، موفّر لحد الـAPI)
# أمان: لو أي طلب API رجع غير ٢٠٠، أو العدد الجديد أقل من القديم، الملف القديم بيفضل زي ما هو.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
REPO="dar-el-ishara/midmar-coach-english"
TOKEN=$(cat /workspace/.gh-token)
API="https://api.github.com/repos/$REPO"
START="${1:-1}"
: > /tmp/hosting-truth.tsv
FAIL=0
for n in $(seq "$START" 30); do
  TAG="audio-v$n"
  code=$(curl -s -o /tmp/rt-$n.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG")
  if [ "$code" = "404" ]; then continue; fi
  if [ "$code" != "200" ]; then echo "خطأ API على $TAG (كود $code) — وقف بدون كتابة" >&2; FAIL=1; break; fi
  rel_id=$(jq -r '.id // empty' /tmp/rt-$n.json)
  [ -n "$rel_id" ] || { echo "مفيش id لـ$TAG — وقف بدون كتابة" >&2; FAIL=1; break; }
  page=1; cnt=0
  while : ; do
    pcode=$(curl -s -o /tmp/ra-$n.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/$rel_id/assets?per_page=100&page=$page")
    if [ "$pcode" != "200" ]; then echo "خطأ API في صفحة أصول $TAG صفحة $page (كود $pcode) — وقف بدون كتابة" >&2; FAIL=1; break; fi
    k=$(jq 'length' /tmp/ra-$n.json 2>/dev/null || echo 0)
    [ "$k" = "0" ] && break
    jq -r '.[].name' /tmp/ra-$n.json | while IFS= read -r name; do [ -n "$name" ] && printf '%s\t%s\n' "$name" "$TAG" >> /tmp/hosting-truth.tsv; done
    cnt=$((cnt+k)); [ "$k" -lt 100 ] && break; page=$((page+1))
  done
  [ "$FAIL" = "1" ] && break
  echo "$TAG: $cnt أصل"
done
if [ "$FAIL" = "1" ]; then
  echo "الفحص ما كملش — audio/hosting.tsv زي ما هو ($(wc -l < audio/hosting.tsv) سطر)" >&2
  exit 2
fi
# سطر واحد لكل ملف: أول تاج اتلاقى فيه (v1 قبل v2)
awk -F'\t' '!seen[$1]++' /tmp/hosting-truth.tsv | sort > /tmp/hosting-new.tsv
cp audio/hosting.tsv /tmp/hosting-old.tsv
old=$(wc -l < /tmp/hosting-old.tsv); new=$(wc -l < /tmp/hosting-new.tsv)
if [ "$new" -lt "$old" ]; then
  echo "العدد الجديد ($new) أقل من القديم ($old) — وقف بدون كتابة" >&2
  exit 3
fi
mv /tmp/hosting-new.tsv audio/hosting.tsv
echo "hosting.tsv: $new سطر · تكرار: $(cut -f1 audio/hosting.tsv | sort | uniq -d | wc -l) · كان: $old سطر"
