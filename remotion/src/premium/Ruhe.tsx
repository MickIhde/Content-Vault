import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Samstag: Uhrzeit-Szene. Eine große Digitaluhr läuft durch die Nacht (02:47 bis 07:00).
   Nachrichten prallen an der Ruhezeit ab, um 07:00 schlägt die Erinnerung ein, ein Tipp sagt zu. */
export const SS_RUHE_FRAMES = 300;
const T_RUN = 62; // Uhr beginnt zu laufen
const T_SUN = 118; // 07:00, Wendepunkt
const T_TAP = 168; // Tipp auf "Ja"
const T_OUT = 220;
const M0 = 2 * 60 + 47;
const M1 = 7 * 60;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const CHIPS = [
  {t: 'Wer kommt Do?', y: 0, s: 14, side: -1},
  {t: 'Training morgen?', y: 1, s: 30, side: 1},
  {t: 'Hallo?? Antwort!', y: 2, s: 46, side: -1},
];

const Moon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs>
      <mask id="m"><rect width="100" height="100" fill="#fff" /><circle cx="68" cy="38" r="34" fill="#000" /></mask>
    </defs>
    <circle cx="46" cy="52" r="38" fill="#e9e3ff" mask="url(#m)" />
  </svg>
);

const Sun: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120">
    {Array.from({length: 10}).map((_, i) => <rect key={i} x={-4} y={-54} width={8} height={16} rx={4} fill="#ffcf5a" transform={`rotate(${i * 36})`} />)}
    <circle r={28} fill="#ffcf5a" />
  </svg>
);

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const morning = f >= T_SUN;
  const mins = f < T_RUN ? M0 : f >= T_SUN ? M1 : Math.round(tween(f, T_RUN, T_SUN, M0, M1, easeInOut));
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  const colon = f % 30 < 18 || f > T_RUN;
  const hit = shake(f, T_SUN, 26);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = morning ? Math.max(0, 1 - (f - T_SUN) / 10) : 0;
  const ring = morning ? tween(f, T_SUN, T_SUN + 28, 0, 1, easeInOut) : 0;
  const intro = pop(f, 4, 12, 120);
  const dawn = tween(f, T_RUN + 20, T_SUN, 0, 1, easeInOut);
  const col = morning ? GREEN : '#fff';
  // Ruhezeit-Barriere
  const shield = pop(f, 10, 12, 130);
  const shieldHit = CHIPS.reduce((m, c) => {
    const d = f - (c.s + 34);
    return d >= 0 && d < 12 ? Math.max(m, 1 - d / 12) : m;
  }, 0);
  const card = pop(f, T_SUN + 22, 10, 140);
  const tapP = pop(f, T_TAP, 9, 200);
  const done = f >= T_TAP;
  const stars = Array.from({length: 18}, (_, i) => ({x: (i * 173) % 1000 + 40, y: 560 + ((i * 97) % 520), tw: Math.sin(f * 0.12 + i) * 0.5 + 0.5}));
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.03})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
        {!morning ? (
          <>
            <div><Word t="02:47." s={-16} size={210} /></div>
            <div style={{marginTop: 10}}><Word t="Handy" s={-8} size={116} /><Word t="bleibt" s={-3} size={116} /><Word t="still." s={2} size={116} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="07:00." s={T_SUN + 2} size={210} color={GREEN} /></div>
            <div style={{marginTop: 10}}><Word t="Erst" s={T_SUN + 12} size={116} /><Word t="jetzt." s={T_SUN + 18} size={116} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Sternenhimmel */}
      {stars.map((s, i) => <div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: 8, height: 8, borderRadius: 4, background: '#fff', opacity: (1 - dawn) * (0.2 + s.tw * 0.7)}} />)}
      {/* Digitaluhr */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 640, height: 400, borderRadius: 70, background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))', border: `2px solid ${morning ? 'rgba(62,200,120,0.6)' : 'rgba(255,255,255,0.18)'}`, boxShadow: `0 40px 100px rgba(0,0,0,0.55), 0 0 ${morning ? 90 : 30}px ${morning ? 'rgba(62,200,120,0.45)' : 'rgba(124,92,255,0.35)'}`, opacity: Math.min(1, intro * 2), transform: `scale(${0.85 + 0.15 * intro})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 290, letterSpacing: -8, color: col, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 50px ${morning ? 'rgba(62,200,120,0.7)' : 'rgba(124,92,255,0.6)'}`, whiteSpace: 'nowrap'}}>
          {hh}<span style={{opacity: colon ? 1 : 0.15}}>:</span>{mm}
        </div>
        <div style={{position: 'absolute', right: 44, top: 34, opacity: 1 - dawn}}><Moon size={96} /></div>
        <div style={{position: 'absolute', right: 40, top: 28, opacity: dawn, transform: `scale(${0.7 + 0.3 * dawn}) rotate(${dawn * 40}deg)`}}><Sun size={110} /></div>
      </div>
      {/* Ruhezeit-Barriere + abprallende Nachrichten */}
      {!morning ? (
        <>
          <div style={{position: 'absolute', left: 80, right: 80, top: 1085, height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${SS.purple}, #9b7bff)`, boxShadow: `0 0 ${30 + shieldHit * 70}px rgba(124,92,255,${0.7 + shieldHit * 0.3})`, opacity: Math.min(1, shield * 2), transform: `scaleX(${shield})`}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1125, textAlign: 'center', fontFamily: SS.body, fontWeight: 700, fontSize: 42, letterSpacing: 6, color: '#c9bcff', opacity: Math.min(1, shield * 2)}}>RUHEZEIT</div>
          {CHIPS.map((c) => {
            const p = tween(f, c.s, c.s + 34, 0, 1, easeOut);
            const back = tween(f, c.s + 34, c.s + 62, 0, 1, easeOut);
            if (f < c.s || back >= 1) return null;
            const y = 1650 - p * 480 + back * 160;
            const x = 540 + c.side * (200 - back * 120) + c.side * (1 - p) * 140;
            return (
              <div key={c.t} style={{position: 'absolute', left: x - 290, top: y, width: 580, height: 110, borderRadius: 55, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: SS.head, fontWeight: 700, fontSize: 44, color: '#16151c', whiteSpace: 'nowrap', opacity: (1 - back) * Math.min(1, (f - c.s) / 6), boxShadow: '0 24px 60px rgba(0,0,0,0.5)', transform: `rotate(${c.side * (1 - back) * -3}deg)`}}>
                <span style={{width: 22, height: 22, borderRadius: 11, background: CORAL}} />{c.t}
              </div>
            );
          })}
        </>
      ) : null}
      {/* Morgens: eine Erinnerung, ein Tipp */}
      {morning ? (
        <div style={{position: 'absolute', left: 100, right: 100, top: 1130, borderRadius: 56, background: '#fff', boxSizing: 'border-box', padding: '36px 44px 40px', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: Math.min(1, card * 2), transform: `translateY(${(1 - card) * 140}px) scale(${0.9 + 0.1 * card})`}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: '#6a4fc8'}}>ERINNERUNG</div>
          <div style={{marginTop: 8, fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>Training · 11:00</div>
          <div style={{marginTop: 26, display: 'flex', gap: 24}}>
            <div style={{flex: 1, height: 120, borderRadius: 60, background: done ? GREEN : '#e9f8f0', color: done ? '#0b0a10' : '#1b8a50', border: `4px solid ${GREEN}`, fontFamily: SS.head, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', transform: `scale(${done ? 1 + 0.06 * Math.max(0, 1 - (f - T_TAP) / 8) : 1})`}}>{done ? 'Zugesagt ✓' : 'Ja'}</div>
            <div style={{width: 260, height: 120, borderRadius: 60, background: '#fff0ee', color: '#c4382f', border: `4px solid ${CORAL}`, fontFamily: SS.head, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: done ? 0.35 : 1}}>Nein</div>
          </div>
        </div>
      ) : null}
      {morning && !done && f > T_SUN + 50 ? (() => {
        const a = tween(f, T_SUN + 50, T_TAP, 0, 1, easeInOut);
        return <div style={{position: 'absolute', left: 250 + (1 - a) * 330, top: 1380 + (1 - a) * 260, width: 70, height: 70, borderRadius: 35, background: 'rgba(255,255,255,0.35)', border: '4px solid #fff', transform: `scale(${1 - 0.25 * tapP})`}} />;
      })() : null}
      {done ? <div style={{position: 'absolute', left: 540 - 300 - 0, top: 1530, width: 600, textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 60, color: '#fff', opacity: Math.min(1, pop(f, T_TAP + 10) * 2), transform: `translateY(${(1 - pop(f, T_TAP + 10)) * 30}px)`, whiteSpace: 'nowrap'}}>Ein Tipp. <span style={{color: GREEN}}>Fertig.</span></div> : null}
      {morning && ring < 1 ? <div style={{position: 'absolute', left: 540 - ring * 950, top: 840 - ring * 950, width: ring * 1900, height: ring * 1900, borderRadius: '50%', border: `${16 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {morning && ring < 1 ? Array.from({length: 16}).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r = 280 + ring * 420;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r - 11, top: 840 + Math.sin(a) * r * 0.8 - 11, width: 22, height: 22, borderRadius: 11, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(255,200,90,0.45)', opacity: Math.max(flash * 0.8, dawn * 0.12), mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotRuhe: React.FC = () => (
  <Frame dark total={SS_RUHE_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Nachts'}], [{t: 'Ruhe.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
