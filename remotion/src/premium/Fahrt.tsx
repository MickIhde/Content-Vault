import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_FAHRT_FRAMES = 300;
const T_PAY = 100;
const T_OUT = 190;
const Pill: React.FC<{name: string; s: number; top: number; fromX: number; state: 'ok' | 'open'; payAt?: number}> = ({name, s, top, fromX, state, payAt}) => {
  const f = useCurrentFrame();
  const p = pop(f, s, 12, 140);
  const paid = state === 'ok' ? f >= s + 8 : payAt !== undefined && f >= payAt;
  const base = state === 'ok' ? s + 8 : payAt ?? 9999;
  const c = pop(f, base, 7, 220);
  const sh = state === 'open' && !paid ? {x: Math.sin(f * 0.9) * 3 * Math.min(1, p), y: 0} : shake(f, payAt ?? 9999, 14);
  const ring = f >= base ? tween(f, base, base + 16, 0, 1, easeInOut) : 0;
  const hot = state === 'open' && !paid ? 0.5 + 0.5 * Math.sin(f * 0.35) : 0;
  const bump = state === 'open' && paid ? 1 + 0.08 * Math.max(0, 1 - (f - base) / 14) : 1;
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top, height: 150, borderRadius: 44, display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px',
      background: paid ? '#e9f8f0' : '#fff1ef', border: `3px solid ${paid ? GREEN : CORAL}`,
      boxShadow: paid ? `0 0 70px rgba(62,200,120,0.35)` : `0 0 ${40 + hot * 60}px rgba(255,138,128,${0.25 + hot * 0.3})`,
      transform: `translate(${(1 - p) * fromX + sh.x}px, ${sh.y}px) scale(${(0.8 + 0.2 * p) * bump})`, opacity: Math.min(1, p * 2.2)}}>
      <div style={{position: 'relative', width: 84, height: 84, borderRadius: 28, background: paid ? GREEN : 'transparent', border: paid ? 'none' : `5px solid ${CORAL}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 58, fontWeight: 800, transform: `scale(${paid ? 0.6 + 0.4 * c : 1})`}}>
        {paid ? '✓' : ''}
        {ring > 0 && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 50, borderRadius: 28 + ring * 40, border: `4px solid rgba(62,200,120,${1 - ring})`}} /> : null}
      </div>
      <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 64, color: '#16151c'}}>{name}</div>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 40, color: paid ? '#1b8a50' : '#e5534b', letterSpacing: 2}}>{paid ? 'BEZAHLT' : 'OFFEN'}</div>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= T_PAY + 4;
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const hit = shake(f, T_PAY, 22);
  const hit1 = shake(f, 6, 16);
  const flash = f >= T_PAY ? Math.max(0, 1 - (f - T_PAY) / 9) : 0;
  const shock = f >= T_PAY ? tween(f, T_PAY, T_PAY + 26, 0, 1, easeInOut) : 0;
  const sum = f < 28 ? 0 : f < T_PAY ? 7 * tween(f, 28, 64, 0, 1, easeInOut) : 7 + 3.5 * tween(f, T_PAY, T_PAY + 14, 0, 1, easeInOut);
  const dots = Array.from({length: 22}, (_, i) => ({a: (i / 22) * Math.PI * 2 + (i % 3) * 0.2, r: 160 + (i % 5) * 70, s: 10 + (i % 4) * 5}));
  const dp = f >= T_PAY ? tween(f, T_PAY, T_PAY + 24, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit1.x}px, ${hit.y + hit1.y}px) scale(${1 + drift * 0.07}) rotate(${drift * -1.2}deg)`}}>
      {/* Headline */}
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04}}>
        {!phase2 ? (
          <>
            <div><Word t="Dein" s={-16} size={150} /><Word t="Fahrer" s={-12} size={150} /></div>
            <div><Word t="zahlt" s={-8} size={150} /><Word t="drauf." s={6} size={150} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Du" s={T_PAY + 4} size={140} /><Word t="siehst," s={T_PAY + 8} size={140} /></div>
            <div><Word t="wer" s={T_PAY + 14} size={140} /><Word t="offen" s={T_PAY + 18} size={140} color={SS.lilac} /><Word t="ist." s={T_PAY + 22} size={140} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Pills */}
      <Pill name="Jonas" s={28} top={760} fromX={-700} state="ok" />
      <Pill name="Lea" s={38} top={950} fromX={700} state="ok" />
      <Pill name="Tom" s={48} top={1140} fromX={-700} state="open" payAt={T_PAY} />
      {/* Zähler */}
      <div style={{position: 'absolute', top: 1380, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, pop(f, 28))}}>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 120, letterSpacing: -3, color: f >= T_PAY + 6 ? '#6fe0a0' : '#fff'}}>{sum.toFixed(2).replace('.', ',')} €</div>
        <div style={{fontFamily: SS.body, fontWeight: 500, fontSize: 44, color: 'rgba(255,255,255,0.6)'}}>von 10,50 € erhalten</div>
      </div>
      {/* Schockwelle + Partikel */}
      {f >= T_PAY && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 900, top: 1215 - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${10 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {f >= T_PAY && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: 540 + Math.cos(d.a) * d.r * dp - d.s / 2, top: 1215 + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};


export const SafeSlotFahrtPremium: React.FC = () => (
  <Frame dark total={SS_FAHRT_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Du'}, {t: 'hakst'}], [{t: 'ab.'}, {t: 'Fertig.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
