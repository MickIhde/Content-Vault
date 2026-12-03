"""Stumme Story-Slides (1080x1920 PNG) fuer Follower: Hook, Teaser aufs Reel, CTA."""
import os, sys
import render4 as R4
from render4 import make_hook, make_steps, reuse, WHITE, RED2, ACC

BRAND = os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__)))

# pro Thema: (Hook-Zeilen, Hook-Farben, Hook-Sub, Teaser-Zeilen, Teaser-Sub)
STORIES = {
    "chat": (["200 Nachrichten.", "Und keiner weiß,", "wer kommt."], [WHITE, WHITE, RED2], "Kennst du das aus deinem Verein?",
             ["Morgen,", "9 Uhr:", "Die Lösung."], "Neues Video auf unserem Kanal"),
    "stunden": (["Die Excel-Tabelle", "für Arbeitsstunden", "ist wieder", "veraltet."], [WHITE, WHITE, WHITE, RED2], "Es geht auch ohne.",
                ["Morgen,", "9 Uhr:", "Ohne Tabelle."], "Neues Video auf unserem Kanal"),
    "termin": (["Donnerstag?", "Geht nicht.", "Freitag?", "Auch nicht."], [WHITE, RED2, WHITE, RED2], "Wann passt es eigentlich allen?",
               ["Morgen,", "9 Uhr:", "Der Termin für alle."], "Neues Video auf unserem Kanal"),
    "warteliste": (["Einer sagt ab.", "Der Platz bleibt", "leer."], [WHITE, WHITE, RED2], "Und keiner merkt es.",
                   ["Morgen,", "9 Uhr:", "Nie wieder leere Plätze."], "Neues Video auf unserem Kanal"),
}

# Welche App-Szene zum Thema passt
FEATURE = {"chat": "f1", "stunden": "f4", "termin": "f2", "warteliste": "f3"}
# Weg zum Ausprobieren (gleich fuer alle Themen)
START = [("Verein anlegen", "Name eintragen, fertig"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Erstes Treffen planen", "Zusagen mit einem Tipp")]

# Mehrwert-Slide (aktuell nicht in der Reihe, bleibt fuer spaetere Tage): 3 Tipps, die auch ohne Safeslot funktionieren
TIPPS = {
    "chat": (["3 Tipps gegen", "Chat-Chaos."], [("Frist setzen", "Zusage bis 18 Uhr am Vortag"), ("Eine Nachricht pro Termin", "alles andere geht unter"), ("Einer führt die Liste", "sonst zählt keiner richtig")]),
    "stunden": (["3 Tipps für faire", "Arbeitsstunden."], [("Ziel früh festlegen", "vor der Saison, nicht danach"), ("Zeitnah eintragen", "nicht erst im Herbst erinnern"), ("Ersatz klar regeln", "Gebühr per Beschluss, nicht per Zuruf")]),
    "termin": (["3 Tipps für den", "richtigen Termin."], [("Zwei bis drei Vorschläge", "mehr Optionen, weniger Rücklauf"), ("Antwortfrist nennen", "ohne Frist antwortet keiner"), ("Ferien vorher abfragen", "bevor du einen Tag wählst")]),
    "warteliste": (["3 Tipps für", "volle Plätze."], [("Plätze klar begrenzen", "dann gibt es keine Diskussion"), ("Absagefrist nennen", "damit Nachrücker planen können"), ("Warteliste offen zeigen", "so bleibt es fair")]),
}

def render(topic, outdir=None):
    outdir = outdir or os.path.join(BRAND, "out")
    os.makedirs(outdir, exist_ok=True)
    hl, hc, hs, tl_, ts = STORIES[topic]
    slides = [
        make_hook(hl, hc, hs, 4.0),
        reuse(FEATURE[topic], 3.5),                       # die App in Aktion
        make_steps(["In 2 Minuten", "startklar."], START, ACC, 8.0),  # Weg zum Ausprobieren
        reuse("cta", 4.0),
    ]
    paths = []
    FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
    for i, (fn, dur, _) in enumerate(slides, 1):
        p = os.path.join(outdir, f"story_{topic}_{i}.png")
        im = fn(dur - 0.15).convert("RGB")
        if i == len(slides):  # CTA: Hinweis auf den Link in der Bio
            from PIL import ImageDraw, ImageFont
            d = ImageDraw.Draw(im, "RGBA")
            f = ImageFont.truetype(os.path.join(FD, "Lexend-600.ttf"), 46)
            t = "Link in der Bio"; w = d.textlength(t, font=f)
            x0, y0 = (im.width - w) / 2 - 48, 1690
            d.rounded_rectangle((x0, y0, x0 + w + 96, y0 + 104), 52, fill=(255, 255, 255, 255))
            d.text((im.width / 2, y0 + 52), t, font=f, fill=(106, 76, 200), anchor="mm")
        im.save(p)
        paths.append(p)
    return paths

if __name__ == "__main__":
    for t in (sys.argv[1:] or STORIES):
        print(render(t))
