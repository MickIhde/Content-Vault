import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera3D, Eyebrow, GlowBg, Grain, Vignette, WordReveal, ZoomBlur, glass, tween, useSoft, easeInOut} from './kit';

export type AgenturPremiumProps = {
  eyebrow: string;
  myth: string;
  rebuttal: string;
  siteUrl: string;
  siteName: string;
  field: string;
  oldValue: string;
  newValue: string;
  editLine: string;
  tagline: string;
  pill: string;
};

export const AGENTUR_PREMIUM_FRAMES = 330;
const T_B = 108;
const T_C = 250;
const INK = '#0b0b0c';
const GREEN = '#15803d';
const F = 'Inter';

export const AgenturPremium: React.FC<AgenturPremiumProps> = (p) => {
  const f = useCurrentFrame();
  const loop = tween(f, AGENTUR_PREMIUM_FRAMES - 10, AGENTUR_PREMIUM_FRAMES, 0, 1, easeInOut);
  return (
    <AbsoluteFill style={{background: '#f4f3ef'}}>
      <GlowBg
        base="#f4f3ef"
        glows={[
          {color: 'rgba(34,197,94,0.20)', x: 900, y: 300, r: 650},
          {color: 'rgba(255,196,120,0.22)', x: 120, y: 1500, r: 700},
          {color: 'rgba(255,255,255,0.9)', x: 540, y: 900, r: 600},
        ]}
      />
      <ZoomBlur start={T_B} out={<SceneA p={p} />} in={<ZoomBlur start={T_C} out={<SceneB p={p} />} in={<SceneC p={p} />} />} />
      <Vignette strength={0.12} />
      <Grain opacity={0.09} />
      <AbsoluteFill style={{background: '#f4f3ef', opacity: loop * 0.9}} />
    </AbsoluteFill>
  );
};

/* Szene A: Mythos-Zitat, wird elegant durchgestrichen, Gegenthese kommt */
const SceneA: React.FC<{p: AgenturPremiumProps}> = ({p}) => {
  const f = useCurrentFrame();
  const strike = tween(f, 38, 54, 0, 1, easeInOut);
  const dim = tween(f, 40, 56, 1, 0.35);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 560, left: 80, right: 80}}>
        <Eyebrow text={p.eyebrow} color="rgba(11,11,12,0.5)" font={F} start={-16} />
        <div style={{position: 'relative', marginTop: 34, opacity: dim}}>
          <WordReveal
            text={`„${p.myth}“`}
            start={-22}
            stagger={3}
            style={{fontFamily: F, fontWeight: 800, fontSize: 100, lineHeight: 1.04, letterSpacing: -4, color: INK}}
          />
          <div
            style={{
              position: 'absolute',
              left: -10,
              top: '52%',
              height: 12,
              width: `${strike * 104}%`,
              background: INK,
              borderRadius: 6,
              transform: 'rotate(-3deg)',
              transformOrigin: 'left center',
            }}
          />
        </div>
        <div style={{marginTop: 70}}>
          <WordReveal
            text={p.rebuttal}
            start={56}
            stagger={4}
            style={{fontFamily: F, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3.5, color: INK}}
            accentWords={['nie']}
            accentStyle={{color: GREEN}}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* Szene B: schwebendes Browserfenster + CMS-Panel davor, Datum wird live geändert */
const SceneB: React.FC<{p: AgenturPremiumProps}> = ({p}) => {
  const f = useCurrentFrame();
  const typeStart = T_B + 46;
  const erased = tween(f, typeStart, typeStart + 10, p.oldValue.length, 0, (x) => x);
  const typed = tween(f, typeStart + 12, typeStart + 30, 0, p.newValue.length, (x) => x);
  const value = f < typeStart + 12 ? p.oldValue.slice(0, Math.round(erased)) : p.newValue.slice(0, Math.round(typed));
  const published = f > typeStart + 44;
  const flash = tween(f, typeStart + 44, typeStart + 64, 1, 0);
  const pub = useSoft(typeStart + 36);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0}}>
        <WordReveal text={p.editLine} start={T_B + 6} style={{fontFamily: F, fontWeight: 800, fontSize: 88, letterSpacing: -3, color: INK, padding: '0 70px', lineHeight: 1.04}}
          accentWords={['live']} accentStyle={{color: GREEN}} />
      </div>
      <Camera3D rx={[12, 5]} ry={[-16, 8]} z={[-40, 60]} from={T_B} to={T_C + 10}>
        {/* Browser */}
        <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 1000, borderRadius: 34, overflow: 'hidden', background: '#fff',
          boxShadow: '0 0 0 1.5px rgba(11,11,12,0.08), 0 60px 120px -40px rgba(20,20,40,0.45), 0 20px 40px -20px rgba(20,20,40,0.25)'}}>
          <div style={{height: 80, background: '#f1f0ec', display: 'flex', alignItems: 'center', gap: 12, padding: '0 28px'}}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: '50%', background: c}} />)}
            <div style={{marginLeft: 20, flex: 1, height: 44, borderRadius: 14, background: '#fff', fontFamily: F, fontSize: 24, color: '#6f6e69', display: 'flex', alignItems: 'center', padding: '0 20px'}}>
              🔒 {p.siteUrl}
            </div>
          </div>
          <div style={{padding: '50px 54px'}}>
            <div style={{fontFamily: F, fontWeight: 800, fontSize: 40, letterSpacing: -1, color: INK}}>{p.siteName}</div>
            <div style={{marginTop: 50, fontFamily: F, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3.5, color: INK}}>Sport für die<br />ganze Familie.</div>
            <div style={{marginTop: 50, borderRadius: 26, padding: 34, background: published ? `rgba(34,197,94,${0.12 + flash * 0.25})` : '#f4f3ef', border: `2px solid ${published ? 'rgba(21,128,61,0.35)' : 'transparent'}`}}>
              <div style={{fontFamily: F, fontWeight: 600, fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#6f6e69'}}>{p.field}</div>
              <div style={{fontFamily: F, fontWeight: 800, fontSize: 60, letterSpacing: -2, color: INK, marginTop: 8}}>{published ? p.newValue : p.oldValue}</div>
            </div>
            <div style={{marginTop: 30, height: 240, borderRadius: 26, background: 'linear-gradient(135deg,#15803d,#22c55e 55%,#d9f99d)'}} />
          </div>
        </div>
        {/* CMS-Panel weiter vorne */}
        <div style={{position: 'absolute', left: 440, top: 1320, width: 600, padding: 32, borderRadius: 32, transform: 'translateZ(160px)', ...glass(false)}}>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#6f6e69'}}>CMS · {p.field}</div>
          <div style={{marginTop: 16, height: 84, borderRadius: 18, background: '#fff', border: `2px solid ${GREEN}`, display: 'flex', alignItems: 'center', padding: '0 24px',
            fontFamily: F, fontWeight: 700, fontSize: 36, color: INK, whiteSpace: 'nowrap'}}>
            {value}
            {!published && f % 16 < 9 ? <span style={{color: GREEN, marginLeft: 2}}>|</span> : null}
          </div>
          <div style={{marginTop: 20, height: 80, borderRadius: 18, background: published ? GREEN : INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: F, fontWeight: 700, fontSize: 34, transform: `scale(${1 - 0.05 * Math.sin(pub * Math.PI)})`}}>
            {published ? '✓ Veröffentlicht' : 'Veröffentlichen'}
          </div>
        </div>
      </Camera3D>
    </AbsoluteFill>
  );
};

/* Szene C: ruhiges Lockup */
const SceneC: React.FC<{p: AgenturPremiumProps}> = ({p}) => {
  const a = useSoft(T_C + 6);
  const b = useSoft(T_C + 30);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 20}px)`, fontFamily: F, fontWeight: 600, fontSize: 32, letterSpacing: 8, textTransform: 'uppercase', color: 'rgba(11,11,12,0.55)'}}>
        Mick Ihde – Projects
      </div>
      <div style={{marginTop: 30}}>
        <WordReveal text={p.tagline} start={T_C + 10} style={{fontFamily: F, fontWeight: 800, fontSize: 120, letterSpacing: -5, color: INK, lineHeight: 1, padding: '0 80px'}}
          accentWords={['leben.']} accentStyle={{color: GREEN}} />
      </div>
      <div style={{marginTop: 80, padding: '26px 44px', borderRadius: 999, opacity: b, transform: `translateY(${(1 - b) * 30}px)`,
        fontFamily: F, fontWeight: 700, fontSize: 38, color: INK, ...glass(false)}}>
        {p.pill}
      </div>
    </AbsoluteFill>
  );
};
