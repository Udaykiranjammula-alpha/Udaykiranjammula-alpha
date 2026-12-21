#!/usr/bin/env bash
# From the repository root with Node, @napi-rs/canvas and FFmpeg installed.
set -euo pipefail
cut_loop(){
  local name="$1" geometry="$2" colors="$3" dither="$4"
  shift 4
  node scripts/signal.cjs "$@" | ffmpeg -v error -y -f rawvideo -pixel_format rgba -video_size "$geometry" -framerate 25 -i - -filter_complex_threads 1 -filter_complex "split[a][b];[a]palettegen=max_colors=$colors[p];[b][p]paletteuse=dither=$dither:diff_mode=rectangle" -loop 0 "motion/$name.gif"
}
cut_loop signature 960x320 256 none cover .75
cut_loop avenue 768x432 128 none loop .6 3
cut_loop resonance 640x360 64 none loop .5 2
