#!/bin/sh
# Audio checks on a finished video: loudness (EBU R128 integrated / range / true peak), any stretch of 2 s or more
# quieter than -50 dBFS (a dropped bed or a missing voice would show up here), clipping, and the stream layout.
#   sh scripts/audiocheck.sh out/elevator_1080p_upload.mp4
set -e
F=${1:-out/elevator_1080p_upload.mp4}
echo "== streams"
ffprobe -v error -show_entries stream=codec_name,codec_type,sample_rate,channels,bit_rate -show_entries format=duration -of compact "$F"
echo "== loudness (EBU R128)"
ffmpeg -hide_banner -nostats -i "$F" -vn -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|LRA:|Peak:"
echo "== silences (>= 2 s under -50 dBFS)"
ffmpeg -hide_banner -nostats -i "$F" -vn -af silencedetect=noise=-50dB:d=2 -f null - 2>&1 | grep -E "silence_(start|end)" || echo "none"
echo "== levels"
ffmpeg -hide_banner -nostats -i "$F" -vn -af astats=measure_overall=Peak_level+RMS_level+Number_of_samples:measure_perchannel=0 -f null - 2>&1 | grep -E "Peak level|RMS level" | tail -2
