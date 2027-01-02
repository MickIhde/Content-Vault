# Remotion-Reels für Agentur & SafeSlot

Gehört als Ordner `remotion/` in Content-Vault. Ergänzt die Python-Pipeline in `video/`, ersetzt sie nicht.

## Warum diese Vorlagen so aussehen (aus den Insights bis 07.12.)

- **Text ab Frame 0.** Die bisherigen SafeSlot-Reels starten ca. 1 s mit leerem Hintergrund, bevor die Hook erscheint.
  Die Leute schauen im Schnitt nur 4,5–8 s von 30 s. Hier steht die Hook sofort.
- **11 statt 30 Sekunden.** Kürzer als die bisherige Durchschnitts-Wiedergabezeit. Am Ende blendet das Reel in die Hook-Farbe
  zurück, damit es nahtlos loopt (Loops zählen als zusätzliche Aufrufe).
- **Eine konkrete Alltagsszene pro Reel.** Am besten lief „200 Nachrichten im Vereinschat“ (97 Aufrufe, längste Wiedergabezeit).
  Bei der Agentur liefen Vereins-, Restaurant- und Speed-Themen 2–4× besser als Technik-Themen (Semver, Secrets, Fork).
- **Ein CTA mit Keyword** („Kommentiere CHECK“). Erzeugt Kommentare, die bisher bei 0 liegen.

## Vorlagen

| ID | Marke | Idee |
|---|---|---|
| `HookShort` | beide (`brand`) | Hook → 3 Probleme → Lösung in 3 Schritten → CTA |
| `ChatChaos` | SafeSlot | Chat explodiert → „Schluss damit.“ → SafeSlot-Zusagenliste |
| `BeforeAfter` | Agentur | Alte Website mit Fehlern → Wipe → neue Seite mit Vorteilen |
| `DreiFehler` | beide | „3 Fehler“: schnelle Schnitte, wechselnde Farben, Blitz bei jedem Schnitt |
| `Pov` | beide | POV-Text über eigenem Handy-Clip, Push-Benachrichtigung, kleine Endkarte |
| `ScreenDemo` | SafeSlot | App-Oberfläche, Zoom auf Button, Tap, Ergebnis |
| `TalkingHead` | beide | Dein Selfie-Video + Titelleiste, Untertitel, Fortschrittsbalken, eingeblendete Karten |

Eigene Clips für `Pov` und `TalkingHead` nach `public/clips/` legen und im JSON als `"clip": "clips/name.mp4"` angeben.
Ohne Clip zeigen beide einen Platzhalter.

Texte liegen als JSON in `content/`. Neues Reel = JSON kopieren, Texte ändern, rendern.
Optional `captions` im Format von `video/vo/*.json` (start, window, text) für eingebrannte Untertitel zum Voice-over.

## Benutzen

```bash
npm i
npm run studio                       # Vorschau im Browser, Texte live ändern
npx remotion render src/index.ts ChatChaos out/reel.mp4 --props=content/safeslot-chat.json
npx remotion still  src/index.ts ChatChaos out/cover.jpg --props=content/safeslot-chat.json --frame=0
```

In die Queue legen (aus dem Content-Vault-Hauptordner):

```bash
python3 scripts/enqueue.py --account safeslot --id 2026-12-15_chat --type reel --at "2026-12-15 09:00" \
  --topic chat --caption-file remotion/content/safeslot-chat.caption.txt --cover remotion/out/cover.jpg remotion/out/reel.mp4
```

Oder per GitHub Action: `.github-vorschlag/render-remotion.yml` nach `.github/workflows/` kopieren.

Lizenz: Remotion ist für Einzelpersonen und Firmen bis 3 Mitarbeitende kostenlos.

## Premium-Look (`src/premium/`)

`SafeSlotPremium` und `AgenturPremium` nutzen das Kit in `src/premium/kit.tsx`: Lichtquellen im Hintergrund, Filmkorn, Vignette,
Wort-für-Wort-Masken mit Unschärfe, Glas-Karten, 3D-Kamera und Zoom-Blur-Übergänge. In Texten erzwingt `\n` einen Zeilenumbruch.

Wichtig beim Rendern (sonst Kachel-Fehler durch 3D + Glas-Effekte):

```bash
npx remotion render src/index.ts SafeSlotPremium out/reel.mp4 --props=content/premium-safeslot.json --concurrency=1 --gl=swangle --crf=18
```

## Agentur-Reel `AgenturTrainingszeit`

8 Sekunden: Suche auf der alten Vereinsseite (Klickzähler) → Handy-Dreh → neue Seite mit 0 Klicks → „Schick das eurem Vorstand“.
Texte in `content/agentur-trainingszeit.json`, Schrift Inter Display wie in den Karussells.

```bash
# Schnelle Vorschau (30 fps)
npx remotion render src/index.ts AgenturTrainingszeit out/vorschau.mp4 --gl=swangle
# Final: 60 fps, Bewegungsunschärfe im Dreh (Bilder 152 bis 200). Dauert ohne starke CPU 10 Minuten oder länger.
scripts/film_render.sh AgenturTrainingszeit 152 200 public/sfx/trainingszeit.wav out/reel.mp4 --gl=swangle
# Ton neu bauen, wenn sich das Timing ändert (Samples: SFX Kit by Wyzowl, CC0; braucht numpy und ffmpeg)
npm i --no-save @fastmotion/sfx && python3 scripts/trainingszeit_sound.py node_modules/@fastmotion/sfx public/sfx/trainingszeit.wav
```

## Agentur-Reel `AgenturAufnahme`

Macht aus einer Aufnahme von `demo/` ein Reel: Problem, Stoppuhr in Echtzeit, Zoom auf jeden Tipp, Dreh, Ergebnis, CTA.

- Texte: `content/agentur-aufnahme.json`
- Aufnahme: `public/aufnahme/trainingszeit.mp4`, Zeitpunkte und gemessene Zeit: `content/agentur-aufnahme-daten.json`
- Stand 01.01.2027: echte Aufnahme aus dem Workflow `Demo-Aufnahme` (6,5 Sekunden). Für ein neues Reel beide Dateien ersetzen, die Sekundenzahl kommt daraus.

```bash
cd remotion
# Ton neu bauen, wenn sich die Zeitpunkte ändern (braucht @fastmotion/sfx, numpy, ffmpeg)
python3 scripts/aufnahme_sound.py node_modules/@fastmotion/sfx public/sfx/aufnahme.wav
# Final: von/bis sind die 60-fps-Bilder um den Dreh (Event "website-nachher" × 60, ± 24)
scripts/film_render.sh AgenturAufnahme 477 525 public/sfx/aufnahme.wav out/aufnahme.mp4
```

### Stimme unter ein fertiges Reel legen

Eine Aufnahme (eigene Stimme oder ElevenLabs) mit kurzen Pausen zwischen den Sätzen. Das Skript schneidet an den Pausen,
setzt jeden Satz in sein Zeitfenster und senkt die Effekte ab, solange gesprochen wird. Das Video wird nicht neu gerendert.

```bash
python3 scripts/voice_mix.py stimme.mp3 out/reel.mp4 out/reel-stimme.mp4 "0.15-1.70,1.80-2.90,3.05-5.55,5.75-7.75"
```

Sprechertext Trainingszeit: „Wann ist Training? – Siehe Aushang. – Neue Website: Dienstag, 18 Uhr. – Schick das eurem Vorstand.“
Bei KI-Stimmen beim Posten das KI-Label setzen.
