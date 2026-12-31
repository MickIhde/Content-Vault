// Kleine Demo-Vereinsseite. Liest bei jedem Aufruf frisch aus Sanity, ohne Zwischenspeicher.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {client} from '../scripts/config.mjs'

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
const font = new URL('../node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2', import.meta.url)
const css = await readFile(new URL('./style.css', import.meta.url), 'utf8')

createServer(async (req, res) => {
  try {
    if (req.url === '/inter.woff2') return res.writeHead(200, {'content-type': 'font/woff2', 'cache-control': 'max-age=3600'}).end(await readFile(font))
    if (req.url !== '/') return res.writeHead(404).end()
    const rows = await client().fetch('*[_type == "training"] | order(reihenfolge asc){_id, team, tag, zeit, ort}')
    const cards = rows.map((r) => `<li data-id="${esc(r._id)}"><b>${esc(r.team)}</b><div><strong>${esc(r.tag)} ${esc(r.zeit)}</strong><span>${esc(r.ort)}</span></div></li>`).join('')
    res.writeHead(200, {'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store'})
    res.end(`<!doctype html><html lang="de"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TSV Musterdorf</title><style>${css}</style>
<header><i></i>TSV Musterdorf</header><h1>Training<br>diese Woche</h1><ul>${cards}</ul><a>Probetraining anfragen <em>→</em></a></html>`)
  } catch (e) {
    console.error(e.message)
    res.writeHead(500).end('Fehler beim Laden')
  }
}).listen(4321, () => console.log('Demo-Seite: http://localhost:4321'))
