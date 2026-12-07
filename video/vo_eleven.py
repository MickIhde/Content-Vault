"""Voice-over mit ElevenLabs: eine Aufnahme pro Zeile, in ihr Zeitfenster gepasst, ueber die Musik gemischt.
Aufruf: python3 vo_eleven.py <thema>   (ELEVENLABS_API_KEY als Umgebungsvariable)"""
import os, sys, json, subprocess, urllib.request, urllib.error

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.environ.get("BRAND_DIR", BASE), "out")
VOICE = os.environ.get("ELEVEN_VOICE_ID", "6IEvIqBOPOMUc5HwR9sQ")  # Lenny - Casual Creator
MODEL = os.environ.get("ELEVEN_MODEL", "eleven_v4")
SPEED = float(os.environ.get("VIDEO_SPEED", "1.12"))  # gleich wie render4
KEY = os.environ["ELEVENLABS_API_KEY"]

SETTINGS = {"stability": 0.4, "similarity_boost": 0.8, "style": 0.3, "use_speaker_boost": True, "speed": 1.08}

def _post(body, path):
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128",
        data=json.dumps(body).encode(),
        headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r, open(path, "wb") as f:
        f.write(r.read())

def tts(text, path):
    body = {"text": text, "model_id": MODEL, "language_code": "de", "voice_settings": SETTINGS}
    try:
        _post(body, path)
    except urllib.error.HTTPError as e:   # Einstellungen/Sprachcode nicht akzeptiert: ohne sie nochmal
        print("TTS-Fehler", e.code, e.read()[:200], "- neuer Versuch ohne Zusatzeinstellungen")
        _post({"text": text, "model_id": MODEL}, path)

def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))

def main(topic):
    lines = json.load(open(os.path.join(BASE, "vo", f"{topic}.json"), encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True)
    inputs, filt, labels = [], [], []
    prev_end = 0.0
    for i, ln in enumerate(lines):
        raw = os.path.join(OUT, f"vo_{topic}_{i}.mp3")
        if not os.path.exists(raw):          # nie doppelt erzeugen (kostet Zeichen)
            tts(ln["text"], raw)
        d = dur(raw)
        tempo = min(1.12, max(1.0, d / (ln["window"] / SPEED)))   # nur leicht straffen, sonst klingt es blechern
        print(f"{i}: {d:.2f}s in Fenster {ln['window'] / SPEED:.1f}s, Tempo {tempo:.2f}" + ("  <-- ZU LANG" if d / tempo > ln["window"] / SPEED + 0.25 else ""))
        inputs += ["-i", raw]
        start = max(ln["start"] / SPEED, prev_end + 0.08)      # Zeilen nie ueberlappen lassen
        prev_end = start + d / tempo
        ms = int(start * 1000)
        filt.append(f"[{i}:a]atempo={tempo:.3f},adelay={ms}|{ms},volume=1.0[v{i}]")
        labels.append(f"[v{i}]")
    mus = os.path.join(OUT, f"audio_x6_{topic}.wav")
    n = len(lines)
    video = os.path.join(OUT, f"x_{topic}_all.mp4")
    total = dur(video)
    pad = total + 1.5   # Puffer, damit kein Filter das Ende abschneidet
    graph = ";".join(filt) + f";{''.join(labels)}amix=inputs={n}:normalize=0[vo];[vo]apad=whole_dur={pad:.3f},asplit[vo1][vo2];" \
        f"[{n}:a]apad=whole_dur={pad:.3f}[mus];[mus][vo1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=250[duck];[duck][vo2]amix=inputs=2:duration=first:normalize=0,atrim=0:{total:.3f}[m]"
    mix = os.path.join(OUT, f"audio_vo_{topic}.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-i", mus, "-filter_complex", graph, "-map", "[m]", "-ar", "44100", mix], check=True)
    final = os.path.join(OUT, f"safeslot-erklaer-{topic}-vo-9x16.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", mix, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=9,apad", "-c:a", "aac", "-b:a", "256k", "-t", f"{total:.3f}", final], check=True)
    print(final)

if __name__ == "__main__":
    main(sys.argv[1])
