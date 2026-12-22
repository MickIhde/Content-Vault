import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_DOPPEL_FRAMES = 300;
const T_SORT = 125; // Liste sortiert sich
const T_FULL = 152; // Platz 4 besetzt: voll
const T_OUT = 220;

const NAMES = ['Jonas', 'Mira', 'Tom', 'Lea', 'Ben', 'Sara', 'Kai'];
const ARRIVE = [20, 32, 44, 56, 68, 80, 92];
// Startposition: Zusagen-Haufen, zwei Spalten
const startPos = (i: number) => ({x: 90 + (i % 2) * 460, y: 1250 + Math.floor(i / 2) * 124, w: 440, h: 104});
// Endposition: Platz 0..3 auf dem Feld, 4..6 Warteliste
const endPos = (i: number) => {
  if (i < 4) {
    const c = i % 2;
    const r = Math.floor(i / 2);
    return {x: 122 + c * 430, y: 662 + r * 260, w: 406, h: 236};
  }
  return {x: 90, y: 1330 + (i - 4) * 118, w: 900, h: 100};
};

const Chip: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const a = pop(f, ARRIVE[i], 12, 140);
  const s = startPos(i);
  const e = endPos(i);
  const k = tween(f, T_SORT + i * 3, T_SORT + i * 3 + 22, 0, 1, easeInOut);
  const x = s.x + (e.x - s.x) * k;
  const y = s.y + (e.y - s.y) * k;
  const w = s.w + (e.w - s.w) * k;
  const h = s.h + (e.h - s.h) * k;
  const seat = i < 4;
  const sorted = k >= 1;
  const sh = seat && f >= T_FULL ? shake(f, T_FULL, 8) : {x: Math.sin(f * 0.7 + i * 2) * (k < 1 && f > ARRIVE[i] ? 0 : 1.5), y: 0};
  const fromX = i % 2 ? 700 : -700;
  const bg = !sorted ? '#ffffff' : seat ? '#e9f8f0' : '#f1edff';
  const border = !sorted ? 'rgba(255,255,255,0)' : seat ? GREEN : SS.purple;
  const fs = 52 + (seat ? 12 : 0) * k;
  return (
    <div style={{position: 'absolute', left: x + (1 - a) * fromX + sh.x, top: y + sh.y, width: w, height: h, borderRadius: 34 + 10 * k, boxSizing: 'border-box', background: bg, border: `4px solid ${border}`,
      boxShadow: sorted && seat ? '0 0 50px rgba(62,200,120,0.35)' : '0 24px 60px rgba(0,0,0,0.45)', opacity: Math.min(1, a * 2.2), transform: `scale(${0.85 + 0.15 * a})`,
      display: 'flex', alignItems: 'center', justifyContent: seat && sorted ? 'center' : 'flex-start', flexDirection: seat && sorted ? 'column' : 'row', gap: seat && sorted ? 8 : 24, padding: '0 30px'}}>
      {!seat && sorted ? (
        <div style={{width: 64, height: 64, borderRadius: 32, background: SS.purple, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i - 3}</div>
      ) : null}
      <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: fs, color: '#16151c', whiteSpace: 'nowrap', letterSpacing: -1}}>{NAMES[i]}</div>
      {sorted && seat ? <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 40, color: '#1b8a50'}}>✓ dabei</div> : null}
      {sorted && !seat ? <div style={{marginLeft: 'auto', fontFamily: SS.body, fontWeight: 600, fontSize: 40, color: '#5b3fc0'}}>wartet</div> : null}
    </div>
  );
};

const Court: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, 6, 12, 130);
  const full = f >= T_FULL;
  const glow = full ? 0.5 + 0.2 * Math.sin((f - T_FULL) * 0.25) : 0;
  return (
    <div style={{position: 'absolute', left: 100, top: 640, width: 880, height: 540, borderRadius: 56, boxSizing: 'border-box', opacity: Math.min(1, p * 2), transform: `scale(${0.9 + 0.1 * p})`,
      background: 'linear-gradient(160deg, rgba(62,200,120,0.20), rgba(62,200,120,0.07))', border: `4px solid rgba(255,255,255,${0.35 + glow * 0.4})`,
      boxShadow: full ? '0 0 90px rgba(62,200,120,0.45)' : '0 30px 90px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 438, top: 14, bottom: 14, width: 4, background: 'rgba(255,255,255,0.35)'}} />
      <div style={{position: 'absolute', left: 14, right: 14, top: 268, height: 4, background: 'rgba(255,255,255,0.18)'}} />
      {[0, 1, 2, 3].map((n) => (
        <div key={n} style={{position: 'absolute', left: 22 + (n % 2) * 430 - 0, top: 22 + Math.floor(n / 2) * 260, width: 406, height: 236, borderRadius: 44, border: '4px dashed rgba(255,255,255,0.3)', boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 48, color: 'rgba(255,255,255,0.45)'}}>frei</div>
      ))}
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= T_SORT;
  const hit0 = shake(f, 8, 12);
  const hit = shake(f, T_FULL, 20);
  const rot = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const seated = [0, 1, 2, 3].filter((i) => f >= T_SORT + i * 3 + 22).length;
  const full = f >= T_FULL;
  const arrived = ARRIVE.filter((a) => f >= a).length;
  const flash = full ? Math.max(0, 1 - (f - T_FULL) / 9) : 0;
  const shock = full ? tween(f, T_FULL, T_FULL + 26, 0, 1, easeInOut) : 0;
  const dp = full ? tween(f, T_FULL, T_FULL + 26, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  const dots = Array.from({length: 22}, (_, i) => ({a: (i / 22) * Math.PI * 2 + (i % 3) * 0.2, r: 320 + (i % 5) * 60, s: 12 + (i % 4) * 5}));
  const pill = pop(f, 14, 12, 140);
  const wl = pop(f, T_SORT + 18, 12, 140);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit0.x}px, ${hit.y + hit0.y}px) scale(${1 + rot * 0.03})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {!phase2 ? (
          <>
            <div><Word t="Vier" s={-16} size={150} /><Word t="Plätze." s={-12} size={150} /></div>
            <div><Word t="Sieben" s={-6} size={112} color={CORAL} /><Word t="Zusagen." s={6} size={112} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Voll" s={T_SORT + 2} size={150} color={GREEN} /><Word t="ist" s={T_SORT + 8} size={150} /><Word t="voll." s={T_SORT + 14} size={150} /></div>
            <div><Word t="Rest:" s={T_SORT + 24} size={120} /><Word t="Warteliste." s={T_SORT + 30} size={120} color={SS.lilac} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Zähler-Pille */}
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, pill * 2), transform: `scale(${0.8 + 0.2 * pill})`}}>
        <div style={{padding: '14px 44px', borderRadius: 60, background: full ? GREEN : 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)', fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: full ? '#0b0a10' : '#fff', letterSpacing: -1}}>
          {phase2 ? `Plätze ${seated} / 4` : `Zusagen ${arrived}`}
        </div>
      </div>
      <Court />
      {phase2 ? <div style={{position: 'absolute', top: 1255, left: 90, fontFamily: SS.body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: SS.lilac, opacity: Math.min(1, wl * 2)}}>WARTELISTE</div> : null}
      {NAMES.map((_, i) => <Chip key={i} i={i} />)}
      {full && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 900, top: 910 - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${12 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {full && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: 540 + Math.cos(d.a) * d.r * dp - d.s / 2, top: 910 + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotDoppel: React.FC = () => (
  <Frame dark total={SS_DOPPEL_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Nicht der'}], [{t: 'Lauteste.', color: CORAL}], [{t: 'Die Liste.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
