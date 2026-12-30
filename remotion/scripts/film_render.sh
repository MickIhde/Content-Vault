#!/usr/bin/env bash
# Finaler Render: 60 fps, der schnelle Teil mit echter Bewegungsunschaerfe (8 Zwischenbilder pro Bild aus der 480-fps-Variante).
# Aufruf: scripts/film_render.sh <Composition ohne 60/480> <von> <bis> <ton.wav> <ziel.mp4> [Remotion-Optionen]   (von/bis = 60-fps-Bilder)
set -euo pipefail
id=$1; a=$2; b=$3; wav=$4; out=$5; shift 5
tmp=${TMPD:-$(mktemp -d)}; mkdir -p "$tmp"
o=(--crf=8 --jpeg-quality=97 --muted --color-space=bt709 "$@")
npx remotion render src/index.ts "${id}480" "$tmp/blur.mp4" --frames=$((a*8))-$((b*8-1)) "${o[@]}"
npx remotion render src/index.ts "${id}60" "$tmp/base.mp4" "${o[@]}"
ffmpeg -v error -y -i "$tmp/base.mp4" -i "$tmp/blur.mp4" -i "$wav" -filter_complex "\
[0:v]split[x][y];[x]trim=end_frame=$a,setpts=N/(60*TB)[p];[y]trim=start_frame=$b,setpts=N/(60*TB)[q];\
[1:v]tmix=frames=8,select='eq(mod(n\,8)\,7)',setpts=N/(480*TB)*8,fps=60,trim=end_frame=$((b-a)),setpts=N/(60*TB)[m];\
[p][m][q]concat=n=3:v=1,setpts=N/(60*TB),noise=alls=2:allf=t,format=yuv420p[v]" \
  -map "[v]" -map 2:a -r 60 -c:v libx264 -preset slow -crf 17 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart "$out"
