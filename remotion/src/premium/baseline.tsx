import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame} from 'remotion';
import {easeInOut, tween} from './kit';
import {SS} from './common';
import {Icon} from '../safeslot/Flat';

/* BASELINE (Look & Feel) für alle SafeSlot-Reels. Bausteine, keine Vorlage:
   Szene, Aufbau und Mechanik sind pro Reel neu. */
export const GREEN = '#3ec878';
export const CORAL = '#ff8a80';

export const pop = (f: number, s: number, damping = 9, stiffness = 150) => (f < s ? 0 : spring({frame: f - s, fps: 30, config: {damping, stiffness, mass: 0.8}}));
export const shake = (f: number, s: number, amp: number) => {
  const d = f - s;
  if (d < 0 || d > 14) return {x: 0, y: 0};
  const k = (1 - d / 14) * amp;
  return {x: Math.sin(d * 5.1) * k, y: Math.cos(d * 6.3) * k * 0.7};
};

export const Word: React.FC<{t: string; s: number; color?: string; size: number}> = ({t, s, color = '#fff', size}) => {
  const f = useCurrentFrame();
  const p = pop(f, s, 11, 170);
  return (
    <span style={{display: 'inline-block', margin: '0 18px', fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, color,
      opacity: Math.min(1, p * 2), transform: `scale(${1.7 - 0.7 * p}) translateY(${(1 - p) * -40}px)`, filter: `blur(${Math.max(0, 1 - p) * 14}px)`}}>{t}</span>
  );
};


/** Dezentes Logo oben links, ab Frame 0 sichtbar */
export const BrandMark: React.FC = () => (
  <div style={{position: 'absolute', top: 78, left: 64, display: 'flex', alignItems: 'center', gap: 16, opacity: 0.85}}>
    <Icon size={64} />
    <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 44, color: '#fff', letterSpacing: -1}}>Safeslot</span>
  </div>
);

export const Cta: React.FC<{start: number; lines: {t: string; color?: string}[][]; button: string; url: string; sub: string}> = ({start, lines, button, url, sub: subText}) => {
  const f = useCurrentFrame();
  const logo = pop(f, start + 4);
  const btn = pop(f, start + 38, 9, 130);
  const pulse = (f - start) > 56 ? 0.5 + 0.5 * Math.sin((f - start) * 0.22) : 0;
  const sheen = tween(f, start + 56, start + 84, -0.3, 1.3, easeInOut);
  const sub = pop(f, start + 52);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 420, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04}}>
        {lines.map((row, ri) => (
          <div key={ri}>{row.map((w, wi) => <Word key={wi} t={w.t} s={start + ri * 10 + wi * 5} size={170} color={w.color} />)}</div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 985, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, opacity: Math.min(1, logo * 2), transform: `scale(${0.8 + 0.2 * logo})`}}>
        <div style={{filter: 'drop-shadow(0 14px 40px rgba(106,79,200,0.75))', transform: `rotate(${(1 - logo) * -25}deg)`}}><Icon size={130} /></div>
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 112, color: '#fff', letterSpacing: -3}}>Safeslot</div>
      </div>
      <div style={{position: 'absolute', top: 1250, left: 110, right: 110, height: 150, borderRadius: 75, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, color: '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 58,
        boxShadow: `0 24px 70px -10px rgba(124,92,255,${0.55 + pulse * 0.3}), 0 0 ${40 + pulse * 70}px rgba(124,92,255,${0.35 + pulse * 0.3})`,
        opacity: Math.min(1, btn * 2), transform: `scale(${(0.7 + 0.3 * btn) * (1 + pulse * 0.025)})`}}>
        {button}
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 140, left: `${sheen * 100}%`, background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.45), transparent)', transform: 'skewX(-18deg)'}} />
      </div>
      <div style={{position: 'absolute', top: 1440, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, sub * 2), transform: `translateY(${(1 - sub) * 24}px)`}}>
        <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 48, color: '#fff'}}>{url}</div>
        <div style={{marginTop: 10, fontFamily: SS.body, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.65)'}}>{subText}</div>
      </div>
    </AbsoluteFill>
  );
};

