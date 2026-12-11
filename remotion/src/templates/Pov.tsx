import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {BRANDS, BrandKey} from '../brand';
import {Footage} from '../Footage';
import {clamp, usePop} from '../ui';

export type PovProps = {
  brand: BrandKey;
  clip?: string; // Datei in public/, sonst Platzhalter
  pov: string; // "POV: …"
  notifTitle: string;
  notifText: string;
  after: string; // Text nach der Benachrichtigung
  endUrl: string;
};

// 9 s: POV-Text (0–3,4 s) → Benachrichtigung (ab 3,4 s) → Auflösung (ab 5 s) → Endkarte (ab 7,4 s)
export const POV_FRAMES = 270;
const T_NOTIF = 102;
const T_AFTER = 150;
const T_END = 222;

const tiktokText = (size: number): React.CSSProperties => ({
  fontFamily: 'Outfit',
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.18,
  color: '#fff',
  textAlign: 'center',
  WebkitTextStroke: '3px #000',
  paintOrder: 'stroke fill',
  textShadow: '0 4px 18px rgba(0,0,0,0.5)',
});

export const Pov: React.FC<PovProps> = (p) => {
  const b = BRANDS[p.brand];
  const f = useCurrentFrame();
  const notifY = interpolate(f, [T_NOTIF, T_NOTIF + 10], [-260, 150], {...clamp, easing: Easing.out(Easing.back(1.4))});
  const povOut = interpolate(f, [T_AFTER - 6, T_AFTER], [1, 0], clamp);
  const pa = usePop(T_AFTER, 12);
  const pe = usePop(T_END, 12);
  const zoom = interpolate(f, [0, POV_FRAMES], [1, 1.12]);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <Footage src={p.clip} label="Hier kommt dein Handy-Clip rein (z. B. leere Halle)" />
      </AbsoluteFill>

      {/* POV-Text ab Frame 0 */}
      <div style={{position: 'absolute', top: 470, left: 80, right: 80, opacity: povOut, ...tiktokText(72)}}>{p.pov}</div>

      {/* Push-Benachrichtigung */}
      {f >= T_NOTIF ? (
        <div
          style={{
            position: 'absolute',
            top: notifY,
            left: 50,
            right: 50,
            borderRadius: 40,
            background: 'rgba(245,245,247,0.94)',
            padding: '28px 32px',
            display: 'flex',
            gap: 26,
            alignItems: 'center',
            boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)',
          }}
        >
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 22,
              background: b.accent,
              color: '#fff',
              fontFamily: b.head,
              fontWeight: 700,
              fontSize: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {b.name[0]}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: b.body, fontWeight: 700, fontSize: 34, color: '#111'}}>{p.notifTitle}</div>
            <div style={{fontFamily: b.body, fontWeight: 500, fontSize: 32, color: '#333', lineHeight: 1.2}}>{p.notifText}</div>
          </div>
          <div style={{fontFamily: b.body, fontSize: 26, color: '#888', alignSelf: 'flex-start'}}>jetzt</div>
        </div>
      ) : null}

      {/* Auflösung */}
      {f >= T_AFTER ? (
        <div
          style={{
            position: 'absolute',
            top: 620,
            left: 80,
            right: 80,
            transform: `scale(${0.85 + 0.15 * pa})`,
            opacity: pa,
            ...tiktokText(80),
          }}
        >
          {p.after}
        </div>
      ) : null}

      {/* Kleine Endkarte statt Vollbild-CTA (Abwechslung) */}
      {f >= T_END ? (
        <div style={{position: 'absolute', top: 1040, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              padding: '24px 46px',
              borderRadius: 999,
              background: b.accent,
              color: '#fff',
              fontFamily: b.body,
              fontWeight: 700,
              fontSize: 50,
              transform: `translateY(${(1 - pe) * 60}px)`,
              opacity: pe,
            }}
          >
            {p.endUrl}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
