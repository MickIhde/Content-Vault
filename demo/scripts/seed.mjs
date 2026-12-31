// Setzt die Demo-Inhalte auf den Ausgangsstand (Handball Jugend: Di 18:00). Nur im Demo-Projekt benutzen!
import {client} from './config.mjs'

const docs = [
  ['kinderturnen', 'Kinderturnen', 'Mo', '16:00', 'Halle 1'],
  ['handball', 'Handball Jugend', 'Di', '18:00', 'Halle 2'],
  ['tischtennis', 'Tischtennis', 'Do', '19:30', 'Halle 1'],
]
const tx = client(process.env.SANITY_DEMO_TOKEN).transaction()
docs.forEach(([id, team, tag, zeit, ort], reihenfolge) => {
  tx.createOrReplace({_id: `training-${id}`, _type: 'training', team, tag, zeit, ort, reihenfolge})
  tx.delete(`drafts.training-${id}`)
})
await tx.commit()
console.log('Demo-Inhalte zurückgesetzt')
