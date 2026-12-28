#!/usr/bin/env bash
# مرحلة ١: فك الضغط + البوابة قبل الدمج + الدمج + تجهيز مجلد الرفع (بدون رفع)
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ZIP="${1:?zip required}"
W=$(mktemp -d); unzip -q "$ZIP" -d "$W"
[ -n "${2:-}" ] && [ -f "${2}" ] && cp "$2" "$W/ingest-map.tsv"
MAP=$(find "$W" -name "ingest-map.tsv" | head -1); [ -z "$MAP" ] && MAP=$(find "$W" -name "map.tsv" | head -1)
[ -n "$MAP" ] || { echo "مفيش خريطة" >&2; exit 1; }
: > /tmp/mce-batch-map.tsv
ncols=$(head -1 "$MAP" | awk -F'\t' '{print NF}')
while IFS=$'\t' read -r f1 f2 f3 f4; do
  [ -z "$f1" ] && continue
  if [ "$ncols" -eq 3 ] && printf '%s' "$f1" | grep -qE '^[0-9a-f]{12}$'; then key="$f1"; file=$(find "$W" -type f -name "${f1}.mp3" -o -type f -name "${f1}.wav" | head -1)
  elif [ "$ncols" -ge 3 ] && printf '%s' "$f3" | grep -qE '^[0-9a-f]{12}$'; then key="$f3"; file=$(find "$W" -type f -name "${f1}.mp3" -o -type f -name "${f1}.wav" | head -1)
  else key="$f1"; file=$(find "$W" -type f -name "$(basename "$f2")" | head -1); fi
  [ -n "$file" ] && printf '%s\t%s\n' "$key" "$file" >> /tmp/mce-batch-map.tsv
done < "$MAP"
echo "بنود: $(wc -l < /tmp/mce-batch-map.tsv)"
node tools/audio-qa.js --incoming --map /tmp/mce-batch-map.tsv --conc 12 | tail -2
fail=$(node -e 'process.stdout.write(String(require("./docs/audio-qa.json").counts.fail))')
[ "$fail" = "0" ] || { echo "الفحص فشل — وقف" >&2; exit 1; }
node tools/audio-ingest.js /tmp/mce-batch-map.tsv | tail -2
rm -rf /tmp/relnow && mkdir -p /tmp/relnow
node -e '
const fs=require("fs");const g=require("./audio/generated.json");const last=JSON.parse(fs.readFileSync("audio/last-ingest.json","utf8"));
(last.ids||[]).forEach(id=>{const f=g.files[id];if(f)fs.copyFileSync(f.file,"/tmp/relnow/"+f.remote)});
console.log("ملفات الرفع: "+fs.readdirSync("/tmp/relnow").length);'
rm -rf "$W"
