import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRANDS, BrandKey} from '../brand';
import {Footage} from '../Footage';
import {Captions, Seg, clamp, usePop} from '../ui';

export type TalkingHeadProps = {
  brand: BrandKey;
  clip?: string; // dein Selfie-Video in public/
  title: string; // Leiste oben, ab Frame 0
  captions: Seg[]; // aus Whisper oder von Hand
  inserts: {at: number; len: number; title: string; text: string}[]; // eingeblendete Karten (Sekunden)
  durationSec: number;
};

export const TalkingHead: React.FC<TalkingHeadProps> = (p) => {
  const b = BRANDS[p.brand];
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = f / durationInFrames;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Footage src={p.clip} label="Hier kommt dein Selfie-Video rein" />
      {!p.clip ? <Silhouette /> : null}
      <AbsoluteFill style={{background: 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0) 28%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.5))'}} />

      {/* Fortschrittsbalken: hält Leute bis zum Ende */}
      <div style={{position: 'absolute', top: 0, left: 0, height: 12, width: `${progress * 100}%`, background: b.accent}} />

      <div style={{position: 'absolute', top: 110, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: b.light, color: b.ink, borderRadius: 26, padding: '22px 36px', fontFamily: b.head, fontWeight: 800, fontSize: 60, textAlign: 'center', letterSpacing: b.head === 'Inter' ? -1.5 : 0}}>
          {p.title}
        </div>
      </div>

      {p.inserts.map((ins, i) => (
        <Insert key={i} ins={ins} brandKey={p.brand} />
      ))}

      <Captions segs={p.captions} brand={b} bottom={520} />
      <div style={{position: 'absolute', bottom: 420, left: 0, right: 0, textAlign: 'center', fontFamily: b.body, fontWeight: 700, fontSize: 32, color: 'rgba(255,255,255,0.7)'}}>
        {b.handle}
      </div>
    </AbsoluteFill>
  );
};

const Silhouette: React.FC = () => (
  <div style={{position: 'absolute', left: 290, top: 560, width: 500, height: 900}}>
    <div style={{position: 'absolute', left: 140, top: 0, width: 220, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.1)'}} />
    <div style={{position: 'absolute', left: 0, top: 290, width: 500, height: 600, borderRadius: '240px 240px 0 0', background: 'rgba(255,255,255,0.08)'}} />
  </div>
);

const Insert: React.FC<{ins: TalkingHeadProps['inserts'][0]; brandKey: BrandKey}> = ({ins, brandKey}) => {
  const b = BRANDS[brandKey];
  const f = useCurrentFrame();
  const start = Math.round(ins.at * 30);
  const end = start + Math.round(ins.len * 30);
  const p = usePop(start, 12);
  const out = interpolate(f, [end - 6, end], [1, 0], clamp);
  if (f < start || f > end) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: 330,
        left: 90,
        right: 90,
        background: '#fff',
        borderRadius: 36,
        padding: '36px 44px',
        boxShadow: '0 30px 70px -30px rgba(0,0,0,0.7)',
        transform: `scale(${0.8 + 0.2 * p}) rotate(${-2 * p}deg)`,
        opacity: Math.min(p, out),
        borderLeft: `14px solid ${b.accent}`,
      }}
    >
      <div style={{fontFamily: b.head, fontWeight: 800, fontSize: 56, color: b.ink}}>{ins.title}</div>
      <div style={{fontFamily: b.body, fontWeight: 500, fontSize: 38, color: b.muted, marginTop: 10, lineHeight: 1.25}}>{ins.text}</div>
    </div>
  );
};
