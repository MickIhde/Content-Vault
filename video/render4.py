import os, sys, math, subprocess
BRAND = os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__)))
from render3 import *
import render3 as V
FPS = 30

def blobs(cv, t, bg, dark, spots=((150, 300, 320), (950, 1500, 380), (800, 250, 240), (100, 1700, 300))):
    bl = mix(bg, WHITE, 0.07) if dark else mix(bg, ACC, 0.08)
    for i, (x, y, r) in enumerate(spots):
        cv.ell(x + 40 * math.sin(t * 0.7 + i * 1.7), y + 40 * math.cos(t * 0.6 + i * 2.3), r, bl)

def headline(cv, t, lines, dark, y0=250, size=92, t0=0.3):
    hc = WHITE if dark else INK
    sz = min(size, 900 / max(tl(s, L("Bold", size)) for s in lines) * size)
    step = sz * 1.14
    for i, s in enumerate(lines):
        a0 = t0 + i * 0.14
        if t < a0: continue
        p = prog(t, a0, a0 + 0.25)
        col = (PALE if dark else ACC) if i == len(lines) - 1 else hc
        tc(cv, 80, y0 + step * i + step / 2, s, "Lexend", "Bold", sz, col, cl((t - a0) / 0.07), 1 + 0.3 * (1 - oe(p)), "lm")
    return y0 + step * len(lines)

# ---------------------------------------------------------------- hook
def make_hook(lines, cols, sub, dur):
    n = len(lines)
    def fn(t):
        cv = Canvas(DARK)
        blobs(cv, t, DARK, True, ((150, 300, 340), (950, 1500, 400), (850, 300, 240)))
        size = min(150, 900 / max(tl(s, L("Bold", 150)) for s in lines) * 150)
        step = size * 1.2
        y0 = 800 - step * n / 2
        dx = dy = 0
        for i, s in enumerate(lines):
            a0 = 0.25 + 0.7 * i
            if t >= a0:
                p = prog(t, a0, a0 + 0.2)
                tc(cv, CX, y0 + step * i + step / 2, s, "Lexend", "Bold", size, cols[i], cl((t - a0) / 0.06), 1 + 0.4 * (1 - oe(p)))
            x, y = shake(t, a0, 0.25, 12); dx += x; dy += y
        ts = 0.25 + 0.7 * n + 0.2
        if t >= ts:
            tc(cv, CX, y0 + step * n + 110, sub, "Outfit", "Medium", 52, PALE, eo((t - ts) / 0.3))
        return shift(cv.out(), dx, dy, DARK)
    ev = [(0.25 + 0.7 * i, "slam", i) for i in range(n)] + [(0.25 + 0.7 * n + 0.2, "tick", 3)]
    return fn, dur, ev

# ---------------------------------------------------------------- points
def make_points(lines, pts, foot, prev, dur, bg=LIGHT):
    def fn(t):
        cv = start(prev, bg, t, 0.38, ACC)
        blobs(cv, t, bg, False)
        by = headline(cv, t, lines, False)
        for i, (a, b) in enumerate(pts):
            t0 = 1.0 + i * 1.0
            if t < t0: continue
            s = ob(prog(t, t0, t0 + 0.45)); al = cl((t - t0) / 0.15)
            cy = by + 150 + i * 235 + (1 - eo(prog(t, t0, t0 + 0.4))) * 50
            rrc(cv, CX, cy + 8, 920, 200, 36, mix(bg, (0, 0, 0), 0.08), al, 0.9 + 0.1 * s)
            rrc(cv, CX, cy, 920, 200, 36, EMPTY, al, 0.9 + 0.1 * s, OUT)
            cv.ell(150, cy, 42 * max(0.01, s), GREEN, al)
            check(cv, 150, cy + 1, prog(t, t0 + 0.15, t0 + 0.45), WHITE, al, 1.0)
            ring(cv, 150, cy, t, t0 + 0.15, 40, 100, GREEN, 0.5, 6)
            tc(cv, 225, cy - 30, a, "Outfit", "SemiBold", 44, INK, al, 1, "lm")
            tc(cv, 225, cy + 36, b, "Outfit", "Regular", 36, MUTED, al, 1, "lm")
        if foot and t >= 1.0 + len(pts) * 1.0 + 0.2:
            tc(cv, CX, by + 150 + len(pts) * 235 + 10, foot, "Outfit", "Medium", 40, MUTED, eo((t - 1.0 - len(pts) - 0.2) / 0.3))
        return cv.out()
    ev = [(0.0, "whoosh", 0)] + [(1.15 + i * 1.0, "check", i) for i in range(len(pts))]
    return fn, dur, ev

# ---------------------------------------------------------------- steps
def make_steps(lines, items, prev, dur, bg=LIGHT):
    n = len(items)
    def fn(t):
        cv = start(prev, bg, t, 0.38, ACC)
        blobs(cv, t, bg, False)
        by = headline(cv, t, lines, False)
        y1 = by + 150
        gap = 300 if n <= 3 else 250
        for i, (a, b) in enumerate(items):
            t0 = 1.0 + i * 1.5
            cy = y1 + i * gap
            if i < n - 1:
                q = eio(prog(t, t0 + 0.3, t0 + 1.3))
                cv.rr(139, cy + 55, 141, cy + 55 + (gap - 110) * q, 1, mix(bg, ACC, 0.35), 1.0)
            if t < t0: continue
            s = ob(prog(t, t0, t0 + 0.4)); al = cl((t - t0) / 0.12)
            cv.ell(140, cy, 52 * max(0.01, s), ACC, al)
            tc(cv, 140, cy + 2, str(i + 1), "Lexend", "Bold", 52, WHITE, al, max(0.01, s))
            ring(cv, 140, cy, t, t0, 50, 120, ACC, 0.5, 7)
            xo = (1 - eo(prog(t, t0 + 0.1, t0 + 0.5))) * 60
            tc(cv, 230 + xo, cy - 30, a, "Lexend", "SemiBold", 50, INK, al, 1, "lm")
            tc(cv, 230 + xo, cy + 36, b, "Outfit", "Regular", 36, MUTED, al, 1, "lm")
        return cv.out()
    ev = [(0.0, "whoosh", 0)] + [(1.05 + i * 1.5, "step", i) for i in range(n)]
    return fn, dur, ev

# ---------------------------------------------------------------- reused
def reuse(name, dur):
    if name == "proof" and dur > 1.5:  # Animation dehnen, damit die Stimme Platz hat
        f = dur / 1.5
        return (lambda t: V.SC[name](t / f)), dur, [(0.0, "macro", name)]
    return V.SC[name], dur, [(0.0, "macro", name)]

RED2 = (255, 138, 128)
VIDEOS = {
 "chat": [
  make_hook(["Wer kommt?", "Steht irgendwo", "zwischen Katzenvideo", "und Geburtstagsgruß."], [WHITE, WHITE, WHITE, RED2], "Viel Glück beim Suchen.", 4.8),
  reuse("slam", 1.0), reuse("logo", 3.0), reuse("f1", 3.5),
  make_points(["Ein Termin.", "Eine Liste.", "Kein Scrollen."], [("Live-Teilnehmerzahl", "bei jedem Training und Spiel"), ("Wer noch nicht geantwortet hat", "ohne Nachfragen im Chat"), ("Warteliste rückt automatisch nach", "sobald jemand absagt")], "Export als PDF oder CSV für den Vorstand.", ACC, 6.5),
  reuse("f3", 3.5),
  make_steps(["Statt Strichliste:", "3 Schritte."], [("Verein einrichten", "Name und Gruppen anlegen"), ("Einladungslink teilen", "Beitritt mit jedem Handy"), ("In Treffen planen", "Antworten mit einem Tipp")], ACC, 8.0),
  reuse("proof", 3.0), reuse("cta", 4.0)],
 "stunden": [
  make_hook(["Oktober.", "Wer hat noch", "keine Stunden", "geleistet?"], [WHITE, WHITE, WHITE, RED2], "Keiner weiß es genau.", 4.6),
  reuse("slam", 1.0), reuse("logo", 3.0), reuse("f4", 3.5),
  make_steps(["So laufen", "Arbeitsstunden", "bei Safeslot."], [("Vorstand setzt das Saisonziel", "zum Beispiel 10 Stunden"), ("Mitglieder tragen Stunden ein", "mit Datum und Aufgabe"), ("Vorstand bestätigt", "jede Stunde zählt erst dann"), ("Ziel verfehlt?", "Gebühr stattdessen zahlen")], ACC, 9.0),
  make_points(["Das spart", "dir Nerven."], [("Keine Tabelle mehr pflegen", "alles an einem Ort"), ("Jeder sieht seinen Stand", "ohne beim Vorstand nachzufragen"), ("Klare Freigabe", "nichts geht unter")], None, LIGHT, 5.5),
  reuse("proof", 3.0), reuse("cta", 4.0)],
 "termin": [
  make_hook(["Weihnachten.", "Wer ist da?", "Wer fehlt?", "Rate mal."], [WHITE, WHITE, WHITE, RED2], "Du merkst es vor der leeren Halle.", 4.8),
  reuse("slam", 1.0), reuse("logo", 3.0), reuse("f2", 3.5),
    make_points(["Erst melden,", "dann planen."], [("Mitglieder melden Abwesenheiten", "zum Beispiel Weihnachtsferien"), ("Sie tragen ein, wann sie frei sind", "bevor du den Termin wählst"), ("Du siehst es vor der Terminwahl", "statt vor der leeren Halle")], None, ACC, 6.5),
  make_points(["Ein Kalender", "für alles."], [("Dein eigener Plan", "oder alles aus deinen Gruppen"), ("Mit deinem Kalender synchron", "Termine immer dabei")], None, LIGHT, 5.0),
  reuse("proof", 3.0), reuse("cta", 4.0)],
 "warteliste": [
  make_hook(["Dein Trainer", "ist kein", "Callcenter."], [WHITE, WHITE, RED2], "Eine Absage, fünf Nachrichten.", 4.6),
  reuse("slam", 1.0), reuse("logo", 3.0), reuse("f3", 3.5),
  make_points(["Nicht der", "Lauteste.", "Der Nächste."], [("Training ist voll?", "Rein in die Warteliste"), ("Jemand sagt ab?", "Wer dran ist, rückt automatisch nach"), ("Keine Anrufrunde", "keiner muss herumfragen")], None, ACC, 6.5),
  make_steps(["Auch für Doppel", "und Fahrgemeinschaft."], [("Plätze begrenzen", "Doppel-Slot oder Sitz im Auto"), ("Mitglieder sagen zu", "mit einem Tipp"), ("Absage?", "Der Nächste rückt nach")], LIGHT, 7.0),
  reuse("proof", 3.0), reuse("cta", 4.0)],
 "gast": [
  make_hook(["Probetraining.", "Erst Konto", "anlegen?", "Vergiss es."], [WHITE, WHITE, WHITE, RED2], "So kommt keiner wieder.", 4.8),
  reuse("slam", 1.0), reuse("logo", 3.0), reuse("f5", 4.0),
  make_points(["Dein Gast", "braucht fast", "nichts."], [("Kein Konto", "Link öffnen, Namen eintippen"), ("Keine App", "läuft direkt im Handy-Browser"), ("Platz zählt sofort", "Gäste belegen Plätze wie Mitglieder")], None, ACC, 5.5),
  make_steps(["Und du?", "Teilst einen Link."], [("Treffen anlegen", "zum Beispiel Probetraining"), ("Link teilen", "in den Chat, an die Eltern"), ("Gäste sehen", "wer ohne Konto zugesagt hat")], LIGHT, 6.0),
  reuse("proof", 5.2), reuse("cta", 4.0)],
}

def _job(a):
    vid, i = a
    fn, dur, _ = VIDEOS[vid][i]
    n = int(round(dur * FPS))
    tmp = f"{BRAND}/out/x_{vid}_{i}.tmp.mp4"; dst = tmp.replace(".tmp", "")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{VW}x{VH}", "-r", str(FPS), "-i", "-",
           "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for k in range(n):
        pr.stdin.write(fn(k / FPS).tobytes())
    pr.stdin.close()
    if pr.wait() == 0: os.rename(tmp, dst)
    return a

# Tempo: alles um diesen Faktor schneller (Animationen, Schnitte, Sound-Events)
SPEED = float(os.environ.get("VIDEO_SPEED", "1.12"))
def _fast(sc):
    fn, d, ev = sc
    return (lambda t, f=fn: f(t * SPEED)), d / SPEED, [(a / SPEED, *rest) for a, *rest in ev]
VIDEOS = {k: [_fast(sc) for sc in v] for k, v in VIDEOS.items()}

if __name__ == "__main__":
    from multiprocessing import Pool
    vids = sys.argv[1:] or list(VIDEOS)
    os.makedirs(f"{BRAND}/out", exist_ok=True)
    jobs = [(v, i) for v in vids for i in range(len(VIDEOS[v]))]
    with Pool(6) as p: p.map(_job, jobs)
    for v in vids:
        with open(f"{BRAND}/out/list_x_{v}.txt", "w") as f:
            for i in range(len(VIDEOS[v])): f.write(f"file 'x_{v}_{i}.mp4'\n")
        subprocess.run(f"cd {BRAND}/out && ffmpeg -y -loglevel error -f concat -i list_x_{v}.txt -c copy x_{v}_all.mp4", shell=True, check=True)
    print("rendered", vids)
