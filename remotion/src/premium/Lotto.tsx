import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_LOTTO_FRAMES = 300;
const T_STOP = 105;
const T_OUT = 210;
const ROLL = [7, 19, 4, 22, 9, 15, 3, 18, 6, 21, 13, 8];
const STEP = 300;

/** Zahlentrommel: rast, bremst und rastet bei T_STOP auf 11 ein */
const Drum: React.FC = () => {
  const f = useCurrentFrame();
  // Position in Ziffern; Ende liegt genau auf Index 36 (= 11)
  const pos = f < 70 ? f * 0.42 : f < T_STOP ? 29.4 + (36 - 29.4) * (1 - Math.pow(1 - (f - 70) / (T_STOP - 70), 2)) : 36;
  const speed = f < 70 ? 1 : Math.max(0, 1 - (f - 70) / (T_STOP - 70));
  const stopped = f >= T_STOP;
  const bump = stopped ? 1 + 0.22 * Math.max(0, 1 - (f - T_STOP) / 12) : 1;
  const i0 = Math.floor(pos);
  return (
    <div style={{position: 'absolute', left: 150, right: 150, top: 640, height: 520, borderRadius: 64, overflow: 'hidden', background: stopped ? '#e9f8f0' : '#f6f5fb',
      border: `6px solid ${stopped ? GREEN : SS.purple}`, boxShadow: stopped ? '0 0 120px rgba(62,200,120,0.55)' : '0 0 90px rgba(124,92,255,0.45)', transform: `scale(${bump})`}}>
      {[-1, 0, 1, 2].map((k) => {
        const i = i0 + k;
        const n = i === 36 ? 11 : ROLL[((i % ROLL.length) + ROLL.length) % ROLL.length];
        return (
          <div key={k} style={{position: 'absolute', left: 0, right: 0, top: 70 + (i - pos) * STEP, height: STEP, textAlign: 'center', fontFamily: SS.head, fontWeight: 700,
            fontSize: 290, lineHeight: `${STEP}px`, letterSpacing: -10, color: stopped ? '#147a45' : '#16151c', filter: `blur(${speed * 6}px)`, opacity: stopped && i !== 36 ? 0 : 1}}>{n}</div>
        );
      })}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 100, background: stopped ? '#e9f8f0' : '#f6f5fb', textAlign: 'center', lineHeight: '110px', fontFamily: SS.body, fontWeight: 700, fontSize: 50, color: '#55525f'}}>Heute im Training:</div>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 100, background: stopped ? '#e9f8f0' : '#f6f5fb', textAlign: 'center', lineHeight: '86px', fontFamily: SS.head, fontWeight: 700, fontSize: 54, color: stopped ? '#147a45' : '#8b879a'}}>{stopped ? 'haben zugesagt' : '??? Leute'}</div>
    </div>
  );
};

const CHIPS = [
  {t: '„Vielleicht.“', s: 8, x: 110, y: 1240, r: -5},
  {t: '„Sag noch Bescheid.“', s: 26, x: 360, y: 1370, r: 4},
  {t: '„Komm später?“', s: 46, x: 140, y: 1500, r: -3},
  {t: '👍', s: 64, x: 760, y: 1230, r: 9},
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const done = f >= T_STOP;
  const hit = shake(f, T_STOP, 26);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = done ? Math.max(0, 1 - (f - T_STOP) / 9) : 0;
  const shock = done ? tween(f, T_STOP, T_STOP + 26, 0, 1, easeInOut) : 0;
  const dp = done ? tween(f, T_STOP, T_STOP + 26, 0, 1, (x) => 1 - Math.pow(1 - x, 3)) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.05})`}}>
      <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', lineHeight: 1.08}}>
        {!done ? (
          <>
            <div><Word t="Dein" s={-16} size={136} /><Word t="Trainer" s={-12} size={136} /></div>
            <div><Word t="spielt" s={-8} size={136} /><Word t="Lotto." s={-4} size={136} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Oder" s={T_STOP + 2} size={136} /><Word t="du" s={T_STOP + 7} size={136} /></div>
            <div><Word t="schaust" s={T_STOP + 12} size={136} /><Word t="nach." s={T_STOP + 17} size={136} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <Drum />
      {!done && CHIPS.map((c) => {
        const p = pop(f, c.s - 8, 10, 170);
        return <div key={c.t} style={{position: 'absolute', left: c.x, top: c.y, padding: '22px 40px', borderRadius: 50, background: '#fff', color: '#16151c', fontFamily: SS.body, fontWeight: 600, fontSize: 52,
          opacity: Math.min(1, p * 2), transform: `rotate(${c.r + Math.sin(f * 0.12 + c.s) * 2}deg) scale(${0.6 + 0.4 * p})`, boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}>{c.t}</div>;
      })}
      {/* 16 Leute: 11 zugesagt, 2 abgesagt, 3 offen */}
      {done && Array.from({length: 16}, (_, i) => {
        const p = pop(f, T_STOP + 14 + i * 3, 9, 190);
        const st = i < 11 ? 0 : i < 13 ? 1 : 2;
        const bg = [GREEN, CORAL, 'transparent'][st];
        return <div key={i} style={{position: 'absolute', left: 120 + (i % 8) * 108, top: 1225 + Math.floor(i / 8) * 112, width: 84, height: 84, borderRadius: '50%', background: bg,
          border: st === 2 ? `6px dashed ${SS.lilac}` : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 50, color: st === 2 ? SS.lilac : '#0b0a10',
          transform: `scale(${p})`}}>{['✓', '✕', '?'][st]}</div>;
      })}
      {done && [
        {t: '11 kommen', c: GREEN, s: 40}, {t: '2 nicht', c: CORAL, s: 52}, {t: '3 offen', c: SS.lilac, s: 64},
      ].map((l, i) => {
        const p = pop(f, T_STOP + l.s);
        return <div key={l.t} style={{position: 'absolute', left: [70, 450, 730][i], width: [360, 260, 280][i], top: 1490, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: l.c, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)`}}>{l.t}</div>;
      })}
      {done && (() => { const p = pop(f, T_STOP + 74); return (
        <div style={{position: 'absolute', top: 1610, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 50, color: 'rgba(255,255,255,0.8)', opacity: Math.min(1, p * 2)}}>Live. Ohne im Chat nachzufragen.</div>
      ); })()}
      {done && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 900, top: 900 - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${12 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {done && dp < 1 ? Array.from({length: 26}, (_, i) => {
        const a = (i / 26) * Math.PI * 2;
        const r = 420 + (i % 4) * 80;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r * dp, top: 900 + Math.sin(a) * r * dp, width: 12 + (i % 3) * 7, height: 12 + (i % 3) * 7, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotLottoPremium: React.FC = () => (
  <Frame dark total={SS_LOTTO_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Nie'}, {t: 'mehr'}], [{t: 'raten.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
