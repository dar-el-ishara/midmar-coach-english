#!/usr/bin/env bash
# مصدر الحقيقة لسجل الاستضافة: بيقرا أصول كل release (audio-v1 … audio-vN) من GitHub
# ويكتب audio/hosting.tsv من جديد — سطر واحد لكل ملف، بالتاج اللي الملف مرفوع عليه فعلًا.
#   bash tools/audio-hosting-sync.sh
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
REPO="dar-el-ishara/midmar-coach-english"
TOKEN=$(cat /workspace/.gh-token)
API="https://api.github.com/repos/$REPO"
: > /tmp/hosting-truth.tsv
for n in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30; do
  TAG="audio-v$n"
  code=$(curl -s -o /tmp/rt-$n.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG")
  [ "$code" = "200" ] || continue
  rel_id=$(jq -r '.id // empty' /tmp/rt-$n.json)
  [ -n "$rel_id" ] || continue
  page=1; cnt=0
  while : ; do
    curl -s -H "Authorization: token $TOKEN" "$API/releases/$rel_id/assets?per_page=100&page=$page" > /tmp/ra-$n.json
    k=$(jq 'length' /tmp/ra-$n.json 2>/dev/null || echo 0)
    [ "$k" = "0" ] && break
    jq -r '.[].name' /tmp/ra-$n.json | while IFS= read -r name; do [ -n "$name" ] && printf '%s\t%s\n' "$name" "$TAG" >> /tmp/hosting-truth.tsv; done
    cnt=$((cnt+k)); [ "$k" -lt 100 ] && break; page=$((page+1))
  done
  echo "$TAG: $cnt أصل"
done
# سطر واحد لكل ملف: أول تاج اتلاقى فيه (v1 قبل v2)
awk -F'\t' '!seen[$1]++' /tmp/hosting-truth.tsv | sort > /tmp/hosting-new.tsv
cp audio/hosting.tsv /tmp/hosting-old.tsv
mv /tmp/hosting-new.tsv audio/hosting.tsv
echo "hosting.tsv: $(wc -l < audio/hosting.tsv) سطر · تكرار: $(cut -f1 audio/hosting.tsv | sort | uniq -d | wc -l) · كان: $(wc -l < /tmp/hosting-old.tsv) سطر"
