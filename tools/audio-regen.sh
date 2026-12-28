#!/usr/bin/env bash
# طابور إعادة توليد ملف واحد: bash tools/audio-regen.sh <id> [id…]
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
[ $# -ge 1 ] || { echo "الاستخدام: bash tools/audio-regen.sh <id> [id…]" >&2; exit 1; }
OUT=/tmp/regen-queue.jsonl; : > "$OUT"
for id in "$@"; do
  node -e '
  const fs=require("fs");const id=process.argv[1];
  const m=JSON.parse(fs.readFileSync("audio/manifest.json","utf8"));
  const e=m.entries.find(x=>x.id===id);
  if(!e){console.error("مفيش بند بالـid ده: "+id);process.exit(2);}
  const g=fs.existsSync("audio/generated.json")?JSON.parse(fs.readFileSync("audio/generated.json","utf8")).files[id]:null;
  const voice=(g&&g.voice)||(m.roles[e.role]&&m.roles[e.role].voice)||"Charon";
  const ins=(m.roles[e.role]&&m.roles[e.role].instructions)||"";
  fs.appendFileSync("/tmp/regen-queue.jsonl",JSON.stringify({id:e.id,role:e.role,voice,tier:e.tier,where:e.where,text:e.text,instructions:ins})+"\n");
  console.log("بند: "+e.role+" · "+e.where+" · "+e.text.slice(0,70));' "$id" || exit 1
done
mkdir -p /downloads && cp "$OUT" "/downloads/regen-$(echo "$1" | cut -c1-12).jsonl"
echo "الطابور: /downloads/regen-$(echo "$1" | cut -c1-12).jsonl"
echo "الأمر: bash tools/speak-queue.sh /downloads/regen-$(echo "$1" | cut -c1-12).jsonl 0 1"
