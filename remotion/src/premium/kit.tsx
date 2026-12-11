import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig, spring} from 'remotion';

export const ease = Easing.bezier(0.16, 1, 0.3, 1); // easeOutExpo-artig
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const tween = (f: number, a: number, b: number, from = 0, to = 1, e = ease) =>
  interpolate(f, [a, b], [from, to], {...c, easing: e});

/** Weicher Federwert, wenig Überschwingen – wirkt hochwertiger als knallige Pops */
export const useSoft = (start: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - start, fps, config: {damping: 200, stiffness: 120, mass: 0.9}});
};

/** Filmkorn: feines, animiertes Rauschen über allem */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
  const f = useCurrentFrame();
  const seed = f % 6;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity}}>
      <svg width="100%" height="100%">
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Vignette: dunkelt die Ränder ab, lenkt den Blick zur Mitte */
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

/** Hintergrund mit weichen Lichtquellen, die langsam wandern */
export const GlowBg: React.FC<{base: string; glows: {color: string; x: number; y: number; r: number}[]}> = ({base, glows}) => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {glows.map((g, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: g.x - g.r + 60 * Math.sin(t * 0.35 + i * 2),
            top: g.y - g.r + 60 * Math.cos(t * 0.3 + i * 1.3),
            width: g.r * 2,
            height: g.r * 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${g.color} 0%, rgba(0,0,0,0) 68%)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/** Wort für Wort aus einer Maske nach oben gleiten, mit leichter Unschärfe */
export const WordReveal: React.FC<{
  text: string;
  start: number;
  stagger?: number;
  dur?: number;
  style: React.CSSProperties;
  accentWords?: string[];
  accentStyle?: React.CSSProperties;
  align?: 'left' | 'center';
}> = ({text, start, stagger = 3, dur = 18, style, accentWords = [], accentStyle, align = 'center'}) => {
  const f = useCurrentFrame();
  // "\n" erzwingt einen Zeilenumbruch
  const lines = text.split('\n');
  let idx = 0;
  return (
    <div style={{...style}}>
      {lines.map((line, li) => (
        <div key={li} style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: '0.24em'}}>
          {line.split(' ').map((w) => {
            const i = idx++;
            const p = tween(f, start + i * stagger, start + i * stagger + dur);
            const isAcc = accentWords.includes(w.replace(/[.,!?:„“]/g, ''));
            return (
              <span key={i} style={{display: 'inline-block', overflow: 'hidden', paddingBottom: '0.1em', marginBottom: '-0.1em'}}>
                <span
                  style={{
                    display: 'inline-block',
                    transform: `translateY(${(1 - p) * 105}%)`,
                    filter: `blur(${(1 - p) * 8}px)`,
                    opacity: Math.min(1, p * 1.4),
                    ...(isAcc ? accentStyle : {}),
                  }}
                >
                  {w}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Glas-Karte: Hintergrund-Unschärfe, feine Kante, Schatten in mehreren Ebenen */
export const glass = (dark = true): React.CSSProperties => ({
  background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.72)',
  backdropFilter: 'blur(28px) saturate(140%)',
  border: `1.5px solid ${dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.9)'}`,
  boxShadow: dark
    ? '0 1px 0 rgba(255,255,255,0.08) inset, 0 30px 60px -20px rgba(0,0,0,0.6), 0 12px 24px -12px rgba(0,0,0,0.5)'
    : '0 1px 0 #fff inset, 0 40px 80px -30px rgba(20,20,40,0.28), 0 14px 28px -14px rgba(20,20,40,0.18)',
});

/** 3D-Kamera: langsame Drehung + Fahrt, alles darin bekommt Tiefe */
export const Camera3D: React.FC<{
  rx?: [number, number];
  ry?: [number, number];
  z?: [number, number];
  from?: number;
  to?: number;
  children: React.ReactNode;
}> = ({rx = [8, 4], ry = [-10, 6], z = [0, 80], from = 0, to = 300, children}) => {
  const f = useCurrentFrame();
  const p = tween(f, from, to, 0, 1, easeInOut);
  return (
    <AbsoluteFill style={{perspective: 2200, perspectiveOrigin: '50% 45%'}}>
      <AbsoluteFill
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateZ(${z[0] + (z[1] - z[0]) * p}px) rotateX(${rx[0] + (rx[1] - rx[0]) * p}deg) rotateY(${ry[0] + (ry[1] - ry[0]) * p}deg)`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Übergang: alte Szene zoomt weich weg und verschwimmt, neue kommt scharf rein */
export const ZoomBlur: React.FC<{start: number; len?: number; out: React.ReactNode; in: React.ReactNode}> = ({
  start,
  len = 14,
  out,
  in: inn,
}) => {
  const f = useCurrentFrame();
  const p = tween(f, start, start + len, 0, 1, easeInOut);
  return (
    <AbsoluteFill>
      {p < 1 ? (
        <AbsoluteFill style={{transform: `scale(${1 + p * 0.35})`, filter: `blur(${p * 30}px)`, opacity: 1 - p}}>{out}</AbsoluteFill>
      ) : null}
      {p > 0 ? (
        <AbsoluteFill style={{transform: `scale(${0.85 + p * 0.15})`, filter: `blur(${(1 - p) * 24}px)`, opacity: p}}>{inn}</AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** Kleines Label in Großbuchstaben mit weiter Laufweite */
export const Eyebrow: React.FC<{text: string; color: string; font: string; start?: number}> = ({text, color, font, start = 0}) => {
  const f = useCurrentFrame();
  const p = tween(f, start, start + 16);
  return (
    <div
      style={{
        fontFamily: font,
        fontWeight: 600,
        fontSize: 30,
        letterSpacing: 8 + (1 - p) * 10,
        textTransform: 'uppercase',
        color,
        opacity: p,
        textAlign: 'center',
      }}
    >
      {text}
    </div>
  );
};
