import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_STILLE_FRAMES = 300;
const T_SORT = 100; // Kachelhaufen sortiert sich in drei Spalten
const T_TAP = 165; // „Alle 4 erinnern“
const T_OUT = 220;

type St = 'ja' | 'nein' | 'offen';
const PEOPLE: {n: string; st: St}[] = [
  {n: 'Jonas', st: 'ja'}, {n: 'Mara', st: 'offen'}, {n: 'Ben', st: 'nein'},
  {n: 'Ali', st: 'offen'}, {n: 'Lea', st: 'ja'}, {n: 'Sara', st: 'ja'},
  {n: 'Nina', st: 'nein'}, {n: 'Tom', st: 'offen'}, {n: 'Lisa', st: 'ja'},
  {n: 'Emre', st: 'ja'}, {n: 'Paul', st: 'nein'}, {n: 'Finn', st: 'offen'},
];
const COLS: {st: St; t: string; c: string}[] = [
  {st: 'ja', t: 'Zugesagt', c: GREEN}, {st: 'nein', t: 'Abgesagt', c: '#a7a3b8'}, {st: 'offen', t: 'Offen', c: CORAL},
];
const X = [50, 385, 720];
const W = 310;
const H = 128;

const Bell: React.FC<{c: string; size: number}> = ({c, size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={c}><path d="M12 2a6 6 0 0 0-6 6v4.5L4 16v1.5h16V16l-2-3.5V8a6 6 0 0 0-6-6zm-2.5 17a2.5 2.5 0 0 0 5 0z" /></svg>
);

const Tile: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const {n, st} = PEOPLE[i];
  const col = COLS.findIndex((c) => c.st === st);
  const row = PEOPLE.slice(0, i).filter((p) => p.st === st).length;
  const inP = pop(f, -14 + i * 2, 11, 170);
  const m = pop(f, T_SORT + i * 2, 14, 120);
  const gx = X[i % 3] + Math.sin(i * 2.7) * 8;
  const gy = 690 + Math.floor(i / 3) * 184 + Math.cos(i * 1.9) * 16;
  const x = gx + (X[col] - gx) * m;
  const y = gy + (680 + row * 148 - gy) * m;
  const rot = Math.sin(i * 4.1) * 6 * (1 - m) + (f < T_SORT ? Math.sin(f * 0.11 + i) * 1.5 : 0);
  const arrive = T_TAP + 20 + row * 5;
  const rung = st === 'offen' && f >= arrive;
  const hot = st === 'offen' && f >= T_SORT + 30 && !rung ? 0.5 + 0.5 * Math.sin(f * 0.32) : 0;
  const bump = rung ? 1 + 0.12 * Math.max(0, 1 - (f - arrive) / 12) : 1;
  const sorted = m > 0.5;
  const dim = sorted && st !== 'offen' ? 0.72 : 1;
  const bg = st === 'ja' ? '#e9f8f0' : st === 'nein' ? '#eeedf2' : sorted ? '#fff1ef' : '#fff';
  const edge = st === 'ja' ? GREEN : st === 'nein' ? '#c3bfd0' : rung ? SS.purple : sorted ? CORAL : '#c3bfd0';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, boxSizing: 'border-box', borderRadius: 36, background: rung ? '#e9e3ff' : bg, border: `4px solid ${edge}`,
      display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: Math.min(1, inP * 2) * dim, transform: `rotate(${rot}deg) scale(${(0.6 + 0.4 * inP) * bump})`,
      boxShadow: hot ? `0 0 ${30 + hot * 55}px rgba(255,138,128,${0.45 + hot * 0.3})` : '0 18px 44px rgba(0,0,0,0.4)'}}>
      <div style={{width: 68, height: 68, borderRadius: 34, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 42,
        background: rung ? SS.purple : st === 'ja' ? GREEN : st === 'nein' ? '#8b879a' : CORAL, color: '#fff'}}>
        {rung ? <Bell c="#fff" size={46} /> : st === 'ja' ? '✓' : st === 'nein' ? '✕' : '…'}
      </div>
      <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 60, color: '#16151c', letterSpacing: -1}}>{n}</div>
    </div>
  );
};

const row: React.CSSProperties = {whiteSpace: 'nowrap'};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sorted = f >= T_SORT;
  const hit = shake(f, T_SORT, 24);
  const hit2 = shake(f, T_TAP, 16);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = sorted ? Math.max(0, 1 - (f - T_SORT) / 9) : 0;
  const shock = sorted ? tween(f, T_SORT, T_SORT + 26, 0, 1, easeInOut) : 0;
  const btn = pop(f, T_SORT + 36, 10, 160);
  const sent = f >= T_TAP;
  const press = f >= T_TAP - 5 && f < T_TAP + 5 ? 0.93 : 1;
  const ring = tween(f, T_TAP, T_TAP + 22, 0, 1, easeInOut);
  const toast = pop(f, T_TAP + 22);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x + hit2.x}px, ${hit.y + hit2.y}px) scale(${1 + drift * 0.035})`}}>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', lineHeight: 1.08}}>
        {!sorted ? (
          <>
            <div style={row}><Word t="Schweigen" s={-16} size={166} /></div>
            <div style={row}><Word t="ist" s={-12} size={142} /><Word t="kein" s={-8} size={142} /><Word t="Ja." s={8} size={142} color={CORAL} /></div>
          </>
        ) : (
          <>
            <div style={row}><Word t="Du" s={T_SORT + 4} size={122} /><Word t="siehst," s={T_SORT + 9} size={122} /></div>
            <div style={row}><Word t="wer" s={T_SORT + 15} size={122} /><Word t="schweigt." s={T_SORT + 20} size={122} color={CORAL} /></div>
          </>
        )}
      </div>
      <BrandMark />
      {!sorted ? <div style={{position: 'absolute', top: 580, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 52, color: SS.lilac}}>Training am Freitag</div> : null}
      {sorted && COLS.map((c, k) => {
        const p = pop(f, T_SORT + 8 + k * 5);
        return <div key={c.st} style={{position: 'absolute', left: X[k], width: W, top: 560, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: c.c,
          paddingBottom: 12, borderBottom: `8px solid ${c.c}`, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)`}}>{c.t}</div>;
      })}
      {PEOPLE.map((p, i) => <Tile key={p.n} i={i} />)}
      {f >= T_SORT + 36 ? (
        <div style={{position: 'absolute', left: 110, right: 110, top: 1440, height: 140, borderRadius: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22,
          background: sent ? GREEN : SS.purple, color: sent ? '#07301b' : '#fff', fontFamily: SS.head, fontWeight: 700, fontSize: 64, opacity: Math.min(1, btn * 2),
          transform: `scale(${(0.7 + 0.3 * btn) * press})`, boxShadow: sent ? '0 0 80px rgba(62,200,120,0.5)' : '0 0 80px rgba(124,92,255,0.65)'}}>
          {sent ? '✓ Gesendet' : <><Bell c="#fff" size={62} />Alle 4 erinnern</>}
          {sent && ring < 1 ? <div style={{position: 'absolute', inset: -ring * 80, borderRadius: 160, border: `${12 * (1 - ring)}px solid ${GREEN}`, opacity: 1 - ring}} /> : null}
        </div>
      ) : null}
      {/* Glocken fliegen vom Knopf zu den Offenen */}
      {[0, 1, 2, 3].map((k) => {
        const s = T_TAP + 6 + k * 5;
        const q = tween(f, s, s + 14, 0, 1, easeInOut);
        if (q <= 0 || q >= 1) return null;
        const ex = X[2] + 56, ey = 680 + k * 148 + 64;
        return <div key={k} style={{position: 'absolute', left: 540 + (ex - 540) * q - 40 + Math.sin(q * Math.PI) * 120, top: 1500 + (ey - 1500) * q - 40,
          width: 80, height: 80, borderRadius: 40, background: SS.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(124,92,255,0.9)'}}><Bell c="#fff" size={52} /></div>;
      })}
      <div style={{position: 'absolute', top: 1615, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 46, color: 'rgba(255,255,255,0.85)', opacity: Math.min(1, toast * 2)}}>Erinnerung an 4 Personen gesendet</div>
      {sorted && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 950, top: 960 - shock * 950, width: shock * 1900, height: shock * 1900, borderRadius: '50%', border: `${12 * (1 - shock)}px solid rgba(201,188,255,${0.9 * (1 - shock)})`}} /> : null}
      <AbsoluteFill style={{background: 'rgba(160,130,255,0.45)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotStillePremium: React.FC = () => (
  <Frame dark total={SS_STILLE_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Einmal'}], [{t: 'erinnern.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
