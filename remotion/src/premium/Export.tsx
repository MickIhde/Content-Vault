import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Sonntag: Detail-Zoom. Eine helle Teilnehmerliste, oben rechts ein winziges Export-Symbol.
   Die Kamera stürzt in dieses Symbol (Faktor 10), dann schlägt es als großes Symbol ein und
   gibt PDF und CSV frei. Hook: Vorstand will die Liste am Montag. */
export const SS_EXPORT_FRAMES = 300;
const Z0 = 64; // Zoom startet
const Z1 = 106; // Zoom am Ziel
const T = 112; // Wendepunkt: Einschlag
const T_OUT = 225;
const CARD = {left: 90, top: 700, w: 900};
const ICX = CARD.left + CARD.w - 70; // Mittelpunkt des winzigen Symbols
const ICY = CARD.top + 70;
const TILE = 56;
const KMAX = 10;
const TX = 540;
const TY = 905;

const ROWS: {n: string; ok: boolean}[] = [
  {n: 'Tim', ok: true},
  {n: 'Sarah', ok: true},
  {n: 'Jonas', ok: false},
  {n: 'Lena', ok: true},
  {n: 'Murat', ok: true},
];

const Tray: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 8 V29" />
    <path d="M15 21 L24 30 L33 21" />
    <path d="M9 31 V38 H39 V31" />
  </svg>
);

const ListCard: React.FC<{f: number}> = ({f}) => {
  const intro = pop(f, 6, 12, 120);
  return (
    <div style={{position: 'absolute', left: CARD.left, top: CARD.top, width: CARD.w, borderRadius: 56, background: '#fff', boxSizing: 'border-box', padding: '0 0 40px',
      boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: Math.min(1, intro * 2), transform: `translateY(${(1 - intro) * 120}px)`}}>
      <div style={{height: 140, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 42px 0 56px'}}>
        <div>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: '#6a4fc8'}}>TEILNEHMER</div>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 58, color: '#16151c', letterSpacing: -1}}>Training Sonntag</div>
        </div>
        <div style={{width: TILE, height: TILE, borderRadius: 16, background: '#ece8fb', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Tray size={36} color="#6a4fc8" />
        </div>
      </div>
      {ROWS.map((r) => (
        <div key={r.n} style={{margin: '0 40px', height: 104, borderTop: '3px solid #eeeaf8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px'}}>
          <span style={{fontFamily: SS.head, fontWeight: 700, fontSize: 58, color: '#16151c', letterSpacing: -1}}>{r.n}</span>
          <span style={{width: 56, height: 56, borderRadius: 28, background: r.ok ? '#3ec878' : '#fff', border: `5px solid ${r.ok ? '#3ec878' : CORAL}`, boxSizing: 'border-box'}} />
        </div>
      ))}
      <div style={{margin: '8px 56px 0', fontFamily: SS.head, fontWeight: 700, fontSize: 54, color: '#16151c', letterSpacing: -1}}>
        <span style={{color: '#1f9d5b'}}>4</span> von 5 zugesagt
      </div>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const after = f >= T;
  const zp = tween(f, Z0, Z1, 0, 1, easeInOut);
  const k = Math.exp(Math.log(KMAX) * zp);
  const tx = (TX - ICX) * zp;
  const ty = (TY - ICY) * zp;
  const drift = tween(f, 0, Z0, 0, 1, easeInOut);
  const hit = shake(f, T, 24);
  const flash = after ? Math.max(0, 1 - (f - T) / 10) : 0;
  const ring = after ? tween(f, T, T + 32, 0, 1, easeInOut) : 0;
  const lens = pop(f, 44, 10, 140);
  const beat = (Math.sin(f * 0.34) + 1) / 2;
  const tile = pop(f, T + 1, 9, 150);
  const chipA = pop(f, T + 16, 9, 150);
  const chipB = pop(f, T + 24, 9, 150);
  const sub = pop(f, T + 40, 12, 120);
  const ph1 = f < Z0;
  const ph2 = f >= Z0 && !after;
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px)`}}>
      {/* Texte */}
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
        {ph1 ? (
          <>
            <div><Word t="Montag." s={-16} size={190} /></div>
            <div style={{marginTop: 6}}><Word t="Liste" s={-12} size={128} /><Word t="fehlt." s={-8} size={128} color={CORAL} /></div>
          </>
        ) : null}
        {ph2 ? (
          <div style={{opacity: 1 - tween(f, 74, 84, 0, 1, easeInOut)}}>
            <div><Word t="Da." s={Z0 - 2} size={210} color={CORAL} /></div>
            <div style={{marginTop: 6}}><Word t="Ganz" s={Z0 + 4} size={128} /><Word t="klein." s={Z0 + 9} size={128} /></div>
          </div>
        ) : null}
        {after ? (
          <>
            <div><Word t="Export." s={T + 2} size={210} color={GREEN} /></div>
            <div style={{marginTop: 6}}><Word t="PDF" s={T + 10} size={116} /><Word t="oder" s={T + 14} size={116} /><Word t="CSV." s={T + 18} size={116} color={GREEN} /></div>
          </>
        ) : null}
      </div>
      <BrandMark />
      {/* Weite Einstellung + Zoom */}
      {!after ? (
        <AbsoluteFill style={{transformOrigin: `${ICX}px ${ICY}px`, transform: `translate(${tx}px, ${ty}px) scale(${k * (1 + drift * 0.02)}) rotate(${drift * -1.2}deg)`, opacity: 1 - 0.0 * zp}}>
          <ListCard f={f} />
          {/* Lupe um das winzige Symbol */}
          {f >= 44 ? (
            <div style={{position: 'absolute', left: ICX - 58 - beat * 8, top: ICY - 58 - beat * 8, width: 116 + beat * 16, height: 116 + beat * 16, borderRadius: '50%', border: `${5 / Math.max(1, k * 0.6)}px solid ${CORAL}`, boxSizing: 'border-box',
              opacity: Math.min(1, lens * 2), transform: `scale(${0.5 + 0.5 * lens})`, boxShadow: '0 0 40px rgba(255,138,128,0.6)'}} />
          ) : null}
        </AbsoluteFill>
      ) : null}
      {/* Nach dem Einschlag: großes Symbol und zwei Formate */}
      {after ? (
        <>
          <div style={{position: 'absolute', left: TX - 280, top: TY - 280, width: 560, height: 560, borderRadius: 140, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, boxShadow: '0 40px 120px rgba(124,92,255,0.75), 0 0 140px rgba(124,92,255,0.5)',
            opacity: Math.min(1, tile * 2), transform: `scale(${0.6 + 0.4 * tile})`}}>
            <Tray size={330} />
          </div>
          {[{t: 'PDF', x: 90, c: '#fff', bg: '#fff', tc: '#5b3fc0', p: chipA, r: -3}, {t: 'CSV', x: 560, c: GREEN, bg: GREEN, tc: '#0b0a10', p: chipB, r: 3}].map((c) => (
            <div key={c.t} style={{position: 'absolute', left: c.x, top: 1290, width: 430, height: 190, borderRadius: 95, background: c.bg, color: c.tc, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: SS.head, fontWeight: 700, fontSize: 104, letterSpacing: -2, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', opacity: Math.min(1, c.p * 2), transform: `translateY(${(1 - c.p) * 120}px) scale(${0.8 + 0.2 * c.p}) rotate(${(1 - c.p) * c.r * 3}deg)`}}>{c.t}</div>
          ))}
          <div style={{position: 'absolute', top: 1560, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 54, color: '#fff', opacity: Math.min(1, sub * 2), transform: `translateY(${(1 - sub) * 24}px)`}}>Für den Vorstand. Ein Tipp.</div>
        </>
      ) : null}
      {/* Wendepunkt: Ring, Partikel, Blitz */}
      {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: TX - ring * 950, top: TY - ring * 950, width: ring * 1900, height: ring * 1900, borderRadius: '50%', border: `${16 * (1 - ring)}px solid rgba(155,123,255,${0.9 * (1 - ring)})`}} /> : null}
      {ring > 0 && ring < 1 ? Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = 330 + ring * 470;
        return <div key={i} style={{position: 'absolute', left: TX + Math.cos(a) * r - 11, top: TY + Math.sin(a) * r - 11, width: 22, height: 22, borderRadius: 11, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      <AbsoluteFill style={{background: 'rgba(255,255,255,0.7)', opacity: flash * 0.6, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotExport: React.FC = () => (
  <Frame dark total={SS_EXPORT_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Export.'}], [{t: 'Fertig.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
