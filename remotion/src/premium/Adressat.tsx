import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_ADRESSAT_FRAMES = 300;
const T_TAP = 120; // Tap auf den Empfänger-Chip
const T_OUT = 220;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const GROUPS = [
  {name: 'Chor', cx: 300, cy: 790},
  {name: 'Fußball', cx: 790, cy: 860},
  {name: 'Tennis', cx: 540, cy: 1160},
];
const R_B = 180;
// 15 Punkte je Gruppe: 1 Mitte, 6 innen, 8 außen
const dotPos = (n: number) => {
  if (n === 0) return {x: 0, y: 0};
  if (n <= 6) {const a = ((n - 1) / 6) * Math.PI * 2 + 0.3; return {x: Math.cos(a) * 82, y: Math.sin(a) * 82};}
  const a = ((n - 7) / 8) * Math.PI * 2; return {x: Math.cos(a) * 150, y: Math.sin(a) * 150};
};

const Cluster: React.FC<{g: number}> = ({g}) => {
  const f = useCurrentFrame();
  const G = GROUPS[g];
  const intro = pop(f, 6 + g * 5, 12, 130);
  const after = f >= T_TAP;
  const chor = g === 0;
  const k = tween(f, T_TAP, T_TAP + 22, 0, 1, easeOut);
  const dim = after && !chor ? 1 - 0.78 * k : 1;
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.25 + g);
  const ring = !after ? `rgba(255,138,128,${0.35 + 0.3 * pulse})` : chor ? GREEN : 'rgba(255,255,255,0.18)';
  const sh = chor && after ? shake(f, T_TAP, 12) : {x: 0, y: 0};
  return (
    <div style={{position: 'absolute', left: G.cx - R_B + sh.x, top: G.cy - R_B + sh.y, width: R_B * 2, height: R_B * 2, opacity: Math.min(1, intro * 2) * dim, transform: `scale(${(0.8 + 0.2 * intro) * (chor && after ? 1 + 0.06 * Math.max(0, 1 - (f - T_TAP) / 12) : 1)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `5px solid ${ring}`, background: after && chor ? 'radial-gradient(circle, rgba(62,200,120,0.22), rgba(62,200,120,0.05))' : 'rgba(255,255,255,0.05)', boxShadow: after && chor ? '0 0 80px rgba(62,200,120,0.45)' : 'none'}} />
      {Array.from({length: 15}, (_, n) => {
        const p = dotPos(n);
        const lit = tween(f, 30 + n * 1.5 + g * 4, 40 + n * 1.5 + g * 4, 0, 1);
        const col = !after ? CORAL : chor ? GREEN : '#7d7a8c';
        return <div key={n} style={{position: 'absolute', left: R_B + p.x - 22, top: R_B + p.y - 22, width: 44, height: 44, borderRadius: '50%', background: lit > 0.5 || after ? col : '#f1f0f6', boxShadow: !after && lit > 0.5 ? '0 0 24px rgba(255,138,128,0.7)' : after && chor ? '0 0 24px rgba(62,200,120,0.8)' : 'none', transform: `scale(${0.7 + 0.3 * lit})`}} />;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: R_B * 2 + 14, textAlign: 'center'}}>
        <span style={{display: 'inline-block', padding: '8px 30px', borderRadius: 40, background: '#fff', color: after && chor ? '#1b8a50' : '#16151c', fontFamily: SS.head, fontWeight: 700, fontSize: 44, letterSpacing: -1}}>{G.name}</span>
      </div>
    </div>
  );
};

const Composer: React.FC = () => {
  const f = useCurrentFrame();
  const a = pop(f, 14, 12, 130);
  const done = f >= T_TAP;
  const press = f >= T_TAP - 8 && f < T_TAP ? 0.94 : 1;
  const pulse = !done && f > 40 ? 0.5 + 0.5 * Math.sin(f * 0.25) : 0;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1450, height: 290, borderRadius: 50, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box', padding: '30px 44px',
      opacity: Math.min(1, a * 2), transform: `translateY(${(1 - a) * 200}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: '#6a4fc8'}}>ANKÜNDIGUNG</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontFamily: SS.body, fontWeight: 600, fontSize: 36, color: '#6b687a'}}>An:</span>
          <div style={{padding: '14px 30px', borderRadius: 40, fontFamily: SS.head, fontWeight: 700, fontSize: 42, whiteSpace: 'nowrap', transform: `scale(${press * (1 + pulse * 0.04)})`,
            background: done ? '#e9f8f0' : '#fff0ee', color: done ? '#1b8a50' : '#c4382f', border: `3px solid ${done ? GREEN : CORAL}`, boxShadow: done ? '0 0 30px rgba(62,200,120,0.4)' : `0 0 ${14 + pulse * 22}px rgba(255,138,128,0.5)`}}>{done ? 'Gruppe: Chor' : 'Ganzer Verein'}</div>
        </div>
      </div>
      <div style={{marginTop: 26, fontFamily: SS.head, fontWeight: 700, fontSize: 62, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>Chorprobe fällt aus</div>
      <div style={{marginTop: 4, fontFamily: SS.body, fontWeight: 500, fontSize: 38, color: '#6b687a'}}>{done ? 'Geht nur an die Mitglieder der Gruppe.' : 'Geht an jedes Mitglied des Vereins.'}</div>
    </div>
  );
};

const Finger: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 60 || f > T_TAP + 28) return null;
  const mv = tween(f, 64, T_TAP - 10, 0, 1, easeInOut);
  const x = 960 + (790 - 960) * mv;
  const y = 1800 + (1500 - 1800) * mv;
  const press = tween(f, T_TAP - 8, T_TAP, 0, 1, easeInOut);
  const out = tween(f, T_TAP + 8, T_TAP + 26, 1, 0);
  const a = Math.min(1, tween(f, 60, 72, 0, 1)) * out;
  return <div style={{position: 'absolute', left: x - 56, top: y - 56, width: 112, height: 112, borderRadius: '50%', opacity: a, transform: `scale(${1 - 0.22 * press})`,
    background: 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0.55))', border: '4px solid rgba(255,255,255,0.9)', boxShadow: '0 18px 50px rgba(0,0,0,0.5)'}} />;
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= T_TAP;
  const hit = shake(f, T_TAP, 20);
  const hit0 = shake(f, 6, 10);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = phase2 ? Math.max(0, 1 - (f - T_TAP) / 9) : 0;
  const shock = phase2 ? tween(f, T_TAP, T_TAP + 28, 0, 1, easeInOut) : 0;
  const dp = phase2 ? tween(f, T_TAP, T_TAP + 30, 0, 1, easeOut) : 0;
  const C = GROUPS[0];
  const dots = Array.from({length: 24}, (_, i) => ({a: (i / 24) * Math.PI * 2 + (i % 3) * 0.2, r: 260 + (i % 5) * 60, s: 12 + (i % 4) * 5}));
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit0.x}px, ${hit.y + hit0.y}px) scale(${1 + drift * 0.03}) rotate(${(drift - 0.5) * 0.8}deg)`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {!phase2 ? (
          <>
            <div><Word t="Chorprobe" s={-24} size={150} /></div>
            <div><Word t="fällt" s={-20} size={112} /><Word t="aus." s={-16} size={112} /></div>
            <div><Word t="Alle" s={-12} size={112} color={CORAL} /><Word t="lesen's." s={-8} size={112} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Ein" s={T_TAP + 2} size={150} /><Word t="Tap." s={T_TAP + 8} size={150} color={GREEN} /></div>
            <div><Word t="Nur" s={T_TAP + 18} size={112} /><Word t="der" s={T_TAP + 22} size={112} /><Word t="Chor." s={T_TAP + 26} size={112} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {GROUPS.map((_, g) => <Cluster key={g} g={g} />)}
      <Composer />
      <Finger />
      {phase2 && shock < 1 ? <div style={{position: 'absolute', left: C.cx - shock * 900, top: C.cy - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${14 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {phase2 && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: C.cx + Math.cos(d.a) * d.r * dp - d.s / 2, top: C.cy + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotAdressat: React.FC = () => (
  <Frame dark total={SS_ADRESSAT_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: "Nur wer's"}], [{t: 'angeht.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
