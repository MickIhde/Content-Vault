import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_FERIEN_FRAMES = 300;
const T_SWEEP = 92; // Chat wird eingesaugt
const T_CARD = 118;
const T_BEST = 156;
const T_OUT = 220;
const CX = 540;
const CY = 1180;

// Chat-Chaos: [Name, Text, x, y, Drehung, Einschlag-Frame]
const MSGS: [string, string, number, number, number, number][] = [
  ['Tom', 'bin raus', 70, 690, -6, -20],
  ['Lena', 'raus bis wann??', 450, 800, 5, -12],
  ['Jonas', 'evtl. ab 29.', 110, 945, 3, -4],
  ['Mia', 'Skiurlaub 🎿', 540, 1070, -5, 10],
  ['Paul', '👍', 80, 1210, -3, 22],
  ['Sara', 'kommt drauf an', 380, 1320, 6, 34],
  ['Ben', 'frag Oma 🎄', 90, 1465, 4, 46],
  ['Emma', 'welcher Tag?', 470, 1575, -6, 56],
];

const Bubble: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const [n, t, x, y, r, s] = MSGS[i];
  const p = pop(f, s, 10, 180);
  const q = tween(f, T_SWEEP + i * 2, T_SWEEP + i * 2 + 16, 0, 1, (v) => v * v);
  if (q >= 1) return null;
  const w = 500;
  const dx = CX - (x + w / 2);
  const dy = CY - (y + 75);
  const a = q * 2.6;
  const k = 1 - q;
  const tx = dx - (dx * Math.cos(a) - dy * Math.sin(a)) * k;
  const ty = dy - (dx * Math.sin(a) + dy * Math.cos(a)) * k;
  const jit = f > 60 ? Math.sin(f * 1.3 + i * 2) * 4 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 150, borderRadius: '44px 44px 44px 10px', background: '#fff', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', padding: '20px 36px', boxSizing: 'border-box',
      opacity: Math.min(1, p * 2), transform: `translate(${tx + jit}px, ${ty}px) rotate(${r + q * 260}deg) scale(${(1.35 - 0.35 * p) * (1 - q * 0.85)})`}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 32, color: i % 2 ? '#6a4fc8' : '#e5534b'}}>{n}</div>
      <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 52, color: '#16151c', whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};

const DAYS: [string, string, number][] = [['Mo', '28.', 4], ['Di', '29.', 9], ['Mi', '30.', 6], ['Do', '31.', 2], ['Fr', '1.', 3], ['Sa', '2.', 7]];

const Board: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, T_CARD, 11, 140);
  if (f < T_CARD) return null;
  const best = f >= T_BEST;
  const b = pop(f, T_BEST, 8, 180);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 660, height: 1040, borderRadius: 56, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: Math.min(1, p * 2), transform: `scale(${0.3 + 0.7 * p})`}}>
      <div style={{position: 'absolute', top: 44, left: 50, fontFamily: SS.head, fontWeight: 700, fontSize: 60, color: '#16151c'}}>Wer ist frei?</div>
      <div style={{position: 'absolute', top: 126, left: 50, fontFamily: SS.body, fontWeight: 600, fontSize: 40, color: '#6b687a'}}>Gruppe mit 12 Mitgliedern</div>
      {DAYS.map(([d, date, n], i) => {
        const g = tween(f, T_CARD + 8 + i * 4, T_CARD + 26 + i * 4, 0, 1, easeInOut);
        const win = best && i === 1;
        const h = n * 56 * g;
        return (
          <div key={d} style={{position: 'absolute', left: 36 + i * 151, width: 118, top: 0, bottom: 0, opacity: best && !win ? 0.35 : 1}}>
            <div style={{position: 'absolute', bottom: 285 + h + 12, width: '100%', textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 58, color: win ? '#1b8a50' : '#16151c', opacity: g}}>{Math.round(n * g)}</div>
            <div style={{position: 'absolute', bottom: 285, width: '100%', height: h, borderRadius: 30, background: win ? GREEN : '#b9a6f5', boxShadow: win ? '0 0 60px rgba(62,200,120,0.8)' : 'none'}} />
            <div style={{position: 'absolute', bottom: 200, width: '100%', textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#16151c'}}>{d}</div>
            <div style={{position: 'absolute', bottom: 154, width: '100%', textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 36, color: '#6b687a'}}>{date}</div>
          </div>
        );
      })}
      {best ? (
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 34, height: 104, borderRadius: 52, background: '#e9f8f0', border: `3px solid ${GREEN}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#1b8a50', transform: `scale(${0.6 + 0.4 * b})`}}>Di, 29.12.: 9 von 12 frei</div>
      ) : null}
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const h0 = shake(f, 2, 14);
  const h1 = shake(f, T_CARD, 22);
  const h2 = shake(f, T_BEST, 14);
  const flash = f >= T_CARD ? Math.max(0, 1 - (f - T_CARD) / 9) : 0;
  const shock = tween(f, T_CARD, T_CARD + 24, 0, 1, easeInOut);
  const dp = tween(f, T_CARD, T_CARD + 28, 0, 1, (x) => 1 - Math.pow(1 - x, 3));
  const vortex = f >= T_SWEEP && f < T_CARD + 4;
  return (
    <AbsoluteFill style={{transform: `translate(${h0.x + h1.x + h2.x}px, ${h0.y + h1.y + h2.y}px) scale(${1 + tween(f, 0, T_OUT, 0, 0.025, easeInOut)})`}}>
      <div style={{position: 'absolute', top: 215, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {f < T_CARD ? (
          <>
            <div><Word t="Wer" s={-16} size={170} /><Word t="ist" s={-12} size={170} /></div>
            <div><Word t="noch" s={-8} size={170} /><Word t="da?" s={5} size={170} color={CORAL} /></div>
            <div style={{marginTop: 14, fontFamily: SS.body, fontWeight: 600, fontSize: 50, color: 'rgba(255,255,255,0.8)'}}>Training zwischen den Jahren</div>
          </>
        ) : f < T_BEST ? (
          <>
            <div><Word t="Jeder" s={T_CARD} size={120} /><Word t="trägt" s={T_CARD + 4} size={120} /><Word t="ein," s={T_CARD + 8} size={120} /></div>
            <div><Word t="wann" s={T_CARD + 14} size={120} /><Word t="er" s={T_CARD + 17} size={120} /><Word t="weg" s={T_CARD + 20} size={120} color={CORAL} /><Word t="ist." s={T_CARD + 23} size={120} /></div>
          </>
        ) : (
          <div style={{paddingTop: 70}}><Word t="Dienstag" s={T_BEST} size={122} /><Word t="passt." s={T_BEST + 8} size={122} color={GREEN} /></div>
        )}
      </div>
      <BrandMark />
      {vortex ? [0, 1, 2].map((i) => {
        const d = 260 + i * 180 + Math.sin(f * 0.5 + i) * 30;
        return <div key={i} style={{position: 'absolute', left: CX - d / 2, top: CY - d / 2, width: d, height: d, borderRadius: '50%', border: '6px solid transparent', borderTopColor: '#9b7bff', borderRightColor: 'rgba(155,123,255,0.4)', transform: `rotate(${f * (16 - i * 3)}deg)`, opacity: tween(f, T_SWEEP, T_SWEEP + 8, 0, 1, easeInOut)}} />;
      }) : null}
      {MSGS.map((_, i) => <Bubble key={i} i={i} />)}
      <Board />
      {f >= T_CARD && shock < 1 ? <div style={{position: 'absolute', left: CX - shock * 900, top: CY - shock * 900, width: shock * 1800, height: shock * 1800, borderRadius: '50%', border: `${14 * (1 - shock)}px solid rgba(155,123,255,${1 - shock})`}} /> : null}
      {f >= T_CARD && dp < 1 ? Array.from({length: 28}, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r = 420 + (i % 5) * 90;
        return <div key={i} style={{position: 'absolute', left: CX + Math.cos(a) * r * dp, top: CY + Math.sin(a) * r * dp, width: 14 + (i % 3) * 6, height: 14 + (i % 3) * 6, borderRadius: '50%', background: i % 2 ? '#9b7bff' : '#fff', opacity: 1 - dp}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(170,140,255,0.45)', opacity: flash, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 100, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotFerien: React.FC = () => (
  <Frame dark total={SS_FERIEN_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Frag die'}], [{t: 'App, nicht', color: '#b9a6f5'}], [{t: 'den Chat.', color: CORAL}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
