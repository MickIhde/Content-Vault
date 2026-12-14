import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_HALLE_FRAMES = 300;
const T_STOP = 105; // „Fällt aus“ schlägt ein, Nachrichten werden eingesaugt
const T_SEND = 172;
const T_OUT = 210;

/* Chat läuft voll (Stapel wächst nach unten), ein Stempel saugt alles auf, übrig bleibt eine Ankündigung */
const MSGS = [
  {n: 'Jana', t: 'Fällt Training aus??', s: -20, me: false},
  {n: 'Tom', t: 'Ist die Halle zu?', s: -12, me: false},
  {n: 'Mutter von Ben', t: 'Sollen wir los?', s: 8, me: false},
  {n: 'Alex', t: 'Heizung soll kaputt sein', s: 24, me: true},
  {n: 'Sara', t: 'Wer weiß was?', s: 40, me: false},
  {n: 'Kevin', t: 'Hallo???', s: 54, me: true},
  {n: 'Jana', t: 'Trainer? 👀', s: 68, me: false},
  {n: 'Tom', t: 'Stehe vor der Tür 🥶', s: 82, me: false},
];

const Chaos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {MSGS.map((m, i) => {
        const p = pop(f, m.s, 11, 190);
        const suck = tween(f, T_STOP + 2 + (MSGS.length - 1 - i), T_STOP + 17 + (MSGS.length - 1 - i), 0, 1, (x) => x * x * x);
        if (suck >= 1 || p === 0) return null;
        const y = 600 + i * 136;
        const jit = shake(f, m.s + 3, 9);
        const x = (m.me ? 1 : -1) * 130;
        return (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y + (880 - y) * suck + jit.y, display: 'flex', justifyContent: 'center',
            transform: `translateX(${x * (1 - suck) + jit.x}px) rotate(${(m.me ? 2 : -2) + suck * (m.me ? 200 : -200)}deg) scale(${(0.6 + 0.4 * p) * (1 - suck)})`, opacity: Math.min(1, p * 2)}}>
            <div style={{padding: '10px 40px 16px', borderRadius: 40, background: m.me ? '#e4ddff' : '#fff', color: '#16151c', boxShadow: '0 18px 44px rgba(0,0,0,0.45)', whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 28, color: '#6a4fc8'}}>{m.n}</div>
              <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 54, lineHeight: 1.1}}>{m.t}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T_STOP || f > T_STOP + 34) return null;
  const p = pop(f, T_STOP, 9, 220);
  const gone = tween(f, T_STOP + 22, T_STOP + 34, 0, 1, easeInOut);
  return (
    <div style={{position: 'absolute', top: 790, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: (1 - gone) * Math.min(1, p * 3), transform: `translateY(${gone * -110}px) scale(${(2.2 - 1.2 * p) * (1 - gone * 0.5)}) rotate(-7deg)`}}>
      <div style={{padding: '30px 70px', borderRadius: 48, background: CORAL, color: '#2a0c0a', fontFamily: SS.head, fontWeight: 700, fontSize: 150, letterSpacing: -4, whiteSpace: 'nowrap', boxShadow: '0 0 130px rgba(255,138,128,0.7)'}}>Fällt aus</div>
    </div>
  );
};

const Card: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, T_STOP + 26, 12, 150);
  if (p === 0) return null;
  const sent = f >= T_SEND;
  const tap = f >= T_SEND - 6 && f < T_SEND + 6 ? 0.94 : 1;
  const ring = tween(f, T_SEND, T_SEND + 20, 0, 1, easeInOut);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 640, borderRadius: 56, background: '#f6f5fb', color: '#16151c', padding: '52px 56px 48px', opacity: Math.min(1, p * 2),
      transform: `translateY(${(1 - p) * 180}px) scale(${0.85 + 0.15 * p})`, boxShadow: '0 40px 110px rgba(0,0,0,0.55), 0 0 90px rgba(124,92,255,0.35)'}}>
      <div style={{display: 'inline-block', padding: '8px 30px', borderRadius: 40, background: CORAL, fontFamily: SS.body, fontWeight: 700, fontSize: 40}}>Fällt aus</div>
      <div style={{marginTop: 18, fontFamily: SS.head, fontWeight: 700, fontSize: 82, letterSpacing: -3}}>Jugendtraining</div>
      <div style={{fontFamily: SS.body, fontWeight: 500, fontSize: 50, color: '#55525f'}}>Dienstag, 18:00 Uhr</div>
      <div style={{height: 3, background: '#dcd9e8', margin: '34px 0 28px'}} />
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 40, color: '#6a4fc8'}}>Ankündigung an alle im Treffen</div>
      <div style={{marginTop: 14, fontFamily: SS.body, fontWeight: 500, fontSize: 52, lineHeight: 1.25}}>„Jugendtraining“ am Dienstag<br />um 18:00 Uhr muss leider<br />ausfallen.</div>
      <div style={{marginTop: 40, position: 'relative', height: 130, borderRadius: 65, display: 'flex', alignItems: 'center', justifyContent: 'center', background: sent ? GREEN : '#6a4fc8', color: sent ? '#07301b' : '#fff',
        fontFamily: SS.head, fontWeight: 700, fontSize: 58, transform: `scale(${tap})`}}>
        {sent ? '✓ Gesendet' : 'Senden'}
        {sent && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 70, borderRadius: 140, border: `${10 * (1 - ring)}px solid ${GREEN}`, opacity: 1 - ring}} /> : null}
      </div>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const done = f >= T_STOP;
  const hit = shake(f, T_STOP, 30);
  const flash = done ? Math.max(0, 1 - (f - T_STOP) / 9) : 0;
  const dp = done ? tween(f, T_STOP, T_STOP + 28, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  const drift = tween(f, 0, T_STOP, 0, 1, (x) => x * x);
  const late = pop(f, T_SEND + 8);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + (done ? 0 : drift * 0.04)})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06}}>
        {!done ? (
          <>
            <div><Word t="Halle" s={-16} size={158} /><Word t="kalt." s={-12} size={158} /></div>
            <div><Word t="Handy" s={-8} size={158} /><Word t="heiß." s={-4} size={158} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Einmal" s={T_STOP + 4} size={164} /></div>
            <div><Word t="absagen." s={T_STOP + 11} size={164} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <Chaos />
      <Card />
      <Stamp />
      {done && dp < 1 ? Array.from({length: 28}, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r = 450 + (i % 4) * 90;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r * dp, top: 880 + Math.sin(a) * r * dp, width: 12 + (i % 3) * 7, height: 12 + (i % 3) * 7, borderRadius: '50%', background: i % 2 ? CORAL : SS.lilac, opacity: 1 - dp}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(255,160,150,0.4)', opacity: flash, mixBlendMode: 'screen'}} />
      {late > 0 ? <div style={{position: 'absolute', top: 1620, left: 0, right: 0, textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#fff', opacity: Math.min(1, late * 2), transform: `translateY(${(1 - late) * 30}px)`}}>Bleibt als abgesagt sichtbar.</div> : null}
      <div style={{position: 'absolute', bottom: 100, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

/** Übergang: Szene kippt nach oben weg, der Abschluss rückt von unten nach */
const Push: React.FC = () => {
  const f = useCurrentFrame();
  const t = tween(f, T_OUT - 6, T_OUT + 10, 0, 1, easeInOut);
  return (
    <>
      {t < 1 ? <AbsoluteFill style={{transform: `translateY(${-t * 1920}px)`}}><Scene /></AbsoluteFill> : null}
      {t > 0 ? (
        <AbsoluteFill style={{transform: `translateY(${(1 - t) * 1920}px)`}}>
          <Cta start={T_OUT} lines={[[{t: 'Nie'}, {t: 'wieder'}], [{t: 'Rundruf.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

export const SafeSlotHallePremium: React.FC = () => (
  <Frame dark total={SS_HALLE_FRAMES}>
    <Push />
  </Frame>
);
