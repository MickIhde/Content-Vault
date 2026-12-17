import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_GELESEN_FRAMES = 300;
const T_SPLIT = 100; // Bildschirm teilt sich: oben Chat, unten Safeslot
const T_TAP = 158; // „Gelesen bestätigen“
const T_OUT = 220;

const NOISE = [
  {t: '😂😂😂', right: false},
  {t: 'Wer hat meine Jacke?', right: true},
  {t: '👍', right: false},
  {t: 'Alles Gute, Tom! 🎂', right: true},
  {t: 'Foto vom Turnier 📸', right: false},
  {t: '🔥🔥', right: true},
  {t: 'Parkt noch wer quer?', right: false},
];

const Bubble: React.FC<{t: string; right: boolean; big?: boolean}> = ({t, right, big}) => (
  <div style={{display: 'flex', justifyContent: right ? 'flex-end' : 'flex-start', marginBottom: 22}}>
    <div style={{maxWidth: 800, padding: big ? '30px 38px' : '22px 34px', borderRadius: 40, background: big ? '#fff' : '#2b2937', color: big ? '#16151c' : '#fff',
      fontFamily: SS.body, fontWeight: big ? 700 : 500, fontSize: big ? 56 : 50, lineHeight: 1.25, boxShadow: '0 18px 46px rgba(0,0,0,0.45)'}}>{t}</div>
  </div>
);

const Chat: React.FC = () => {
  const f = useCurrentFrame();
  // Die wichtige Nachricht wandert nach oben weg, der Rest drängt nach
  const scroll = tween(f, 14, T_SPLIT - 6, 0, 1, easeInOut);
  const split = pop(f, T_SPLIT, 16, 110);
  const y = 690 - scroll * 600 + split * 500;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y}}>
      <Bubble t="Ab Januar neue Trainingszeit!" right={false} big />
      {NOISE.map((m, i) => {
        const p = pop(f, 12 + i * 12, 11, 170);
        return (
          <div key={i} style={{opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 120}px) scale(${0.8 + 0.2 * p})`}}>
            <Bubble t={m.t} right={m.right} />
          </div>
        );
      })}
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const split = pop(f, T_SPLIT, 16, 110);
  const hit = shake(f, T_SPLIT, 24);
  const hit2 = shake(f, T_TAP, 16);
  const on = f >= T_SPLIT;
  const tapped = f >= T_TAP;
  const n = Math.round(tween(f, T_TAP + 4, T_TAP + 54, 0, 1, easeInOut) * 9) + (tapped ? 1 : 0);
  const ring = tween(f, T_TAP, T_TAP + 22, 0, 1, easeInOut);
  const finger = tween(f, T_SPLIT + 24, T_TAP - 3, 0, 1, easeInOut);
  const flash = on ? Math.max(0, 1 - (f - T_SPLIT) / 9) : 0;
  const stamp = pop(f, T_SPLIT + 12, 10, 190);
  const lineY = 1940 - split * 1000;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit2.x}px, ${hit.y + hit2.y}px)`}}>
      {/* Vorher: Chat */}
      <AbsoluteFill style={{clipPath: `inset(${on ? 540 + 30 * split : 540}px 0 ${1920 - lineY}px 0)`, filter: on ? `grayscale(${split}) brightness(${1 - 0.3 * split})` : 'none'}}>
        <Chat />
      </AbsoluteFill>
      {on ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 805, display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: '18px 44px', borderRadius: 30, border: `9px solid ${CORAL}`, background: 'rgba(25,12,18,0.94)', color: CORAL, fontFamily: SS.head, fontWeight: 700,
            fontSize: 70, whiteSpace: 'nowrap', opacity: Math.min(1, stamp * 2), transform: `rotate(-5deg) scale(${2 - stamp})`}}>Gelesen? 🤷</div>
        </div>
      ) : null}

      <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', lineHeight: 1.05, whiteSpace: 'nowrap'}}>
        {!on ? (
          <>
            <div><Word t="„Stand" s={-16} size={168} /><Word t="doch" s={-11} size={168} /></div>
            <div style={{marginTop: 8}}><Word t="im" s={-14} size={168} /><Word t="Chat.“" s={-9} size={168} color={CORAL} /></div>
          </>
        ) : !tapped ? (
          <>
            <div><Word t="Gehofft" s={T_SPLIT + 4} size={150} color={CORAL} /></div>
            <div style={{marginTop: 8}}><Word t="oder" s={T_SPLIT + 12} size={130} /><Word t="gewusst?" s={T_SPLIT + 18} size={130} color={GREEN} /></div>
          </>
        ) : (
          <>
            <div><Word t="Jetzt" s={T_TAP + 2} size={150} /><Word t="weißt" s={T_TAP + 8} size={150} /></div>
            <div style={{marginTop: 8}}><Word t="du’s." s={T_TAP + 14} size={160} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />

      {/* Nachher: Safeslot */}
      {on ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: lineY, height: 10, background: SS.purple, boxShadow: `0 0 60px 12px rgba(124,92,255,0.8)`}} />
          <div style={{position: 'absolute', left: 60, right: 60, top: lineY + 60, borderRadius: 52, background: '#fff', padding: '42px 50px 48px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
            <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 38, color: '#6a4fc8', letterSpacing: 3}}>ANKÜNDIGUNG · WICHTIG</div>
            <div style={{marginTop: 14, fontFamily: SS.head, fontWeight: 700, fontSize: 60, color: '#16151c', letterSpacing: -1}}>Neue Trainingszeit</div>
            <div style={{position: 'relative', marginTop: 36, height: 140, borderRadius: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tapped ? GREEN : SS.purple,
              color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 58, transform: `scale(${f >= T_TAP - 4 && f < T_TAP + 4 ? 0.94 : 1})`}}>
              {tapped ? '✓ Bestätigt' : 'Gelesen bestätigen'}
              {tapped && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 80, borderRadius: 160, border: `${14 * (1 - ring)}px solid ${GREEN}`, opacity: 1 - ring}} /> : null}
            </div>
            <div style={{marginTop: 40, height: 30, borderRadius: 15, background: '#e8e6f2', overflow: 'hidden'}}>
              <div style={{width: `${(n / 12) * 100}%`, height: '100%', background: GREEN, borderRadius: 15}} />
            </div>
            <div style={{marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 20, fontFamily: SS.head, fontWeight: 700, color: '#16151c'}}>
              <span style={{fontSize: 110, color: n ? '#1f9d5b' : '#16151c', fontVariantNumeric: 'tabular-nums'}}>{n}</span>
              <span style={{fontSize: 52}}>von 12 bestätigt</span>
            </div>
          </div>
        </>
      ) : null}
      {f > T_SPLIT + 24 && f < T_TAP + 8 ? (
        <div style={{position: 'absolute', left: 930 - 190 * finger, top: 1800 - 500 * finger, width: 104, height: 104, borderRadius: 52, background: 'rgba(124,92,255,0.75)', border: '8px solid #fff', boxShadow: '0 0 60px rgba(124,92,255,0.9)'}} />
      ) : null}
      <AbsoluteFill style={{background: 'rgba(150,120,255,0.5)', opacity: flash, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 70, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotGelesenPremium: React.FC = () => (
  <Frame dark total={SS_GELESEN_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Nicht'}, {t: 'hoffen.'}], [{t: 'Wissen.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
