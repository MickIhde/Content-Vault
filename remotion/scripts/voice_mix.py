"""Legt eine Sprachaufnahme (Saetze mit kurzen Pausen dazwischen) satzweise unter ein fertiges Reel.
Aufruf: python3 scripts/voice_mix.py <stimme> <reel.mp4> <ziel.mp4> "0.15-1.70,1.90-2.85,3.25-5.45,5.85-7.75"   (Zeitfenster je Satz in Sekunden)"""
import sys, re, subprocess
voice, video, out, slots = sys.argv[1:5]
slots = [tuple(map(float, s.split('-'))) for s in slots.split(',')]
def err(*a): return subprocess.run(a, capture_output=True, text=True, check=True).stderr
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice]))
peak = float(re.search(r'max_volume: (-?[\d.]+)', err('ffmpeg', '-hide_banner', '-nostats', '-i', voice, '-af', 'volumedetect', '-f', 'null', '-'))[1])
log = err('ffmpeg', '-hide_banner', '-nostats', '-i', voice, '-af', f'silencedetect=n={peak-32:.1f}dB:d=0.12', '-f', 'null', '-')
gaps = [(float(a), float(b)) for a, b in re.findall(r'silence_start: (-?[\d.]+).*?silence_end: ([\d.]+)', log, re.S)]
lead = max((b for a, b in gaps if a <= 0.02), default=0); tail = min((a for a, b in gaps if b >= dur - 0.03), default=dur)
inner = sorted(sorted((g for g in gaps if g[0] > lead and g[1] < tail), key=lambda g: g[0] - g[1])[:len(slots) - 1])
if len(inner) != len(slots) - 1: sys.exit(f'{len(inner)+1} Saetze erkannt, {len(slots)} erwartet: Pausen zwischen den Saetzen laenger lassen')
st = [lead] + [b for _, b in inner]; en = [a for a, _ in inner] + [tail]
f, lab = [f'[0:a]asplit={len(slots)}' + ''.join(f'[s{i}]' for i in range(len(slots)))], ''
for i, ((a, b), (x, y)) in enumerate(zip(zip(st, en), slots)):
    a, b = max(0, a - .03), min(dur, b + .06); t = min(1.18, max(1, (b - a) / (y - x)))
    print(f'Satz {i+1}: {b-a:.2f}s ab {x:.2f}s, Tempo {t:.2f}' + ('  <-- ZU LANG' if (b - a) / t > y - x + .1 else ''))
    f.append(f'[s{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,atempo={t:.3f},adelay={int(x*1000)}:all=1[v{i}]'); lab += f'[v{i}]'
f.append(f'{lab}amix=inputs={len(slots)}:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=85,equalizer=f=3200:t=q:w=1:g=2,acompressor=threshold=.1:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,apad,asplit[v][k]')
f.append('[1:a]volume=-3dB[m];[m][k]sidechaincompress=threshold=.03:ratio=5:attack=10:release=220[d];[d][v]amix=inputs=2:duration=first:normalize=0,alimiter=limit=.84:level=false[o]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', voice, '-i', video, '-filter_complex', ';'.join(f), '-map', '1:v', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out], check=True)
