import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {BRANDS} from '../brand';
import {Phone} from '../Phone';
import {Blobs, BrandTag, Captions, CtaScene, HookText, Seg, clamp, usePop} from '../ui';

export type BeforeAfterProps = {
  hook: string[];
  oldName: string; // Name auf der alten Seite
  issues: string[]; // 3 rote Marker
  newName: string;
  newTagline: string;
  newButton: string;
  wins: string[]; // 3 grüne Marker
  cta: string;
  ctaSub: string;
  captions?: Seg[];
};

export const BEFORE_AFTER_FRAMES = 330;
const T_WIPE = 105; // 3,5 s
const T_WIPE_END = 129;
const T_CTA = 258;

export const BeforeAfter: React.FC<BeforeAfterProps> = (p) => {
  const b = BRANDS.agentur;
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [T_WIPE, T_WIPE_END], [0, 600], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const after = frame >= T_WIPE_END;
  const label = frame < T_WIPE + 12 ? 'VORHER' : 'NACHHER';

  return (
    <AbsoluteFill>
      <Blobs bg={b.dark} blob="rgba(34,197,94,0.07)" />
      <BrandTag brand={b} />
      <HookText lines={p.hook} brand={b} size={92} top={190} />
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontWeight: 800,
          fontSize: 36,
          letterSpacing: 6,
          color: label === 'VORHER' ? b.danger : b.accent,
        }}
      >
        {label}
      </div>
      <Phone y={550} scale={0.86}>
        <OldSite name={p.oldName} />
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${600 - wipe}px 0 0)`}}>
          <NewSite name={p.newName} tagline={p.newTagline} button={p.newButton} />
        </div>
        {frame >= T_WIPE && frame <= T_WIPE_END + 2 ? (
          <div style={{position: 'absolute', top: 0, bottom: 0, left: wipe - 4, width: 8, background: b.accent}} />
        ) : null}
      </Phone>
      {!after
        ? p.issues.map((t, i) => <Marker key={i} text={t} start={20 + i * 16} i={i} good={false} />)
        : p.wins.map((t, i) => <Marker key={i} text={t} start={T_WIPE_END + 8 + i * 18} i={i} good />)}

      <CtaScene brand={b} start={T_CTA} cta={p.cta} sub={p.ctaSub} endFadeTo={b.dark} total={BEFORE_AFTER_FRAMES} />
      {p.captions ? <Captions segs={p.captions} brand={b} /> : null}
    </AbsoluteFill>
  );
};

const POS_BAD = [
  {x: 40, y: 760},
  {x: 470, y: 1010},
  {x: 60, y: 1260},
];
// Grüne Marker unterhalb der Headline der neuen Seite, damit sie nichts verdecken
const POS_GOOD = [
  {x: 40, y: 1160},
  {x: 430, y: 1330},
  {x: 60, y: 1500},
];

const Marker: React.FC<{text: string; start: number; i: number; good: boolean}> = ({text, start, i, good}) => {
  const frame = useCurrentFrame();
  const p = usePop(start, 10);
  if (frame < start) return null;
  const pos = (good ? POS_GOOD : POS_BAD)[i % 3];
  return (
    <div
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        padding: '22px 34px',
        borderRadius: 26,
        background: good ? '#22c55e' : '#ef4444',
        color: good ? '#0b0b0c' : '#fff',
        fontFamily: 'Inter',
        fontWeight: 800,
        fontSize: 46,
        boxShadow: '0 20px 40px -16px rgba(0,0,0,0.6)',
        transform: `scale(${0.6 + 0.4 * p}) rotate(${(i % 2 ? 3 : -3) * p}deg)`,
        opacity: Math.min(1, p * 1.5),
        whiteSpace: 'nowrap',
      }}
    >
      {good ? '✓ ' : '✕ '}
      {text}
    </div>
  );
};

/** Absichtlich altbacken: Serifen, Tabellen-Look, Mini-Schrift, PDF-Link, © 2019 */
const OldSite: React.FC<{name: string}> = ({name}) => (
  <AbsoluteFill style={{background: '#d9d4c7', fontFamily: 'Times New Roman, serif', color: '#222'}}>
    <div
      style={{
        marginTop: 80,
        height: 120,
        background: 'linear-gradient(#3a5f8f,#1f3c66)',
        color: '#ffe066',
        fontSize: 46,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontStyle: 'italic',
      }}
    >
      {name}
    </div>
    <div style={{display: 'flex', gap: 10, padding: 12, background: '#bbb3a0', fontSize: 20}}>
      {['Home', 'Über uns', 'Aktuelles', 'Termine', 'Kontakt', 'Gästebuch'].map((t) => (
        <span key={t} style={{color: '#00e', textDecoration: 'underline'}}>
          {t}
        </span>
      ))}
    </div>
    <div style={{padding: 20, fontSize: 19, lineHeight: 1.35}}>
      <div style={{fontSize: 28, fontWeight: 700, marginBottom: 10}}>Herzlich Willkommen auf unserer Homepage!!!</div>
      Liebe Besucher, hier finden Sie alle Informationen. Diese Seite wird gerade überarbeitet. Bitte beachten Sie
      unsere neuen Öffnungszeiten (siehe PDF). Termine für 2024 folgen in Kürze. Bei Fragen schreiben Sie uns eine
      E-Mail.
      <div style={{margin: '16px 0', padding: 12, background: '#fff8c4', border: '1px dashed #999'}}>
        📄 <span style={{color: '#00e', textDecoration: 'underline'}}>Speisekarte_neu_FINAL_2.pdf</span> (4,8 MB)
      </div>
      <div style={{height: 200, background: '#a7a090', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555'}}>
        [Bild wird geladen …]
      </div>
      <div style={{marginTop: 18, fontSize: 16, color: '#555'}}>Besucher: 004.213 · Zuletzt aktualisiert: 12.03.2019</div>
    </div>
    <div style={{position: 'absolute', bottom: 30, width: '100%', textAlign: 'center', fontSize: 18, color: '#666'}}>
      © 2019 {name} · Impressum
    </div>
  </AbsoluteFill>
);

const NewSite: React.FC<{name: string; tagline: string; button: string}> = ({name, tagline, button}) => (
  <AbsoluteFill style={{background: '#f4f3ef', fontFamily: 'Inter', color: '#0b0b0c'}}>
    <div style={{marginTop: 84, padding: '0 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: -1}}>{name}</div>
      <div style={{width: 46, height: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{height: 5, borderRadius: 3, background: '#0b0b0c'}} />
        ))}
      </div>
    </div>
    <div style={{padding: '70px 34px 0'}}>
      <div style={{display: 'inline-block', padding: '8px 18px', borderRadius: 99, background: '#e6f4ea', color: '#15803d', fontWeight: 700, fontSize: 22}}>
        ● Heute geöffnet bis 22 Uhr
      </div>
      <div style={{marginTop: 26, fontWeight: 800, fontSize: 64, lineHeight: 1.02, letterSpacing: -2.5}}>{tagline}</div>
      <div
        style={{
          marginTop: 34,
          display: 'inline-block',
          padding: '24px 40px',
          borderRadius: 18,
          background: '#0b0b0c',
          color: '#f4f3ef',
          fontWeight: 700,
          fontSize: 30,
        }}
      >
        {button} →
      </div>
    </div>
    <div
      style={{
        margin: '50px 34px 0',
        height: 330,
        borderRadius: 30,
        background: 'linear-gradient(135deg,#15803d,#22c55e 60%,#bbf7d0)',
      }}
    />
    <div style={{display: 'flex', gap: 16, margin: '22px 34px 0'}}>
      {['Speisekarte', 'Anfahrt', 'Reservieren'].map((t) => (
        <div key={t} style={{flex: 1, padding: '20px 0', borderRadius: 18, background: '#fff', textAlign: 'center', fontWeight: 700, fontSize: 22}}>
          {t}
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
