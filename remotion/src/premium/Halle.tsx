import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_HALLE_FRAMES = 300;
const T_TAP = 100; // Tap auf „Treffen absagen“, Stempel schlägt ein
const T_MSG = 156; // fertige Ankündigung fährt hoch
const T_SEND = 196;
const T_OUT = 220;

const QUESTIONS = [
  {t: 'Findet das statt?', x: 60, y: 640, r: -7},
  {t: 'Wer sagt Bescheid?', x: 520, y: 760, r: 6},
  {t: 'Ich fahr schon los!', x: 90, y: 1225, r: 5},
  {t: 'Halle echt zu??', x: 590, y: 1315, r: -6},
];

const Hall: React.FC<{off: boolean}> = ({off}) => {
  const f = useCurrentFrame();
  return (
    <svg width={900} height={560} viewBox="0 0 900 560" style={{position: 'absolute', left: 90, top: 730}}>
      <path d="M40 210 Q450 -40 860 210 Z" fill={off ? '#2c2a38' : '#6a4fc8'} />
      <rect x={70} y={205} width={760} height={335} rx={18} fill={off ? '#22202c' : '#efeefa'} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const dark = off && f >= T_TAP + 4 + i * 4;
        return <rect key={i} x={112 + i * 118} y={255} width={86} height={104} rx={14} fill={dark ? '#14131b' : '#ffd66b'} />;
      })}
      <rect x={370} y={395} width={160} height={145} rx={14} fill={off ? '#14131b' : '#4a3a8f'} />
      <rect x={446} y={395} width={8} height={145} fill={off ? '#2c2a38' : '#efeefa'} />
      <rect x={20} y={536} width={860} height={14} rx={7} fill="#3a3748" />
    </svg>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const off = f >= T_TAP;
  const hit = shake(f, T_TAP, 30);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const btn = pop(f, 58, 11, 160);
  const press = f >= T_TAP - 6 && f < T_TAP + 3 ? 0.9 : 1;
  const finger = tween(f, 74, T_TAP - 5, 0, 1, easeInOut);
  const stamp = pop(f, T_TAP, 10, 190);
  const flash = off ? Math.max(0, 1 - (f - T_TAP) / 9) : 0;
  const shock = off ? tween(f, T_TAP, T_TAP + 26, 0, 1, easeInOut) : 0;
  const up = pop(f, T_MSG, 14, 110);
  const sent = f >= T_SEND;
  const ring = tween(f, T_SEND, T_SEND + 20, 0, 1, easeInOut);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.04})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.08, whiteSpace: 'nowrap'}}>
        {!off ? (
          <>
            <div><Word t="Halle" s={-16} size={196} /><Word t="zu." s={-11} size={196} color={CORAL} /></div>
            <div style={{marginTop: 18}}><Word t="Training" s={-4} size={108} /><Word t="heute." s={4} size={108} /></div>
          </>
        ) : f < T_MSG ? (
          <>
            <div><Word t="Abgesagt." s={T_TAP + 8} size={160} color={GREEN} /></div>
            <div style={{marginTop: 18}}><Word t="Für" s={T_TAP + 18} size={108} /><Word t="alle" s={T_TAP + 23} size={108} /><Word t="sichtbar." s={T_TAP + 28} size={108} /></div>
          </>
        ) : (
          <>
            <div><Word t="Text?" s={T_MSG + 2} size={160} /></div>
            <div style={{marginTop: 18}}><Word t="Schon" s={T_MSG + 10} size={120} /><Word t="fertig." s={T_MSG + 16} size={120} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <div style={{opacity: 1 - 0.55 * Math.min(1, up), transform: `translateY(${-70 * up}px)`}}>
        <Hall off={off} />
        {off ? (
          <div style={{position: 'absolute', top: 920, left: 100, right: 100, height: 210, borderRadius: 40, border: `14px solid ${CORAL}`, background: 'rgba(20,12,20,0.88)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 128, color: CORAL, letterSpacing: 2,
            opacity: Math.min(1, stamp * 2), transform: `rotate(-9deg) scale(${2 - stamp})`, boxShadow: '0 0 90px rgba(255,138,128,0.5)'}}>FÄLLT AUS</div>
        ) : null}
      </div>
      {QUESTIONS.map((q, i) => {
        const p = pop(f, -10 + i * 14, 10, 170);
        const gone = tween(f, T_TAP, T_TAP + 16, 0, 1, easeInOut);
        const dx = (q.x < 400 ? -1 : 1) * 900 * gone;
        if (gone >= 1) return null;
        return (
          <div key={i} style={{position: 'absolute', left: q.x + dx, top: q.y + Math.sin(f * 0.09 + i * 2) * 10, padding: '24px 34px', borderRadius: 42, background: '#fff',
            fontFamily: SS.body, fontWeight: 700, fontSize: 50, color: '#16151c', whiteSpace: 'nowrap', boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            opacity: Math.min(1, p * 2) * (1 - gone), transform: `rotate(${q.r + gone * q.r * 6}deg) scale(${0.6 + 0.4 * p})`}}>{q.t}</div>
        );
      })}
      {f < T_MSG ? (
        <div style={{position: 'absolute', top: 1470, left: 130, right: 130, height: 160, borderRadius: 80, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: off ? '#2c2a38' : '#fff', color: off ? 'rgba(255,255,255,0.7)' : '#c8362f', border: `6px solid ${off ? '#45425a' : CORAL}`, fontFamily: SS.head, fontWeight: 700, fontSize: 64,
          opacity: Math.min(1, btn * 2), transform: `scale(${(0.7 + 0.3 * btn) * press})`, boxShadow: '0 0 70px rgba(255,138,128,0.45)'}}>
          {off ? '✓ Abgesagt' : 'Treffen absagen'}
        </div>
      ) : null}
      {f > 74 && f < T_TAP + 8 ? (
        <div style={{position: 'absolute', left: 900 - 340 * finger, top: 1810 - 290 * finger, width: 110, height: 110, borderRadius: 55, background: 'rgba(124,92,255,0.75)', border: '8px solid #fff', boxShadow: '0 0 60px rgba(124,92,255,0.9)'}} />
      ) : null}
      {f >= T_MSG ? (
        <div style={{position: 'absolute', left: 70, right: 70, top: 790 + (1 - up) * 1200, borderRadius: 52, background: '#fff', padding: '50px 54px 54px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 40, color: '#6a4fc8', letterSpacing: 3}}>ANKÜNDIGUNG</div>
          <div style={{marginTop: 18, fontFamily: SS.head, fontWeight: 700, fontSize: 62, color: '#16151c', letterSpacing: -1}}>Abgesagt: Jugendtraining</div>
          <div style={{marginTop: 26, fontFamily: SS.body, fontWeight: 500, fontSize: 52, lineHeight: 1.35, color: '#3b3947'}}>„Jugendtraining“ am Do, 17.12. um 18:00 Uhr muss leider ausfallen.</div>
          <div style={{position: 'relative', marginTop: 46, height: 140, borderRadius: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', background: sent ? GREEN : SS.purple,
            color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 60, transform: `scale(${f >= T_SEND - 4 && f < T_SEND + 4 ? 0.94 : 1})`}}>
            {sent ? '✓ Gesendet' : 'Senden'}
            {sent && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 70, borderRadius: 160, border: `${12 * (1 - ring)}px solid ${GREEN}`, opacity: 1 - ring}} /> : null}
          </div>
        </div>
      ) : null}
      {off && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 950, top: 1025 - shock * 950, width: shock * 1900, height: shock * 1900, borderRadius: '50%', border: `${14 * (1 - shock)}px solid rgba(255,138,128,${0.9 * (1 - shock)})`}} /> : null}
      <AbsoluteFill style={{background: 'rgba(255,120,110,0.45)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotHallePremium: React.FC = () => (
  <Frame dark total={SS_HALLE_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Keine'}], [{t: 'Telefon-', color: GREEN}], [{t: 'kette.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
