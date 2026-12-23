import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_FREIGABE_FRAMES = 300;
const T_TAP = 120; // Daumen trifft "Freigeben"
const T_OUT = 220;
const CX = 540;
const CY = 880;
const R = 270;
const CIRC = 2 * Math.PI * R;
const GOAL = 10;
const HOURS = 3;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const Dial: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, -2, 12, 120);
  const k = tween(f, T_TAP, T_TAP + 34, 0, 1, easeOut);
  const done = f >= T_TAP;
  const shown = Math.round(k * HOURS);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.22);
  const arc = (HOURS / GOAL) * CIRC;
  const spin = f * 0.35;
  return (
    <div style={{position: 'absolute', left: CX - 360, top: CY - 360, width: 720, height: 720, opacity: Math.min(1, p * 2), transform: `scale(${0.8 + 0.2 * p})`}}>
      <svg width={720} height={720} viewBox="0 0 720 720" style={{overflow: 'visible'}}>
        <g transform={`rotate(${spin} 360 360)`}>
          <circle cx={360} cy={360} r={R + 62} fill="none" stroke="rgba(201,188,255,0.28)" strokeWidth={3} strokeDasharray="4 22" />
        </g>
        {Array.from({length: GOAL}, (_, i) => {
          const a = (i / GOAL) * Math.PI * 2 - Math.PI / 2;
          const on = i < Math.round(k * HOURS);
          return <line key={i} x1={360 + Math.cos(a) * (R + 30)} y1={360 + Math.sin(a) * (R + 30)} x2={360 + Math.cos(a) * (R + 46)} y2={360 + Math.sin(a) * (R + 46)} stroke={on ? GREEN : 'rgba(255,255,255,0.4)'} strokeWidth={6} strokeLinecap="round" />;
        })}
        <circle cx={360} cy={360} r={R} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" strokeWidth={46} />
        {/* wartend: gestrichelt, korallenfarben */}
        {!done ? Array.from({length: 6}, (_, i) => (
          <circle key={i} cx={360} cy={360} r={R} fill="none" stroke={CORAL} strokeWidth={46} strokeOpacity={0.55 + 0.4 * pulse}
            strokeDasharray={`${arc / 8} ${CIRC}`} strokeDashoffset={-(i * arc) / 6}
            style={{transform: 'rotate(-90deg)', transformOrigin: '360px 360px'}} />
        )) : null}
        {/* freigegeben: grün gefüllt */}
        <circle cx={360} cy={360} r={R} fill="none" stroke={GREEN} strokeWidth={46} strokeLinecap="round" strokeDasharray={`${arc * k} ${CIRC}`}
          style={{transform: 'rotate(-90deg)', transformOrigin: '360px 360px', filter: done ? 'drop-shadow(0 0 22px rgba(62,200,120,0.8))' : 'none'}} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 250, lineHeight: 1, letterSpacing: -8, color: done ? GREEN : '#fff', transform: `scale(${done ? 1 + 0.12 * Math.max(0, 1 - (f - T_TAP) / 10) : 1})`}}>{shown}</div>
        <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 56, color: 'rgba(255,255,255,0.8)', marginTop: 2}}>von {GOAL} Stunden</div>
      </div>
    </div>
  );
};

const EntryCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = pop(f, 8, 12, 130);
  const done = f >= T_TAP;
  const press = f >= T_TAP - 8 && f < T_TAP ? 0.94 : 1;
  const btnPulse = !done && f > 40 ? 0.5 + 0.5 * Math.sin(f * 0.25) : 0;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1290, height: 300, borderRadius: 56, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box', padding: '36px 44px',
      opacity: Math.min(1, a * 2), transform: `translateY(${(1 - a) * 200}px) rotate(${(1 - a) * 3}deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: 110, height: 110, borderRadius: 55, background: SS.purple, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>T</div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>Platzpflege · 3 Std</div>
          <div style={{fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: '#6b687a', whiteSpace: 'nowrap'}}>von Tom · Samstag</div>
        </div>
      </div>
      <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{flex: 1, padding: '18px 26px', borderRadius: 26, fontFamily: SS.body, fontWeight: 700, fontSize: 40, whiteSpace: 'nowrap',
          background: done ? '#e9f8f0' : '#fff0ee', color: done ? '#1b8a50' : '#c4382f'}}>{done ? '✓ Freigegeben' : 'Wartet auf Freigabe'}</div>
        <div style={{width: 300, height: 92, borderRadius: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 44, color: '#fff', flexShrink: 0,
          background: done ? GREEN : `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, transform: `scale(${press * (1 + btnPulse * 0.04)})`,
          boxShadow: done ? '0 0 40px rgba(62,200,120,0.5)' : `0 10px ${30 + btnPulse * 30}px rgba(124,92,255,${0.4 + btnPulse * 0.3})`}}>{done ? 'Erledigt' : 'Freigeben'}</div>
      </div>
    </div>
  );
};

const Finger: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 60 || f > T_TAP + 28) return null;
  const mv = tween(f, 64, T_TAP - 10, 0, 1, easeInOut);
  const x = 960 + (822 - 960) * mv;
  const y = 1780 + (1500 - 1780) * mv;
  const press = tween(f, T_TAP - 8, T_TAP, 0, 1, easeInOut);
  const out = tween(f, T_TAP + 8, T_TAP + 26, 1, 0);
  const a = Math.min(1, tween(f, 60, 72, 0, 1)) * out;
  return (
    <div style={{position: 'absolute', left: x - 56, top: y - 56, width: 112, height: 112, borderRadius: '50%', opacity: a, transform: `scale(${1 - 0.22 * press})`,
      background: 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0.55))', border: '4px solid rgba(255,255,255,0.9)', boxShadow: '0 18px 50px rgba(0,0,0,0.5)'}} />
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= T_TAP;
  const hit = shake(f, T_TAP, 22);
  const hit0 = shake(f, 6, 10);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = phase2 ? Math.max(0, 1 - (f - T_TAP) / 9) : 0;
  const shock = phase2 ? tween(f, T_TAP, T_TAP + 28, 0, 1, easeInOut) : 0;
  const dp = phase2 ? tween(f, T_TAP, T_TAP + 30, 0, 1, easeOut) : 0;
  const dots = Array.from({length: 26}, (_, i) => ({a: (i / 26) * Math.PI * 2 + (i % 3) * 0.2, r: 330 + (i % 5) * 70, s: 12 + (i % 4) * 5}));
  const note = pop(f, T_TAP + 52, 12, 140);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit0.x}px, ${hit.y + hit0.y}px) scale(${1 + drift * 0.035}) rotate(${(drift - 0.5) * 0.8}deg)`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {!phase2 ? (
          <>
            <div><Word t="3" s={-16} size={150} color={CORAL} /><Word t="Stunden" s={-12} size={150} /></div>
            <div><Word t="Platz" s={-8} size={112} /><Word t="gekehrt." s={-4} size={112} /></div>
          </>
        ) : (
          <>
            <div><Word t="Ein" s={T_TAP + 2} size={150} /><Word t="Tap." s={T_TAP + 8} size={150} color={GREEN} /></div>
            <div><Word t="Jetzt" s={T_TAP + 18} size={112} /><Word t="zählt's." s={T_TAP + 24} size={112} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <Dial />
      <EntryCard />
      <div style={{position: 'absolute', top: 1640, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 48, color: SS.lilac, opacity: Math.min(1, note * 2), transform: `translateY(${(1 - note) * 24}px)`}}>Nur freigegebene Stunden zählen.</div>
      <Finger />
      {phase2 && shock < 1 ? <div style={{position: 'absolute', left: CX - shock * 1000, top: CY - shock * 1000, width: shock * 2000, height: shock * 2000, borderRadius: '50%', border: `${14 * (1 - shock)}px solid rgba(62,200,120,${0.9 * (1 - shock)})`}} /> : null}
      {phase2 && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: CX + Math.cos(d.a) * d.r * dp - d.s / 2, top: CY + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotFreigabe: React.FC = () => (
  <Frame dark total={SS_FREIGABE_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Ein Tap.'}], [{t: 'Freigabe.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
