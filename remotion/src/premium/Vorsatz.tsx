import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_VORSATZ_FRAMES = 300;
const T = 100; // Wendepunkt: Trennlinie fährt hoch, Vorher/Nachher steht im Split
const T_OUT = 225;
const DIV = 1020; // Endposition der Trennlinie

const CHAT: {t: string; right: boolean; s: number; rot: number}[] = [
  {t: 'Wer kommt Samstag?', right: false, s: 6, rot: -1.5},
  {t: 'Vielleicht.', right: true, s: 20, rot: 2},
  {t: 'Zählt das als ja?', right: false, s: 36, rot: -2},
  {t: 'Bin raus. Oder doch?', right: true, s: 54, rot: 1.5},
];
const INI = ['T', 'L', 'J', 'M', 'B', 'N', 'P', 'S', 'O', 'E', 'F', 'K'];
const COLS = ['#7c5cff', '#ff8a80', '#3ec878', '#ffb454', '#5aa8ff', '#ff5eaa'];
const OPEN = [3, 7, 10]; // Plätze ohne Zusage

const Chip: React.FC<{t: string; color: string; top: number; at: number}> = ({t, color, top, at}) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 12, 160);
  return (
    <div style={{position: 'absolute', left: 90, top, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * -60}px)`}}>
      <span style={{padding: '10px 30px', borderRadius: 40, background: color, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 40, letterSpacing: 1}}>{t}</span>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const hit = shake(f, T + 2, 18);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const div = f < T ? 1960 : 1960 - tween(f, T, T + 26, 0, 1, easeInOut) * (1960 - DIV);
  const k = tween(f, T, T + 26, 0, 1, easeInOut); // 0 = Chat groß, 1 = Chat klein im Split
  const chatScale = 1.3 - 0.3 * k;
  const chatY = 150 * (1 - k);
  const dim = 1 - 0.5 * tween(f, T + 14, T + 40, 0, 1, easeInOut);
  const nMsg = Math.round(tween(f, 10, 90, 0, 23, easeInOut));
  const msgFade = 1 - tween(f, T, T + 12, 0, 1, easeInOut);
  const after = f >= T + 8;
  const ring = tween(f, T, T + 34, 0, 1, easeInOut);
  const flash = f >= T + 3 ? Math.max(0, 1 - (f - T - 3) / 8) : 0;
  const count = Math.round(tween(f, T + 34, T + 34 + 50, 0, 9, easeInOut));
  const doneGlow = f >= T + 90 ? 0.5 + 0.5 * Math.sin((f - T - 90) * 0.22) : 0;
  const card = pop(f, T + 22, 11, 130);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.035})`}}>
      {/* Hook */}
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04}}>
        <div><Word t="Neues" s={-14} size={140} /><Word t="Jahr." s={-9} size={140} /></div>
        {!after ? (
          <div><Word t="Wer" s={-12} size={150} color={CORAL} /><Word t="kommt?" s={-8} size={150} color={CORAL} /></div>
        ) : (
          <div><Word t="Steht" s={T + 8} size={150} color={GREEN} /><Word t="da." s={T + 13} size={150} color={GREEN} /></div>
        )}
      </div>
      <BrandMark />

      {/* Vorher: Chat */}
      <AbsoluteFill style={{clipPath: `inset(0px 0px ${Math.max(0, 1920 - div)}px 0px)`}}>
        <Chip t="VORHER · CHAT" color="#c2554d" top={520} at={4} />
        <div style={{position: 'absolute', left: 0, top: 590, width: 1080, height: 420, transformOrigin: '50% 0', transform: `translateY(${chatY}px) scale(${chatScale})`, opacity: dim}}>
          {CHAT.map((b, i) => {
            const p = pop(f, b.s, 10, 170);
            return (
              <div key={i} style={{position: 'absolute', top: i * 108, ...(b.right ? {right: 190} : {left: 190}), padding: '16px 38px', borderRadius: 46, boxSizing: 'border-box',
                background: b.right ? 'linear-gradient(135deg, #6a4fc8, #8a6bff)' : '#2b2937', border: b.right ? 'none' : '2px solid rgba(255,255,255,0.14)',
                color: '#fff', fontFamily: SS.body, fontWeight: 600, fontSize: 52, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
                opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p}) rotate(${b.rot}deg)`}}>{b.t}</div>
            );
          })}
        </div>
        {/* Zähler vor dem Wendepunkt */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', opacity: msgFade}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 26}}>
            <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 200, letterSpacing: -8, color: CORAL}}>{nMsg}</span>
            <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 72, color: '#fff'}}>Nachrichten</span>
          </div>
          <div style={{marginTop: 6, fontFamily: SS.body, fontWeight: 600, fontSize: 56, color: 'rgba(255,255,255,0.8)'}}>Zusagen? Keine Ahnung.</div>
        </div>
      </AbsoluteFill>

      {/* Nachher: App */}
      <AbsoluteFill style={{clipPath: `inset(${Math.min(1920, div)}px 0px 0px 0px)`}}>
        <Chip t="NACHHER · SAFESLOT" color="#2a9a5c" top={1040} at={T + 24} />
        <div style={{position: 'absolute', left: 90, right: 90, top: 1110, height: 570, borderRadius: 52, background: '#fff', boxSizing: 'border-box', padding: '34px 48px',
          boxShadow: `0 50px 110px rgba(0,0,0,0.6), 0 0 ${50 + doneGlow * 60}px rgba(62,200,120,${0.18 + doneGlow * 0.3})`, opacity: Math.min(1, card * 2), transform: `translateY(${(1 - card) * 80}px) scale(${0.94 + 0.06 * card})`}}>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#1b1a24', letterSpacing: -1}}>Samstag 17:00 · Training</div>
          <div style={{marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 22}}>
            <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 140, letterSpacing: -6, color: count === 9 ? '#2a9a5c' : '#1b1a24'}}>{count}</span>
            <span style={{fontFamily: SS.body, fontWeight: 700, fontSize: 54, color: '#4b4960'}}>von 12 sagen zu</span>
          </div>
          <div style={{marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 24, width: 830}}>
            {INI.map((n, i) => {
              const isOpen = OPEN.includes(i);
              const yesIdx = i - OPEN.filter((o) => o < i).length; // laufende Nummer unter den Zusagen
              const s = T + 34 + (isOpen ? 20 : Math.round((yesIdx / 9) * 46));
              const p = pop(f, s, 9, 200);
              const on = f >= s;
              return (
                <div key={n} style={{width: 100, height: 100, borderRadius: 50, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: SS.head, fontWeight: 700, fontSize: 50, color: on ? '#fff' : '#b9b6c9',
                  background: !on ? '#ebe9f4' : isOpen ? CORAL : COLS[i % COLS.length], boxShadow: on ? `0 0 0 6px ${isOpen ? '#ffd0cc' : GREEN}` : 'none',
                  transform: `scale(${on ? 0.7 + 0.3 * p : 1})`}}>{n}</div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      {/* Trennlinie */}
      {div < 1920 ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: div - 4, height: 8, background: `linear-gradient(90deg, transparent, ${SS.lilac}, #fff, ${SS.lilac}, transparent)`, boxShadow: `0 0 50px ${SS.purple}`}} />
        </>
      ) : null}
      {/* Ring + Partikel am Wendepunkt */}
      {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: 540 - ring * 900, top: DIV - ring * 900, width: ring * 1800, height: ring * 1800, borderRadius: '50%', border: `${12 * (1 - ring)}px solid rgba(201,188,255,${0.9 * (1 - ring)})`}} /> : null}
      {Array.from({length: 14}).map((_, i) => {
        const p = tween(f, T + 18, T + 52, 0, 1);
        if (p <= 0 || p >= 1) return null;
        const x = 120 + i * 65;
        return <div key={i} style={{position: 'absolute', left: x + Math.sin(i * 2.3) * 40, top: DIV - p * (160 + (i % 4) * 70), width: 18, height: 18, borderRadius: 9,
          background: i % 3 === 0 ? SS.lilac : GREEN, opacity: 1 - p}} />;
      })}
      <AbsoluteFill style={{background: 'rgba(201,188,255,0.5)', opacity: flash * 0.5, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotVorsatz: React.FC = () => (
  <Frame dark total={SS_VORSATZ_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Ein'}, {t: 'Blick.'}], [{t: 'Alle'}, {t: 'klar.', color: SS.lilac}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
