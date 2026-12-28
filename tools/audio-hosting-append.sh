#!/usr/bin/env bash
# إضافة سطور سجل الاستضافة لتاج واحد بس — بدل المزامنة الكاملة اللي بتاكل حد الـAPI.
# بيقرا أصول التاج من GitHub API (مش إضافة عمياء)، وبيضيف بس اللي مش موجود في السجل.
#   bash tools/audio-hosting-append.sh audio-v19
# أمان: أي خطأ API = وقف بدون كتابة.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
REPO="dar-el-ishara/midmar-coach-english"
TOKEN=$(cat /workspace/.gh-token)
API="https://api.github.com/repos/$REPO"
TAG="${1:?tag required (e.g. audio-v19)}"
code=$(curl -s -o /tmp/ap-rel.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/tags/$TAG")
[ "$code" = "200" ] || { echo "خطأ API على $TAG (كود $code) — وقف بدون كتابة" >&2; exit 2; }
RID=$(jq -r '.id // empty' /tmp/ap-rel.json)
[ -n "$RID" ] || { echo "مفيش id لـ$TAG" >&2; exit 2; }
: > /tmp/ap-assets.tsv
page=1
while : ; do
  pcode=$(curl -s -o /tmp/ap-page.json -w '%{http_code}' -H "Authorization: token $TOKEN" "$API/releases/$RID/assets?per_page=100&page=$page")
  [ "$pcode" = "200" ] || { echo "خطأ API في صفحة $page من $TAG (كود $pcode) — وقف بدون كتابة" >&2; exit 2; }
  k=$(jq 'length' /tmp/ap-page.json 2>/dev/null || echo 0)
  [ "$k" = "0" ] && break
  jq -r '.[].name' /tmp/ap-page.json >> /tmp/ap-assets.tsv
  [ "$k" -lt 100 ] && break
  page=$((page+1))
done
total=$(wc -l < /tmp/ap-assets.tsv)
[ "$total" -gt 0 ] || { echo "التاج $TAG رجع صفر أصل — وقف بدون كتابة" >&2; exit 2; }
cp audio/hosting.tsv /tmp/ap-old.tsv
added=0
while IFS= read -r name; do
  [ -z "$name" ] && continue
  if ! grep -qF -- "$name	" audio/hosting.tsv; then
    printf '%s\t%s\n' "$name" "$TAG" >> audio/hosting.tsv
    added=$((added+1))
  fi
done < /tmp/ap-assets.tsv
sort -o audio/hosting.tsv audio/hosting.tsv
echo "$TAG: $total أصل · اتضاف $added سطر · السجل: $(wc -l < audio/hosting.tsv) · كان: $(wc -l < /tmp/ap-old.tsv)"
