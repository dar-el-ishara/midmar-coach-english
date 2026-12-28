#!/usr/bin/env bash
# مولد الصوت — بيتشغل من عند main بس (tools speak متاح لـ main فقط).
#
#   bash tools/speak-queue.sh audio/queue-pilot.jsonl 0 30
#   bash tools/speak-queue.sh audio/queue.jsonl 0 20      ← كل مرة ٢٠ بند وبعدها رقم البداية اللي بعده
#
# بيعمل إيه: بيقرا سطر سطر من الطابور (JSONL)، بينادي tools speak بالصوت المعتمد
# والوصف المعتمد للدور، وبيجمّع خريطة «id → مسار الملف» في /tmp/mce-audio-map.jsonl
# وبيبعت الخريطة لمجلد الشغل عشان tools/audio-ingest.js يحوّلها mp3 ويدخلها التطبيق.
#
# ملاحظة: الصوت مولّد بالذكاء الاصطناعي (Gemini TTS) — مش تسجيل بشري.
set -uo pipefail

Q="${1:?queue file required}"
START="${2:-0}"
COUNT="${3:-20}"
MAP=/tmp/mce-audio-map.jsonl
ERR=/tmp/mce-audio-err.txt

[ -f "$Q" ] || { echo "مفيش طابور بالمسار ده: $Q" >&2; exit 1; }
: > "$MAP"

i=0; done=0; fail=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  if [ "$i" -lt "$START" ]; then i=$((i+1)); continue; fi
  if [ "$done" -ge "$COUNT" ]; then break; fi

  id=$(printf '%s' "$line" | jq -r '.id')
  voice=$(printf '%s' "$line" | jq -r '.voice')
  instr=$(printf '%s' "$line" | jq -r '.instructions')

  out=$(printf '%s' "$line" | jq -r '.text' | tools speak --voice "$voice" --instructions "$instr" --json --text-stdin 2>"$ERR")
  p=$(printf '%s' "$out" | jq -r '.audio.file_path // empty' 2>/dev/null)
  if [ -n "$p" ]; then
    printf '%s\t%s\n' "$id" "$p" >> "$MAP"
  else
    fail=$((fail+1))
    echo "FAIL $id ($voice): $(tail -1 "$ERR" 2>/dev/null)" >&2
  fi
  i=$((i+1)); done=$((done+1))
done < "$Q"

echo "اتولّد: $done · فشل: $fail · رقم البداية الجاي: $i"
if [ -s "$MAP" ]; then
  tools workspace put --path "$MAP" >/dev/null && echo "الخريطة اتحطت في مجلد الشغل: $MAP"
fi
echo "الخطوة الجاية: bash tools/speak-queue.sh $Q $i $COUNT"
