#!/usr/bin/env bash
# تبديل ملف صوت واحد: bash tools/audio-replace.sh <id> <path> [--publish]
# بيستبدل الملف، يعدّي البوابة، (بـ--publish) يرفع ويبني ويتأكد من الرابط.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ID="${1:?id required}"; SRC="${2:?file required}"; PUB="${3:-}"
[ -f "$SRC" ] || { echo "مفيش ملف بالمسار: $SRC" >&2; exit 1; }
printf '%s\t%s\n' "$ID" "$SRC" > /tmp/regen-one.tsv

node tools/audio-ingest.js /tmp/regen-one.tsv | tail -2

echo "— فحص البند —"
node tools/audio-qa.js --incoming --map /tmp/regen-one.tsv | tail -2
fail=$(node -e 'const q=require("./docs/audio-qa.json");process.stdout.write(String(q.counts.fail))')
[ "$fail" = "0" ] || { echo "الملف فشل الفحص — ماتغيرش" >&2; exit 1; }

if [ "$PUB" = "--publish" ]; then
  rm -rf /tmp/regen-up && mkdir -p /tmp/regen-up
  node -e 'const fs=require("fs"),g=require("./audio/generated.json");const f=g.files[process.argv[1]];fs.copyFileSync(f.file,"/tmp/regen-up/"+f.remote)' "$ID"
  bash tools/release-upload.sh audio-v1 /tmp/regen-up | tail -2
  node tools/build.js >/dev/null
  node tools/build-audio.js | tail -1
  node tools/stats.js >/dev/null
  node tools/audio-qa.js --map /tmp/regen-one.tsv | tail -2
  echo "متنساش الـpush: git add -A && git commit && git push"
else
  node tools/build-audio.js | tail -1
fi
