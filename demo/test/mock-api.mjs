// Lokale Nachbildung der wenigen Sanity-Endpunkte, die Studio und Demo-Seite brauchen. Nur zum Testen ohne echtes Projekt.
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'
import {parse, evaluate} from 'groq-js'
import {applyPatches, parsePatch} from '@sanity/diff-match-patch'

const docs = new Map()
const streams = new Set()
const now = () => new Date().toISOString()
const user = {id: 'pdemo', name: 'Demo', email: '', role: 'editor', roles: [{name: 'editor', title: 'Editor'}], provider: 'sanity-token'}
const published = (id) => id.replace(/^drafts\./, '')

function put(id, next, tx, extra = {}) {
  const prev = docs.get(id)
  if (next) docs.set(id, {_createdAt: prev?._createdAt || now(), ...next, _id: id, _updatedAt: now(), _rev: tx})
  else docs.delete(id)
  const result = docs.get(id)
  const ev = {type: 'mutation', documentId: id, transactionId: tx, transition: !prev ? 'appear' : !next ? 'disappear' : 'update',
    identity: user.id, timestamp: now(), mutations: extra.mutations || [],
    effects: {apply: [0, result ?? null], revert: [0, prev ?? null]}, // Mendoza-Format: ganzes Dokument ersetzen
    previousRev: prev?._rev, resultRev: tx, visibility: 'query',
    transactionTotalEvents: 1, transactionCurrentEvent: 1, eventId: `${tx}#${id}`, ...(result ? {result} : {}), ...(prev ? {previous: prev} : {})}
  for (const s of streams) s.write(`event: mutation\nid: ${ev.eventId}\ndata: ${JSON.stringify(ev)}\n\n`)
}
function setPath(doc, path, value) { doc[path] = value }
function patchDoc(doc, p) {
  const d = structuredClone(doc)
  for (const [k, v] of Object.entries(p.setIfMissing || {})) if (d[k] === undefined) setPath(d, k, v)
  for (const [k, v] of Object.entries(p.set || {})) setPath(d, k, v)
  for (const k of p.unset || []) delete d[k]
  for (const [k, v] of Object.entries(p.diffMatchPatch || {})) d[k] = applyPatches(parsePatch(v), d[k] || '')[0]
  return d
}
function mutate(list, tx = randomUUID()) {
  for (const m of list) {
    const extra = {mutations: [m]}
    if (m.createOrReplace) put(m.createOrReplace._id, m.createOrReplace, tx, extra)
    else if (m.create) put(m.create._id, m.create, tx, extra)
    else if (m.createIfNotExists) docs.has(m.createIfNotExists._id) || put(m.createIfNotExists._id, m.createIfNotExists, tx, extra)
    else if (m.delete) docs.has(m.delete.id) && put(m.delete.id, null, tx, extra)
    else if (m.patch) docs.has(m.patch.id) && put(m.patch.id, patchDoc(docs.get(m.patch.id), m.patch), tx, extra)
  }
  return tx
}
// Wie bei Sanity: pro Transaktion und Dokument genau ein Ereignis, auch bei mehreren Bearbeitungen
function actions(list, tx) {
  const edits = new Map()
  for (const a of list) {
    if (a.actionType === 'sanity.action.document.edit') {
      const e = edits.get(a.draftId) || {doc: docs.get(a.draftId) || {...docs.get(a.publishedId)}, mutations: []}
      e.doc = patchDoc(e.doc, a.patch)
      e.mutations.push({patch: {id: a.draftId, ...a.patch}})
      edits.set(a.draftId, e)
    } else if (a.actionType === 'sanity.action.document.publish') {
      const d = docs.get(a.draftId)
      put(a.publishedId, d, tx, {mutations: [{createOrReplace: {...d, _id: a.publishedId}}]})
      put(a.draftId, null, tx, {mutations: [{delete: {id: a.draftId}}]})
    } else console.log('MOCK unbekannte Aktion', a.actionType)
  }
  for (const [id, e] of edits) put(id, e.doc, tx, {mutations: docs.has(id) ? e.mutations : [{create: {...e.doc, _id: id}}]})
}
function visible(perspective) {
  const all = [...docs.values()]
  if (!perspective || perspective === 'raw') return all
  if (perspective === 'published') return all.filter((d) => !d._id.startsWith('drafts.'))
  const out = new Map()
  for (const d of all) { const id = published(d._id); if (!out.has(id) || d._id.startsWith('drafts.')) out.set(id, {...d, _id: id, _originalId: d._id}) }
  return [...out.values()]
}

createServer(async (req, res) => {
  const cors = {'access-control-allow-origin': req.headers.origin || '*', 'access-control-allow-credentials': 'true',
    'access-control-allow-headers': req.headers['access-control-request-headers'] || '*', 'access-control-allow-methods': '*'}
  if (req.method === 'OPTIONS') return res.writeHead(204, cors).end()
  const u = new URL(req.url, 'http://x')
  const path = u.pathname.replace(/^\/v[^/]+/, '')
  let raw = ''
  for await (const c of req) raw += c
  const json = (o, code = 200) => res.writeHead(code, {...cors, 'content-type': 'application/json'}).end(JSON.stringify(o))
  const authed = /^Bearer test-token$/.test(req.headers.authorization || '')
  try {
    if (path === '/users/me') return json(authed ? user : {})
    if (path === '/auth/id') return json(authed ? {id: user.id} : {})
    if (path.startsWith('/auth/providers')) return json({providers: []})
    if (/^\/users\//.test(path)) return json([user])
    if (/\/acl$|\/grants$/.test(path)) return json([{filter: '_id in path("**")', permissions: ['read', 'create', 'update', 'history']}])
    if (/^\/projects\/[^/]+$/.test(path)) return json({id: 'demo', displayName: 'TSV Musterdorf', members: [], features: [], metadata: {}})
    if (path.includes('/data/listen/')) {
      res.writeHead(200, {...cors, 'content-type': 'text/event-stream', 'cache-control': 'no-store'})
      res.write(`event: welcome\ndata: ${JSON.stringify({listenerName: randomUUID()})}\n\n`)
      streams.add(res)
      const t = setInterval(() => res.write(':\n\n'), 5000)
      return req.on('close', () => { clearInterval(t); streams.delete(res) })
    }
    if (path.includes('/data/query/')) {
      const b = raw ? JSON.parse(raw) : {}
      // Volltextsuche (text::query) kennt groq-js nicht; die Liste sucht hier nie, also immer wahr
      const query = (b.query || u.searchParams.get('query')).replace(/\(\[@, _id\] match text::query\(\$__query\).*?references\(\$__rawQuery\)\)/s, 'true')
      const params = b.params || Object.fromEntries([...u.searchParams].filter(([k]) => k.startsWith('$')).map(([k, v]) => [k.slice(1), JSON.parse(v)]))
      const p = u.searchParams.get('perspective') || u.searchParams.getAll('perspective[]')[0]
      const value = await evaluate(parse(query, {params}), {dataset: visible(p), params, identity: user.id})
      return json({ms: 1, query, result: await value.get(), syncTags: []})
    }
    if (path.includes('/data/doc/')) {
      const ids = decodeURIComponent(path.split('/').pop()).split(',')
      return json({documents: ids.map((i) => docs.get(i)).filter(Boolean), omitted: ids.filter((i) => !docs.has(i)).map((id) => ({id, reason: 'existence'}))})
    }
    if (path.includes('/data/mutate/')) {
      const b = JSON.parse(raw)
      const tx = mutate(b.mutations, b.transactionId)
      return json({transactionId: tx, results: []})
    }
    if (path.includes('/data/actions/')) {
      const b = JSON.parse(raw), tx = b.transactionId || randomUUID()
      actions(b.actions, tx)
      return json({transactionId: tx})
    }
    if (process.env.MOCK_LOG) console.log('MOCK offen', req.method, req.url.slice(0, 160))
    return json({}, 404)
  } catch (e) {
    console.log('MOCK Fehler', path, e.message, (u.searchParams.get('query') || raw).slice(0, 900))
    return json({message: e.message}, 500)
  }
}).listen(4000, () => console.log('Test-API auf 4000'))
