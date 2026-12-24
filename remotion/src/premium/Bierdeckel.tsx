import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Freitag: Split-Screen Vorher/Nachher. Diagonale Trennlinie fegt über den Bierdeckel und legt die App frei. */
export const SS_BIERDECKEL_FRAMES = 300;
const T_SPLIT = 110;
const T_OUT = 220;
const H = 980; // Höhe des Split-Bereichs
const TOP = 700;
const SK = 70; // halbe Schräge der Trennlinie
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const Coaster: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const cx = 540 - 290 * k;
  const sc = 1.32 - 0.42 * k;
  const wob = Math.sin(f * 0.18) * 1.2;
  const intro = pop(f, 4, 12, 120);
  const dim = 1 - 0.25 * k;
  const lines: {t: string; tally: string; dead?: boolean}[] = [
    {t: 'Tim', tally: '||||'},
    {t: 'Sarah', tally: '||| ?'},
    {t: 'Jonas', tally: '???', dead: true},
  ];
  return (
    <div style={{position: 'absolute', left: cx - 260, top: H / 2 - 260 + 20, width: 520, height: 520, opacity: Math.min(1, intro * 2) * dim, transform: `scale(${sc * (0.8 + 0.2 * intro)}) rotate(${-8 + wob}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #f3e7c9, #dcc89c)', boxShadow: '0 40px 90px rgba(0,0,0,0.6), inset 0 0 0 12px rgba(120,90,40,0.18)'}} />
      <div style={{position: 'absolute', left: 250, top: 330, width: 170, height: 170, borderRadius: '50%', border: '14px solid rgba(110,70,30,0.22)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: '#8a6d3b'}}>STUNDEN</div>
      <div style={{position: 'absolute', left: 70, right: 50, top: 130}}>
        {lines.map((l, i) => (
          <div key={l.t} style={{display: 'flex', alignItems: 'baseline', gap: 22, height: 100, fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: l.dead ? '#a7332c' : '#3a2f1f', letterSpacing: -1, textDecoration: l.dead ? 'line-through' : 'none', transform: `rotate(${i === 1 ? 2 : -1.5}deg)`, whiteSpace: 'nowrap'}}>
            <span>{l.t}</span><span style={{fontFamily: SS.body, letterSpacing: 4}}>{l.tally}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AppSide: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = T_SPLIT + 30;
  const rows = [
    {n: 'Tim', v: 10, d: 0},
    {n: 'Sarah', v: 7, d: 8},
    {n: 'Jonas', v: 10, d: 16},
  ];
  const conf = pop(f, c0 + 50, 8, 160);
  return (
    <div style={{position: 'absolute', left: 595, top: 105, width: 445, height: 760, borderRadius: 52, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box', padding: '34px 26px'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: '#6a4fc8'}}>ARBEITSSTUNDEN</div>
      <div style={{marginTop: 6, fontFamily: SS.body, fontWeight: 500, fontSize: 32, color: '#6b687a'}}>Ziel: 10 Std</div>
      {rows.map((r, i) => {
        const val = Math.round(tween(f, c0 + r.d, c0 + r.d + 36, 0, r.v, easeOut));
        const done = val >= 10;
        const w = (val / 10) * 100;
        const bump = done ? 1 + 0.07 * Math.max(0, 1 - (f - (c0 + r.d + 36)) / 10) : 1;
        return (
          <div key={r.n} style={{marginTop: 26, transform: `scale(${bump})`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: done ? GREEN : SS.purple, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r.n[0]}</div>
              <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 46, color: '#16151c', letterSpacing: -1}}>{r.n}</div>
              <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 40, whiteSpace: 'nowrap', color: done ? '#1b8a50' : '#c4382f'}}>{val}/10{done ? ' ✓' : ''}</div>
            </div>
            <div style={{marginTop: 12, height: 18, borderRadius: 9, background: '#eeeaf6', overflow: 'hidden'}}>
              <div style={{width: `${w}%`, height: '100%', borderRadius: 9, background: done ? GREEN : i === 1 ? CORAL : SS.purple}} />
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 22, right: 22, bottom: 30, padding: '20px 0', borderRadius: 30, textAlign: 'center', background: '#e9f8f0', color: '#1b8a50', fontFamily: SS.head, fontWeight: 700, fontSize: 38, whiteSpace: 'nowrap', opacity: Math.min(1, conf * 2), transform: `scale(${0.8 + 0.2 * conf})`}}>Vorstand bestätigt ✓</div>
    </div>
  );
};

const Split: React.FC = () => {
  const f = useCurrentFrame();
  const k = f < T_SPLIT ? 0 : tween(f, T_SPLIT, T_SPLIT + 26, 0, 1, easeInOut);
  const x = 1220 - k * (1220 - 500);
  const ang = (Math.atan((SK * 2) / H) * 180) / Math.PI;
  const barLen = Math.sqrt(H * H + SK * SK * 4);
  const appClip = `polygon(${x + SK}px 0, 1080px 0, 1080px ${H}px, ${x - SK}px ${H}px)`;
  const lClip = `polygon(0 0, ${x + SK}px 0, ${x - SK}px ${H}px, 0 ${H}px)`;
  const lab = pop(f, T_SPLIT + 26, 10, 150);
  const lab0 = pop(f, 10, 12, 130);
  const ring = f >= T_SPLIT + 24 ? tween(f, T_SPLIT + 24, T_SPLIT + 52, 0, 1, easeInOut) : 0;
  const dots = Array.from({length: 20}, (_, i) => ({a: (i / 20) * Math.PI * 2 + (i % 3) * 0.2, r: 240 + (i % 5) * 60, s: 12 + (i % 4) * 5}));
  const dp = f >= T_SPLIT + 24 ? tween(f, T_SPLIT + 24, T_SPLIT + 56, 0, 1, easeOut) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: TOP, width: 1080, height: H}}>
      <div style={{position: 'absolute', inset: 0, clipPath: lClip}}><Coaster k={k} /></div>
      <div style={{position: 'absolute', inset: 0, clipPath: appClip}}><AppSide /></div>
      {k > 0 ? <div style={{position: 'absolute', left: x - 5, top: H / 2 - barLen / 2, width: 10, height: barLen, background: '#fff', boxShadow: '0 0 40px rgba(62,200,120,0.95), 0 0 100px rgba(124,92,255,0.8)', transform: `rotate(${ang}deg)`}} /> : null}
      <div style={{position: 'absolute', left: 70, top: -62, opacity: Math.min(1, lab0 * 2), transform: `scale(${0.7 + 0.3 * lab0})`}}>
        <span style={{padding: '12px 34px', borderRadius: 40, background: '#fff0ee', color: '#c4382f', border: `3px solid ${CORAL}`, fontFamily: SS.head, fontWeight: 700, fontSize: 46}}>VORHER</span>
      </div>
      <div style={{position: 'absolute', right: 70, top: -62, opacity: Math.min(1, lab * 2), transform: `scale(${0.7 + 0.3 * lab})`}}>
        <span style={{padding: '12px 34px', borderRadius: 40, background: '#e9f8f0', color: '#1b8a50', border: `3px solid ${GREEN}`, fontFamily: SS.head, fontWeight: 700, fontSize: 46}}>NACHHER</span>
      </div>
      {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: 540 - ring * 800, top: H / 2 - ring * 800, width: ring * 1600, height: ring * 1600, borderRadius: '50%', border: `${14 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {dp > 0 && dp < 1 ? dots.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: 540 + Math.cos(d.a) * d.r * dp - d.s / 2, top: H / 2 + Math.sin(d.a) * d.r * dp - d.s / 2, width: d.s, height: d.s, borderRadius: '50%', background: i % 2 ? GREEN : '#c9ffe0', opacity: 1 - dp}} />
      )) : null}
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= T_SPLIT;
  const hit = shake(f, T_SPLIT + 24, 18);
  const hit0 = shake(f, 4, 8);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = f >= T_SPLIT + 24 ? Math.max(0, 1 - (f - T_SPLIT - 24) / 9) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit0.x}px, ${hit.y + hit0.y}px) scale(${1 + drift * 0.025}) rotate(${(drift - 0.5) * -0.6}deg)`}}>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap'}}>
        {!phase2 ? (
          <>
            <div><Word t="Stunden-Bilanz?" s={-24} size={118} /></div>
            <div><Word t="Steht" s={-20} size={112} /><Word t="auf" s={-17} size={112} /><Word t="einem" s={-14} size={112} /></div>
            <div><Word t="Bierdeckel." s={-8} size={150} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Eintragen." s={T_SPLIT + 2} size={150} /></div>
            <div><Word t="Bestätigt." s={T_SPLIT + 12} size={150} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <Split />
      <AbsoluteFill style={{background: 'rgba(110,255,170,0.35)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotBierdeckel: React.FC = () => (
  <Frame dark total={SS_BIERDECKEL_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Stunden'}], [{t: 'im Griff.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
