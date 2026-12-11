import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Sequence} from 'remotion';
import {BRANDS, BrandKey} from '../brand';
import {Captions, CtaScene, Seg, clamp, usePop} from '../ui';

export type DreiFehlerProps = {
  brand: BrandKey;
  title: string[]; // z. B. ["3 Fehler", "auf Vereinsseiten"]
  errors: {title: string; detail: string; emoji: string}[]; // genau 3
  fix: string; // Schlusszeile vor dem CTA
  cta: string;
  ctaSub: string;
  captions?: Seg[];
};

// Schnelle Schnitte: Titel 1,5 s, je Fehler 1,8 s, Fix 1,2 s, CTA 2,4 s = 10,5 s
export const DREI_FEHLER_FRAMES = 315;
const T_TITLE = 45;
const T_ERR = 54;
const T_FIX = T_TITLE + 3 * T_ERR; // 207
const T_CTA = T_FIX + 36; // 243

export const DreiFehler: React.FC<DreiFehlerProps> = (p) => {
  const b = BRANDS[p.brand];
  const bgs = [b.light, b.dark, b.danger];
  const fg = [b.ink, b.onDark, '#fff'];
  return (
    <AbsoluteFill style={{background: b.light}}>
      <Sequence durationInFrames={T_TITLE}>
        <Title p={p} />
      </Sequence>
      {p.errors.slice(0, 3).map((e, i) => (
        <Sequence key={i} from={T_TITLE + i * T_ERR} durationInFrames={T_ERR}>
          <ErrorScene n={i + 1} e={e} bg={bgs[i]} fg={fg[i]} brandKey={p.brand} />
        </Sequence>
      ))}
      <Sequence from={T_FIX} durationInFrames={T_CTA - T_FIX + 14}>
        <AbsoluteFill style={{background: b.dark, alignItems: 'center', justifyContent: 'center'}}>
          <FixLine text={p.fix} brandKey={p.brand} />
        </AbsoluteFill>
      </Sequence>
      <CtaScene brand={b} start={T_CTA} cta={p.cta} sub={p.ctaSub} endFadeTo={b.light} total={DREI_FEHLER_FRAMES} />
      <Flash at={[T_TITLE, T_TITLE + T_ERR, T_TITLE + 2 * T_ERR, T_FIX]} />
      {p.captions ? <Captions segs={p.captions} brand={b} /> : null}
    </AbsoluteFill>
  );
};

/** Weißer Blitz bei jedem Schnitt (2 Frames) */
const Flash: React.FC<{at: number[]}> = ({at}) => {
  const f = useCurrentFrame();
  const o = Math.max(0, ...at.map((a) => (f >= a && f < a + 3 ? 1 - (f - a) / 3 : 0)));
  return <AbsoluteFill style={{background: '#fff', opacity: o * 0.85, pointerEvents: 'none'}} />;
};

const Title: React.FC<{p: DreiFehlerProps}> = ({p}) => {
  const b = BRANDS[p.brand];
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 45], [1, 1.08], clamp);
  return (
    <AbsoluteFill style={{background: b.light, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${s})`, textAlign: 'center'}}>
        <div style={{fontFamily: b.head, fontWeight: 800, fontSize: 300, lineHeight: 0.9, color: b.danger, letterSpacing: -10}}>
          {p.title[0]}
        </div>
        {p.title.slice(1).map((l, i) => (
          <div key={i} style={{fontFamily: b.head, fontWeight: 800, fontSize: 96, color: b.ink, letterSpacing: -2, whiteSpace: 'nowrap'}}>
            {l}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const ErrorScene: React.FC<{n: number; e: DreiFehlerProps['errors'][0]; bg: string; fg: string; brandKey: BrandKey}> = ({
  n,
  e,
  bg,
  fg,
  brandKey,
}) => {
  const b = BRANDS[brandKey];
  const f = useCurrentFrame();
  const p = usePop(0, 11);
  const p2 = usePop(10, 12);
  const drift = interpolate(f, [0, T_ERR], [0, -40], clamp);
  return (
    <AbsoluteFill style={{background: bg, color: fg}}>
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 80,
          fontFamily: b.head,
          fontWeight: 800,
          fontSize: 420,
          lineHeight: 1,
          opacity: 0.14,
          transform: `translateY(${drift}px)`,
        }}
      >
        {n}
      </div>
      <div style={{position: 'absolute', top: 640, left: 80, right: 80}}>
        <div style={{fontSize: 170, transform: `scale(${p}) rotate(${(1 - p) * -20}deg)`, transformOrigin: 'left center'}}>{e.emoji}</div>
        <div
          style={{
            marginTop: 30,
            fontFamily: b.head,
            fontWeight: 800,
            fontSize: 104,
            lineHeight: 1.02,
            letterSpacing: b.head === 'Inter' ? -3 : -1,
            transform: `translateX(${(1 - p) * -60}px)`,
            opacity: p,
          }}
        >
          {e.title}
        </div>
        <div style={{marginTop: 30, fontFamily: b.body, fontWeight: 500, fontSize: 50, opacity: p2, lineHeight: 1.25}}>
          {e.detail}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FixLine: React.FC<{text: string; brandKey: BrandKey}> = ({text, brandKey}) => {
  const b = BRANDS[brandKey];
  const p = usePop(0, 10);
  return (
    <div
      style={{
        fontFamily: b.head,
        fontWeight: 800,
        fontSize: 110,
        color: b.onDark,
        textAlign: 'center',
        padding: '0 80px',
        lineHeight: 1.05,
        letterSpacing: b.head === 'Inter' ? -3 : -1,
        transform: `scale(${0.7 + 0.3 * p})`,
      }}
    >
      {text}
    </div>
  );
};
