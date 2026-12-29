import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

/* Mittwoch: Tabelle wird gefüllt. Ein Raster Mitglieder x Wochenenden füllt sich Zeile für Zeile mit
   Abwesenheiten (Koralle). Eine Spalte bleibt sauber: Wendepunkt, die anderen sacken weg, Ring, Partikel. */
export const SS_TERMIN_FRAMES = 300;
const T_FILL = 36; // erste Zeile
const ROW = 20; // Frames zwischen den Zeilen
const T_COUNT = 134; // "weg"-Zähler unten
const T_HIT = 150; // Wendepunkt
const T_OUT = 220;

const DAYS = ['2.1.', '9.1.', '16.1.', '23.1.', '30.1.'];
const WIN = 3;
const PEOPLE: {n: string; away: number[]}[] = [
  {n: 'Tom', away: [1, 0, 1, 0, 0]},
  {n: 'Lea', away: [0, 1, 1, 0, 1]},
  {n: 'Jonas', away: [1, 1, 0, 0, 0]},
  {n: 'Mia', away: [0, 1, 1, 0, 1]},
  {n: 'Ben', away: [1, 0, 0, 0, 1]},
];

const GL = 70; // Karte links
const GT = 650; // Karte oben
const GW = 940;
const NAMEW = 230;
const COLW = (GW - 40 - NAMEW) / 5; // 134
const HEADH = 100;
const ROWH = 112;
const CH = HEADH + ROWH * 5 + 124;
const T_TAP = 196;
const colX = (c: number) => GL + 20 + NAMEW + c * COLW + COLW / 2;

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const hit = f >= T_HIT;
  const sh = shake(f, T_HIT, 26);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const cardP = pop(f, 4, 12, 120);
  const fade = hit ? tween(f, T_HIT, T_HIT + 14, 0, 1, easeInOut) : 0;
  const ring = hit ? tween(f, T_HIT, T_HIT + 32, 0, 1, easeInOut) : 0;
  const flash = hit ? Math.max(0, 1 - (f - T_HIT) / 9) : 0;
  const win = pop(f, T_HIT + 2, 9, 160);
  const toast = pop(f, T_HIT + 24, 10, 140);
  const wx = colX(WIN);
  const wy = GT + HEADH + ROWH * 2.5 + 20;
  return (
    <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + drift * 0.03})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.06, whiteSpace: 'nowrap'}}>
        {!hit ? (
          <>
            <div><Word t="5" s={-16} size={186} /><Word t="Termine." s={-12} size={186} /></div>
            <div style={{marginTop: 10}}><Word t="Welcher" s={-6} size={116} /><Word t="passt?" s={-1} size={116} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div><Word t="Die" s={T_HIT + 2} size={186} color={GREEN} /><Word t="App" s={T_HIT + 7} size={186} color={GREEN} /></div>
            <div style={{marginTop: 10}}><Word t="schlägt" s={T_HIT + 14} size={116} /><Word t="vor." s={T_HIT + 20} size={116} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <div style={{position: 'absolute', left: GL, right: GL, top: 600, textAlign: 'center', fontFamily: SS.body, fontWeight: 700, fontSize: 32, letterSpacing: 8, color: 'rgba(255,255,255,0.6)', opacity: Math.min(1, cardP * 2)}}>WER IST WEG? · SAMSTAGE</div>
      <div style={{position: 'absolute', left: GL, top: GT, width: GW, height: CH, borderRadius: 52, background: '#fff', boxShadow: '0 50px 110px rgba(0,0,0,0.6)', opacity: Math.min(1, cardP * 2), transform: `translateY(${(1 - cardP) * 80}px)`}} />
      {/* Kopfzeile */}
      {DAYS.map((d, c) => {
        const dim = c === WIN ? 1 : 1 - fade * 0.8;
        return (
          <div key={d} style={{position: 'absolute', left: colX(c) - COLW / 2, top: GT + 18, width: COLW, height: HEADH - 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, cardP * 2) * dim}}>
            <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: '#6a4fc8'}}>SA</div>
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 38, letterSpacing: -1, color: '#16151c'}}>{d}</div>
          </div>
        );
      })}
      {/* Zeilen */}
      {PEOPLE.map((p, r) => {
        const rs = T_FILL + r * ROW;
        const top = GT + HEADH + r * ROWH;
        const np = pop(f, 8 + r * 3, 12, 140);
        return (
          <React.Fragment key={p.n}>
            <div style={{position: 'absolute', left: GL + 40, top, height: ROWH, width: NAMEW, display: 'flex', alignItems: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 54, color: '#16151c', letterSpacing: -1, opacity: Math.min(1, np * 2) * (1 - fade * 0.15)}}>{p.n}</div>
            {p.away.map((a, c) => {
              const cs = rs + c * 3;
              const cp = pop(f, cs, 9, 200);
              const isWin = c === WIN;
              const dim = isWin ? 1 : 1 - fade * 0.8;
              const sz = 90 * (isWin && hit ? 1 + 0.12 * win : 1);
              const shown = f >= cs;
              return (
                <div key={c} style={{position: 'absolute', left: colX(c) - sz / 2, top: top + ROWH / 2 - sz / 2, width: sz, height: sz, borderRadius: 30,
                  background: !shown ? '#f0eff4' : a ? '#ffe4e1' : '#e4f7ec',
                  border: shown ? `4px solid ${a ? CORAL : GREEN}` : '4px solid #e6e4ec',
                  color: a ? '#d2453b' : '#1b8a50', fontFamily: SS.head, fontWeight: 700, fontSize: 56,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: dim * Math.min(1, cardP * 2),
                  transform: `scale(${shown ? 0.7 + 0.3 * cp : 1})`}}>{shown ? (a ? '✕' : '✓') : ''}</div>
              );
            })}
          </React.Fragment>
        );
      })}
      {/* Zähler "weg" */}
      {f >= T_COUNT - 10 ? (
        <>
          <div style={{position: 'absolute', left: GL + 40, top: GT + HEADH + ROWH * 5 + 16, width: NAMEW, height: 100, display: 'flex', alignItems: 'center', fontFamily: SS.body, fontWeight: 700, fontSize: 38, letterSpacing: 4, color: '#8a8794', opacity: Math.min(1, pop(f, T_COUNT - 6) * 2)}}>WEG</div>
          {DAYS.map((_, c) => {
            const n = PEOPLE.filter((p) => p.away[c]).length;
            const cp = pop(f, T_COUNT + c * 2, 9, 180);
            const isWin = c === WIN;
            return (
              <div key={c} style={{position: 'absolute', left: colX(c) - COLW / 2, top: GT + HEADH + ROWH * 5 + 16, width: COLW, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 72, letterSpacing: -2,
                color: n === 0 ? GREEN : CORAL, opacity: Math.min(1, cp * 2) * (isWin ? 1 : 1 - fade * 0.8), transform: `scale(${(0.6 + 0.4 * cp) * (isWin && hit ? 1 + 0.25 * win : 1)})`}}>{n}</div>
            );
          })}
        </>
      ) : null}
      {/* Gewinner-Spalte */}
      {hit ? (
        <div style={{position: 'absolute', left: wx - COLW / 2 - 8, top: GT + 8, width: COLW + 16, height: CH - 16, borderRadius: 44, border: `6px solid ${GREEN}`, background: 'rgba(62,200,120,0.12)',
          boxShadow: '0 0 90px rgba(62,200,120,0.7), inset 0 0 50px rgba(62,200,120,0.25)', opacity: Math.min(1, win * 1.5), transform: `scale(${0.9 + 0.1 * win})`}} />
      ) : null}
      {hit && ring < 1 ? <div style={{position: 'absolute', left: wx - ring * 900, top: wy - ring * 900, width: ring * 1800, height: ring * 1800, borderRadius: '50%', border: `${18 * (1 - ring)}px solid rgba(62,200,120,${0.9 * (1 - ring)})`}} /> : null}
      {hit && ring < 1 ? Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = 110 + ring * 520;
        return <div key={i} style={{position: 'absolute', left: wx + Math.cos(a) * r - 12, top: wy + Math.sin(a) * r - 12, width: 24, height: 24, borderRadius: 12, background: i % 2 ? '#ffcf5a' : GREEN, opacity: Math.max(0, 1 - ring * 1.1)}} />;
      }) : null}
      {hit ? (
        <div style={{position: 'absolute', left: 90, right: 90, top: GT + CH + 56, borderRadius: 52, background: '#fff', boxSizing: 'border-box', padding: '28px 44px 30px', boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(124,92,255,0.45)',
          opacity: Math.min(1, toast * 2), transform: `translateY(${(1 - toast) * 120}px) scale(${0.92 + 0.08 * toast})`}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: '#6a4fc8'}}>TERMINVORSCHLAG</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8}}>
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 84, color: '#16151c', letterSpacing: -2, whiteSpace: 'nowrap'}}>Sa 23.1.</div>
            <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 44, color: '#1b8a50', whiteSpace: 'nowrap'}}>passt für 5 von 5</div>
          </div>
          <div style={{marginTop: 16, height: 104, borderRadius: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 50, color: '#fff', background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`,
            transform: `scale(${1 - (f >= T_TAP ? Math.max(0, 1 - (f - T_TAP) / 8) * 0.06 : 0)})`, boxShadow: f >= T_TAP && f < T_TAP + 12 ? '0 0 60px rgba(124,92,255,0.9)' : 'none'}}>Termin annehmen</div>
        </div>
      ) : null}
      <AbsoluteFill style={{background: 'rgba(62,200,120,0.5)', opacity: flash * 0.6, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 64, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotTermin: React.FC = () => (
  <Frame dark total={SS_TERMIN_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Der Tag'}], [{t: 'passt.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
