import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {GlowBg, Grain, Vignette, WordReveal, glass, tween, useSoft, easeInOut} from './kit';

export const SS = {purple: '#7c5cff', lilac: '#c9bcff', pink: '#ff5eaa', head: 'Lexend', body: 'Outfit', base: '#0b0a10'};
export const AG = {ink: '#0b0b0c', green: '#15803d', paper: '#f4f3ef', f: 'Inter'};

export const SafeSlotBg: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  const s = tween(f, 0, total, 0, 1, easeInOut);
  return (
    <GlowBg
      base={SS.base}
      glows={[
        {color: 'rgba(124,92,255,0.55)', x: 820 - s * 300, y: 420, r: 700},
        {color: 'rgba(255,94,170,0.22)', x: 150 + s * 200, y: 1500, r: 650},
        {color: 'rgba(80,140,255,0.18)', x: 200, y: 300, r: 500},
      ]}
    />
  );
};

export const AgenturBg: React.FC = () => (
  <GlowBg
    base={AG.paper}
    glows={[
      {color: 'rgba(34,197,94,0.20)', x: 900, y: 300, r: 650},
      {color: 'rgba(255,196,120,0.22)', x: 120, y: 1500, r: 700},
      {color: 'rgba(255,255,255,0.9)', x: 540, y: 900, r: 600},
    ]}
  />
);

/** Rahmen: Hintergrund, Inhalt, Vignette, Korn und Loop-Blende am Ende */
export const Frame: React.FC<{dark: boolean; total: number; children: React.ReactNode}> = ({dark, total, children}) => {
  const f = useCurrentFrame();
  const loop = tween(f, total - 10, total, 0, 1, easeInOut);
  return (
    <AbsoluteFill style={{background: dark ? SS.base : AG.paper}}>
      {dark ? <SafeSlotBg total={total} /> : <AgenturBg />}
      {children}
      <Vignette strength={dark ? 0.55 : 0.12} />
      <Grain opacity={dark ? 0.07 : 0.09} />
      <AbsoluteFill style={{background: dark ? SS.base : AG.paper, opacity: loop * 0.9}} />
    </AbsoluteFill>
  );
};

export const SafeSlotLockup: React.FC<{start: number; tagline: string; pill: string}> = ({start, tagline, pill}) => {
  const a = useSoft(start + 6);
  const b = useSoft(start + 30);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${0.92 + 0.08 * a})`, opacity: a, display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 92, height: 92, borderRadius: 28, background: `linear-gradient(135deg, ${SS.purple}, ${SS.pink})`, boxShadow: '0 20px 60px rgba(124,92,255,0.6)'}} />
        <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 110, color: '#fff', letterSpacing: -4}}>SafeSlot</div>
      </div>
      <div style={{marginTop: 40}}>
        <WordReveal text={tagline} start={start + 14} style={{fontFamily: SS.body, fontWeight: 500, fontSize: 52, color: 'rgba(255,255,255,0.75)', padding: '0 100px'}} />
      </div>
      <div style={{marginTop: 70, padding: '26px 44px', borderRadius: 999, opacity: b, transform: `translateY(${(1 - b) * 30}px)`,
        fontFamily: SS.body, fontWeight: 600, fontSize: 40, color: '#fff', ...glass(true)}}>
        {pill}
      </div>
    </AbsoluteFill>
  );
};

export const AgenturLockup: React.FC<{start: number; tagline: string; accent: string[]; pill: string}> = ({start, tagline, accent, pill}) => {
  const a = useSoft(start + 6);
  const b = useSoft(start + 30);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 20}px)`, fontFamily: AG.f, fontWeight: 600, fontSize: 32, letterSpacing: 8, textTransform: 'uppercase', color: 'rgba(11,11,12,0.55)'}}>
        Mick Ihde – Projects
      </div>
      <div style={{marginTop: 30}}>
        <WordReveal text={tagline} start={start + 10} style={{fontFamily: AG.f, fontWeight: 800, fontSize: 112, letterSpacing: -5, color: AG.ink, lineHeight: 1, padding: '0 80px'}}
          accentWords={accent} accentStyle={{color: AG.green}} />
      </div>
      <div style={{marginTop: 80, padding: '26px 44px', borderRadius: 999, opacity: b, transform: `translateY(${(1 - b) * 30}px)`,
        fontFamily: AG.f, fontWeight: 700, fontSize: 38, color: AG.ink, ...glass(false)}}>
        {pill}
      </div>
    </AbsoluteFill>
  );
};

/** Premium-Handy (Rahmen mit Verlauf, Spiegelung) – Innenmaß 598 x 1198 */
export const PremiumPhone: React.FC<{left: number; top: number; glow?: string; children: React.ReactNode}> = ({left, top, glow = 'rgba(124,92,255,0.25)', children}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width: 630,
      height: 1230,
      borderRadius: 96,
      padding: 16,
      background: 'linear-gradient(145deg, #3a3842 0%, #121117 45%, #2a2930 100%)',
      boxShadow: `0 0 0 2px rgba(255,255,255,0.08) inset, 0 80px 140px -40px rgba(0,0,0,0.9), 0 0 120px ${glow}`,
    }}
  >
    <div style={{width: '100%', height: '100%', borderRadius: 82, overflow: 'hidden', background: '#f7f6fb', position: 'relative'}}>
      <div style={{position: 'absolute', top: 22, left: 220, width: 158, height: 44, borderRadius: 30, background: '#000', zIndex: 3}} />
      {children}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 35%)', pointerEvents: 'none'}} />
    </div>
  </div>
);
