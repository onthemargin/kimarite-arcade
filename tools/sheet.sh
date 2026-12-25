#!/usr/bin/env bash
# usage: tools/sheet.sh <id> <out.png>          — eight frames of the pixel animation on one sheet
#        tools/sheet.sh --video <id> <out.png>  — eight frames of the finished cartoon video
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
if [ "$1" = "--video" ]; then
  f="$HERE/../public/video/$2.mp4"
  ffmpeg -v error -y -i "$f" -vf "fps=8/7,scale=480:-1,tile=4x2:nb_frames=8" -frames:v 1 "$3"
  exit 0
fi
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
i=0
for t in 0 0.15 0.3 0.45 0.6 0.75 0.9 1; do
  node "$HERE/frame.js" "$1" "$t" "$T/$(printf %02d $i).ppm"; i=$((i+1))
done
ffmpeg -v error -y -framerate 1 -i "$T/%02d.ppm" -vf "scale=iw*3:ih*3:flags=neighbor,tile=4x2" -frames:v 1 "$2"
