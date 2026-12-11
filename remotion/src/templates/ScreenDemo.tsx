import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {BRANDS} from '../brand';
import {Check, clamp, usePop} from '../ui';

export type ScreenDemoProps = {
  hook: string; // Leiste oben, ab Frame 0
  event: string;
  place: string;
  before: number; // Zusagen vorher
  total: number;
  button: string; // "Ich bin dabei"
  done: string; // "Du bist dabei"
  result: string; // Textleiste nach dem Tap
  cta: string;
};

// 9 s: Übersicht (0–1,2 s) → Zoom auf Button (–2,6 s) → Tap (2,8 s) → Zoom raus, Zähler steigt → CTA-Leiste (ab 6,6 s)
export const SCREEN_DEMO_FRAMES = 270;
const T_ZOOM = 36;
const T_TAP = 84;
const T_OUT = 120;
const T_CTA = 198;

// Fokuspunkt = Mitte des Buttons in der App (siehe Layout unten)
const FX = 540;
const FY = 1210;

export const ScreenDemo: React.FC<ScreenDemoProps> = (p) => {
  const b = BRANDS.safeslot;
  const f = useCurrentFrame();
  const zIn = interpolate(f, [T_ZOOM, T_ZOOM + 24], [1, 1.9], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const zOut = interpolate(f, [T_OUT, T_OUT + 22], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const z = zIn + (1 - zIn) * zOut;
  const tapped = f >= T_TAP;
  const count = tapped ? p.before + 1 : p.before;
  const ripple = interpolate(f, [T_TAP, T_TAP + 14], [0, 1], clamp);
  const cursorY = interpolate(f, [T_ZOOM + 10, T_TAP], [1700, FY + 20], {...clamp, easing: Easing.out(Easing.cubic)});
  const pr = usePop(T_OUT + 10, 12);
  const pc = usePop(T_CTA, 12);

  return (
    <AbsoluteFill style={{background: '#f6f5fb'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${FX}px ${FY}px`}}>
        {/* App-Oberfläche in Originalgröße, keine Handy-Hülle */}
        <div style={{height: 420, background: b.accent, padding: '0 70px', display: 'flex', alignItems: 'flex-end', paddingBottom: 40}}>
          <div style={{fontFamily: 'Lexend', fontWeight: 700, fontSize: 64, color: '#fff'}}>SafeSlot</div>
        </div>
        <div style={{margin: '60px 60px 0', background: '#fff', borderRadius: 44, padding: 56, boxShadow: '0 20px 50px -30px rgba(79,58,158,0.5)'}}>
          <div style={{fontFamily: 'Outfit', fontWeight: 600, fontSize: 36, color: b.muted}}>{p.place}</div>
          <div style={{fontFamily: 'Lexend', fontWeight: 700, fontSize: 72, color: b.ink, marginTop: 10}}>{p.event}</div>
          <div style={{marginTop: 40, height: 26, borderRadius: 13, background: b.accentSoft, overflow: 'hidden'}}>
            <div style={{width: `${(count / p.total) * 100}%`, height: '100%', background: b.good}} />
          </div>
          <div style={{marginTop: 18, fontFamily: 'Outfit', fontWeight: 700, fontSize: 44, color: b.good}}>
            {count} von {p.total} dabei
          </div>
          <div style={{display: 'flex', marginTop: 40}}>
            {Array.from({length: p.total}).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: '50%',
                  marginLeft: i ? -18 : 0,
                  border: '5px solid #fff',
                  background: i < count ? ['#e06c75', '#61afef', '#c678dd', '#98c379', '#d19a66', '#56b6c2', '#e5c07b', '#6a4fc8'][i % 8] : '#e5e3ee',
                }}
              />
            ))}
          </div>
        </div>
        {/* Button – Mitte liegt bei FX/FY */}
        <div
          style={{
            position: 'absolute',
            left: 120,
            right: 120,
            top: FY - 75,
            height: 150,
            borderRadius: 40,
            background: tapped ? b.good : b.accent,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            fontFamily: 'Lexend',
            fontWeight: 700,
            fontSize: 56,
            transform: `scale(${f >= T_TAP && f < T_TAP + 5 ? 0.94 : 1})`,
          }}
        >
          {tapped ? <Check size={70} bg="#fff" color={b.good} p={Math.min(1, (f - T_TAP) / 10)} /> : null}
          {tapped ? p.done : p.button}
        </div>
        {/* Tap-Kreis + Finger-Cursor */}
        {f >= T_TAP && ripple < 1 ? (
          <div
            style={{
              position: 'absolute',
              left: FX - 100 * ripple - 30,
              top: FY - 100 * ripple - 30,
              width: 60 + 200 * ripple,
              height: 60 + 200 * ripple,
              borderRadius: '50%',
              border: '6px solid rgba(255,255,255,0.9)',
              opacity: 1 - ripple,
            }}
          />
        ) : null}
        {f >= T_ZOOM + 10 && f < T_OUT ? (
          <div
            style={{
              position: 'absolute',
              left: FX + 10,
              top: cursorY,
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'rgba(20,19,23,0.35)',
              border: '4px solid #fff',
            }}
          />
        ) : null}
      </AbsoluteFill>

      {/* Hook-Leiste: sichtbar ab Frame 0, nicht mitgezoomt */}
      <div style={{position: 'absolute', top: 120, left: 50, right: 50, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#141317', color: '#fff', borderRadius: 30, padding: '24px 40px', fontFamily: 'Lexend', fontWeight: 700, fontSize: 58, textAlign: 'center'}}>
          {p.hook}
        </div>
      </div>

      {f >= T_OUT + 10 ? (
        <div style={{position: 'absolute', top: 1400, left: 50, right: 50, textAlign: 'center', fontFamily: 'Lexend', fontWeight: 700, fontSize: 54, whiteSpace: 'nowrap', color: b.ink, opacity: pr, transform: `translateY(${(1 - pr) * 40}px)`}}>
          {p.result}
        </div>
      ) : null}
      {f >= T_CTA ? (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 360, background: b.accent, transform: `translateY(${(1 - pc) * 360}px)`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 60}}>
          <div style={{fontFamily: 'Outfit', fontWeight: 700, fontSize: 54, color: '#fff'}}>{p.cta}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
