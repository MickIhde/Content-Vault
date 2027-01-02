# Reels-Rezept für die geplanten Aufgaben

Gilt für die täglichen Läufe „Instagram Agentur“ und „Instagram SafeSlot“. Alle Pfade relativ zu `remotion/`.

## Wochenplan (Tag = Veröffentlichungstag)

| Tag | Agentur (Feed) | SafeSlot (Reel) |
|---|---|---|
| Mo | Karussell 08:00 | `SafeSlotZaehler` 18:30 |
| Di | Reel `AgenturDetailFlat` 18:00 | `SafeSlotVier` 18:30 |
| Mi | Karussell 08:00 | `SafeSlotTabelle` 18:30 |
| Do | Reel `AgenturUhr` 18:00 | `SafeSlotTap` 18:30 |
| Fr | Karussell 08:00 | Split-Screen (Vorlage `SafeSlotSplit`, noch zu bauen) 18:30 |
| Sa | Reel `AgenturDrei` 11:00 | Uhrzeit-Szene (`SafeSlotUhr`, noch zu bauen) 11:00 |
| So | Pause (nur Story) | Detail-Zoom (`SafeSlotDetail`, noch zu bauen) 11:00 |

Die Mechanik bleibt pro Wochentag gleich, Szene und Texte sind jedes Mal neu. Vor dem Schreiben `reels-log.md` lesen und keine Hook wiederholen.


## BASELINE: Look & Feel, keine Vorlage (gilt für jedes SafeSlot-Reel)

Verbindlich übernehmen (Bausteine in `src/premium/baseline.tsx`, Referenz-Reel `src/premium/Fahrt.tsx`, ID `SafeSlotFahrt`):
- Hintergrund `Frame` (dunkel, Glow, Körnung, Vignette), Schrift Lexend (Headlines) und Outfit (Text).
- Hook als einzeln einschlagende Wörter (`Word`, `pop`, `shake`), Hook ab Frame 0 sichtbar.
- Helle App-Karten auf dunklem Grund, Grün = erledigt/bezahlt/zugesagt, Koralle = offen/Problem, Lila = Akzent.
- Kleines Logo oben links ab Frame 0 (`BrandMark`), "BEISPIELSZENE"-Label bei ausgedachten Szenen.
- Bewegung statt stehender Karten: Kamera-Drift, Schock-Effekte beim Wendepunkt (Ring, Partikel, Blitz), Zähler, die laufen.
- Schluss mit `Cta`: große Pointe, Logo, lila Button, URL (nur Texte per Props ändern).
- Ton: `scripts/sound.py`, Akzente auf den Übergängen.

NICHT übernehmen: Aufbau, Szene, Layout. Jedes Reel bekommt eine NEUE Komposition (`src/premium/<name>.tsx`, in `Root.tsx` registrieren) mit eigenem Aufbau, eigener Bildidee und eigenem Wendepunkt. Fahrt.tsx nicht kopieren und nur Texte tauschen; wer nur die Wörter austauscht, hat die Vorgabe verfehlt. Prüffrage vor dem Rendern: "Würde jemand dieses Reel neben den letzten drei für dasselbe halten?" Wenn ja, anderer Aufbau (z. B. andere Anordnung, andere Kamerabewegung, Split statt Liste, Uhr statt Karten, ein einzelnes großes Objekt statt dreier Streifen).
Die Wochentags-Mechanik (Zähler, Vier, Tabelle, Tap, Split, Uhr, Detail) ist nur noch eine Ideenvorgabe für den Wendepunkt, keine feste Vorlage. Die alten Flat-Vorlagen in `src/safeslot/Flat.tsx` bleiben als Notnagel, wenn eine neue Komposition nach zwei Versuchen nicht sauber rendert.

Agentur-Reels: gleiche Bewegungssprache (einschlagende Wörter, Wendepunkt mit Effekt, Button-CTA), aber im Agentur-Look (Papier/Tinte/Grün, Inter). Die Agentur-Vorlagen sind bereits textgetrieben; trotzdem Szene, Hook und Wendepunkt pro Reel neu.

## Stories (SafeSlot): immer Premium

Mick will die Stories immer im Premium-Look. Pro Lauf eine neue `src/premium/Stories<Thema>.tsx` (4 Standbilder, Frame 0..3, 1080x1920, Vorbild `StoriesGelesen.tsx`: Hintergrund, Karten, Farben wie im Reel, Inhalt neu), in `Root.tsx` mit `durationInFrames={4}` registrieren und je Bild mit `npx remotion still` rendern. `video/story.py` nur noch als Notnagel.

## Vorlagen und Texte

Jede Vorlage nimmt ihre Texte als Props (JSON). Felder und Standardwerte stehen im Code:

- SafeSlot: `src/safeslot/Flat.tsx` → `zaehlerDefaults`, `vierDefaults`, `tabelleDefaults`, `tapDefaults`
- Agentur: `src/agentur/Flat.tsx` → `detailDefaults`, `uhrDefaults`, `dreiDefaults`

Zeilen sind Listen von `{t, c}` (SafeSlot, `c` = Farbe, z. B. `"#6A4FC8"` für Lila oder `"#E5534B"` für das Problemwort) bzw. `{t, a}` (Agentur, `a: true` = grün). Höchstens ein Akzent pro Block. Zeilen kurz halten: SafeSlot-Hooks bis ca. 18 Zeichen pro Zeile, Agentur-Zeilen werden automatisch verkleinert, sollten aber unter 22 Zeichen bleiben.

Pflicht: Ausgedachte Szenen tragen ein Label („Beispiel“ / „Beispielszene“). Keine erfundenen Zahlen, die als Fakt wirken. Nur Funktionen, die SafeSlot wirklich hat. Agentur: Ihr/Euch, nie Sie, Aufforderung „Kommentiere „CHECK““.

Fehlt die Vorlage für den Tag (SafeSlot Fr/Sa/So), baue sie als neue Komponente in `src/safeslot/Flat.tsx` mit den vorhandenen Bausteinen (`Bg`, `Lines`, `Sub`, `Label`, `Outro`, `LoopFade`, `Bubble`, `Avatar`), registriere sie in `src/Root.tsx` und committe sie mit, damit der nächste Lauf sie wiederverwendet. Regeln: flacher SafeSlot-Look (Dunkel #141317 / Lila #6A4FC8 / Hell #EDEDED, große Kreise, Lexend/Outfit, keine Glas- oder Glow-Effekte, keine 3D-Kamera), 300 Frames, Hook ab Frame 0 lesbar, ein eigener Übergang, der sich von den anderen Vorlagen unterscheidet.

## Rendern

```bash
cd remotion
npm ci                      # einmal pro Lauf
npx tsc -p .                # muss fehlerfrei sein
npx remotion render src/index.ts <ID> out/reel.mp4 --props=out/props.json --crf=18 --concurrency=2 \
  --browser-executable=/usr/bin/google-chrome
```

Prüfen: Einzelbilder bei 0, 2, 4, 6 und 9 s mit ffmpeg ziehen und ansehen (nichts abgeschnitten, nichts überlappt, kein einzelnes Wort allein in einer Zeile). Bei Fehlern Texte kürzen und neu rendern.

## Sound

Jedes Reel bekommt Sound. Übergangszeiten (Sekunden) je Vorlage:

| Vorlage | --hits |
|---|---|
| SafeSlotZaehler | 3.2,7.5 |
| SafeSlotVier | 4.1,7.6 |
| SafeSlotTabelle | 3.3,7.7 |
| SafeSlotTap | 0.5,3.7,7.5 |
| AgenturDetailFlat | 3.7,7.7 |
| AgenturUhr | 3.2,6.2,7.7 |
| AgenturDrei | 4.4,7.6 |
| SafeSlotLotto | 0.2,3.5,7.0 |
| SafeSlotStille | 0.2,3.33,5.5,7.33 |
| SafeSlotHalle | 0.2,3.33,5.2,7.33 |
| SafeSlotGelesen | 0.2,3.33,5.27,7.33 |
| SafeSlotNachrueckt | 0.2,3.17,4.5,7.33 |
| SafeSlotGast | 0.2,4.17,7.33 |
| SafeSlotStand | 0.2,3.33,5.0,7.33 |
| SafeSlotFerien | 0.2,3.93,5.2,7.33 |
| SafeSlotDoppel | 0.2,4.17,5.0,7.33 |
| SafeSlotFreigabe | 0.2,4.0,7.33 |
| SafeSlotAdressat | 0.2,4.0,7.33 |
| SafeSlotBierdeckel | 0.2,3.67,7.33 |
| SafeSlotRuhe | 0.2,3.93,7.33 |
| SafeSlotKalender | 0.2,2.73,4.13,7.47 |
| SafeSlotOffen | 0.2,2.47,4.87,7.33 |
| SafeSlotWirrwarr | 0.2,3.5,7.5 |
| SafeSlotTermin | 0.2,1.2,5.0,7.33 |
| SafeSlotLink | 0.2,3.33,5.5,7.5 |
| SafeSlotVorsatz | 0.2,3.33,5.67,7.5 |
| SafeSlotFrist | 0.2,3.33,7.5 |
| SafeSlotExport | 0.2,2.13,3.73,7.5 |

```bash
python3 remotion/scripts/sound.py --dur 10 --hits <hits> --seed <Tag des Monats> --out remotion/out/sound.wav
ffmpeg -y -i remotion/out/reel.mp4 -i remotion/out/sound.wav -c:v copy -c:a aac -b:a 192k -shortest remotion/out/reel-final.mp4
```

Hinweis an Mick bei der Freigabe: Wer einen Trending-Sound will, tauscht ihn nach dem Posten in der Instagram-App.

## Log

Nach dem Einreihen eine Zeile an `remotion/reels-log.md` anhängen:
`<Veröffentlichungsdatum> · <agentur|safeslot> · <Vorlage> · <Hook in einer Zeile>`
