#!/usr/bin/env bash
# رفع ملفات الصوت على GitHub release assets (مش الريبو).
#   bash tools/release-upload.sh <tag> <folder> [--create]
# مثال: bash tools/release-upload.sh audio-p1 audio --create
# بيستخدم التوكن من /workspace/.gh-token، وبيتخطى أي ملف مرفوع قبل كده (استكمال بعد قطع).
set -uo pipefail

REPO="dar-el-ishara/midmar-coach-english"
TAG="${1:?tag required}"
DIR="${2:?folder required}"
CREATE="${3:-}"
TOKEN=$(cat /workspace/.gh-token)
API="https://api.github.com/repos/$REPO"

[ -d "$DIR" ] || { echo "مفيش فولدر بالمسار ده: $DIR" >&2; exit 1; }

# TAG=auto: اختار أعلى audio-vN لسه فيه مكان (أقل من ٩٥٠ أصل)، وإلا اعمل واحد جديد
if [ "$TAG" = "auto" ]; then
  TAG=""; MAXN=0
  for n in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
    code=$(curl -s -o /tmp/rt-auto.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/tags/audio-v$n")
    [ "$code" = "200" ] || continue
    rid=$(jq -r '.id // empty' /tmp/rt-auto.json); cnt=0
    for pg in 1 2 3 4 5 6 7 8 9 10; do
      c=$(curl -s -H "Authorization: token $TOKEN" "$API/releases/$rid/assets?per_page=100&page=$pg" | jq 'length')
      cnt=$((cnt+c)); [ "$c" -lt 100 ] && break
    done
    [ "$n" -gt "$MAXN" ] && MAXN="$n"
    if [ "$cnt" -lt 950 ] && [ -z "$TAG" ]; then TAG="audio-v$n"; fi
  done
  [ -n "$TAG" ] || { MAXN=$((MAXN+1)); TAG="audio-v$MAXN"; CREATE="--create"; }
  echo "التاج المختار تلقائيًا: $TAG"
fi

if [ "$CREATE" = "--create" ]; then
  code=$(curl -s -o /tmp/rel.json -w '%{http_code}' -X POST "$API/releases" \
    -H "Authorization: token $TOKEN" -H "Accept: application/vnd.github+json" \
    -d "{\"tag_name\":\"$TAG\",\"name\":\"$TAG\",\"body\":\"MIDMAR COACH ENGLISH — audio assets. AI-generated voice (Gemini TTS), not human recordings.\"}")
  if [ "$code" = "201" ]; then echo "الـrelease اتكريت: $TAG";
  elif [ "$code" = "422" ]; then echo "الـrelease موجود بالفعل: $TAG";
  else echo "فشل إنشاء الـrelease ($code): $(head -c 300 /tmp/rel.json)" >&2; exit 1; fi
fi

# الأسماء المرفوعة قبل كده
curl -s -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG" > /tmp/rel-tag.json
rel_id=$(jq -r '.id // empty' /tmp/rel-tag.json)
# الأصول بتيجي مقسّمة صفحات (٣٠ في الصفحة) — لازم نلف على كل الصفحات
existing=""
page=1
while : ; do
  curl -s -H "Authorization: token $TOKEN" "$API/releases/$rel_id/assets?per_page=100&page=$page" > /tmp/rel-assets.json
  n=$(jq 'length' /tmp/rel-assets.json 2>/dev/null || echo 0)
  [ "$n" = "0" ] && break
  existing="$existing$(jq -r '.[].name' /tmp/rel-assets.json)
"
  [ "$n" -lt 100 ] && break
  page=$((page+1))
done
existing=$(printf '%s' "$existing" | sort)
[ -n "$rel_id" ] || { echo "مش لاقي الـrelease $TAG" >&2; exit 1; }

up=0; skip=0; fail=0
# مفيش سطر في hosting.tsv غير بعد ما الرابط النهائي يرجّع 200 (بند قبول: صفر روابط مكسورة)
verify_and_log() { # $1=tag $2=name
  local u="https://github.com/$REPO/releases/download/$1/$2" c
  c=$(curl -s -o /dev/null -w '%{http_code}' -L -r 0-0 "$u")
  if [ "$c" = "200" ] || [ "$c" = "206" ]; then
    grep -qx "$2"$'\t'"$1" audio/hosting.tsv 2>/dev/null || printf '%s\t%s\n' "$2" "$1" >> audio/hosting.tsv
    return 0
  fi
  echo "تحقق فشل ($c): $u" >&2; return 1
}
for f in "$DIR"/*.mp3; do
  [ -e "$f" ] || continue
  name=$(basename "$f")
  if printf '%s\n' "$existing" | grep -qx "$name"; then skip=$((skip+1)); continue; fi
  code=$(curl -s -o /tmp/up.json -w '%{http_code}' -X POST \
    "https://uploads.github.com/repos/$REPO/releases/$rel_id/assets?name=$name" \
    -H "Authorization: token $TOKEN" -H "Content-Type: audio/mpeg" --data-binary "@$f")
  if [ "$code" = "201" ]; then
    verify_and_log "$TAG" "$name" && up=$((up+1)) || fail=$((fail+1))
  elif grep -q "file_count" /tmp/up.json 2>/dev/null; then
    for attempt in 1 2 3; do
    # الـrelease اتملى (١٠٠٠ أصل) — نعمل tag جديد ونكمّل عليه
    n=$(printf '%s' "$TAG" | sed 's/.*-v//'); n=$((n+1)); TAG="audio-v$n"
    echo "الـrelease اتملى — بكمل على $TAG" >&2
    curl -s -o /dev/null -X POST "$API/releases" -H "Authorization: token $TOKEN" -H "Accept: application/vnd.github+json"       -d "{\"tag_name\":\"$TAG\",\"name\":\"$TAG\",\"body\":\"MIDMAR COACH ENGLISH — audio assets (AI-generated, not human recordings).\"}"
    curl -s -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG" > /tmp/rel-tag2.json
    rel_id=$(jq -r '.id // empty' /tmp/rel-tag2.json)
    code=$(curl -s -o /tmp/up.json -w '%{http_code}' -X POST \
      "https://uploads.github.com/repos/$REPO/releases/$rel_id/assets?name=$name" \
      -H "Authorization: token $TOKEN" -H "Content-Type: audio/mpeg" --data-binary "@$f")
    if [ "$code" = "201" ]; then verify_and_log "$TAG" "$name" && up=$((up+1)) || fail=$((fail+1)); break; fi
    if grep -q "file_count" /tmp/up.json 2>/dev/null; then
      n=$(printf '%s' "$TAG" | sed 's/.*-v//'); n=$((n+1)); TAG="audio-v$n"
      echo "الـrelease اتملى تاني — بكمل على $TAG" >&2
      curl -s -o /dev/null -X POST "$API/releases" -H "Authorization: token $TOKEN" -H "Accept: application/vnd.github+json" \
        -d "{\"tag_name\":\"$TAG\",\"name\":\"$TAG\",\"body\":\"MIDMAR COACH ENGLISH — audio assets (AI-generated, not human recordings).\"}"
      rel_id=$(curl -s -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG" | jq -r '.id // empty')
      code=$(curl -s -o /tmp/up.json -w '%{http_code}' -X POST \
        "https://uploads.github.com/repos/$REPO/releases/$rel_id/assets?name=$name" \
        -H "Authorization: token $TOKEN" -H "Content-Type: audio/mpeg" --data-binary "@$f")
      if [ "$code" = "201" ]; then verify_and_log "$TAG" "$name" && up=$((up+1)) || fail=$((fail+1)); break; fi
      [ "$attempt" = "3" ] && { fail=$((fail+1)); echo "FAIL $name ($code) بعد ٣ محاولات" >&2; }
    else
      fail=$((fail+1)); echo "FAIL $name ($code) بعد التبديل لـ$TAG" >&2; break
    fi
    done
  else
    # إعادة محاولة واحدة للأخطاء العابرة (5xx / قطع اتصال)
    sleep 2
    code=$(curl -s -o /tmp/up.json -w '%{http_code}' -X POST \
      "https://uploads.github.com/repos/$REPO/releases/$rel_id/assets?name=$name" \
      -H "Authorization: token $TOKEN" -H "Content-Type: audio/mpeg" --data-binary "@$f")
    if [ "$code" = "201" ]; then verify_and_log "$TAG" "$name" && up=$((up+1)) || fail=$((fail+1));
    else fail=$((fail+1)); echo "FAIL $name ($code) بعد محاولتين: $(head -c 200 /tmp/up.json)" >&2; fi
  fi
done

# إعادة بناء السجل من مصدر الحقيقة (أصول كل release) — سطر واحد لكل ملف
if [ "${NOSYNC:-0}" = "1" ]; then echo "تخطّي المزامنة (NOSYNC=1) — شغّل audio-hosting-sync.sh بعدين"; else bash tools/audio-hosting-sync.sh | tail -1; fi
# تنبيه بدري قبل سقف الـ١٠٠٠ أصل للـrelease الواحد
cut -f2 audio/hosting.tsv | sort | uniq -c | while read -r n tag; do
  if [ "$n" -ge 900 ]; then echo "تنبيه: $tag فيه $n أصل — قرب من سقف ١٠٠٠، الدفعة الجاية هتفتح tag جديد" >&2; fi
done
echo "اترفع: $up · موجود قبل كده: $skip · فشل: $fail"
echo "base: https://github.com/$REPO/releases/download/$TAG/"
