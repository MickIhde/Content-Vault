import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Samstag: Uhrzeit-Szene, diesmal als große ANALOGE Uhr. Eine Frist (12:00) läuft ab,
   ein roter Keil auf dem Zifferblatt schrumpft, im Kärtchen darunter springen die
   Bestätigungen von 7 auf 12. Die letzte landet in der Sekunde, in der der Zeiger oben ankommt. */
export const SS_FRIST_FRAMES = 300;
const T = 100; // 12:00, Wendepunkt
const T_OUT = 225;
const M0 = 42;
const CONFIRM = [30, 48, 64, 78, 98]; // Frames, in denen eine Bestätigung eintrifft (7 + 5 = 12)
const CX = 360;
const CY = 360;
const R = 300;

const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return {x: CX + Math.sin(a) * r, y: CY - Math.cos(a) * r};
};

const Clock: React.FC<{f: number; mins: number; done: boolean}> = ({f, mins, done}) => {
  const minDeg = mins * 6;
  const hourDeg = (11 + mins / 60) * 30;
  const a = pt(minDeg, R - 14);
  const b = pt(360, R - 14);
  const large = 360 - minDeg > 180 ? 1 : 0;
  const wedge = minDeg >= 359.5 ? '' : `M ${CX} ${CY} L ${a.x} ${a.y} A ${R - 14} ${R - 14} 0 ${large} 1 ${b.x} ${b.y} Z`;
  const secDeg = f < T ? (f * 17) % 360 : 0;
  const tint = done ? GREEN : CORAL;
  const hp = pt(hourDeg, 150);
  const mp = pt(minDeg, 235);
  const sp = pt(secDeg, 265);
  const st = pt(secDeg + 180, 50);
  return (
    <svg width={720} height={720} viewBox="0 0 720 720" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="face" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R + 24} fill="none" stroke={done ? 'rgba(62,200,120,0.7)' : 'rgba(255,255,255,0.22)'} strokeWidth={6} />
      <circle cx={CX} cy={CY} r={R} fill="url(#face)" />
      {wedge ? <path d={wedge} fill="rgba(255,138,128,0.42)" stroke={CORAL} strokeWidth={4} strokeLinejoin="round" /> : null}
      {Array.from({length: 60}).map((_, i) => {
        const long = i % 5 === 0;
        const p1 = pt(i * 6, R - (long ? 40 : 22));
        const p2 = pt(i * 6, R - 6);
        return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={long ? '#fff' : 'rgba(255,255,255,0.4)'} strokeWidth={long ? 8 : 3} strokeLinecap="round" />;
      })}
      {[[12, 0], [3, 90], [6, 180], [9, 270]].map(([n, d]) => {
        const p = pt(d, R - 92);
        return <text key={n} x={p.x} y={p.y + 24} textAnchor="middle" fontFamily={SS.head} fontWeight={700} fontSize={n === 12 ? 76 : 62} fill={n === 12 ? tint : '#fff'}>{n}</text>;
      })}
      <line x1={CX} y1={CY} x2={hp.x} y2={hp.y} stroke="#fff" strokeWidth={22} strokeLinecap="round" />
      <line x1={CX} y1={CY} x2={mp.x} y2={mp.y} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      {!done ? <line x1={st.x} y1={st.y} x2={sp.x} y2={sp.y} stroke={CORAL} strokeWidth={5} strokeLinecap="round" /> : null}
      <circle cx={CX} cy={CY} r={20} fill={done ? GREEN : '#fff'} />
    </svg>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const done = f >= T;
  const mins = f < 14 ? M0 : f >= T ? 60 : tween(f, 14, T, M0, 60, easeInOut);
  const whole = Math.min(60, Math.floor(mins + 0.001));
  const left = Math.max(1, 60 - whole);
  const mm = String(whole % 60).padStart(2, '0');
  const count = 7 + CONFIRM.filter((c) => f >= c).length;
  const hit = shake(f, T, 24);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = done ? Math.max(0, 1 - (f - T) / 10) : 0;
  const ring = done ? tween(f, T, T + 30, 0, 1, easeInOut) : 0;
  const clockIn = pop(f, 2, 13, 120);
  const card = pop(f, 8, 12, 130);
  const pulse = CONFIRM.reduce((m, c) => (f >= c && f < c + 10 ? Math.max(m, 1 - (f - c) / 10) : m), 0);
  const ok = done ? GREEN : CORAL;
  const CCX = 540;
  const CCY = 905;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.03})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
        {!done ? (
          <>
            <div><Word t={`11:${mm}.`} s={-16} size={210} /></div>
            <div style={{marginTop: 10}}>
              <Word t="Noch" s={-14} size={116} />
              <Word t={String(left)} s={-11} size={116} color={CORAL} />
              <Word t="Min." s={-8} size={116} />
            </div>
          </>
        ) : (
          <>
            <div><Word t="12:00." s={T + 2} size={210} color={GREEN} /></div>
            <div style={{marginTop: 10}}><Word t="Alle" s={T + 12} size={116} /><Word t="bestätigt." s={T + 18} size={116} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {/* Analoguhr */}
      <div style={{position: 'absolute', left: 180, top: 545, width: 720, height: 720, opacity: Math.min(1, clockIn * 2), transform: `scale(${0.8 + 0.2 * clockIn})`, filter: `drop-shadow(0 0 ${done ? 70 : 30}px ${done ? 'rgba(62,200,120,0.55)' : 'rgba(124,92,255,0.45)'})`}}>
        <Clock f={f} mins={mins} done={done} />
      </div>
      {/* Karte: Ankündigung mit Frist und Bestätigungen */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 1330, borderRadius: 56, background: '#fff', boxSizing: 'border-box', padding: '34px 46px 38px', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: Math.min(1, card * 2), transform: `translateY(${(1 - card) * 140}px) scale(${0.92 + 0.08 * card}) rotate(${(1 - card) * 2}deg)`}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: '#6a4fc8'}}>ANKÜNDIGUNG</div>
          <div style={{padding: '8px 26px', borderRadius: 30, background: done ? '#e9f8f0' : '#fff0ee', color: done ? '#1b8a50' : '#c4382f', border: `3px solid ${ok}`, fontFamily: SS.head, fontWeight: 700, fontSize: 34}}>Frist 12:00</div>
        </div>
        <div style={{marginTop: 10, fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#16151c', letterSpacing: -1, whiteSpace: 'nowrap'}}>Turnier-Meldung bestätigen</div>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 22, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 150, letterSpacing: -4, color: done ? '#1f9d5b' : '#e5534b', display: 'inline-block', transform: `scale(${1 + pulse * 0.22})`, transformOrigin: 'left bottom'}}>{count}</span>
          <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#16151c', letterSpacing: -1}}>von 12 bestätigt</span>
        </div>
        <div style={{marginTop: 22, display: 'flex', gap: 12}}>
          {Array.from({length: 12}).map((_, i) => {
            const at = i < 7 ? -1 : CONFIRM[i - 7];
            const on = at <= f;
            const p = at < 0 ? 1 : pop(f, at, 8, 220);
            return <div key={i} style={{width: 50, height: 50, borderRadius: 25, background: on ? GREEN : '#fff', border: `4px solid ${on ? GREEN : CORAL}`, transform: `scale(${on ? 0.7 + 0.3 * p + (p < 1 ? 0.25 * (1 - p) : 0) : 1})`, boxShadow: on ? '0 0 18px rgba(62,200,120,0.6)' : 'none'}} />;
          })}
        </div>
      </div>
      {/* Wendepunkt: Ring, Partikel, Blitz */}
      {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: CCX - ring * 950, top: CCY - ring * 950, width: ring * 1900, height: ring * 1900, borderRadius: '50%', border: `${16 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {ring > 0 && ring < 1 ? Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = 330 + ring * 460;
        return <div key={i} style={{position: 'absolute', left: CCX + Math.cos(a) * r - 11, top: CCY + Math.sin(a) * r - 11, width: 22, height: 22, borderRadius: 11, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(62,200,120,0.5)', opacity: flash * 0.6, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotFrist: React.FC = () => (
  <Frame dark total={SS_FRIST_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Frist'}], [{t: 'setzen.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
