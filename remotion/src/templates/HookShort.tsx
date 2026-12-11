import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BRANDS, BrandKey} from '../brand';
import {Blobs, BrandTag, Captions, Check, CircleReveal, Cross, CtaScene, HookText, Seg, clamp, shake, usePop} from '../ui';

export type HookShortProps = {
  brand: BrandKey;
  hook: string[]; // 2–3 kurze Zeilen, letzte wird rot
  pains: string[]; // 3 Probleme, je max. ~22 Zeichen
  solution: string; // z. B. "Mit SafeSlot:"
  steps: string[]; // 3 Schritte
  cta: string;
  ctaSub: string;
  captions?: Seg[];
};

// Zeitplan in Frames (30 fps) – gesamt 11 s
export const HOOK_SHORT_FRAMES = 330;
const T_PAINS = 54; // 1,8 s
const T_SOLUTION = 138; // 4,6 s
const T_CTA = 258; // 8,6 s

export const HookShort: React.FC<HookShortProps> = (p) => {
  const b = BRANDS[p.brand];
  const frame = useCurrentFrame();
  const blob = p.brand === 'safeslot' ? 'rgba(255,255,255,0.06)' : 'rgba(34,197,94,0.07)';
  const hookUp = interpolate(frame, [T_PAINS - 4, T_PAINS + 6], [0, -140], clamp);
  const sx = shake(frame, T_PAINS + 3 * 14, 10, 16);

  return (
    <AbsoluteFill>
      {/* Szene 1+2: Hook bleibt stehen, Probleme knallen darunter rein */}
      <AbsoluteFill style={{transform: `translateX(${sx}px)`}}>
        <Blobs bg={b.dark} blob={blob} />
        <BrandTag brand={b} />
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${hookUp}px)`}}>
          <HookText lines={p.hook} brand={b} top={p.pains.length ? 520 : 600} />
        </div>
        {p.pains.map((pain, i) => (
          <Pain key={i} text={pain} start={T_PAINS + i * 14} y={900 + i * 150} brandKey={p.brand} />
        ))}
      </AbsoluteFill>

      {/* Szene 3: Lösung */}
      <CircleReveal start={T_SOLUTION} x={540} y={1100}>
        <Blobs bg={b.light} blob={p.brand === 'safeslot' ? 'rgba(106,79,200,0.08)' : 'rgba(21,128,61,0.07)'} />
        <BrandTag brand={b} dark={false} />
        <div
          style={{
            position: 'absolute',
            top: 330,
            left: 80,
            right: 80,
            fontFamily: b.head,
            fontWeight: 800,
            fontSize: 104,
            letterSpacing: b.head === 'Inter' ? -3 : -1,
            color: b.accentDeep,
          }}
        >
          {p.solution}
        </div>
        {p.steps.map((s, i) => (
          <Step key={i} text={s} n={i} start={T_SOLUTION + 14 + i * 22} brandKey={p.brand} />
        ))}
      </CircleReveal>

      <CtaScene brand={b} start={T_CTA} cta={p.cta} sub={p.ctaSub} endFadeTo={b.dark} total={HOOK_SHORT_FRAMES} />

      {p.captions ? <Captions segs={p.captions} brand={b} /> : null}
    </AbsoluteFill>
  );
};

const Pain: React.FC<{text: string; start: number; y: number; brandKey: BrandKey}> = ({text, start, y, brandKey}) => {
  const b = BRANDS[brandKey];
  const frame = useCurrentFrame();
  const p = usePop(start, 10);
  if (frame < start) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        top: y,
        height: 120,
        borderRadius: 30,
        background: 'rgba(255,255,255,0.08)',
        border: '2px solid rgba(255,255,255,0.12)',
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        padding: '0 30px',
        transform: `scale(${0.8 + 0.2 * p}) translateY(${(1 - p) * 30}px)`,
        opacity: Math.min(1, p * 1.5),
      }}
    >
      <Cross bg={b.danger} p={p} />
      <div style={{fontFamily: b.body, fontWeight: 600, fontSize: 52, color: b.onDark}}>{text}</div>
    </div>
  );
};

const Step: React.FC<{text: string; n: number; start: number; brandKey: BrandKey}> = ({text, n, start, brandKey}) => {
  const b = BRANDS[brandKey];
  const frame = useCurrentFrame();
  const p = usePop(start, 13);
  if (frame < start) return null;
  const y = 600 + n * 210;
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        top: y,
        height: 170,
        borderRadius: 36,
        background: '#fff',
        boxShadow: '0 18px 40px -20px rgba(0,0,0,0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: 34,
        padding: '0 36px',
        transform: `translateY(${(1 - p) * 60}px) scale(${0.92 + 0.08 * p})`,
        opacity: Math.min(1, p * 1.6),
      }}
    >
      <Check bg={b.good} color="#fff" p={p} />
      <div style={{fontFamily: b.body, fontWeight: 600, fontSize: 50, color: b.ink, lineHeight: 1.15}}>{text}</div>
    </div>
  );
};
