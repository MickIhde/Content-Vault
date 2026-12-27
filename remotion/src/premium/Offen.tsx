import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Montag: Zähler. Ein Ring aus 12 Punkten, in der Mitte eine riesige Zahl "offen".
   Erinnerung schlägt ein, die Zahl zählt runter, Punkt für Punkt wird grün. Bei 0: Ring-Schock. */
export const SS_OFFEN_FRAMES = 300;
const T_REM = 74; // Erinnerung geht raus
const T_DOWN = 92; // Countdown startet
const STEP = 6; // Frames pro Zahl
const START_OPEN = 9;
const T_ZERO = T_DOWN + STEP * START_OPEN; // 146
const T_OUT = 220;
const CX = 540;
const CY = 1010;
const R = 330;

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const count = f < T_DOWN ? START_OPEN : f >= T_ZERO ? 0 : START_OPEN - Math.floor((f - T_DOWN) / STEP);
  const zero = f >= T_ZERO;
  const hit = shake(f, T_ZERO, 28);
  const tickPhase = (f - T_DOWN) % STEP;
  const tick = f >= T_DOWN && !zero ? Math.max(0, 1 - tickPhase / 4) : 0;
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const intro = pop(f, 6, 12, 120);
  const ring = zero ? tween(f, T_ZERO, T_ZERO + 30, 0, 1, easeInOut) : 0;
  const flash = zero ? Math.max(0, 1 - (f - T_ZERO) / 9) : 0;
  const rem = pop(f, T_REM, 10, 140);
  const remOut = f > T_ZERO - 10 ? tween(f, T_ZERO - 10, T_ZERO + 6, 0, 1, easeInOut) : 0;
  const card = pop(f, T_ZERO + 26, 10, 140);
  // Punkt i (0..11): 0..2 sind von Anfang an grün; danach grün, sobald der Zähler unter den Schwellwert fällt
  const dotGreen = (i: number) => {
    if (i < 3) return -1;
    const k = i - 3; // 0..8
    return T_DOWN + STEP * (k + 1) - STEP; // Frame, in dem der Punkt grün wird
  };
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.035})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
        {!zero ? (
          <>
            <div><Word t="9" s={-16} size={210} color={CORAL} /><Word t="offen." s={-12} size={210} color={CORAL} /></div>
            <div style={{marginTop: 10}}><Word t="Seit" s={-6} size={116} /><Word t="Montag." s={-1} size={116} /></div>
          </>
        ) : (
          <>
            <div><Word t="Alle" s={T_ZERO + 2} size={210} color={GREEN} /><Word t="da." s={T_ZERO + 8} size={210} color={GREEN} /></div>
            <div style={{marginTop: 10}}><Word t="Null" s={T_ZERO + 14} size={116} /><Word t="offen." s={T_ZERO + 20} size={116} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Ring aus 12 Punkten */}
      <div style={{position: 'absolute', left: CX - R - 40, top: CY - R - 40, width: (R + 40) * 2, height: (R + 40) * 2, borderRadius: '50%', border: `2px solid ${zero ? 'rgba(62,200,120,0.55)' : 'rgba(255,255,255,0.14)'}`, opacity: Math.min(1, intro * 2), boxShadow: zero ? '0 0 120px rgba(62,200,120,0.35)' : 'none'}} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const g = dotGreen(i);
        const isGreen = i < 3 || (f >= g && f >= T_DOWN);
        const p = i < 3 ? 1 : pop(f, g, 8, 220);
        const sz = 74 + (isGreen && i >= 3 ? 26 * Math.max(0, 1 - (f - g) / 8) : 0);
        const appear = pop(f, 4 + i * 2, 12, 150);
        void p;
        return (
          <div key={i} style={{position: 'absolute', left: CX + Math.cos(a) * R - sz / 2, top: CY + Math.sin(a) * R - sz / 2, width: sz, height: sz, borderRadius: '50%',
            background: isGreen ? GREEN : CORAL, opacity: Math.min(1, appear * 2) * (isGreen ? 1 : 0.9),
            boxShadow: isGreen ? '0 0 50px rgba(62,200,120,0.75)' : '0 0 30px rgba(255,138,128,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b0a10', fontFamily: SS.head, fontWeight: 700, fontSize: 44}}>
            {isGreen ? '✓' : ''}
          </div>
        );
      })}
      {/* Zähler in der Mitte */}
      <div style={{position: 'absolute', left: CX - 260, top: CY - 215, width: 520, textAlign: 'center', opacity: Math.min(1, intro * 2), transform: `scale(${(0.85 + 0.15 * intro) * (1 + tick * 0.08)})`}}>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 380, letterSpacing: -12, lineHeight: 1, color: zero ? GREEN : CORAL, textShadow: `0 0 ${zero ? 90 : 50}px ${zero ? 'rgba(62,200,120,0.75)' : 'rgba(255,138,128,0.5)'}`, fontVariantNumeric: 'tabular-nums'}}>{count}</div>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 48, letterSpacing: 8, color: zero ? '#b9f3d1' : 'rgba(255,255,255,0.7)', marginTop: -8}}>OFFEN</div>
      </div>
      {/* Erinnerung */}
      {f >= T_REM && f < T_ZERO + 8 ? (
        <div style={{position: 'absolute', left: 110, right: 110, top: 1450, borderRadius: 48, background: '#fff', boxSizing: 'border-box', padding: '28px 44px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', opacity: Math.min(1, rem * 2) * (1 - remOut), transform: `translateY(${(1 - rem) * -120}px) scale(${0.92 + 0.08 * rem})`}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: '#6a4fc8'}}>ERINNERUNG GEHT RAUS</div>
          <div style={{marginTop: 6, fontFamily: SS.head, fontWeight: 700, fontSize: 54, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>Training Do · 19:00</div>
        </div>
      ) : null}
      {/* Fertig-Karte */}
      {zero ? (
        <div style={{position: 'absolute', left: 110, right: 110, top: 1450, borderRadius: 48, background: '#fff', boxSizing: 'border-box', padding: '28px 44px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', gap: 28, opacity: Math.min(1, card * 2), transform: `translateY(${(1 - card) * 100}px) scale(${0.92 + 0.08 * card})`}}>
          <div style={{width: 96, height: 96, borderRadius: 48, background: GREEN, color: '#0b0a10', fontFamily: SS.head, fontWeight: 700, fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>12 von 12 zugesagt</div>
        </div>
      ) : null}
      {zero && ring < 1 ? <div style={{position: 'absolute', left: CX - ring * 950, top: CY - ring * 950, width: ring * 1900, height: ring * 1900, borderRadius: '50%', border: `${18 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {zero && ring < 1 ? Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = R + 60 + ring * 460;
        return <div key={i} style={{position: 'absolute', left: CX + Math.cos(a) * r - 12, top: CY + Math.sin(a) * r - 12, width: 24, height: 24, borderRadius: 12, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(62,200,120,0.5)', opacity: flash * 0.6, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotOffen: React.FC = () => (
  <Frame dark total={SS_OFFEN_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Null'}], [{t: 'offen.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
