"""ElevenLabs-Stimme auf ein fertiges Remotion-Reel legen; der Beat wird unter der Stimme leiser.
Aufruf: python3 vo_reel.py zeilen.json reel.mp4 ausgabe.mp4   (ELEVENLABS_API_KEY als Umgebungsvariable)
zeilen.json: [{"start": Sekunden, "text": "..."}]"""
import json, subprocess, sys, tempfile
from vo_eleven import tts, dur

def main(spec, video, out):
    lines = json.load(open(spec, encoding="utf-8"))
    total = dur(video)
    tmp = tempfile.mkdtemp()
    inputs, filt, labels, prev_end = [], [], [], 0.0
    for i, ln in enumerate(lines):
        raw = f"{tmp}/{i}.mp3"
        tts(ln["text"], raw)
        start = max(ln["start"], prev_end + 0.08)   # Zeilen nie ueberlappen lassen
        prev_end = start + dur(raw)
        print(f"{i}: {start:.2f}-{prev_end:.2f}s {ln['text']}")
        inputs += ["-i", raw]
        ms = int(start * 1000)
        filt.append(f"[{i + 1}:a]adelay={ms}|{ms}[v{i}]")
        labels.append(f"[v{i}]")
    if prev_end > total:
        sys.exit(f"Stimme zu lang: {prev_end:.2f}s bei {total:.2f}s Video")
    graph = ";".join(filt) + f";{''.join(labels)}amix=inputs={len(lines)}:normalize=0,apad=whole_dur={total:.3f},asplit[vo1][vo2];" \
        f"[0:a][vo1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=250[duck];" \
        f"[duck][vo2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9[m]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, *inputs, "-filter_complex", graph, "-map", "0:v", "-map", "[m]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-t", f"{total:.3f}", out], check=True)

if __name__ == "__main__":
    main(*sys.argv[1:4])
