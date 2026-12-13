"""Stimme (ElevenLabs, wie vo_eleven.py) unter ein fertiges Remotion-Reel mischen; der Beat wird geduckt.
Aufruf: python3 vo_reel.py <thema> <reel.mp4> <ausgabe.mp4>"""
import json, os, subprocess, sys, tempfile
from vo_eleven import tts, dur, BASE


def main(topic, video, out):
    lines = json.load(open(os.path.join(BASE, "vo", f"{topic}.json"), encoding="utf-8"))
    tmp = tempfile.mkdtemp()
    inputs, filt, labels = [], [], []
    for i, ln in enumerate(lines):
        raw = os.path.join(tmp, f"{i}.mp3")
        tts(ln["text"], raw)
        d = dur(raw)
        tempo = min(1.12, max(1.0, d / ln["window"]))
        print(f"{i}: {d:.2f}s in Fenster {ln['window']}s, Tempo {tempo:.2f}" + ("  <-- ZU LANG" if d / tempo > ln["window"] + 0.15 else ""))
        inputs += ["-i", raw]
        ms = int(ln["start"] * 1000)
        filt.append(f"[{i + 1}:a]atempo={tempo:.3f},adelay={ms}|{ms},aformat=channel_layouts=stereo[v{i}]")
        labels.append(f"[v{i}]")
    total = dur(video)
    graph = ";".join(filt) + f";{''.join(labels)}amix=inputs={len(lines)}:normalize=0,apad=whole_dur={total + 1:.3f},asplit[vo1][vo2];" \
        f"[0:a]apad=whole_dur={total + 1:.3f}[mus];[mus][vo1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=250[duck];" \
        "[duck][vo2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9[m]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, *inputs, "-filter_complex", graph, "-map", "0:v", "-map", "[m]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-ar", "44100", "-t", f"{total:.3f}", out], check=True)


if __name__ == "__main__":
    main(*sys.argv[1:4])
