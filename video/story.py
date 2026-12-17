"""Stumme Story-Slides (1080x1920 PNG) fuer Follower: Hook, Teaser aufs Reel, CTA."""
import os, sys
import render4 as R4
from render4 import make_hook, make_points, make_steps, reuse, WHITE, RED2, ACC

BRAND = os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__)))

# pro Thema: (Hook-Zeilen, Hook-Farben, Hook-Sub, Teaser-Zeilen, Teaser-Sub)
STORIES = {
    "chat": (["Wer kommt?", "Steht irgendwo", "zwischen Katzenvideo", "und Geburtstagsgruß."], [WHITE, WHITE, WHITE, RED2], "Viel Glück beim Suchen.",
             ["Morgen,", "9 Uhr:", "Zusagen statt Scrollen."], "Neues Video auf unserem Kanal"),
    "stunden": (["Ehrliche Frage:", "Wie viele Stunden", "hast du dieses Jahr?"], [WHITE, WHITE, RED2], "Ohne beim Vorstand nachzufragen.",
                ["Morgen,", "9 Uhr:", "Bierdeckel in Rente."], "Neues Video auf unserem Kanal"),
    "termin": (["Silvester-Training?", "Halbe Mannschaft", "im Skiurlaub."], [WHITE, WHITE, RED2], "Ab jetzt weißt du es vorher.",
               ["Morgen,", "9 Uhr:", "Erst die Lücken, dann der Termin."], "Neues Video auf unserem Kanal"),
    "warteliste": (["Platz frei.", "Wer kriegt ihn?", "Der Lauteste?"], [WHITE, WHITE, RED2], "Bitte nicht.",
                   ["Morgen,", "9 Uhr:", "Fair nachrücken."], "Neues Video auf unserem Kanal"),
    "gast": (["Quiz:", "Wie viele", "Passwörter braucht", "ein Gast?"], [WHITE, WHITE, WHITE, RED2], "Richtig ist: keins.",
             ["Morgen,", "9 Uhr:", "Zusagen ohne Konto."], "Neues Video auf unserem Kanal"),
}

STORIES["lotto"] = (["16 aufgebaut.", "7 gekommen.", "Kennst du?"], [WHITE, WHITE, RED2], "Ja oder Nein? Antwort per DM",
                    ["Morgen,", "18:30:", "Schluss mit Trainer-Lotto."], "Neues Video auf unserem Kanal")

STORIES["stille"] = (["Läufst du", "Zusagen", "noch einzeln", "hinterher?"], [WHITE, WHITE, WHITE, RED2], "Ja oder Nein? Antwort per DM",
                     ["Morgen,", "18:30:", "Schweigen ist kein Ja."], "Neues Video auf unserem Kanal")

STORIES["halle"] = (["Halle zu.", "Telefonkette", "bei euch", "noch?"], [WHITE, WHITE, WHITE, RED2], "Ja oder Nein? Antwort per DM",
                    ["Morgen,", "18:30:", "Halle zu. Text fertig."], "Neues Video auf unserem Kanal")

STORIES["gelesen"] = (["„Hab ich", "nicht gesehen.“", "Kennst du", "den Satz?"], [WHITE, WHITE, WHITE, RED2], "Ja oder Nein? Antwort per DM",
                      ["Morgen,", "18:30:", "Stand doch im Chat."], "Neues Video auf unserem Kanal")

# Welche App-Szene zum Thema passt
FEATURE = {"chat": "f1", "stunden": "f4", "termin": "f2", "warteliste": "f3", "gast": "f5"}
FEATURE["lotto"] = "f1"
FEATURE["stille"] = "f1"
# Ankuendigung aufs naechste Reel, als Pille auf Slide 1
BADGE = {"lotto": "Morgen, 18:30: neues Video"}
BADGE["stille"] = "Morgen, 18:30: neues Video"
BADGE["halle"] = "Morgen, 18:30: neues Video"
BADGE["gelesen"] = "Morgen, 18:30: neues Video"
# Eigene App-Slide (Slide 2), wenn keine fertige Szene passt
APP = {"halle": (["Fällt aus?", "Ein Ort für alle."], [("Treffen absagen", "steht sofort als „Fällt aus“ da"), ("Keine Zusagen mehr", "Antworten sind geschlossen"), ("Ankündigung vorbereitet", "du prüfst sie und sendest")])}
APP["gelesen"] = (["Wichtig?", "Lass es bestätigen."], [("Ankündigung schreiben", "und Lesebestätigung verlangen"), ("Mitglieder tippen einmal", "„Gelesen bestätigen“"), ("Du siehst den Stand", "wer bestätigt hat")])
# Weg zum Ausprobieren (gleich fuer alle Themen)
START = [("Verein anlegen", "Name eintragen, fertig"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Erstes Treffen planen", "Zusagen mit einem Tipp")]

# Themen mit eigenem Weg zum Ausprobieren
START_JE = {"gast": [("Verein anlegen", "kostenlos bis 25 Mitglieder"), ("Probetraining eintragen", "Tag, Uhrzeit, Ort"), ("Link verschicken", "und selbst als Gast testen")]}

START_JE["lotto"] = [("Verein anlegen", "kostenlos bis 25 Mitglieder"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Training planen", "und live sehen, wer kommt")]

START_JE["halle"] = [("Verein anlegen", "kostenlos bis 25 Mitglieder"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Training planen", "und im Notfall absagen")]

START_JE["stille"] = [("Verein anlegen", "kostenlos bis 25 Mitglieder"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Offene erinnern", "alle mit einem Tipp")]

START_JE["gelesen"] = [("Verein anlegen", "kostenlos bis 25 Mitglieder"), ("Link teilen", "Mitglieder treten mit dem Handy bei"), ("Ankündigung senden", "mit Lesebestätigung")]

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
        make_points(*APP[topic], None, ACC, 6.5) if topic in APP else reuse(FEATURE[topic], 3.5),  # die App in Aktion
        make_steps(["In 2 Minuten", "startklar."], START_JE.get(topic, START), ACC, 8.0),  # Weg zum Ausprobieren
        reuse("cta", 4.0),
    ]
    paths = []
    FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
    for i, (fn, dur, _) in enumerate(slides, 1):
        p = os.path.join(outdir, f"story_{topic}_{i}.png")
        im = fn(dur - 0.15).convert("RGB")
        from PIL import ImageDraw, ImageFont
        text = "Link in der Bio" if i == len(slides) else BADGE.get(topic) if i == 1 else None
        if text:  # Pille unten: Teaser (Slide 1) bzw. Link-Hinweis (CTA)
            d = ImageDraw.Draw(im, "RGBA")
            f = ImageFont.truetype(os.path.join(FD, "Lexend-600.ttf"), 46)
            t = text; w = d.textlength(t, font=f)
            x0, y0 = (im.width - w) / 2 - 48, 1690
            d.rounded_rectangle((x0, y0, x0 + w + 96, y0 + 104), 52, fill=(255, 255, 255, 255))
            d.text((im.width / 2, y0 + 52), t, font=f, fill=(106, 76, 200), anchor="mm")
        im.save(p)
        paths.append(p)
    return paths

if __name__ == "__main__":
    for t in (sys.argv[1:] or STORIES):
        print(render(t))
