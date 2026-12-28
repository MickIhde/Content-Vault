import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_WIRRWARR_FRAMES = 300;
const T_SWEEP = 105; // Wendepunkt: Chaos wird eingesaugt
const T_OUT = 225;

type Chip = {t: string; x: number; y: number; r: number; hero?: boolean};
const CHIPS: Chip[] = [
  {t: 'Tom: bin dabei', x: 360, y: 700, r: -4, hero: true},
  {t: '👍', x: 790, y: 720, r: 6},
  {t: 'vllt.', x: 580, y: 820, r: -7},
  {t: 'kann doch nicht', x: 400, y: 950, r: 3},
  {t: 'wer fährt?', x: 790, y: 985, r: -5},
  {t: 'Foto 📸', x: 270, y: 1100, r: 7},
  {t: 'sorry, spät', x: 640, y: 1130, r: -3},
  {t: 'wann nochmal?', x: 470, y: 1250, r: 5},
  {t: 'bin raus', x: 830, y: 1250, r: -6},
  {t: '👍🏽', x: 230, y: 1370, r: -4},
  {t: 'Halle auf?', x: 640, y: 1380, r: 4},
  {t: 'wer bringt Bälle?', x: 450, y: 1500, r: -3},
  {t: 'lol', x: 860, y: 1440, r: 8},
];
const CX = 540;
const CY = 1080;

const Chaos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CHIPS.map((c, i) => {
        const s = 6 + i * 6;
        const p = pop(f, s, 10, 160);
        const q = f >= T_SWEEP ? tween(f, T_SWEEP + i * 1.2, T_SWEEP + 22 + i * 1.2, 0, 1, easeInOut) : 0;
        if (q >= 1) return null;
        const dx = Math.sin(f * 0.05 + i) * 14;
        const dy = Math.cos(f * 0.045 + i * 1.3) * 12;
        const ang = q * 2.6 + i;
        const sx = c.x + dx + (CX - c.x - dx) * q + Math.cos(ang) * 120 * q * (1 - q);
        const sy = c.y + dy + (CY - c.y - dy) * q + Math.sin(ang) * 120 * q * (1 - q);
        const hero = c.hero;
        return (
          <div key={i} style={{position: 'absolute', left: sx, top: sy, transform: `translate(-50%,-50%) rotate(${c.r + Math.sin(f * 0.07 + i) * 3 + q * 240}deg) scale(${(0.7 + 0.3 * p) * (1 - q * 0.85)})`,
            opacity: Math.min(1, p * 2.2) * (1 - q * 0.6), padding: '20px 40px', borderRadius: 44, whiteSpace: 'nowrap',
            background: hero ? '#efeaff' : '#2b2937', color: hero ? '#4a2fb0' : '#fff', border: hero ? `4px solid ${SS.lilac}` : '2px solid rgba(255,255,255,0.12)',
            fontFamily: SS.body, fontWeight: hero ? 700 : 500, fontSize: hero ? 58 : 54, boxShadow: hero ? '0 0 60px rgba(124,92,255,0.7)' : '0 16px 40px rgba(0,0,0,0.45)'}}>{c.t}</div>
        );
      })}
    </>
  );
};

const Row: React.FC<{name: string; s: number; top: number}> = ({name, s, top}) => {
  const f = useCurrentFrame();
  const p = pop(f, s, 12, 150);
  const c = pop(f, s + 6, 7, 220);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top, height: 112, borderRadius: 36, background: '#e9f8f0', border: `3px solid ${GREEN}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxSizing: 'border-box',
      opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 500}px) scale(${0.9 + 0.1 * p})`}}>
      <div style={{width: 64, height: 64, borderRadius: 22, background: GREEN, color: '#fff', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * c})`}}>✓</div>
      <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 60, color: '#16151c'}}>{name}</div>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 2, color: '#1b8a50'}}>ZUGESAGT</div>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const after = f >= T_SWEEP + 4;
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const hit = shake(f, T_SWEEP + 16, 24);
  const flash = f >= T_SWEEP + 16 ? Math.max(0, 1 - (f - T_SWEEP - 16) / 10) : 0;
  const ring = f >= T_SWEEP + 14 ? tween(f, T_SWEEP + 14, T_SWEEP + 44, 0, 1, easeInOut) : 0;
  const card = pop(f, T_SWEEP + 18, 13, 120);
  const n = Math.round(tween(f, T_SWEEP + 30, T_SWEEP + 80, 0, 1, easeInOut) * 9);
  const sheen = f >= T_SWEEP + 20 ? 0.5 + 0.5 * Math.sin((f - T_SWEEP) * 0.2) : 0;
  const dots = Array.from({length: 24}, (_, i) => ({a: (i / 24) * Math.PI * 2, r: 200 + (i % 5) * 80, s: 10 + (i % 4) * 5}));
  const dp = f >= T_SWEEP + 16 ? tween(f, T_SWEEP + 16, T_SWEEP + 44, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.05}) rotate(${(after ? 0.4 : -0.6) * (1 - drift)}deg)`}}>
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04}}>
        {!after ? (
          <>
            <div><Word t="Tom" s={-16} size={140} /><Word t="hat" s={-12} size={140} /></div>
            <div><Word t="zugesagt." s={-8} size={140} color={GREEN} /></div>
            <div><Word t="Irgendwo." s={8} size={140} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Alles" s={T_SWEEP + 8} size={140} /></div>
            <div><Word t="auf" s={T_SWEEP + 12} size={140} /><Word t="einen" s={T_SWEEP + 16} size={140} /></div>
            <div><Word t="Blick." s={T_SWEEP + 22} size={140} color={SS.lilac} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {!after || f < T_SWEEP + 24 ? <Chaos /> : null}
      {/* Sog-Ring */}
      {f >= T_SWEEP && f < T_SWEEP + 26 ? <div style={{position: 'absolute', left: CX - 120 - (1 - tween(f, T_SWEEP, T_SWEEP + 24, 0, 1)) * 500, top: CY - 120 - (1 - tween(f, T_SWEEP, T_SWEEP + 24, 0, 1)) * 500, width: 240 + (1 - tween(f, T_SWEEP, T_SWEEP + 24, 0, 1)) * 1000, height: 240 + (1 - tween(f, T_SWEEP, T_SWEEP + 24, 0, 1)) * 1000, borderRadius: '50%', border: `8px solid rgba(201,188,255,${0.2 + 0.6 * tween(f, T_SWEEP, T_SWEEP + 24, 0, 1)})`}} /> : null}
      {/* Aufgeräumte Karte */}
      {f >= T_SWEEP + 14 ? (
        <div style={{position: 'absolute', left: 80, right: 80, top: 720, height: 760, borderRadius: 56, background: '#fff', boxShadow: `0 50px 110px rgba(0,0,0,0.6), 0 0 ${40 + sheen * 50}px rgba(62,200,120,${0.25 + sheen * 0.2})`,
          transform: `scale(${0.7 + 0.3 * card})`, opacity: Math.min(1, card * 2.2)}}>
          <div style={{position: 'absolute', left: 54, top: 36, fontFamily: SS.body, fontWeight: 700, fontSize: 38, letterSpacing: 4, color: '#6a4fc8'}}>DO · 19:00 TRAINING</div>
          <Row name="Tom" s={T_SWEEP + 30} top={110} />
          <Row name="Lea" s={T_SWEEP + 38} top={242} />
          <Row name="Jonas" s={T_SWEEP + 46} top={374} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 26}}>
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 190, letterSpacing: -8, color: '#1b8a50'}}>{n}</div>
            <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 56, color: '#16151c'}}>von 12 zugesagt</div>
          </div>
        </div>
      ) : null}
      {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: CX - ring * 900, top: CY - ring * 900, width: ring * 1800, height: ring * 1800, borderRadius: '50%', border: `${10 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {dp > 0 && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: CX + Math.cos(d.a) * d.r * dp - d.s / 2, top: CY + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotWirrwarr: React.FC = () => (
  <Frame dark total={SS_WIRRWARR_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Chat'}, {t: 'ist'}], [{t: 'kein'}, {t: 'Plan.', color: SS.lilac}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
