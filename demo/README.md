# Demo-Verein: echte Bildschirmaufnahmen für Reels

Nimmt automatisch auf, wie eine Trainingszeit geändert wird: Demo-Seite → Sanity Studio → neue Uhrzeit → Veröffentlichen → Demo-Seite.
Es ist ein echtes Studio und eine echte Änderung. Verein und Inhalte sind erfunden, im Reel gehört deshalb „BEISPIELSZENE“ dazu.

## Einmalig einrichten

1. Auf sanity.io/manage ein **eigenes Demo-Projekt** anlegen, Dataset `production`, Sichtbarkeit **public**. Kein Kundenprojekt verwenden: Die Aufnahme überschreibt Inhalte.
2. Im Projekt unter *API* einen Token mit der Rolle **Editor** erstellen. Unter *CORS origins* muss `http://localhost:3333` mit „Allow credentials“ stehen.
3. In diesem GitHub-Repo unter *Settings → Secrets and variables → Actions*:
   - **Secret** `SANITY_DEMO_TOKEN` = der Token
   - **Variable** `SANITY_DEMO_PROJECT_ID` = die Projekt-ID

Den Token nirgendwo sonst eintragen, das Repo ist öffentlich.

## Aufnehmen

*Actions → Demo-Aufnahme → Run workflow*. Danach liegt am Lauf das Artefakt `demo-aufnahme`:

- `aufnahme.mp4`: Hochformat 1170 × 2370, 60 fps, ohne Ton
- `aufnahme.json`: gemessene Sekunden (vom Wechsel ins Studio bis zur neuen Zeit auf der Seite) und alle Tipp-Positionen für Zooms

Seite und Studio sind vorher schon offen, wie zwei Tabs am Handy. Das Skript klickt gleichmäßiger als ein Mensch.
Im Reel nur die gemessene Zeit nennen, nicht schätzen.

## Ohne Sanity testen

`npm ci && npm test` spielt denselben Ablauf gegen eine kleine Test-API durch (`test/mock-api.mjs`). Das passiert auch bei jedem Pull Request, der `demo/` ändert.
Lokal lässt sich mit `CHROME_PATH` ein vorhandenes Chrome angeben, sonst vorher `npx playwright install chromium`.
