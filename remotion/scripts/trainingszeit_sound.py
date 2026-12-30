"""Sounddesign fuer AgenturTrainingszeit. Samples: SFX Kit by Wyzowl (CC0), npm-Paket @fastmotion/sfx.
Aufruf: python3 scripts/trainingszeit_sound.py <pfad/zu/@fastmotion/sfx> public/sfx/trainingszeit.wav"""
import sys, json, subprocess, wave
import numpy as np
kit, out = sys.argv[1:3]
SR, FPS, FR = 48000, 30, 243
L = json.load(open(f'{kit}/sounds.json')); L = L if isinstance(L, list) else L['sounds']
S = {s['id']: s for s in L}
n = int(SR * FR / FPS); mix = np.zeros((n, 2)); verb = np.zeros((n, 2))
def load(i, rate):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f"{kit}/{S[i]['file']}", '-af', f'aresample={SR},asetrate={int(SR*rate)},aresample={SR}', '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(float)
def put(i, frame, db, pan=0., rate=1., send=0.):
    """Sync-Punkt des Samples liegt genau auf dem Bild; db = Ziel-Spitzenpegel"""
    a = load(i, rate); a = a / np.abs(a).max() * 10 ** (db / 20)
    a = a * [np.cos((pan + 1) * np.pi / 4) * 2 ** .5, np.sin((pan + 1) * np.pi / 4) * 2 ** .5]
    k = int(frame / FPS * SR - (S[i].get('sync') or {}).get('at', 0) / rate * SR)
    if k < 0: a = a[-k:]; k = 0
    a = a[:n - k]; mix[k:k + len(a)] += a; verb[k:k + len(a)] += a * send
# Hook
put('boom-hit-soft', 1, -9)
put('whoosh-fast-soft', 3, -20, -.2)
# Fuenf Klicks: Glas-Tap plus Zaehler-Tick, immer dichter
for j, f in enumerate([14, 25, 35, 45, 54]):
    put('click-tap-medium', f, -11 + j * .5, .22, 1 + j * .025, .12)
    put('data-tick', f + 1, -13, -.3, 1 + j * .06, .1)
    if j < 4: put('swish-soft', f + 3, -25, .2, 1.1)
put('notification-failure-knock', 58, -10, .1, 1, .15)
# Anlauf in den Handy-Spin
put('reverse-whoosh-short-soft', 83, -13)
put('whoosh-medium-medium', 86, -11)
put('boom-hit-medium', 90, -6.5)
put('shimmer-short-soft', 92, -18, .3, 1, .3)
for i, f, p in (('tone-step-1', 98, -.25), ('tone-step-3', 103, 0), ('tone-step-5', 108, .25)): put(i, f, -15, p, 1, .3)
put('whoosh-fast-soft', 122, -19, .2)
put('bass-808-short', 126, -9)
put('notification-success-warm', 126, -11, .1, 1, .3)
# CTA
put('foley-glass-touch', 140, -24, .3, 1, .4)
put('reverse-whoosh-medium-soft', 166, -13)
put('whoosh-medium-medium', 168, -11)
put('impact-deep-soft', 172, -8)
put('sting-warm-long', 174, -9, 0, 1, .4)
put('notification-message-out-soft', 196, -14, .3, 1, .3)
# Kurzer, dunkler Raum
rng = np.random.default_rng(3); m = int(SR * .9); t = np.arange(m) / SR
ir = rng.standard_normal((m, 2)) * np.exp(-t * 6.5)[:, None]; F = np.fft.rfftfreq(m, 1 / SR)
ir = np.fft.irfft(np.fft.rfft(ir, axis=0) * ((F > 250) / (1 + (F / 4500) ** 2))[:, None], m, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
N = n + m; mix += np.fft.irfft(np.fft.rfft(verb, N, axis=0) * np.fft.rfft(ir, N, axis=0), N, axis=0)[:n] * .8
mix[-int(SR * .35):] *= np.linspace(1, 0, int(SR * .35))[:, None] ** 1.5
raw = (mix / max(1, np.abs(mix).max()) * 32767).astype('<i2')
with wave.open('/tmp/raw.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(raw.tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/raw.wav', '-af', 'highpass=f=28,volume=5dB,alimiter=limit=0.84:attack=3:release=80:level=false', '-ar', '48000', out], check=True)
