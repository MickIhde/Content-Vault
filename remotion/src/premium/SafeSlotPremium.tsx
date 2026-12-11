import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera3D, Eyebrow, GlowBg, Grain, Vignette, WordReveal, ZoomBlur, glass, tween, useSoft, easeInOut} from './kit';

export type SafeSlotPremiumProps = {
  eyebrow: string;
  from: number;
  to: number;
  numberLine: string;
  notifs: string[];
  appLine: string;
  event: string;
  members: {name: string; ok: boolean}[];
  tagline: string;
  pill: string;
};

export const SAFESLOT_PREMIUM_FRAMES = 330;
const T_B = 96;
const T_C = 246;

const PURPLE = '#7c5cff';
const LILAC = '#c9bcff';
const HEAD = 'Lexend';
const BODY = 'Outfit';

const Bg: React.FC<{shift?: number}> = ({shift = 0}) => (
  <GlowBg
    base="#0b0a10"
    glows={[
      {color: 'rgba(124,92,255,0.55)', x: 820 - shift * 300, y: 420, r: 700},
      {color: 'rgba(255,94,170,0.22)', x: 150 + shift * 200, y: 1500, r: 650},
      {color: 'rgba(80,140,255,0.18)', x: 200, y: 300, r: 500},
    ]}
  />
);

export const SafeSlotPremium: React.FC<SafeSlotPremiumProps> = (p) => {
  const f = useCurrentFrame();
  const loop = tween(f, SAFESLOT_PREMIUM_FRAMES - 10, SAFESLOT_PREMIUM_FRAMES, 0, 1, easeInOut);
  return (
    <AbsoluteFill style={{background: '#0b0a10'}}>
      <Bg shift={tween(f, 0, SAFESLOT_PREMIUM_FRAMES, 0, 1, easeInOut)} />
      <ZoomBlur start={T_B} out={<SceneA p={p} />} in={<ZoomBlur start={T_C} out={<SceneB p={p} />} in={<SceneC p={p} />} />} />
      <Vignette />
      <Grain />
      <AbsoluteFill style={{background: '#0b0a10', opacity: loop * 0.9, filter: 'blur(0px)'}} />
    </AbsoluteFill>
  );
};

/* Szene A: Zahl läuft (ab Frame 0 sichtbar), Benachrichtigungen schweben in der Tiefe */
const SceneA: React.FC<{p: SafeSlotPremiumProps}> = ({p}) => {
  const f = useCurrentFrame();
  const n = Math.round(tween(f, 0, 34, p.from, p.to));
  return (
    <AbsoluteFill>
      <Camera3D rx={[10, 4]} ry={[-14, 8]} z={[0, 120]} to={T_B + 10}>
        {p.notifs.map((t, i) => {
          const depth = [-500, -250, -700, -120, -380][i % 5];
          const x = [70, 520, 140, 560, 90][i % 5];
          const y = [180, 360, 1380, 1520, 1680][i % 5];
          const a = useSoft(i * 4 - 14);
          const blur = Math.max(0, -depth / 120);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: y + (1 - a) * 80,
                width: 470,
                padding: '24px 26px',
                borderRadius: 30,
                display: 'flex',
                gap: 18,
                alignItems: 'center',
                transform: `translateZ(${depth}px)`,
                filter: `blur(${blur}px)`,
                opacity: a * 0.95,
                ...glass(true),
              }}
            >
              <div style={{width: 58, height: 58, borderRadius: 16, background: `linear-gradient(135deg, ${PURPLE}, #ff5eaa)`, flexShrink: 0}} />
              <div>
                <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 24, color: 'rgba(255,255,255,0.55)'}}>Vereinschat · jetzt</div>
                <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 30, color: '#fff'}}>{t}</div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, transform: 'translateZ(120px)'}}>
          <Eyebrow text={p.eyebrow} color="rgba(255,255,255,0.6)" font={BODY} start={-16} />
          <div
            style={{
              marginTop: 10,
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 380,
              lineHeight: 1,
              letterSpacing: -14,
              textAlign: 'center',
              fontVariantNumeric: 'tabular-nums',
              background: `linear-gradient(180deg, #ffffff 30%, ${LILAC} 100%)`,
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              filter: `drop-shadow(0 20px 60px rgba(124,92,255,0.45))`,
            }}
          >
            {n}
          </div>
          <WordReveal
            text={p.numberLine}
            start={-8}
            style={{fontFamily: HEAD, fontWeight: 600, fontSize: 70, color: '#fff', letterSpacing: -1, padding: '0 80px'}}
            accentWords={['Training']}
            accentStyle={{color: LILAC}}
          />
        </div>
      </Camera3D>
    </AbsoluteFill>
  );
};

/* Szene B: schwebendes Handy mit SafeSlot */
const SceneB: React.FC<{p: SafeSlotPremiumProps}> = ({p}) => {
  const f = useCurrentFrame();
  const local = f - T_B;
  const ok = p.members.filter((m, i) => m.ok && local > 30 + i * 9).length;
  const ring = ok / p.members.length;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0}}>
        <WordReveal
          text={p.appLine}
          start={T_B + 6}
          style={{fontFamily: HEAD, fontWeight: 700, fontSize: 88, color: '#fff', letterSpacing: -2, padding: '0 60px', lineHeight: 1.05}}
          accentWords={['kommt']}
          accentStyle={{color: LILAC}}
        />
      </div>
      <Camera3D rx={[14, 6]} ry={[18, -10]} z={[-60, 40]} from={T_B} to={T_C + 10}>
        <div
          style={{
            position: 'absolute',
            left: 225,
            top: 520,
            width: 630,
            height: 1230,
            borderRadius: 96,
            padding: 16,
            background: 'linear-gradient(145deg, #3a3842 0%, #121117 45%, #2a2930 100%)',
            boxShadow: '0 0 0 2px rgba(255,255,255,0.08) inset, 0 80px 140px -40px rgba(0,0,0,0.9), 0 0 120px rgba(124,92,255,0.25)',
          }}
        >
          <div style={{width: '100%', height: '100%', borderRadius: 82, overflow: 'hidden', background: '#f7f6fb', position: 'relative'}}>
            <div style={{position: 'absolute', top: 22, left: 220, width: 158, height: 44, borderRadius: 30, background: '#000', zIndex: 3}} />
            <div style={{padding: '110px 40px 0'}}>
              <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 24, color: '#8a86a0', letterSpacing: 3, textTransform: 'uppercase'}}>Diese Woche</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#16151c', marginTop: 6, letterSpacing: -1}}>{p.event}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 30, padding: 28, borderRadius: 32, background: '#fff', boxShadow: '0 20px 40px -24px rgba(60,40,140,0.35)'}}>
                <svg width={120} height={120} viewBox="0 0 120 120">
                  <circle cx={60} cy={60} r={50} stroke="#ece9f7" strokeWidth={12} fill="none" />
                  <circle cx={60} cy={60} r={50} stroke={PURPLE} strokeWidth={12} fill="none" strokeLinecap="round"
                    strokeDasharray={314} strokeDashoffset={314 * (1 - ring)} transform="rotate(-90 60 60)" />
                  <text x={60} y={70} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill="#16151c">{ok}/{p.members.length}</text>
                </svg>
                <div>
                  <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 32, color: '#16151c'}}>Zusagen</div>
                  <div style={{fontFamily: BODY, fontSize: 26, color: '#8a86a0'}}>aktualisiert live</div>
                </div>
              </div>
              {p.members.map((m, i) => {
                const a = useSoft(T_B + 30 + i * 9);
                return (
                  <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 16, padding: '18px 22px', borderRadius: 24, background: '#fff',
                    opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
                    <div style={{width: 54, height: 54, borderRadius: '50%', background: `hsl(${(i * 47) % 360} 60% 72%)`}} />
                    <div style={{flex: 1, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: '#16151c'}}>{m.name}</div>
                    <div style={{padding: '8px 18px', borderRadius: 99, fontFamily: BODY, fontWeight: 600, fontSize: 22,
                      background: m.ok ? '#e9f8ef' : '#f4f2f8', color: m.ok ? '#1a8a4a' : '#8a86a0'}}>
                      {m.ok ? 'Dabei' : 'Abgesagt'}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Spiegelung */}
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 35%)', pointerEvents: 'none'}} />
          </div>
        </div>
      </Camera3D>
    </AbsoluteFill>
  );
};

/* Szene C: ruhiges Logo-Lockup */
const SceneC: React.FC<{p: SafeSlotPremiumProps}> = ({p}) => {
  const a = useSoft(T_C + 6);
  const b = useSoft(T_C + 30);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${0.92 + 0.08 * a})`, opacity: a, display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 92, height: 92, borderRadius: 28, background: `linear-gradient(135deg, ${PURPLE}, #ff5eaa)`, boxShadow: '0 20px 60px rgba(124,92,255,0.6)'}} />
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 110, color: '#fff', letterSpacing: -4}}>SafeSlot</div>
      </div>
      <div style={{marginTop: 40}}>
        <WordReveal text={p.tagline} start={T_C + 14} style={{fontFamily: BODY, fontWeight: 500, fontSize: 52, color: 'rgba(255,255,255,0.75)', padding: '0 100px'}} />
      </div>
      <div style={{marginTop: 70, padding: '26px 44px', borderRadius: 999, opacity: b, transform: `translateY(${(1 - b) * 30}px)`,
        fontFamily: BODY, fontWeight: 600, fontSize: 40, color: '#fff', ...glass(true)}}>
        {p.pill}
      </div>
    </AbsoluteFill>
  );
};
