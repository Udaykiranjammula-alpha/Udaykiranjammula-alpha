#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -std=c++17 -O3 scripts/bench/animate.cpp -o "$work/draw"
names=(chips phone files orbit)
sizes=(565 591 620 576)
for i in 0 1 2 3; do
 name=${names[$i]}
 if [[ $i == 3 ]]; then
  src=mobile/orbit.png
  dest=$(grep -Eo 'mobile/orbit-[0-9a-f]{16}\.gif' README.md | head -1)
 else
  if [[ ${1:-} == --calendar ]]; then continue; fi
  src=mobile/$name.jpg
  dest=mobile/$name.gif
 fi
 ffmpeg -v error -i "$src" -f rawvideo -pix_fmt rgb24 - | "$work/draw" "$i" |
 ffmpeg -v error -f rawvideo -pix_fmt rgb24 -s "960x${sizes[$i]}" -r 25 -i - -filter_complex_threads 1 \
 -filter_complex 'scale=720:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=none:diff_mode=rectangle' -loop 0 "$work/$name.gif"
 if [[ $i == 3 ]]; then
  for old in mobile/orbit-*.gif; do
   if [[ -f $old && $old != "$dest" ]]; then rm -- "$old"; fi
  done
 fi
 mv "$work/$name.gif" "$dest"
done
