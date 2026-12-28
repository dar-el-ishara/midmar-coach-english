#!/usr/bin/env bash
# دفعة استبدال: bash tools/audio-replace-batch.sh <zip> [--publish]
# بتستبدل ملفات بنفس الـids (مش بنود جديدة)، بتعدّي البوابة، وبترفع بنسخة جديدة
# (اسم جديد -r2) عشان الصوت القديم على الـrelease مايفضلش هو اللي بيتشغّل.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ZIP="${1:?zip required}"; PUB="${2:-}"
W=$(mktemp -d); unzip -q "$ZIP" -d "$W"
MAP=$(find "$W" -name "ingest-map.tsv" | head -1); [ -z "$MAP" ] && MAP=$(find "$W" -name "map.tsv" | head -1)
[ -n "$MAP" ] || { echo "مفيش خريطة جوه الـzip" >&2; exit 1; }

# خريطة موحّدة: id \t مسار الملف
: > /tmp/rep-map.tsv
while IFS=$'\t' read -r f1 f2 f3 f4; do
  [ -z "$f1" ] && continue
  if printf '%s' "$f1" | grep -qE '^[0-9a-f]{12}$'; then key="$f1"; rel="$f2"
  elif printf '%s' "$f3" | grep -qE '^[0-9a-f]{12}$'; then key="$f3"; rel="$f1"
  else continue; fi
  file=$(find "$W" -type f -name "$(basename "$rel")" | head -1)
  [ -n "$file" ] && printf '%s\t%s\n' "$key" "$file" >> /tmp/rep-map.tsv
done < "$MAP"
echo "بنود الاستبدال: $(wc -l < /tmp/rep-map.tsv)"

before=$(node -e 'process.stdout.write(String(require("./audio/generated.json").count))')
node tools/audio-ingest.js /tmp/rep-map.tsv | tail -2
after=$(node -e 'process.stdout.write(String(require("./audio/generated.json").count))')
echo "المولّد قبل: $before · بعد: $after (لازم يبقى زي ما هو — استبدال مش إضافة)"

echo "— فحص البوابة —"
node tools/audio-qa.js --map /tmp/rep-map.tsv | tail -2

if [ "$PUB" = "--publish" ]; then
  # اسم جديد للنسخة عشان fallback الـrelease مايفضلش الصوت القديم
  rm -rf /tmp/rep-up && mkdir -p /tmp/rep-up
  node -e '
  const fs=require("fs");const path=require("path");
  const g=JSON.parse(fs.readFileSync("audio/generated.json","utf8"));
  const rows=fs.readFileSync("/tmp/rep-map.tsv","utf8").split("\n").filter(Boolean);
  rows.forEach(r=>{const id=r.split("\t")[0];const f=g.files[id];if(!f)return;
    const base=path.basename(f.remote,".mp3");const neu=base+"-r2.mp3";
    fs.copyFileSync(f.file,"/tmp/rep-up/"+neu);f.remote=neu;});
  fs.writeFileSync("audio/generated.json",JSON.stringify(g,null,1));'
  bash tools/release-upload.sh audio-v1 /tmp/rep-up | tail -2
  node tools/build.js >/dev/null
  node tools/build-audio.js | tail -1
  node tools/stats.js >/dev/null
  node tools/audio-qa.js --map /tmp/rep-map.tsv | tail -2
else
  node tools/build-audio.js | tail -1
fi
rm -rf "$W"
