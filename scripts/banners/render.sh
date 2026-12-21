#!/usr/bin/env bash
# Requires ImageMagick, FFmpeg and g++.
set -euo pipefail
cd "$(dirname "$0")/../.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -std=c++17 -O3 scripts/banners/lights.cpp -o "$work/lights"
projects=(music sorzor sentinel ai amaravati)
for n in "${!projects[@]}"; do
 name=${projects[$n]}
 src=mobile/$name.jpg
 size=$(identify -format '%wx%h' "$src")
 convert "$src" -depth 8 rgb:- | "$work/lights" "$n" 135 |
 ffmpeg -y -v error -f rawvideo -s "$size" -pix_fmt rgb24 -r 25 -i - -filter_complex_threads 1 \
 -filter_complex 'scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=none:diff_mode=rectangle' -loop 0 "mobile/$name.gif"
done
