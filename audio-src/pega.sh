#!/bin/bash
# uso: pega.sh <id>  -> move o último download do ElevenLabs para raw/<id>.mp3
cd "$(dirname "$0")"
f=$(find /c/Users/Windows/Downloads -maxdepth 1 -name 'ElevenLabs_*.mp3' -newer "C:/Users/Windows/AppData/Local/Temp/claude/s/701021632251/scratchpad/marca_audio" | head -1)
[ -z "$f" ] && { echo "nada baixado"; exit 1; }
mv "$f" raw/$1.mp3 && ffprobe -v error -show_entries format=duration -of csv=p=0 raw/$1.mp3
touch "C:/Users/Windows/AppData/Local/Temp/claude/s/701021632251/scratchpad/marca_audio"
