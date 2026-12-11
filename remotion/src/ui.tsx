import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {Brand} from './brand';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const usePop = (start: number, damping = 12) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping, stiffness: 180, mass: 0.6}});
};

export const fadeIn = (frame: number, start: number, len = 6) => interpolate(frame, [start, start + len], [0, 1], clamp);

/** Hintergrund mit langsam treibenden Kreisen (Stil aus render4.py). Ab Frame 0 komplett sichtbar. */
export const Blobs: React.FC<{bg: string; blob: string}> = ({bg, blob}) => {
  const t = useCurrentFrame() / 30;
  const spots = [
    [150, 300, 320],
    [950, 1500, 380],
    [850, 250, 240],
    [120, 1650, 300],
  ];
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {spots.map(([x, y, r], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x + 40 * Math.sin(t * 0.7 + i * 1.7) - r,
            top: y + 40 * Math.cos(t * 0.6 + i * 2.3) - r,
            width: r * 2,
            height: r * 2,
            borderRadius: '50%',
            background: blob,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/** Kreis-Reveal von einem Punkt aus: neue Szene "wächst" über die alte. */
export const CircleReveal: React.FC<{start: number; len?: number; x?: number; y?: number; children: React.ReactNode}> = ({
  start,
  len = 12,
  x = 540,
  y = 960,
  children,
}) => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [start, start + len], [0, 2300], {...clamp, easing: Easing.inOut(Easing.cubic)});
  if (frame < start) return null;
  return <AbsoluteFill style={{clipPath: `circle(${r}px at ${x}px ${y}px)`}}>{children}</AbsoluteFill>;
};

/** Leichtes Wackeln für "Slam"-Momente */
export const shake = (frame: number, start: number, len = 8, amp = 14) => {
  if (frame < start || frame > start + len) return 0;
  const k = 1 - (frame - start) / len;
  return Math.sin((frame - start) * 2.6) * amp * k;
};

export const Check: React.FC<{size?: number; color: string; bg: string; p: number}> = ({size = 84, color, bg, p}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${Math.max(0.01, p)})`,
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24">
      <path
        d="M4 12.5l5 5L20 6.5"
        fill="none"
        stroke={color}
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={30}
        strokeDashoffset={30 * (1 - Math.min(1, p))}
      />
    </svg>
  </div>
);

export const Cross: React.FC<{size?: number; bg: string; p: number}> = ({size = 72, bg, p}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${Math.max(0.01, p)}) rotate(${(1 - p) * -60}deg)`,
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24">
      <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
    </svg>
  </div>
);

/** Hook-Zeilen: ab Frame 0 lesbar (kein leerer Start), nur ein kurzer Punch. */
export const HookText: React.FC<{lines: string[]; brand: Brand; size?: number; accentLast?: boolean; top?: number}> = ({
  lines,
  brand,
  size = 118,
  accentLast = true,
  top = 360,
}) => {
  const frame = useCurrentFrame();
  const punch = interpolate(frame, [0, 7], [1.07, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  // Schriftgröße so wählen, dass die längste Zeile ohne Umbruch passt
  const longest = Math.max(...lines.map((l) => l.length));
  const fit = Math.min(size, Math.floor(1720 / Math.max(1, longest)));
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top, transform: `scale(${punch})`, transformOrigin: 'center top'}}>
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            fontFamily: brand.head,
            fontWeight: 800,
            fontSize: fit,
            lineHeight: 1.08,
            whiteSpace: 'nowrap',
            letterSpacing: brand.head === 'Inter' ? -3 : -1,
            textAlign: 'center',
            color: accentLast && i === lines.length - 1 ? brand.danger : brand.onDark,
          }}
        >
          {l}
        </div>
      ))}
    </div>
  );
};

export const BrandTag: React.FC<{brand: Brand; dark?: boolean}> = ({brand, dark = true}) => (
  <div
    style={{
      position: 'absolute',
      top: 110,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: brand.body,
      fontWeight: 600,
      fontSize: 34,
      letterSpacing: 1,
      color: dark ? brand.onDark : brand.ink,
      opacity: 0.55,
    }}
  >
    {brand.handle}
  </div>
);

export type Seg = {start: number; window: number; text: string};

/** Untertitel aus dem vo/*.json-Format von Content-Vault (start, window in Sekunden). Wort-für-Wort-Highlight, max. 3 Wörter pro Seite. */
export const Captions: React.FC<{segs: Seg[]; brand: Brand; bottom?: number}> = ({segs, brand, bottom = 470}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const seg = segs.find((s) => t >= s.start && t < s.start + s.window);
  if (!seg) return null;
  const words = seg.text.split(/\s+/);
  const per = seg.window / words.length;
  const idx = Math.min(words.length - 1, Math.floor((t - seg.start) / per));
  const page = Math.floor(idx / 3);
  const shown = words.slice(page * 3, page * 3 + 3);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, bottom, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          background: 'rgba(0,0,0,0.72)',
          borderRadius: 28,
          padding: '18px 34px',
          fontFamily: brand.head,
          fontWeight: 800,
          fontSize: 64,
          color: '#fff',
          textAlign: 'center',
        }}
      >
        {shown.map((w, i) => (
          <span key={i} style={{color: page * 3 + i === idx ? brand.accent === '#6a4fc8' ? '#b9a6ff' : brand.accent : '#fff'}}>
            {w}
            {i < shown.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </div>
  );
};

/** CTA-Szene: Akzentfläche, großer Call-to-Action, Domain. */
export const CtaScene: React.FC<{brand: Brand; start: number; cta: string; sub: string; endFadeTo: string; total: number}> = ({
  brand,
  start,
  cta,
  sub,
  endFadeTo,
  total,
}) => {
  const frame = useCurrentFrame();
  const p = usePop(start + 6);
  const p2 = usePop(start + 14);
  // letzte 8 Frames: Blende zurück zur Hook-Farbe, damit das Reel nahtlos loopt
  const loop = interpolate(frame, [total - 8, total], [0, 1], clamp);
  return (
    <CircleReveal start={start} x={540} y={1300}>
      <AbsoluteFill style={{background: brand.accent}}>
        <div style={{position: 'absolute', top: 640, left: 70, right: 70, textAlign: 'center'}}>
          <div
            style={{
              fontFamily: brand.head,
              fontWeight: 800,
              fontSize: 112,
              lineHeight: 1.05,
              letterSpacing: brand.head === 'Inter' ? -3 : -1,
              color: brand.accent === '#22c55e' ? '#0b0b0c' : '#fff',
              transform: `scale(${0.85 + 0.15 * p})`,
              opacity: p,
            }}
          >
            {cta}
          </div>
          <div
            style={{
              marginTop: 50,
              display: 'inline-block',
              padding: '22px 44px',
              borderRadius: 999,
              background: brand.accent === '#22c55e' ? '#0b0b0c' : '#fff',
              color: brand.accent === '#22c55e' ? '#f4f3ef' : brand.accentDeep,
              fontFamily: brand.body,
              fontWeight: 700,
              fontSize: 50,
              transform: `translateY(${(1 - p2) * 40}px)`,
              opacity: p2,
            }}
          >
            {sub}
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: endFadeTo, opacity: loop}} />
    </CircleReveal>
  );
};
