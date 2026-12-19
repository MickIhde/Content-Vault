import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_GAST_FRAMES = 300;
const T_ZOOM = 55; // Kamera fährt auf den winzigen Punkt
const T_LAND = 125; // Punkt ist groß: Gast Jonas
const T_OUT = 220;

const CARD = {left: 90, top: 700, w: 900, h: 640};
const NAMES = ['M', 'T', 'S', 'L', 'A', 'K', 'P', 'N', 'F', 'D', 'R', 'E'];
const pos = (i: number) => ({x: CARD.left + 150 + (i % 4) * 200, y: CARD.top + 150 + Math.floor(i / 4) * 170});
const GUEST = 6; // winziger Punkt zwischen den Mitgliedern
const G = pos(GUEST);

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const e = tween(f, T_ZOOM, T_LAND, 0, 1, easeInOut);
  const s = 1 + 8.6 * e;
  const tx = (540 - G.x) * e;
  const ty = (930 - G.y) * e;
  const landed = f >= T_LAND;
  const hit = shake(f, T_LAND, 24);
  const ring = tween(f, T_LAND, T_LAND + 24, 0, 1, easeInOut);
  const flash = landed ? Math.max(0, 1 - (f - T_LAND) / 9) : 0;
  const lbl = pop(f, T_LAND + 14, 11, 150);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const others = Math.max(0, 1 - e * 1.6);
  const blink = f < T_ZOOM ? 0.5 + 0.5 * Math.sin(f * 0.35) : 1;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.02})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.08, whiteSpace: 'nowrap'}}>
        {f < T_ZOOM + 24 ? (
          <>
            <div><Word t="Dieser" s={-16} size={150} /><Word t="Punkt." s={-10} size={150} color={CORAL} /></div>
            <div style={{marginTop: 14}}><Word t="Kein" s={-14} size={108} /><Word t="Mitglied." s={-8} size={108} /></div>
          </>
        ) : landed ? (
          <>
            <div><Word t="Jonas." s={T_LAND + 2} size={180} color={GREEN} /></div>
            <div style={{marginTop: 14}}><Word t="Gast." s={T_LAND + 10} size={150} /><Word t="Platz" s={T_LAND + 18} size={108} /><Word t="sicher." s={T_LAND + 24} size={108} color={GREEN} /></div>
          </>
        ) : null}
      </div>
      <BrandMark />
      <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${G.x}px ${G.y}px`}}>
        <div style={{position: 'absolute', left: CARD.left, top: CARD.top, width: CARD.w, height: CARD.h, borderRadius: 52, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: pop(f, 4, 12, 130) * Math.max(0, 1 - e * 1.3)}}>
          <div style={{position: 'absolute', left: 54, top: 36, fontFamily: SS.body, fontWeight: 700, fontSize: 34, color: '#6a4fc8', letterSpacing: 4, opacity: others}}>TRAINING · DO 18:00</div>
        </div>
        {NAMES.map((n, i) => {
          if (i === GUEST) return null;
          const p = pop(f, 6 + i * 2, 12, 160);
          const {x, y} = pos(i);
          return <div key={i} style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: 55, background: GREEN, color: '#0b0a10', fontFamily: SS.head, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 2) * others, transform: `scale(${0.5 + 0.5 * p})`}}>{n}</div>;
        })}
        <div style={{position: 'absolute', left: G.x - 22, top: G.y - 22, width: 44, height: 44, borderRadius: 22, boxSizing: 'border-box', background: landed ? GREEN : '#d9d6e6', border: landed ? 'none' : '3px dashed #8d89a0', opacity: pop(f, 14, 12, 140), boxShadow: !landed ? `0 0 ${10 + blink * 24}px rgba(255,138,128,${0.4 + blink * 0.5})` : `0 0 30px ${GREEN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 24, color: '#0b0a10'}}>{landed ? 'J' : ''}</div>
      </AbsoluteFill>
      {landed && ring < 1 ? <div style={{position: 'absolute', left: 540 - 200 - ring * 600, top: 930 - 200 - ring * 600, width: 400 + ring * 1200, height: 400 + ring * 1200, borderRadius: '50%', border: `${16 * (1 - ring)}px solid ${GREEN}`, opacity: 1 - ring}} /> : null}
      {landed ? Array.from({length: 14}).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = 230 + ring * 380;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r - 11, top: 930 + Math.sin(a) * r - 11, width: 22, height: 22, borderRadius: 11, background: i % 2 ? GREEN : '#c9bcff', opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      {landed ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', opacity: Math.min(1, lbl * 2), transform: `translateY(${(1 - lbl) * 30}px)`}}>
          <div style={{display: 'inline-block', padding: '28px 56px', borderRadius: 70, background: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 58, color: '#16151c', boxShadow: '0 30px 80px rgba(0,0,0,0.55)'}}>Probetraining <span style={{color: '#1f9d55'}}>zugesagt ✓</span></div>
          <div style={{marginTop: 34, fontFamily: SS.head, fontWeight: 700, fontSize: 64, color: '#fff'}}>Kein Konto. <span style={{color: GREEN}}>Keine App.</span></div>
        </div>
      ) : null}
      <AbsoluteFill style={{background: 'rgba(62,200,120,0.4)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotGast: React.FC = () => (
  <Frame dark total={SS_GAST_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Link auf.'}], [{t: 'Name rein.'}], [{t: 'Zugesagt.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
