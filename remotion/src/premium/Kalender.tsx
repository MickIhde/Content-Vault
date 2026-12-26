import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Sonntag: Detail-Zoom auf eine winzige Stelle. Ein Monatskalender voller Termine mehrerer Gruppen,
   eine Suchlinse irrt herum, die Kamera stürzt in einen winzigen Termin und enthüllt: 9 von 12 dabei. */
export const SS_KALENDER_FRAMES = 300;
const T_Z = 82; // Zoom beginnt
const T_HIT = 124; // Ankunft, Wendepunkt
const T_OUT = 224;
const ZMAX = 7;

const GX = 60;
const GY = 560;
const CW = 960 / 7;
const CH = 190;
const TCOL = 3;
const TROW = 2;
const OX = GX + TCOL * CW + 7 + 61.5; // Mitte des Ziel-Termins
const OY = GY + TROW * CH + 34 + 27;

type Grp = {bg: string; fg: string; items: string[]};
const GRPS: Grp[] = [
  {bg: '#e3f7ec', fg: '#1b8a50', items: ['18:00 Fußball', '10:30 Spiel', '19:00 Kondi']},
  {bg: '#ece6ff', fg: '#5b3fc0', items: ['20:00 Chor', '19:30 Probe', '11:00 Auftritt']},
  {bg: '#ffe9e6', fg: '#c4382f', items: ['17:30 Jugend', '15:00 Turnier', '16:00 Camp']},
];

const dayOf = (i: number) => (i === 0 ? 30 : i <= 31 ? i : i - 31);

const Cell: React.FC<{i: number; dim: number}> = ({i, dim}) => {
  const col = i % 7;
  const row = Math.floor(i / 7);
  const isT = col === TCOL && row === TROW;
  const n = ((i * 5 + 2) % 3) + 1;
  const chips = Array.from({length: isT ? 0 : n}, (_, k) => {
    const g = GRPS[(i * 2 + k * 5 + 1) % 3];
    return {g, t: g.items[(i + k * 2) % 3]};
  });
  return (
    <div style={{position: 'absolute', left: GX + col * CW + 3, top: GY + row * CH + 3, width: CW - 6, height: CH - 6, borderRadius: 16, background: isT ? '#fff' : '#f2f0f9', boxSizing: 'border-box', padding: 7, opacity: isT ? 1 : 1 - 0.6 * dim, overflow: 'hidden'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 21, color: '#6b687a', height: 27}}>{dayOf(i)}</div>
      {chips.map((c, k) => (
        <div key={k} style={{marginTop: 4, height: 30, borderRadius: 8, background: c.g.bg, color: c.g.fg, fontFamily: SS.body, fontWeight: 700, fontSize: 15, lineHeight: '30px', padding: '0 6px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{c.t}</div>
      ))}
    </div>
  );
};

const LENS = [
  [1, 0], [5, 1], [0, 3], [6, 4], [2, 1], [4, 3], [1, 2], [3, 2],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const zoomK = tween(f, T_Z, T_HIT, 0, 1, easeInOut);
  const scale = Math.exp(zoomK * Math.log(ZMAX));
  const lift = 60 * zoomK;
  const hit = shake(f, T_HIT, 24);
  const dim = tween(f, T_Z + 12, T_HIT, 0, 1, easeInOut);
  const arrived = f >= T_HIT;
  const intro = pop(f + 10, 2, 12, 120);
  // Suchlinse
  const seg = Math.min(LENS.length - 2, Math.max(0, Math.floor((f - 10) / 9)));
  const sp = Math.min(1, Math.max(0, ((f - 10) - seg * 9) / 9));
  const e = easeInOut(sp);
  const a = LENS[seg];
  const b = LENS[seg + 1];
  const lx = GX + (a[0] + (b[0] - a[0]) * e + 0.5) * CW;
  const ly = GY + (a[1] + (b[1] - a[1]) * e + 0.5) * CH;
  const lensOn = f >= 10 && f < T_Z + 30 ? Math.min(1, (f - 10) / 6) * (1 - tween(f, T_Z + 14, T_Z + 30, 0, 1)) : 0;
  const cnt = Math.round(tween(f, T_HIT + 4, T_HIT + 30, 0, 9, easeInOut));
  const glow = arrived ? 1 : 0;
  const ring = tween(f, T_HIT, T_HIT + 30, 0, 1, easeInOut);
  const flash = arrived ? Math.max(0, 1 - (f - T_HIT) / 9) : 0;
  const chipPop = pop(f, T_HIT + 2, 8, 170);
  // Hook / Auflösung oben
  const hookOut = 1 - tween(f, T_Z - 4, T_Z + 6, 0, 1);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px)`}}>
      {/* Kamera */}
      <AbsoluteFill style={{transformOrigin: `${OX}px ${OY}px`, transform: `translateY(${lift}px) scale(${scale})`, opacity: Math.min(1, intro * 2)}}>
        {Array.from({length: 35}, (_, i) => <Cell key={i} i={i} dim={dim} />)}
        {/* Ziel-Termin */}
        <div style={{position: 'absolute', left: GX + TCOL * CW + 7, top: GY + TROW * CH + 34, width: CW - 14, height: 54, borderRadius: 9, background: arrived ? GREEN : '#e3f7ec', color: arrived ? '#06150d' : '#1b8a50', fontFamily: SS.body, fontWeight: 700, boxSizing: 'border-box', padding: '4px 6px', whiteSpace: 'nowrap', overflow: 'hidden', boxShadow: arrived ? `0 0 ${12 * glow}px rgba(62,200,120,0.9)` : 'none', transform: `scale(${arrived ? 0.94 + 0.06 * chipPop : 1})`}}>
          <div style={{fontSize: 15, lineHeight: '20px'}}>19:00 Training</div>
          <div style={{fontSize: 11, lineHeight: '17px', opacity: arrived ? 1 : 0}}>{`✓ ${cnt} von 12 dabei`}</div>
        </div>
        {/* Suchlinse */}
        {lensOn > 0 ? <div style={{position: 'absolute', left: lx - 70, top: ly - 70, width: 140, height: 140, borderRadius: '50%', border: `7px solid ${SS.lilac}`, boxSizing: 'border-box', boxShadow: '0 0 40px rgba(124,92,255,0.9), inset 0 0 30px rgba(124,92,255,0.35)', opacity: lensOn, background: 'rgba(201,188,255,0.12)'}} /> : null}
      </AbsoluteFill>
      {/* Hook-Text */}
      {!arrived ? (
        <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.04, whiteSpace: 'nowrap', opacity: hookOut}}>
          <div><Word t="Such" s={-16} size={150} /><Word t="dein" s={-10} size={150} /></div>
          <div style={{marginTop: 6}}><Word t="Training." s={-3} size={190} color={SS.lilac} /></div>
        </div>
      ) : (
        <div style={{position: 'absolute', top: 215, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
          <div><Word t="Da." s={T_HIT + 1} size={220} color={GREEN} /></div>
          <div style={{marginTop: 8}}><Word t="Neun" s={T_HIT + 12} size={120} /><Word t="Zusagen." s={T_HIT + 18} size={120} /></div>
        </div>
      )}
      <BrandMark />
      {arrived && ring < 1 ? <div style={{position: 'absolute', left: 540 - ring * 950, top: 1060 - ring * 950, width: ring * 1900, height: ring * 1900, borderRadius: '50%', border: `${18 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {arrived && ring < 1 ? Array.from({length: 16}).map((_, i) => {
        const an = (i / 16) * Math.PI * 2;
        const r = 260 + ring * 440;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(an) * r - 11, top: 1060 + Math.sin(an) * r * 0.8 - 11, width: 22, height: 22, borderRadius: 11, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(62,200,120,0.5)', opacity: flash * 0.6, mixBlendMode: 'screen'}} />
      {/* Legende: erst im Weitwinkel */}
      <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40, opacity: 1 - zoomK, fontFamily: SS.body, fontWeight: 600, fontSize: 32, color: 'rgba(255,255,255,0.8)'}}>
        {['Fußball', 'Chor', 'Jugend'].map((t, i) => <span key={t} style={{display: 'flex', alignItems: 'center', gap: 12}}><span style={{width: 22, height: 22, borderRadius: 11, background: [GREEN, '#9b7bff', CORAL][i]}} />{t}</span>)}
      </div>
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotKalender: React.FC = () => (
  <Frame dark total={SS_KALENDER_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Termine.'}], [{t: 'Zusagen.'}], [{t: 'Ein Ort.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
