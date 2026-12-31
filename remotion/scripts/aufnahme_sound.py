"""Sounddesign fuer AgenturAufnahme: Zeitpunkte kommen aus content/agentur-aufnahme-daten.json, passt sich also jeder neuen Aufnahme an.
Samples: SFX Kit by Wyzowl (CC0), npm-Paket @fastmotion/sfx.
Aufruf: python3 scripts/aufnahme_sound.py <pfad/zu/@fastmotion/sfx> public/sfx/aufnahme.wav"""
import sys, os, json, math, subprocess, tempfile, wave
import numpy as np
kit, out = sys.argv[1:3]
SR = 48000
d = json.load(open(os.path.join(os.path.dirname(__file__), '../content/agentur-aufnahme-daten.json')))
ev = {e['name']: e['t'] for e in d['events']}
start, wechsel, ziel = ev['studio'], ev['website-nachher'], ev['neue-zeit']
cta = ziel + 46 / 30
L = json.load(open(f'{kit}/sounds.json')); L = L if isinstance(L, list) else L['sounds']
S = {s['id']: s for s in L}
n = int(SR * (cta + 70 / 30)); mix = np.zeros((n, 2)); verb = np.zeros((n, 2))
def put(i, t, db, pan=0., rate=1., send=0.):
    """Sync-Punkt des Samples liegt genau auf t (Sekunden); db = Spitzenpegel"""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f"{kit}/{S[i]['file']}", '-af', f'aresample={SR},asetrate={int(SR*rate)},aresample={SR}', '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True)
    a = np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(float)
    a = a / np.abs(a).max() * 10 ** (db / 20) * [math.cos((pan + 1) * math.pi / 4) * 2 ** .5, math.sin((pan + 1) * math.pi / 4) * 2 ** .5]
    k = int((t - (S[i].get('sync') or {}).get('at', 0) / rate) * SR)
    if k < 0: a = a[-k:]; k = 0
    a = a[:max(0, n - k)]; mix[k:k + len(a)] += a; verb[k:k + len(a)] += a * send
put('boom-hit-soft', .03, -9)
put('notification-message-in-clear', .47, -9, .1, 1, .2)
put('reverse-whoosh-short-soft', start - .1, -14)
put('impact-deep-soft', start, -8)
# Stoppuhr: jede halbe Sekunde ein Tick, wird lauter und hoeher; Bass auf jeder vollen Sekunde
for j in range(1, int((wechsel - .3 - start) * 2) + 1):
    t, p = start + j / 2, j / ((wechsel - start) * 2)
    put('data-tick', t, -19 + 6 * p, -.25 if j % 2 else .25, 1 + .22 * p)
    if j % 2 == 0: put('bass-808-short', t, -15 + 3 * p)
for name, r in (('gruppe', 1), ('uhrzeit', 1.05), ('publish', 1.12)):
    put('click-tap-medium', ev[name], -8, .15, r, .12)
    put('whoosh-fast-soft', ev[name] - .33, -21, -.2)
put('pop-medium-in', ev['uhrzeit'] + .18, -15, 0, 1, .15)
for j, e in enumerate(e for e in d['events'] if e['art'] == 'taste'): put('keyboard-letter-medium', e['t'], -9, .1, 1 + .04 * j, .08)
put('riser-1s-soft', wechsel - .12, -14)
put('whoosh-medium-medium', wechsel, -11)
put('boom-hit-medium', ziel + .05, -6.5)
put('notification-success-chime', ziel + .4, -10, .1, 1, .3)
put('whoosh-medium-medium', cta, -12)
put('impact-deep-soft', cta + .13, -9)
put('sting-warm-long', cta + .2, -9.5, 0, 1, .4)
put('notification-message-out-soft', cta + .93, -14, .3, 1, .3)
rng = np.random.default_rng(3); m = int(SR * .9); t = np.arange(m) / SR
ir = rng.standard_normal((m, 2)) * np.exp(-t * 6.5)[:, None]; F = np.fft.rfftfreq(m, 1 / SR)
ir = np.fft.irfft(np.fft.rfft(ir, axis=0) * ((F > 250) / (1 + (F / 4500) ** 2))[:, None], m, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
N = n + m; mix += np.fft.irfft(np.fft.rfft(verb, N, axis=0) * np.fft.rfft(ir, N, axis=0), N, axis=0)[:n] * .8
mix[-int(SR * .35):] *= np.linspace(1, 0, int(SR * .35))[:, None] ** 1.5
with tempfile.TemporaryDirectory() as tmp:
    raw = f'{tmp}/raw.wav'
    with wave.open(raw, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix / max(1, np.abs(mix).max()) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'highpass=f=28,volume=5dB,alimiter=limit=0.84:attack=3:release=80:level=false', '-ar', '48000', out], check=True)
