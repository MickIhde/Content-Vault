// Nimmt den echten Ablauf auf: Demo-Seite -> Studio -> Uhrzeit ändern -> Publish -> Demo-Seite neu laden.
// Ergebnis in out/: aufnahme.mp4 (Hochformat) und aufnahme.json (gemessene Zeit, Tipp-Positionen für Zooms).
import {chromium} from 'playwright'
import {spawnSync} from 'node:child_process'
import {mkdirSync, writeFileSync, rmSync} from 'node:fs'
import {projectId, SITE, STUDIO} from './config.mjs'

const NEU = process.env.NEUE_ZEIT || '18:30' // muss von der Ausgangszeit 18:00 abweichen
const OUT = 'out'
const W = 390, H = 790 // Platz für die Statusleiste, die das Reel darüber zeichnet
const token = process.env.SANITY_DEMO_TOKEN || (console.error('SANITY_DEMO_TOKEN fehlt'), process.exit(1))
rmSync(OUT, {recursive: true, force: true})
mkdirSync(`${OUT}/frames`, {recursive: true})

const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || undefined})
const ctx = await browser.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'de-DE'})
await ctx.addInitScript(([origin, key, value]) => {
  if (location.origin === origin) localStorage.setItem(key, value)
}, [STUDIO, `__studio_auth_token_${projectId}`, JSON.stringify({token, time: new Date().toISOString()})])

// Beide Seiten sind vorher offen, wie zwei Tabs am Handy
const site = await ctx.newPage()
const studio = await ctx.newPage()
await site.goto(SITE)
await studio.goto(`${STUDIO}/structure/training`)
const zeile = studio.getByText('Handball Jugend').first()
try {
  await zeile.waitFor({timeout: 60000})
} catch (e) {
  await studio.screenshot({path: `${OUT}/fehler.png`})
  throw new Error('Studio zeigt die Trainingszeiten nicht (Anmeldung, CORS oder Token prüfen), siehe out/fehler.png')
}
await studio.waitForTimeout(1500)

process.on('uncaughtException', async (e) => {
  console.error(e.message)
  await studio.screenshot({path: `${OUT}/fehler.png`}).catch(() => {})
  process.exit(1)
})

const frames = [], events = []
let t0 = 0, cdp
const now = () => Date.now() / 1000 - t0
async function zeige(page, name) {
  if (cdp) await cdp.send('Page.stopScreencast')
  await page.bringToFront()
  cdp = await ctx.newCDPSession(page)
  const session = cdp
  session.on('Page.screencastFrame', ({data, metadata, sessionId}) => {
    session.send('Page.screencastFrameAck', {sessionId}).catch(() => {})
    if (session !== cdp) return
    const file = `${OUT}/frames/${String(frames.length).padStart(5, '0')}.jpg`
    writeFileSync(file, Buffer.from(data, 'base64'))
    frames.push({file, t: metadata.timestamp - t0})
  })
  await session.send('Page.startScreencast', {format: 'jpeg', quality: 95, maxWidth: 1170, maxHeight: 3 * H})
  events.push({t: now(), art: 'seite', name})
}
async function tippe(page, ziel, name) {
  const b = await ziel.boundingBox()
  events.push({t: now(), art: 'tipp', name, x: (b.x + b.width / 2) / W, y: (b.y + b.height / 2) / H})
  await ziel.tap()
}

t0 = Date.now() / 1000
await zeige(site, 'website-vorher')
await site.waitForTimeout(2100)
const start = now()
await zeige(studio, 'studio')
await studio.waitForTimeout(900)
await tippe(studio, zeile, 'gruppe')
const feld = studio.getByTestId('field-zeit').locator('input')
await feld.waitFor()
await studio.waitForTimeout(900)
await feld.scrollIntoViewIfNeeded()
await tippe(studio, feld, 'uhrzeit')
await studio.waitForTimeout(400)
// Wie von Hand tippen, aber jeden Tastendruck prüfen: das Studio übernimmt Eingaben leicht verzögert
await feld.press('End')
let text = await feld.inputValue()
async function taste(key, erwartet) {
  for (let versuch = 1; ; versuch++) {
    await feld.press(key)
    const ok = await studio.waitForFunction((w) => document.querySelector('[data-testid="field-zeit"] input')?.value === w, erwartet, {timeout: 1500}).catch(() => null)
    if (ok) break
    const ist = await feld.inputValue()
    if (ist !== text || versuch === 3) throw new Error(`Eingabe klappt nicht: "${ist}" statt "${erwartet}"`)
    await feld.press('End') // Anschlag verschluckt (z.B. waehrend der Entwurf angelegt wird): noch einmal
  }
  text = erwartet
  events.push({t: now(), art: 'taste', name: text})
  await studio.waitForTimeout(200)
}
while (!NEU.startsWith(text)) await taste('Backspace', text.slice(0, -1))
for (const c of NEU.slice(text.length)) await taste(c, text + c)
await studio.waitForTimeout(700)
const publish = studio.getByRole('button', {name: /^(Veröffentlichen|Publish)$/})
await publish.waitFor()
for (let i = 0; !(await publish.isEnabled()) || (await publish.getAttribute('data-disabled')) === 'true'; i++) {
  if (i > 100) throw new Error('Veröffentlichen bleibt gesperrt')
  await studio.waitForTimeout(100)
}
await tippe(studio, publish, 'publish')
await studio.waitForTimeout(1300)
if (await studio.getByText(/Uncaught error|Unerwarteter Fehler/).count()) throw new Error('Das Studio zeigt eine Fehlermeldung, Aufnahme unbrauchbar')
await zeige(site, 'website-nachher')
const ziel = site.locator('[data-id="training-handball"] strong')
for (let i = 0; ; i++) {
  await site.reload()
  if ((await ziel.textContent()).includes(NEU)) break
  if (i > 40) throw new Error('Neue Zeit erscheint nicht auf der Demo-Seite')
  await site.waitForTimeout(500)
}
const sekunden = now() - start
const box = await ziel.boundingBox()
events.push({t: now(), art: 'ergebnis', name: 'neue-zeit', x: (box.x + box.width / 2) / W, y: (box.y + box.height / 2) / H})
await site.waitForTimeout(1800)
await cdp.send('Page.stopScreencast')
const ende = now()
await browser.close()

frames.sort((a, b) => a.t - b.t)
const liste = frames.map((f, i) => `file '${f.file.replace(`${OUT}/`, '')}'\nduration ${Math.max(0.001, (frames[i + 1]?.t ?? ende) - (i ? f.t : 0)).toFixed(4)}`)
writeFileSync(`${OUT}/frames.txt`, `${liste.join('\n')}\nfile '${frames.at(-1).file.replace(`${OUT}/`, '')}'\n`)
const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${OUT}/frames.txt`, '-vf', 'scale=1170:2370:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=60,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-movflags', '+faststart', `${OUT}/aufnahme.mp4`], {stdio: 'inherit'})
if (ff.status) process.exit(ff.status)
writeFileSync(`${OUT}/aufnahme.json`, JSON.stringify({sekunden: +sekunden.toFixed(1), dauer: +ende.toFixed(2), neueZeit: NEU, bilder: frames.length, events: events.map((e) => ({...e, t: +e.t.toFixed(2)}))}, null, 2) + '\n')
console.log(`Aufnahme fertig: vom Öffnen des Studios bis zur neuen Zeit auf der Seite ${sekunden.toFixed(1)} s, ${frames.length} Bilder`)
