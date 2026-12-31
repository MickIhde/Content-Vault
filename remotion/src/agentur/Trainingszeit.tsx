import React from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource-variable/inter/opsz.css'; // grosse Groessen = Inter Display, wie in den Karussells
import {tween, easeInOut} from '../premium/kit';

/* Agentur-Reel V2: 3D-Handy, alte Seite mit Klickzaehler -> Spin -> neue Seite -> Teilen-CTA. Texte im JSON.
   Ton: scripts/trainingszeit_sound.py (gleiche Bildnummern wie hier). */
export type TrainingszeitProps = {
  hook: string[]; hookSub: string; club: string; path: string[]; punch: string; solution: string[];
  sessions: {team: string; time: string; place: string}[]; highlight: number; cta: string[];
};
export const TRAININGSZEIT_FRAMES = 243;
const SPIN = [76, 100];
const T_B = 87;
const HI = 126;
const T_C = 168;
const TAPS = [14, 25, 35, 45, 54];
export const F = "'Inter Variable'", INK = '#070808', PAPER = '#f4f3ef', GREEN = '#22c55e', DEEP = '#15803d';
/** Zeit immer in 30-fps-Bildern, egal mit wie viel fps gerendert wird */
export const useF = () => (useCurrentFrame() * 30) / useVideoConfig().fps;
export const useSoft = (start: number) => {
  const {fps} = useVideoConfig();
  return spring({frame: useCurrentFrame() - (start * fps) / 30, fps, config: {damping: 200, stiffness: 110, mass: 1}});
};
export const abs: React.CSSProperties = {position: 'absolute'};
export const fill: React.CSSProperties = {position: 'absolute', inset: 0};
export const PW = 580, PH = 1190, D = 26;

if (typeof document !== 'undefined') {
  const h = delayRender('Inter laden');
  Promise.all([500, 600, 700, 800].map((w) => document.fonts.load(`${w} 80px 'Inter Variable'`, 'Aß0'))).finally(() => continueRender(h));
}

/** Zeilen gleiten aus der Tiefe nach vorn und nach oben wieder raus */
export const Lines: React.FC<{lines: string[]; start: number; out?: number; size: number; color: string; accent?: string; accentLine?: number; align?: 'left' | 'center'; weight?: number}> = ({lines, start, out = 9999, size, color, accent, accentLine, align = 'left', weight = 800}) => {
  const f = useF();
  return (
    <div style={{perspective: 1200, textAlign: align, fontFamily: F, fontWeight: weight, fontSize: size, lineHeight: 1.0, letterSpacing: '-0.05em'}}>
      {lines.map((l, i) => {
        const a = tween(f, start + i * 4, start + i * 4 + 15);
        const o = tween(f, out + i * 2, out + i * 2 + 9, 0, 1, easeInOut);
        return <div key={i} style={{whiteSpace: 'nowrap', transformOrigin: align === 'left' ? '0% 100%' : '50% 100%', opacity: a * (1 - o), filter: `blur(${(1 - a) * 14 + o * 14}px)`, transform: `translateY(${(1 - a) * 70 - o * 90}px) translateZ(${(1 - a) * -260}px) rotateX(${(1 - a) * -38}deg)`, color: i === accentLine ? accent : color, paddingBottom: '0.06em'}}>{l}</div>;
      })}
    </div>
  );
};

export const Status: React.FC<{color: string}> = ({color}) => (
  <div style={{...abs, top: 24, left: 48, right: 40, height: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color, fontFamily: F, fontWeight: 600, fontSize: 25, letterSpacing: '-0.02em'}}>
    <span>17:42</span>
    <span style={{display: 'flex', alignItems: 'center', gap: 9}}>
      <svg width="30" height="20" viewBox="0 0 30 20" fill={color}><rect x="0" y="13" width="5" height="7" rx="1.5" /><rect x="8" y="9" width="5" height="11" rx="1.5" /><rect x="16" y="4" width="5" height="16" rx="1.5" /><rect x="24" y="0" width="5" height="20" rx="1.5" /></svg>
      <svg width="44" height="22" viewBox="0 0 44 22"><rect x="1" y="1" width="37" height="20" rx="6.5" fill="none" stroke={color} strokeOpacity=".5" strokeWidth="2" /><rect x="4" y="4" width="26" height="14" rx="3.8" fill={color} /><rect x="40.5" y="7" width="3" height="8" rx="1.5" fill={color} fillOpacity=".5" /></svg>
    </span>
  </div>
);
const Pitch = () => (
  <svg width="100%" height="280" viewBox="0 0 490 280" preserveAspectRatio="xMidYMid slice" style={{display: 'block', marginTop: 28}}>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb2d6" /><stop offset="1" stopColor="#dfe8ee" /></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f9456" /><stop offset="1" stopColor="#4c7439" /></linearGradient></defs>
    <rect width="490" height="280" fill="url(#sky)" />
    {[0, 46, 98, 140, 196, 246, 300, 352, 398, 452].map((x, i) => <circle key={x} cx={x + 16} cy={134 - (i % 3) * 7} r={34 + (i % 4) * 5} fill={i % 2 ? '#48663f' : '#54754a'} />)}
    <rect y="146" width="490" height="134" fill="url(#gr)" />
    {[0, 2, 4].map((i) => <polygon key={i} points={`${i * 98},280 ${150 + i * 38},146 ${188 + i * 38},146 ${(i + 1) * 98},280`} fill="#fff" opacity=".07" />)}
    <path d="M-20 214 H510 M245 146 V280" stroke="#fff" strokeOpacity=".75" strokeWidth="3" /><ellipse cx="245" cy="214" rx="74" ry="26" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" />
    <path d="M196 148 V104 H294 V148" fill="none" stroke="#fff" strokeWidth="5" />
  </svg>
);

const OldHead: React.FC<{club: string}> = ({club}) => (
  <div style={{height: 172, paddingTop: 84, background: '#1d4e89', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 34, paddingRight: 34, boxSizing: 'border-box'}}>
    <span style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 35}}>{club}</span>
    <span style={{fontSize: 48, lineHeight: 1}}>☰</span>
  </div>
);
const Row: React.FC<{t: string; hot?: boolean}> = ({t, hot}) => (
  <div style={{padding: '29px 32px', fontSize: 33, borderBottom: '2px solid #d5d9df', background: hot ? '#dbe7f5' : '#fff', color: '#1d4e89', fontWeight: hot ? 700 : 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{t}</div>
);

const Tap: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useF();
  if (f < at - 8 || f > at + 5) return null;
  const p = tween(f, at - 8, at);
  const r = f >= at ? tween(f, at, at + 5) : 0;
  return <div style={{...abs, left: x - 46, top: y - 46, width: 92, height: 92, borderRadius: '50%', background: 'rgba(255,107,94,.55)', border: '5px solid #ff6b5e', boxSizing: 'border-box', opacity: p * (1 - r * 0.6), transform: `scale(${1.5 - 0.6 * p + r * 0.7})`}} />;
};


const Glass: React.FC<{ry: number}> = ({ry}) => {
  const x = 20 + ry * 3.2;
  return <div style={{...fill, borderRadius: 76, background: `linear-gradient(112deg, rgba(255,255,255,0) ${x - 26}%, rgba(255,255,255,.16) ${x - 4}%, rgba(255,255,255,.05) ${x}%, rgba(255,255,255,0) ${x + 22}%)`, boxShadow: '0 0 0 2px rgba(0,0,0,.35) inset'}} />;
};

/** Handy mit echter Dicke: gestapelte Metallschichten, Display vorn, Schatten darunter */
export const Phone3D: React.FC<{rx: number; ry: number; rz: number; scale: number; y: number; bg: string; children: React.ReactNode; front?: React.ReactNode; left?: number; top?: number; h?: number}> = ({rx, ry, rz, scale, y, bg, children, front, left = 404, top = 610, h = PH}) => (
  <div style={{...abs, left, top: top + y, width: PW, height: h, transformStyle: 'preserve-3d', transform: `scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`}}>
    {Array.from({length: 14}).map((_, i) => {
      const z = -D + (i * 2 * D) / 13;
      const rim = i === 0 || i === 13;
      return <div key={i} style={{...fill, borderRadius: 88, transform: `translateZ(${z}px)`, background: rim ? 'linear-gradient(135deg,#a9a59d,#5f5c57 20%,#2f2e2c 50%,#57544f 80%,#b9b5ac)' : 'linear-gradient(180deg,#8d8981,#4a4844 14%,#6b6862 46%,#393734 84%,#7d7972)'}} />;
    })}
    <div style={{...fill, borderRadius: 88, transform: `translateZ(${-D - 1}px) rotateY(180deg)`, background: 'linear-gradient(140deg,#4a4844,#1d1c1b 60%,#373532)', backfaceVisibility: 'hidden'}}>
      <div style={{...abs, left: 44, top: 44, width: 210, height: 210, borderRadius: 58, background: '#1b1c1f', boxShadow: '0 0 0 3px rgba(255,255,255,.1) inset, 0 18px 40px rgba(0,0,0,.5)'}}>
        {[[26, 26], [112, 26], [26, 112]].map(([l, t], i) => <div key={i} style={{...abs, left: l, top: t, width: 72, height: 72, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#59708f,#0a0c10 55%)', boxShadow: '0 0 0 5px #35373b'}} />)}
      </div>
    </div>
    <div style={{...fill, transform: `translateZ(${D + 1}px)`, borderRadius: 88, background: '#050506', backfaceVisibility: 'hidden'}}>
      <div style={{...abs, inset: 12, borderRadius: 76, overflow: 'hidden', background: bg, fontFamily: F}}>
        {children}
        <div style={{...abs, top: 20, left: (PW - 24 - 146) / 2, width: 146, height: 40, borderRadius: 30, background: '#000'}} />
        <Glass ry={((ry + 180) % 360 + 360) % 360 - 180} />
      </div>
    </div>
    {front}
  </div>
);

const OldScreen: React.FC<{p: TrainingszeitProps; n: number}> = ({p, n}) => {
  const f = useF();
  return (
    <>
      {n < 4 ? <OldHead club={p.club} /> : null}
      {n === 0 ? (
        <div style={{padding: 34, fontFamily: 'Georgia, serif', color: '#333'}}>
          <div style={{fontSize: 42, fontWeight: 700, color: '#1d4e89', lineHeight: 1.2}}>Herzlich willkommen auf unserer Homepage!</div>
          <Pitch />
          <div style={{marginTop: 30, fontSize: 29, lineHeight: 1.5}}>Liebe Mitglieder, liebe Freunde des Vereins, wir freuen uns sehr über Ihren Besuch auf unserer Seite.</div>
          <div style={{marginTop: 30, paddingTop: 22, borderTop: '3px double #1d4e89', fontSize: 33, fontWeight: 700, color: '#1d4e89'}}>Aktuelles</div>
          <div style={{marginTop: 12, fontSize: 28, lineHeight: 1.55}}>» Neue Trikots eingetroffen<br />» Bericht vom Sommerfest</div>
        </div>
      ) : null}
      {n === 1 ? ['Startseite', 'Aktuelles', p.path[0], 'Sparten', 'Galerie', 'Gästebuch', 'Impressum'].map((t) => <Row key={t} t={t} hot={t === p.path[0]} />) : null}
      {n === 2 ? ['Vorstand', 'Satzung', 'Chronik', 'Beiträge', p.path[1], 'Ehrungen'].map((t) => <Row key={t} t={t} hot={t === p.path[1]} />) : null}
      {n === 3 ? ['Aufnahmeantrag.pdf', 'Satzung_alt.pdf', p.path[2], 'Protokoll.doc'].map((t) => <Row key={t} t={t} hot={t === p.path[2]} />) : null}
      {n === 4 ? (
        <div style={{...fill, background: '#5b5d61'}}><div style={{...abs, left: 78, top: 290, width: 400, height: 560, background: '#fff', padding: 24, boxSizing: 'border-box'}}>
          {Array.from({length: 21}).map((_, i) => <div key={i} style={{display: 'flex', gap: 5, marginTop: 7}}>{[90, 60, 75, 80].map((w, j) => <div key={j} style={{width: w - ((i * 7 + j * 11) % 24), marginRight: (i * 7 + j * 11) % 24, height: 16, background: i % 2 ? '#e3e3e3' : '#cfcfcf'}} />)}</div>)}
        </div></div>
      ) : null}
      {n >= 5 ? <div style={{...fill, background: 'repeating-linear-gradient(#fff 0 127px,#c9c9c9 127px 130px,#f1f1f1 130px 257px,#c9c9c9 257px 260px)', filter: `blur(${tween(f, TAPS[4], TAPS[4] + 10) * 5}px)`}} /> : null}
      <Status color={n < 5 ? '#fff' : '#111'} />
      <Tap at={TAPS[0]} x={502} y={126} />
      <Tap at={TAPS[1]} x={250} y={172 + 99 * 2.5} />
      <Tap at={TAPS[2]} x={250} y={172 + 99 * 4.5} />
      <Tap at={TAPS[3]} x={250} y={172 + 99 * 2.5} />
      <Tap at={TAPS[4]} x={278} y={560} />
    </>
  );
};

export const Session: React.FC<{s: TrainingszeitProps['sessions'][0]; on?: boolean}> = ({s, on}) => (
  <div style={{height: 172, boxSizing: 'border-box', padding: '24px 28px', borderRadius: 32, background: on ? 'linear-gradient(160deg,#1c8a47,#126634)' : '#fff', color: on ? '#fff' : INK, boxShadow: on ? '0 1.5px 0 rgba(255,255,255,.3) inset, 0 70px 90px -34px rgba(8,50,26,.55), 0 26px 44px -20px rgba(8,50,26,.4)' : '0 0 0 2px rgba(11,11,12,.06), 0 18px 30px -20px rgba(20,30,25,.3)', fontFamily: F}}>
    <div style={{fontWeight: 600, fontSize: 30, letterSpacing: '-0.02em', opacity: 0.85}}>{s.team}</div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6}}>
      <span style={{fontWeight: 800, fontSize: 64, letterSpacing: '-0.045em', lineHeight: 1.1, wordSpacing: '0.08em'}}>{s.time}</span>
      <span style={{fontWeight: 500, fontSize: 28, opacity: 0.75}}>{s.place}</span>
    </div>
  </div>
);
const CARD0 = 398, STEP = 194;

const NewScreen: React.FC<{p: TrainingszeitProps}> = ({p}) => {
  const f = useF();
  const hi = tween(f, HI - 6, HI + 6);
  return (
    <div style={{...fill, background: 'linear-gradient(180deg,#ffffff,#f3f5f2)', color: INK}}>
      <div style={{...abs, left: 34, top: 96, display: 'flex', alignItems: 'center', gap: 14, fontWeight: 700, fontSize: 31, letterSpacing: '-0.03em'}}><div style={{width: 42, height: 42, borderRadius: 13, background: 'linear-gradient(135deg,#22c55e,#15803d)'}} />{p.club}</div>
      <div style={{...abs, left: 34, top: 188, fontWeight: 800, fontSize: 76, letterSpacing: '-0.045em', lineHeight: 1}}>Training<br />diese Woche</div>
      <Status color={INK} />
      <div style={{...abs, left: 26, right: 26, bottom: 34, height: 104, borderRadius: 34, background: INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontWeight: 700, fontSize: 33, letterSpacing: '-0.03em', opacity: tween(f, 106, 120), transform: `translateY(${(1 - tween(f, 106, 120)) * 60}px)`}}>Probetraining anfragen <span style={{color: GREEN}}>→</span></div>
      {p.sessions.map((s, i) => {
        const a = tween(f, 94 + i * 5, 108 + i * 5);
        const away = i === p.highlight && f >= HI - 6;
        return <div key={i} style={{...abs, left: 26, right: 26, top: CARD0 + i * STEP, opacity: away ? 0 : a * (1 - hi * 0.5), filter: i === p.highlight ? undefined : `blur(${hi * 2.5}px)`, transform: `translateY(${(1 - a) * 70}px)`}}><Session s={s} /></div>;
      })}
    </div>
  );
};

const Count: React.FC<{n: number; hit: number; dark: boolean}> = ({n, hit, dark}) => {
  const f = useF();
  const a = hit < 0 ? 1 : tween(f, hit, hit + 9);
  return (
    <div style={{...abs, left: 66, top: 850, fontFamily: F, whiteSpace: 'nowrap', opacity: dark ? 1 - tween(f, T_B - 6, T_B, 0, 1) : tween(f, T_B + 3, T_B + 11)}}>
      <div style={{fontWeight: 800, fontSize: 430, lineHeight: 1, letterSpacing: '-0.05em', marginLeft: -16, transform: `translateY(${(1 - a) * 46}px)`, opacity: 0.25 + 0.75 * a, filter: a < 1 ? `blur(${(1 - a) * 8}px)` : undefined, color: dark ? '#ff6a5b' : DEEP}}>{n}</div>
      <div style={{marginTop: -14, fontWeight: 700, fontSize: 60, letterSpacing: '-0.04em', color: dark ? PAPER : INK}}>{n === 1 ? 'Klick' : 'Klicks'}</div>
    </div>
  );
};

export const AgenturTrainingszeit: React.FC<TrainingszeitProps> = (p) => {
  const f = useF();
  const n = TAPS.filter((t) => f >= t).length;
  const last = [...TAPS].reverse().find((t) => f >= t) ?? -1;
  const spin = tween(f, SPIN[0], SPIN[1], 0, 360, easeInOut);
  const isNew = spin >= 180;
  const kick = last < 0 || isNew ? 0 : Math.exp(-(f - last) / 4) * Math.min(1, (f - last + 1) / 2);
  const land = isNew ? Math.exp(-(f - SPIN[1] + 6) / 7) * (f > SPIN[1] - 6 ? 1 : 0) : 0;
  const wipe = tween(f, T_B - 3, T_B + 15, 0, 1, easeInOut);
  const cta = tween(f, T_C - 5, T_C + 9, 0, 1, easeInOut);
  const enter = tween(f, -14, 14);
  const hi = tween(f, HI - 6, HI + 9);
  const drift = tween(f, 0, T_C, 0, 1, (x) => x);
  const rx = 7 - drift * 3 + kick * 3.5 + (1 - enter) * 14;
  const ry = (isNew ? -15 + tween(f, SPIN[1] - 4, T_C, 0, 1, easeInOut) * 9 : -21 + tween(f, 0, SPIN[0], 0, 1, (x) => x) * 9) + spin - kick * 3;
  const punch = tween(f, TAPS[4], TAPS[4] + 10);
  const a = useSoft(T_C + 3), b = useSoft(T_C + 16);
  const send = tween(f, T_C + 24, T_C + 38, 0, 1, easeInOut);
  const card = p.sessions[p.highlight];
  return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 62% 40% at 66% 52%, #242826 0%, #131514 48%, #090a0a 100%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 9% at 64% 92%, rgba(255,255,255,.10), rgba(255,255,255,0))'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 46% 30% at ${84 - drift * 26}% 30%, rgba(120,235,165,.13), rgba(120,235,165,0))`}} />
      {wipe > 0 ? <AbsoluteFill style={{WebkitMaskImage: `radial-gradient(circle at 694px 1200px, #000 ${wipe * 2250 - 420}px, transparent ${wipe * 2250}px)`, maskImage: `radial-gradient(circle at 694px 1200px, #000 ${wipe * 2250 - 420}px, transparent ${wipe * 2250}px)`, background: 'radial-gradient(ellipse 80% 55% at 64% 48%, #ffffff 0%, #f3f4f1 45%, #dfe3de 100%)'}} /> : null}

      <div style={{...fill, opacity: 1 - cta * 0.86, filter: cta ? `blur(${cta * 26}px)` : undefined, transform: `scale(${1 - cta * 0.16}) translateY(${cta * 60}px)`}}>
        <Count n={isNew ? 0 : n} hit={isNew ? T_B + 3 : last} dark={!isNew} />
        <div style={{...abs, left: 330, top: 1730, width: 720, height: 150, borderRadius: '50%', background: isNew ? 'rgba(20,50,32,.42)' : 'rgba(0,0,0,.85)', filter: 'blur(44px)', transform: `scaleX(${0.55 + 0.45 * Math.abs(Math.cos((spin * Math.PI) / 180))})`}} />
        <div style={{...fill, perspective: 1900, perspectiveOrigin: '50% 45%'}}>
          <Phone3D rx={rx} ry={ry} rz={2.5 - drift * 2} scale={0.94 + drift * 0.05 + hi * 0.02 - land * 0.03 - Math.sin((spin * Math.PI) / 360) * 0.1} y={(1 - enter) * 160 + land * 14 + Math.sin(f / 16) * 5} bg="#fff"
            front={<>
              {n >= 5 && !isNew ? <div style={{...abs, left: 14, right: -44, top: 430, height: 250, borderRadius: 5, transform: `translateZ(${D + 20 + punch * 90}px) rotate(-2.5deg) scale(${0.8 + punch * 0.2})`, opacity: Math.min(1, punch * 1.6), backfaceVisibility: 'hidden', background: 'linear-gradient(160deg,#fffdf6,#efe9da)', boxShadow: '0 60px 70px -20px rgba(0,0,0,.55), 0 14px 24px rgba(0,0,0,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 74, lineHeight: 1.05, color: '#2a2618', whiteSpace: 'pre-line'}}>{p.punch.replace(': ', ':\n')}<div style={{...abs, top: -26, left: '50%', width: 170, height: 52, marginLeft: -85, background: 'rgba(232,222,186,.82)', transform: 'rotate(1.5deg)', boxShadow: '0 4px 10px rgba(0,0,0,.14)'}} /></div> : null}
              {isNew && f >= HI - 6 ? <div style={{...abs, left: 38 - hi * 20, right: 38 - hi * 56, top: 12 + CARD0 + p.highlight * STEP, transform: `translateZ(${D + 2 + hi * 110}px)`, backfaceVisibility: 'hidden'}}><Session s={card} on /></div> : null}
            </>}>
            {isNew ? <NewScreen p={p} /> : <OldScreen p={p} n={n} />}
          </Phone3D>
        </div>
        <div style={{...abs, top: 208, left: 66}}><Lines lines={p.hook} start={-16} out={T_B - 9} size={152} color={PAPER} accent={GREEN} accentLine={1} /></div>
        <div style={{...abs, top: 536, left: 70}}><Lines lines={[p.hookSub]} start={-9} out={T_B - 7} size={56} weight={500} color="rgba(244,243,239,.78)" /></div>
        <div style={{...abs, top: 222, left: 66}}><Lines lines={p.solution} start={T_B + 6} size={134} color={INK} accent={DEEP} accentLine={1} /></div>
      </div>

      {cta > 0 ? (
        <AbsoluteFill>
          <AbsoluteFill style={{opacity: cta * 0.97, background: 'radial-gradient(ellipse 72% 38% at 50% 30%, #12311f 0%, #0c1510 46%, #080909 100%)'}} />
          <div style={{...abs, top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center', perspective: 1000}}>
            <div style={{width: 260, height: 260, borderRadius: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - a) * 140}px) rotateX(${14 - 8 * a}deg) rotateY(${-60 + 46 * a + send * 10}deg) scale(${0.7 + 0.3 * a})`, background: 'linear-gradient(155deg,#2b302d,#141715 55%,#0d0f0e)', boxShadow: '0 2px 0 rgba(255,255,255,.28) inset, 0 0 0 1.5px rgba(255,255,255,.08) inset, 0 70px 90px -30px rgba(0,0,0,.9), 0 0 160px rgba(34,197,94,.22)'}}>
              <svg width="146" height="146" viewBox="0 0 24 24" fill={GREEN} style={{filter: 'drop-shadow(0 10px 26px rgba(34,197,94,.45))', transform: `translate(${-6 + Math.sin(send * Math.PI) * 26}px, ${6 - Math.sin(send * Math.PI) * 26}px)`}}><path d="M21.7 2.3a1 1 0 0 0-1-.24l-18 6a1 1 0 0 0-.08 1.87l7.2 3.2L14.9 8l1.1 1.1-5.13 5.08 3.2 7.2a1 1 0 0 0 1.87-.08l6-18a1 1 0 0 0-.24-1Z" /></svg>
            </div>
          </div>
          <div style={{...abs, top: 770, left: 0, right: 0}}><Lines lines={p.cta} start={T_C + 3} size={120} color={PAPER} accent={GREEN} accentLine={1} align="center" /></div>
          <div style={{...abs, top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: b, transform: `translateY(${(1 - b) * 40}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '20px 50px 20px 20px', borderRadius: 99, background: 'linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.05))', boxShadow: '0 1.5px 0 rgba(255,255,255,.28) inset, 0 0 0 1.5px rgba(255,255,255,.09) inset, 0 40px 60px -24px rgba(0,0,0,.8)', fontFamily: F, color: PAPER}}>
              <Img src={staticFile('mick.jpg')} style={{width: 136, height: 136, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 0 3px rgba(255,255,255,.22)'}} />
              <div><div style={{fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em'}}>Mick Ihde</div><div style={{fontWeight: 500, fontSize: 32, letterSpacing: '-0.015em', opacity: 0.68}}>Webentwicklung, Kiel</div></div>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
      {cta < 0.5 ? <div style={{...abs, bottom: 70, left: 70, fontFamily: F, fontWeight: 500, fontSize: 24, letterSpacing: '0.12em', color: isNew ? 'rgba(11,11,12,.5)' : 'rgba(244,243,239,.5)'}}>BEISPIELSZENE</div> : null}
      <Audio src={staticFile('sfx/trainingszeit.wav')} />
    </AbsoluteFill>
  );
};
