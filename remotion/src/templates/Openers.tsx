import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, Easing} from 'remotion';
import {BRANDS, BrandKey, Brand} from '../brand';
import {clamp, shake, usePop} from '../ui';

/**
 * Hook-Opener: die ersten 2 Sekunden eines Reels. Jeder Stil sieht anders aus,
 * bewegt sich ab Frame 0 und öffnet eine Frage, die erst später beantwortet wird.
 */
export type OpenerStyle =
  | 'notifications'
  | 'counter'
  | 'typing'
  | 'zoomDetail'
  | 'poll'
  | 'split'
  | 'myth'
  | 'clock';

export type OpenerProps = {
  brand: BrandKey;
  style: OpenerStyle;
  line: string; // Haupttext
  sub?: string; // Zusatz (je nach Stil)
  items?: string[]; // z. B. Benachrichtigungen, Split-Seiten
  number?: number; // für counter
};

export const OPENER_FRAMES = 60;

export const Opener: React.FC<OpenerProps> = (p) => {
  const b = BRANDS[p.brand];
  switch (p.style) {
    case 'notifications':
      return <Notifications p={p} b={b} />;
    case 'counter':
      return <Counter p={p} b={b} />;
    case 'typing':
      return <Typing p={p} b={b} />;
    case 'zoomDetail':
      return <ZoomDetail p={p} b={b} />;
    case 'poll':
      return <Poll p={p} b={b} />;
    case 'split':
      return <Split p={p} b={b} />;
    case 'myth':
      return <Myth p={p} b={b} />;
    case 'clock':
      return <Clock p={p} b={b} />;
  }
};

type S = {p: OpenerProps; b: Brand};

const big = (b: Brand, size: number, color: string): React.CSSProperties => ({
  fontFamily: b.head,
  fontWeight: 800,
  fontSize: size,
  lineHeight: 1.04,
  letterSpacing: b.head === 'Inter' ? -size / 30 : -1,
  color,
  textAlign: 'center',
});

/* 1 – Sperrbildschirm, Benachrichtigungen prasseln rein */
const Notifications: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const items = p.items ?? [];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#2b2d42,#0d0e14)'}}>
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 300, fontSize: 200, color: '#fff'}}>
        {p.sub ?? '21:30'}
      </div>
      {items.map((t, i) => {
        const start = i * 5;
        if (f < start) return null;
        const y = interpolate(f, [start, start + 6], [-200, 0], {...clamp, easing: Easing.out(Easing.back(1.6))});
        const pushDown = Math.max(0, Math.floor((f - start) / 5)) * 0;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 50,
              right: 50,
              top: 470 + (items.length - 1 - i) * 0 + i * 150 + y + pushDown,
              height: 130,
              borderRadius: 34,
              background: 'rgba(255,255,255,0.88)',
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              padding: '0 26px',
            }}
          >
            <div style={{width: 76, height: 76, borderRadius: 18, background: ['#25d366', '#6a4fc8', '#3b82f6', '#ef4444'][i % 4]}} />
            <div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 34, color: '#111', flex: 1}}>{t}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1200, left: 60, right: 60, ...big(b, 92, '#fff'), opacity: f > 30 ? 1 : 0}}>{p.line}</div>
    </AbsoluteFill>
  );
};

/* 2 – Riesige Zahl rast hoch */
const Counter: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 34], [1, p.number ?? 200], {...clamp, easing: Easing.out(Easing.cubic)}));
  const sx = shake(f, 34, 10, 20);
  return (
    <AbsoluteFill style={{background: b.danger, transform: `translateX(${sx}px)`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...big(b, 420, '#fff'), fontVariantNumeric: 'tabular-nums'}}>{n}</div>
      <div style={{...big(b, 84, '#fff'), marginTop: 10, padding: '0 70px'}}>{p.line}</div>
    </AbsoluteFill>
  );
};

/* 3 – Nachricht wird getippt, dann "gelesen von 34", keiner antwortet */
const Typing: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [0, 34], [0, p.line.length], clamp));
  const sent = f >= 38;
  const ps = usePop(38, 12);
  return (
    <AbsoluteFill style={{background: '#ece5dd'}}>
      {sent ? (
        <div style={{position: 'absolute', right: 50, top: 620, maxWidth: 820, transform: `scale(${0.9 + 0.1 * ps})`, transformOrigin: 'right center'}}>
          <div style={{background: '#dcf8c6', borderRadius: 34, padding: '30px 38px', fontFamily: 'Inter', fontWeight: 600, fontSize: 58, color: '#111', lineHeight: 1.2}}>
            {p.line}
          </div>
          <div style={{textAlign: 'right', marginTop: 14, fontFamily: 'Inter', fontWeight: 600, fontSize: 34, color: '#53bdeb'}}>
            ✓✓ {p.sub ?? 'Gelesen von 34'}
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 520, minHeight: 130, borderRadius: 65, background: '#fff', padding: '30px 44px', fontFamily: 'Inter', fontSize: 50, color: '#111'}}>
        {sent ? <span style={{color: '#999'}}>Nachricht</span> : p.line.slice(0, chars)}
        {!sent && f % 16 < 8 ? <span style={{color: b.accentDeep}}>|</span> : null}
      </div>
    </AbsoluteFill>
  );
};

/* 4 – Rasanter Zoom auf ein peinliches Detail, roter Kreis wird gezeichnet */
const ZoomDetail: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 18], [1, 3.2], {...clamp, easing: Easing.in(Easing.cubic)});
  const circle = interpolate(f, [20, 34], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#d9d4c7', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '540px 1560px', fontFamily: 'Times New Roman, serif', color: '#333'}}>
        <div style={{height: 260, background: 'linear-gradient(#3a5f8f,#1f3c66)', color: '#ffe066', fontSize: 70, fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {p.items?.[0] ?? 'TSV Musterdorf e.V.'}
        </div>
        <div style={{padding: 50, fontSize: 40, lineHeight: 1.4}}>
          Herzlich Willkommen!!! Diese Seite wird gerade überarbeitet. Aktuelle Termine finden Sie im PDF.
        </div>
        <div style={{position: 'absolute', top: 1520, width: '100%', textAlign: 'center', fontSize: 44}}>{p.sub ?? '© 2019'}</div>
      </AbsoluteFill>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <ellipse cx={540} cy={1560} rx={330} ry={150} fill="none" stroke={b.danger} strokeWidth={16} strokeLinecap="round"
          strokeDasharray={1600} strokeDashoffset={1600 * (1 - circle)} transform="rotate(-4 540 1560)" />
      </svg>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, ...big(b, 104, '#fff'), opacity: f > 22 ? 1 : 0,
        textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>{p.line}</div>
    </AbsoluteFill>
  );
};

/* 5 – Ja/Nein-Frage, Buttons pulsieren, Antwort in die Kommentare (erzeugt Kommentare, keine erfundenen Zahlen) */
const Poll: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const pp = usePop(2, 12);
  return (
    <AbsoluteFill style={{background: b.dark}}>
      <div style={{position: 'absolute', top: 380, left: 70, right: 70, ...big(b, 104, b.onDark), transform: `scale(${0.9 + 0.1 * pp})`}}>{p.line}</div>
      {['Ja', 'Nein'].map((label, i) => {
        const pb = usePop(14 + i * 8, 9);
        const pulse = 1 + 0.04 * Math.sin((f - 30) / 3) * (f > 30 ? 1 : 0) * (i === 1 ? 1 : 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: 90 + i * 470, top: 920, width: 430, height: 200, borderRadius: 48,
            background: i === 0 ? b.accent : b.danger, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: b.head, fontWeight: 800, fontSize: 92, color: '#fff', transform: `scale(${pb * pulse})`}}>
            {label}
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1190, width: '100%', textAlign: 'center', fontFamily: b.body, fontWeight: 600, fontSize: 46,
        color: 'rgba(255,255,255,0.75)', opacity: f > 34 ? 1 : 0}}>
        {p.sub ?? 'Antwort in die Kommentare 👇'}
      </div>
    </AbsoluteFill>
  );
};

/* 6 – Geteilter Bildschirm: Chaos gegen Ruhe */
const Split: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [0, 10], [1080, 540], {...clamp, easing: Easing.out(Easing.cubic)});
  const [l, r] = p.items ?? ['Verein A', 'Verein B'];
  return (
    <AbsoluteFill style={{background: b.light}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: w, background: b.danger, overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 820, width: 540, ...big(b, 56, '#fff')}}>{l}</div>
        <div style={{position: 'absolute', top: 960, width: 540, textAlign: 'center', fontSize: 120, transform: `rotate(${Math.sin(f / 2) * 10}deg)`}}>😵‍💫</div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 820, width: 540, ...big(b, 56, b.ink), opacity: f > 8 ? 1 : 0}}>{r}</div>
      <div style={{position: 'absolute', left: 540, top: 960, width: 540, textAlign: 'center', fontSize: 120, opacity: f > 8 ? 1 : 0}}>😌</div>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, ...big(b, 100, b.ink), opacity: f > 14 ? 1 : 0,
        background: b.light, borderRadius: 30, padding: '20px 0'}}>{p.line}</div>
    </AbsoluteFill>
  );
};

/* 7 – Mythos-Satz, dann knallt ein FALSCH-Stempel drauf */
const Myth: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const ps = usePop(30, 8);
  const sx = shake(f, 30, 10, 18);
  return (
    <AbsoluteFill style={{background: b.light, transform: `translateX(${sx}px)`}}>
      <div style={{position: 'absolute', top: 520, left: 70, fontFamily: b.body, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: b.muted}}>
        {p.sub ?? 'DAS HÖRE ICH STÄNDIG:'}
      </div>
      <div style={{position: 'absolute', top: 600, left: 70, right: 70, ...big(b, 112, b.ink), textAlign: 'left'}}>„{p.line}“</div>
      {f >= 30 ? (
        <div style={{position: 'absolute', top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{border: `14px solid ${b.danger}`, color: b.danger, borderRadius: 26, padding: '10px 50px', fontFamily: b.head, fontWeight: 800,
            fontSize: 170, transform: `rotate(-9deg) scale(${2.2 - 1.2 * ps})`, opacity: Math.min(1, ps * 2)}}>
            FALSCH
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* 8 – Uhrzeit als Szene (passt zum FOMO-Ansatz), Satz tippt sich */
const Clock: React.FC<S> = ({p, b}) => {
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [12, 50], [0, p.line.length], clamp));
  const blink = f % 30 < 15;
  const [hh, mm] = (p.sub ?? '21:30').split(':');
  return (
    <AbsoluteFill style={{background: b.dark}}>
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: b.body, fontWeight: 600, fontSize: 56, color: 'rgba(255,255,255,0.55)'}}>
        {p.items?.[0] ?? 'Sonntag'}
      </div>
      <div style={{position: 'absolute', top: 460, width: '100%', ...big(b, 330, b.onDark), fontVariantNumeric: 'tabular-nums'}}>
        {hh}
        <span style={{opacity: blink ? 1 : 0.2}}>:</span>
        {mm}
      </div>
      <div style={{position: 'absolute', top: 900, left: 80, right: 80, ...big(b, 80, b.onDark), minHeight: 200}}>
        {p.line.slice(0, chars)}
      </div>
      <div style={{position: 'absolute', top: 1320, width: '100%', textAlign: 'center', fontFamily: b.body, fontSize: 32, color: 'rgba(255,255,255,0.4)'}}>
        Beispielszene
      </div>
    </AbsoluteFill>
  );
};

/* Vorschau: alle Opener hintereinander, mit Nummer */
export type OpenerReelProps = {openers: OpenerProps[]; labels: string[]};

export const OpenerReel: React.FC<OpenerReelProps> = ({openers, labels}) => (
  <AbsoluteFill style={{background: '#000'}}>
    {openers.map((o, i) => (
      <Sequence key={i} from={i * OPENER_FRAMES} durationInFrames={OPENER_FRAMES}>
        <Opener {...o} />
        <div style={{position: 'absolute', bottom: 260, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: 'rgba(0,0,0,0.75)', color: '#fff', borderRadius: 999, padding: '14px 30px', fontFamily: 'Inter', fontWeight: 700, fontSize: 32}}>
            Hook {i + 1}/{openers.length}: {labels[i]}
          </div>
        </div>
      </Sequence>
    ))}
  </AbsoluteFill>
);
