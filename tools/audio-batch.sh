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
[ -z "$MAP" ] && MAP=$(find "$W" -name "map.tsv" | head -1)
[ -n "$MAP" ] || { echo "مفيش ingest-map.tsv ولا map.tsv جوه الـzip" >&2; exit 1; }
# الخريطة ممكن تكون عمودين (key · path) أو أربعة (seq · voice · id · text)
: > /tmp/mce-batch-map.tsv
ncols=$(head -1 "$MAP" | awk -F'\t' '{print NF}')
while IFS=$'\t' read -r f1 f2 f3 f4; do
  [ -z "$f1" ] && continue
  if [ "$ncols" -eq 3 ] && printf '%s' "$f1" | grep -qE '^[0-9a-f]{12}$'; then
    key="$f1"
    file=$(find "$W" -type f -name "${f1}.mp3" -o -type f -name "${f1}.wav" | head -1)
  elif [ "$ncols" -ge 3 ] && printf '%s' "$f3" | grep -qE '^[0-9a-f]{12}$'; then
    key="$f3"; seq="$f1"
    file=$(find "$W" -type f -name "${seq}.mp3" -o -type f -name "${seq}.wav" | head -1)
    [ -z "$file" ] && file=$(find "$W" -type f -name "mce-*${seq}*.mp3" | head -1)
  else
    key="$f1"; rel="$f2"
    file=$(find "$W" -type f -name "$(basename "$rel")" | head -1)
  fi
  [ -n "$file" ] && printf '%s\t%s\n' "$key" "$file" >> /tmp/mce-batch-map.tsv
done < "$MAP"
echo "بنود في الخريطة: $(wc -l < /tmp/mce-batch-map.tsv)"

# بوابة الفحص — قبل الدمج: وجود · سلامة · مش صامت · تكرار · النص مطابق
echo "— فحص الدفعة قبل الدمج —"
if !  node tools/audio-qa.js --incoming --map /tmp/mce-batch-map.tsv --conc 12 | tee /tmp/mce-qa-pre.txt | tail -3; then
  echo "الفحص فشل — الدفعة مااتدمجتش" >&2; exit 1
fi
prefail=$(grep -o 'فاشل: [0-9]*' /tmp/mce-qa-pre.txt | grep -o '[0-9]*' | tail -1)
if [ "${prefail:-0}" != "0" ]; then
  echo "الفحص لقي ${prefail} ملف فاشل — الدفعة مااتدمجتش. التفاصيل في docs/audio-qa.json" >&2
  exit 1
fi

node tools/audio-ingest.js /tmp/mce-batch-map.tsv | tail -4

rm -rf /tmp/relnow && mkdir -p /tmp/relnow
node -e '
const fs=require("fs");
const g=require("./audio/generated.json");
const last=JSON.parse(fs.readFileSync("audio/last-ingest.json","utf8"));
(last.ids||[]).forEach(id=>{const f=g.files[id];if(!f)return;fs.copyFileSync(f.file,"/tmp/relnow/"+f.remote);});
console.log("ملفات الدفعة: "+fs.readdirSync("/tmp/relnow").length);
'
if [ -n "$(ls -A /tmp/relnow 2>/dev/null)" ]; then bash tools/release-upload.sh auto /tmp/relnow | tail -2; fi

node tools/build.js >/dev/null
node tools/build-audio.js | tail -2
# ثبات العدّ: عدد مداخل الخريطة لازم يساوي عدد الملفات المولّدة
node -e '
const fs=require("fs");
const g=require("./audio/generated.json").count;
const M=JSON.parse(fs.readFileSync("js/data/audio-map.js","utf8").match(/AUDIOMAP\s*=\s*(\{[\s\S]*\});?\s*$/)[1]);
const m=Object.keys(M.files||{}).length;
console.log("ثبات العدّ: الخريطة " + m + " · المولّد " + g + (m===g?" ✔":" ✘ فرق " + (g-m)));
if(m!==g) process.exit(1);' || { echo "الخريطة والمولّد مختلفين — وقف" >&2; exit 1; }

# بوابة الفحص — بعد البناء والرفع: الرابط اللي التطبيق بيحسبه لازم يرجّع ٢٠٠ (MCE_POST=0 يأجلها للمرحلة التانية)
if [ "${MCE_POST:-1}" = "1" ]; then
echo "— فحص الدفعة بعد الرفع —"
node tools/audio-qa.js --map /tmp/mce-batch-map.tsv --url-only --prefer-release --conc 10 | tee /tmp/mce-qa-post.txt | tail -3
# إصلاح تلقائي: أي ملف مااترفعش، بنعيد رفعه مرة ونبني تاني
miss=$(node -e 'const q=require("./docs/audio-qa.json");const bad=q.results.filter(r=>r.reasons&&r.reasons.length);process.stdout.write(bad.map(r=>r.id).join(" "))')
if [ -n "$miss" ]; then
  echo "إصلاح تلقائي لـ: $miss"
  rm -rf /tmp/repair-up && mkdir -p /tmp/repair-up
  for id in $miss; do node -e 'const fs=require("fs"),g=require("./audio/generated.json");const f=g.files[process.argv[1]];if(f)fs.copyFileSync(f.file,"/tmp/repair-up/"+f.remote)' "$id"; done
  bash tools/release-upload.sh auto /tmp/repair-up | tail -2
  node tools/build.js >/dev/null
  node tools/build-audio.js | tail -1
  node tools/audio-qa.js --map /tmp/mce-batch-map.tsv --url-only --prefer-release --conc 10 | tail -2
fi
fi
node tools/stats.js >/dev/null
node -e 'const g=require("./audio/generated.json");const m=require("./audio/manifest.json");
const byId={};m.entries.forEach(e=>byId[e.id]=e);const t={};
Object.keys(g.files).forEach(id=>{const e=byId[id];if(e)t[e.tier]=(t[e.tier]||0)+1});
console.log("إجمالي المولّد: "+g.count+" / "+m.counts.entries+" · بالطبقة: "+JSON.stringify(t));
console.log("دروس استماع متجمّعة: "+Object.keys(g.listening||{}).length+" / 30");'
rm -rf "$W"
