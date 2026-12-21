#!/usr/bin/env bash
# Usage from repo root: bash scripts/film.sh [optional 1080p output path]
set -euo pipefail
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
root="$PWD"
master=${1:-"$work/master.mp4"}
(cd "$work" && node "$root/scripts/signal.cjs" audio)
node scripts/signal.cjs film 1.5 | ffmpeg -loglevel error -y -f rawvideo -pixel_format rgba -video_size 1920x1080 -framerate 30 -i - -i "$work/score.wav" -c:v libx264 -threads 6 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$master"
ffmpeg -loglevel error -y -i "$master" -vf scale=1280:720 -c:v libx264 -threads 6 -preset fast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart motion/signal.mp4
