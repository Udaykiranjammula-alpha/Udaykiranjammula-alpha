#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
out=${1:-Four-Forms.mp4}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -std=c++17 -O3 -ffast-math scripts/forms/forms.cpp -o "$work/forms"
serif=$(fc-match -f '%{file}' 'Playfair Display:style=Italic')
mono=$(fc-match -f '%{file}' 'DejaVu Sans Mono')
names=(Iris Helix Trefoil Orbit)
shots=()
for i in 0 1 2 3; do
  num=$((i+1))
  vf="drawtext=fontfile=$mono:text='Z O R    /    F O U R   F O R M S':fontsize=22:x=110:y=104:fontcolor=0xf6e8d6"
  vf+=",drawtext=fontfile=$mono:text='N°  0$num':fontsize=35:x=110:y=360:fontcolor=0xff5037"
  vf+=",drawtext=fontfile=$serif:text='${names[$i]}':fontsize=155:x=100:y=565-ascent:fontcolor=0xfff5e7"
  vf+=",drawbox=x=110:y=665:w=415:h=2:color=0x514642:t=fill,drawtext=fontfile=$mono:text='●':fontsize=22:x='100+415*t/6':y=660:fontcolor=0xff3926"
  vf+=",drawtext=fontfile=$mono:text='JAMMULA UDAY KIRAN':fontsize=25:x=110:y=944:fontcolor=0xd2c4b9"
  "$work/forms" 1920 1080 "$i" 180 0 | ffmpeg -v error -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 30 -i - -filter_threads 1 -vf "$vf" -threads 2 -c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 16 "$work/$i.mp4" &
  shots+=($!)
  echo "file '$work/$i.mp4'" >> "$work/list"
done
for pid in "${shots[@]}"; do wait "$pid"; done
node scripts/forms/score.cjs > "$work/score.raw"
ffmpeg -y -v error -f concat -safe 0 -i "$work/list" -f s16le -ar 48000 -ac 2 -i "$work/score.raw" -c:v copy -c:a aac -b:a 160k -movflags +faststart "$out"
ffmpeg -y -v error -i "$out" -vf scale=1280:720:flags=lanczos -threads 6 -c:v libx264 -preset fast -crf 27 -c:a aac -b:a 112k -movflags +faststart motion/forms.mp4
serif=$(fc-match -f "%{file}" "Playfair Display:style=Regular")
mark="drawtext=fontfile=$serif:text='Z':fontsize=293:x=206:y=336-ascent:fontcolor=0xfff5e7,drawtext=fontfile=$serif:text='R':fontsize=293:x=879:y=336-ascent:fontcolor=0xfff5e7"
mark+=",drawbox=x=52:y=238:w=109:h=3:t=fill:color=0xff3825,drawbox=x=1119:y=238:w=109:h=3:t=fill:color=0xff3825"
"$work/forms" 1280 480 3 150 1 | ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1280x480 -r 25 -i - -filter_complex_threads 1 -filter_complex "$mark,scale=480:180:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 motion/kinetic.gif
