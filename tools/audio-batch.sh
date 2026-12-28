#!/usr/bin/env bash
# دفعة صوت من main: فك الضغط → نسخ/تحويل → رفع الجديد على release → بناء الخرائط.
#   bash tools/audio-batch.sh /downloads/mce-listening-b2.zip
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ZIP="${1:?zip required}"
[ -f "$ZIP" ] || { echo "مفيش ملف بالمسار ده: $ZIP" >&2; exit 1; }

W=$(mktemp -d)
unzip -q "$ZIP" -d "$W"
MAP=$(find "$W" -name "ingest-map.tsv" | head -1)
[ -n "$MAP" ] || { echo "مفيش ingest-map.tsv جوه الـzip" >&2; exit 1; }
# المسارات جوه الـzip ممكن تكون متداخلة — بنلاقي كل ملف باسمه
: > /tmp/mce-batch-map.tsv
while IFS=$'\t' read -r key rel; do
  [ -z "$key" ] && continue
  f=$(find "$W" -type f -name "$(basename "$rel")" | head -1)
  [ -n "$f" ] && printf '%s\t%s\n' "$key" "$f" >> /tmp/mce-batch-map.tsv
done < "$MAP"
echo "بنود في الخريطة: $(wc -l < /tmp/mce-batch-map.tsv)"

node tools/audio-ingest.js /tmp/mce-batch-map.tsv | tail -4

rm -rf /tmp/relnow && mkdir -p /tmp/relnow
node -e '
const fs=require("fs");
const g=require("./audio/generated.json");
const last=JSON.parse(fs.readFileSync("audio/last-ingest.json","utf8"));
(last.ids||[]).forEach(id=>{const f=g.files[id];if(!f)return;fs.copyFileSync(f.file,"/tmp/relnow/"+f.remote);});
console.log("ملفات الدفعة: "+fs.readdirSync("/tmp/relnow").length);
'
if [ -n "$(ls -A /tmp/relnow 2>/dev/null)" ]; then bash tools/release-upload.sh audio-v1 /tmp/relnow | tail -2; fi

node tools/build.js >/dev/null
node tools/build-audio.js | tail -2
node tools/stats.js >/dev/null
node -e 'const g=require("./audio/generated.json");const m=require("./audio/manifest.json");
const byId={};m.entries.forEach(e=>byId[e.id]=e);const t={};
Object.keys(g.files).forEach(id=>{const e=byId[id];if(e)t[e.tier]=(t[e.tier]||0)+1});
console.log("إجمالي المولّد: "+g.count+" / "+m.counts.entries+" · بالطبقة: "+JSON.stringify(t));
console.log("دروس استماع متجمّعة: "+Object.keys(g.listening||{}).length+" / 30");'
rm -rf "$W"
