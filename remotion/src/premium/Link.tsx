import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_LINK_FRAMES = 300;
const T_TAP = 100; // ein einziger Tap auf „Einladungslink teilen“
const T_OUT = 225;

const NAMES = ['T', 'L', 'J', 'M', 'B', 'N', 'P', 'S', 'O', 'E', 'Lu', 'F'];
const COLS = ['#7c5cff', '#ff8a80', '#3ec878', '#ffb454', '#5aa8ff', '#ff5eaa'];
const D = 190;
const GAP = 38;
const GX = (1080 - (4 * D + 3 * GAP)) / 2;
const GY = 640;
const pos = (i: number) => ({x: GX + (i % 4) * (D + GAP), y: GY + Math.floor(i / 4) * (D + GAP)});

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const after = f >= T_TAP + 6;
  const hit = shake(f, T_TAP + 3, 16);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  // Finger
  const fp = tween(f, 62, T_TAP - 2, 0, 1, easeInOut);
  const press = f >= T_TAP - 2 && f < T_TAP + 12 ? 1 - Math.abs(f - (T_TAP + 3)) / 9 : 0;
  const fx = 880 - fp * 330;
  const fy = 1760 - fp * 215 + press * 14;
  const fingerOpacity = f < 62 ? 0 : f > T_TAP + 22 ? Math.max(0, 1 - (f - T_TAP - 22) / 8) : 1;
  const btn = pop(f, 40, 12, 140);
  const ringT = f >= T_TAP ? tween(f, T_TAP, T_TAP + 34, 0, 1, easeInOut) : 0;
  const n = Math.round(tween(f, T_TAP + 10, T_TAP + 10 + 55, 0, 1, easeInOut) * 12);
  const done = f >= T_TAP + 70;
  const pulse = done ? 0.5 + 0.5 * Math.sin((f - T_TAP - 70) * 0.25) : 0;
  const flash = f >= T_TAP + 3 ? Math.max(0, 1 - (f - T_TAP - 3) / 8) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.04})`}}>
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04}}>
        {!after ? (
          <>
            <div><Word t="12" s={-14} size={170} /><Word t="Leute." s={-10} size={170} /></div>
            <div><Word t="Einzeln" s={-4} size={130} color={CORAL} /></div>
            <div><Word t="einladen?" s={6} size={130} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Ein" s={T_TAP + 8} size={170} /><Word t="Link." s={T_TAP + 12} size={170} color={SS.lilac} /></div>
            <div><Word t="Alle" s={T_TAP + 22} size={150} /><Word t="drin." s={T_TAP + 27} size={150} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Kreise */}
      {NAMES.map((nm, i) => {
        const {x, y} = pos(i);
        const s = T_TAP + 10 + i * 5;
        const p = pop(f, s, 8, 190);
        const filled = f >= s;
        const e = pop(f, 6 + i * 3, 12, 140);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: D, height: D, borderRadius: '50%', boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            ...(filled
              ? {background: COLS[i % COLS.length], boxShadow: `0 0 0 8px ${GREEN}, 0 24px 60px rgba(0,0,0,0.5)`, transform: `scale(${0.4 + 0.6 * p})`, opacity: Math.min(1, p * 2.5)}
              : {border: '5px dashed rgba(255,255,255,0.28)', transform: `scale(${0.6 + 0.4 * e})`, opacity: Math.min(1, e * 2)})}}>
            {filled ? <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 88, color: '#fff'}}>{nm}</span> : <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 80, color: 'rgba(255,255,255,0.3)'}}>?</span>}
          </div>
        );
      })}
      {/* Zähler */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1312, textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, opacity: f >= T_TAP + 8 ? 1 : 0}}>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 150, letterSpacing: -6, color: n === 12 ? GREEN : '#fff'}}>{n}</div>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 60, color: '#fff'}}>von 12 dabei</div>
      </div>
      {/* Button */}
      <div style={{position: 'absolute', left: 120, right: 120, top: 1530, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: after ? `linear-gradient(135deg, #2fae66, ${GREEN})` : `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 56,
        boxShadow: `0 24px 70px -10px rgba(124,92,255,0.6), 0 0 ${30 + pulse * 50}px rgba(62,200,120,${after ? 0.45 : 0})`,
        opacity: Math.min(1, btn * 2), transform: `scale(${(0.7 + 0.3 * btn) * (1 - press * 0.06)})`}}>
        {after ? '✓ Link geteilt' : 'Einladungslink teilen'}
      </div>
      {/* Ring */}
      {ringT > 0 && ringT < 1 ? <div style={{position: 'absolute', left: 550 - ringT * 900, top: 1605 - ringT * 900, width: ringT * 1800, height: ringT * 1800, borderRadius: '50%', border: `${12 * (1 - ringT)}px solid rgba(201,188,255,${0.9 * (1 - ringT)})`}} /> : null}
      {/* Finger */}
      <div style={{position: 'absolute', left: fx - 55, top: fy - 55, width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', boxShadow: '0 0 0 14px rgba(255,255,255,0.25), 0 20px 50px rgba(0,0,0,0.5)',
        opacity: fingerOpacity, transform: `scale(${1 - press * 0.2})`}} />
      <AbsoluteFill style={{background: 'rgba(201,188,255,0.5)', opacity: flash * 0.5, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotLink: React.FC = () => (
  <Frame dark total={SS_LINK_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Ein'}, {t: 'Tap.'}], [{t: 'Alle'}, {t: 'drin.', color: SS.lilac}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
