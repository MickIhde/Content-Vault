import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_STAND_FRAMES = 300;
const CONF = [100, 120, 140]; // Vorstand bestätigt nacheinander
const T_GOAL = 150; // Ziel erreicht
const T_OUT = 220;
const CX = 540;
const CY = 900;
const R = 270;
const CIRC = 2 * Math.PI * R;
const ENTRIES = [
  {h: 3, t: 'Aufbau Sommerfest'},
  {h: 4, t: 'Platzpflege'},
  {h: 3, t: 'Kuchen & Kasse'},
];

const Chip: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const s = 26 + i * 8;
  const p = pop(f, s, 12, 140);
  const ok = f >= CONF[i];
  const c = pop(f, CONF[i], 7, 220);
  const ring = ok ? tween(f, CONF[i], CONF[i] + 16, 0, 1, easeInOut) : 0;
  const sh = ok ? shake(f, CONF[i], 10) : {x: Math.sin(f * 0.8 + i) * 2.5, y: 0};
  const fromX = i % 2 ? 700 : -700;
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: 1270 + i * 150, height: 126, borderRadius: 40, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', boxSizing: 'border-box',
      background: ok ? '#e9f8f0' : '#fff1ef', border: `3px solid ${ok ? GREEN : CORAL}`,
      boxShadow: ok ? '0 0 60px rgba(62,200,120,0.35)' : '0 0 40px rgba(255,138,128,0.3)',
      transform: `translate(${(1 - p) * fromX + sh.x}px, ${sh.y}px) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 2.2)}}>
      <div style={{position: 'relative', width: 70, height: 70, borderRadius: 24, flexShrink: 0, background: ok ? GREEN : 'transparent', border: ok ? 'none' : `5px solid ${CORAL}`, color: '#fff', fontSize: 48, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok ? 0.6 + 0.4 * c : 1})`}}>
        {ok ? '✓' : ''}
        {ring > 0 && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 44, borderRadius: 24 + ring * 36, border: `4px solid rgba(62,200,120,${1 - ring})`}} /> : null}
      </div>
      <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#16151c', whiteSpace: 'nowrap'}}>{ENTRIES[i].t}</div>
      <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: ok ? '#1b8a50' : '#e5534b'}}>{ENTRIES[i].h} Std.</div>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= CONF[0] + 4;
  const hit = shake(f, T_GOAL, 22);
  const hit0 = shake(f, 6, 14);
  // gezählte Stunden: je Bestätigung ein Sprung
  const hours = ENTRIES.reduce((sum, e, i) => sum + e.h * tween(f, CONF[i], CONF[i] + 14, 0, 1, easeInOut), 0);
  const frac = hours / 10;
  const done = f >= T_GOAL;
  const rot = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const ringP = pop(f, 10, 12, 130);
  const flash = done ? Math.max(0, 1 - (f - T_GOAL) / 9) : 0;
  const shock = done ? tween(f, T_GOAL, T_GOAL + 26, 0, 1, easeInOut) : 0;
  const dp = done ? tween(f, T_GOAL, T_GOAL + 26, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  const dots = Array.from({length: 24}, (_, i) => ({a: (i / 24) * Math.PI * 2 + (i % 3) * 0.2, r: 330 + (i % 5) * 60, s: 12 + (i % 4) * 5}));
  const q = 0.5 + 0.5 * Math.sin(f * 0.3);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit0.x}px, ${hit.y + hit0.y}px) scale(${1 + rot * 0.03})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {!phase2 ? (
          <>
            <div><Word t="Dein" s={-16} size={150} /><Word t="Stand?" s={-12} size={150} /></div>
            <div><Word t="Weiß" s={-8} size={150} /><Word t="keiner." s={6} size={150} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Eingetragen." s={CONF[0] + 4} size={128} /></div>
            <div><Word t="Bestätigt." s={CONF[0] + 14} size={150} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* großer Ring */}
      <div style={{position: 'absolute', left: CX - 330, top: CY - 330, width: 660, height: 660, opacity: Math.min(1, ringP * 2), transform: `scale(${0.7 + 0.3 * ringP})`}}>
        <svg width={660} height={660} viewBox="0 0 660 660" style={{transform: 'rotate(-90deg)', overflow: 'visible'}}>
          <circle cx={330} cy={330} r={R} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={58} strokeDasharray={frac === 0 ? '4 22' : undefined} />
          <circle cx={330} cy={330} r={R} fill="none" stroke={done ? '#6fe0a0' : GREEN} strokeWidth={58} strokeLinecap="round"
            strokeDasharray={`${CIRC * frac} ${CIRC}`} style={{filter: `drop-shadow(0 0 ${20 + frac * 30}px rgba(62,200,120,0.7))`}} />
        </svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          {frac === 0 ? (
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 250, color: CORAL, opacity: 0.55 + q * 0.45, lineHeight: 1}}>?</div>
          ) : (
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 250, letterSpacing: -6, lineHeight: 1, color: done ? '#6fe0a0' : '#fff'}}>{Math.round(hours)}</div>
          )}
          <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 48, color: 'rgba(255,255,255,0.75)'}}>{frac === 0 ? 'Stunden gezählt' : 'von 10 Std. Ziel'}</div>
        </div>
      </div>
      {ENTRIES.map((_, i) => <Chip key={i} i={i} />)}
      {done && shock < 1 ? <div style={{position: 'absolute', left: CX - shock * 900, top: CY - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${12 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {done && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: CX + Math.cos(d.a) * d.r * dp - d.s / 2, top: CY + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotStand: React.FC = () => (
  <Frame dark total={SS_STAND_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Jeder sieht'}], [{t: 'seinen'}], [{t: 'Stand.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
