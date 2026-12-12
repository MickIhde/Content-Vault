/**
 * SafeSlot-Reels im echten SafeSlot-Look:
 * flache Farbflächen (Dunkel #141317 / Lila #6A4FC8 / Hell #EDEDED), große Ton-in-Ton-Kreise,
 * Lexend für Headlines, Outfit für Text, Koralle #FF8A80 für das "Problem"-Wort.
 * Jedes Reel hat einen eigenen Hook-Mechanismus und einen eigenen Übergang.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {
  dark: '#141317',
  light: '#EDEDED',
  ink: '#3A3A3A',
  acc: '#6A4FC8',
  accDeep: '#4B32A0',
  green: '#1B6B3A',
  greenSoft: '#D6EEDD',
  red: '#FF8A80',
  empty: '#F5F5F5',
  out: '#DEDEDE',
  white: '#FFFFFF',
};
export const H = 'Lexend';
export const B = 'Outfit';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const eo = Easing.bezier(0.16, 1, 0.3, 1);
export const eio = Easing.bezier(0.65, 0, 0.35, 1);
export const tw = (f: number, a: number, b: number, from = 0, to = 1, e = eo) => interpolate(f, [a, b], [from, to], {...cl, easing: e});
export const useSpring = (start: number, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - start, fps, config: {damping, stiffness: 160, mass: 0.7}});
};

/* ---------- Basis ---------- */

/** Flacher Hintergrund mit großen, langsam treibenden Ton-in-Ton-Kreisen (wie in den bisherigen SafeSlot-Reels) */
export const Bg: React.FC<{color: string; tone?: string; spots?: [number, number, number][]}> = ({color, tone, spots}) => {
  const t = useCurrentFrame() / 30;
  const s = spots ?? [
    [150, 300, 320],
    [950, 1500, 380],
    [820, 260, 240],
    [100, 1720, 300],
  ];
  const tn = tone ?? (color === C.light ? 'rgba(0,0,0,0.045)' : 'rgba(255,255,255,0.075)');
  return (
    <AbsoluteFill style={{background: color, overflow: 'hidden'}}>
      {s.map(([x, y, r], i) => (
        <div key={i} style={{position: 'absolute', width: r * 2, height: r * 2, borderRadius: '50%', background: tn,
          left: x - r + 40 * Math.sin(t * 0.7 + i * 1.7), top: y - r + 40 * Math.cos(t * 0.6 + i * 2.3)}} />
      ))}
    </AbsoluteFill>
  );
};

export const Icon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <rect width="40" height="40" rx="10" fill={C.acc} />
    <rect x="9" y="11.5" width="22" height="17" rx="6" fill="none" stroke="#fff" strokeWidth="2.75" />
    <polyline points="15,20.25 18.5,23.75 25,17" fill="none" stroke="#fff" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Wordmark: React.FC<{fs: number; color?: string}> = ({fs, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: fs * 0.25, justifyContent: 'center'}}>
    <Icon size={fs * 1.15} />
    <span style={{fontFamily: H, fontWeight: 700, fontSize: fs, color, letterSpacing: -fs * 0.02}}>Safeslot</span>
  </div>
);

export type Line = {t: string; c?: string};
/** Zeilen gleiten aus einer Maske hoch. start < 0 → beim ersten Frame schon da. */
export const Lines: React.FC<{lines: Line[]; start: number; size: number; color: string; gap?: number; stagger?: number; align?: 'center' | 'left'}> = ({
  lines, start, size, color, stagger = 4, align = 'center',
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{textAlign: align}}>
      {lines.map((l, i) => {
        const p = tw(f, start + i * stagger, start + i * stagger + 16);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.12, marginBottom: -size * 0.1}}>
            <div style={{fontFamily: H, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.025, color: l.c ?? color,
              transform: `translateY(${(1 - p) * 110}%)`, whiteSpace: 'nowrap'}}>
              {l.t}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Sub: React.FC<{text: string; start: number; color: string; size?: number}> = ({text, start, color, size = 42}) => {
  const f = useCurrentFrame();
  const p = tw(f, start, start + 14);
  return <div style={{fontFamily: B, fontWeight: 500, fontSize: size, color, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, textAlign: 'center'}}>{text}</div>;
};

export const Label: React.FC<{text: string; color: string}> = ({text, color}) => (
  <div style={{position: 'absolute', bottom: 120, width: '100%', textAlign: 'center', fontFamily: B, fontWeight: 600, fontSize: 24, letterSpacing: 6, textTransform: 'uppercase', color}}>{text}</div>
);

/** Abschluss: Logo + Claim + Pill. Kommt per Kreis-Wipe vom Punkt (ox, oy) */
export const Outro: React.FC<{start: number; ox: number; oy: number; claim: Line[]; pill: string}> = ({start, ox, oy, claim, pill}) => {
  const f = useCurrentFrame();
  const logo = useSpring(start + 14);
  const pp = useSpring(start + 34, 18);
  if (f < start) return null;
  const r = tw(f, start, start + 22, 0, 2300, eio);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at ${ox}px ${oy}px)`}}>
      <Bg color={C.light} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 56}}>
        <div style={{transform: `scale(${logo})`}}>
          <Wordmark fs={96} />
        </div>
        <Lines lines={claim} start={start + 20} size={66} color={C.ink} />
        <div style={{transform: `scale(${pp})`, padding: '24px 44px', borderRadius: 999, background: C.acc, color: '#fff', fontFamily: B, fontWeight: 600, fontSize: 36}}>{pill}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Letzte Frames blenden in die Hook-Farbe → sauberer Loop */
export const LoopFade: React.FC<{total: number; color: string}> = ({total, color}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: color, opacity: tw(f, total - 8, total, 0, 1, eio), pointerEvents: 'none'}} />;
};

const AV = ['#6A4FC8', '#8C74DA', '#4B32A0', '#B3A3EA', '#2E2350', '#9A88E0'];
export const Avatar: React.FC<{name: string; i: number; size?: number}> = ({name, i, size = 64}) => (
  <div style={{width: size, height: size, borderRadius: '50%', background: AV[i % AV.length], color: '#fff', fontFamily: H, fontWeight: 600,
    fontSize: size * 0.4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    {name[0]}
  </div>
);

export const Bubble: React.FC<{who: string; text: string; i: number; dark?: boolean; textColor?: string; style?: React.CSSProperties}> = ({who, text, i, dark, textColor, style}) => (
  <div style={{display: 'flex', gap: 18, alignItems: 'flex-end', ...style}}>
    <Avatar name={who} i={i} size={60} />
    <div style={{padding: '20px 28px', borderRadius: '30px 30px 30px 8px', background: dark ? '#26242C' : C.white, maxWidth: 720,
      boxShadow: dark ? 'none' : '0 2px 0 rgba(0,0,0,0.05)'}}>
      <div style={{fontFamily: B, fontWeight: 600, fontSize: 24, color: AV[(i + 1) % AV.length], marginBottom: 4}}>{who}</div>
      <div style={{fontFamily: B, fontWeight: 500, fontSize: 38, color: textColor ?? (dark ? '#fff' : C.ink), whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  </div>
);

/* =====================================================================
   1) ZÄHLER → SOG
   Hook: riesiger roter Ungelesen-Zähler rast hoch. Übergang: alle Nachrichten
   werden in die Mitte gesaugt, ein lila Kreis frisst das Chaos.
   ===================================================================== */
export const FLAT_ZAEHLER_FRAMES = 300;
const CHAOS: [string, string][] = [
  ['Jan', 'Wer kommt Donnerstag?'],
  ['Petra', 'Ich erst ab 19 Uhr'],
  ['Tom', 'Welcher Donnerstag?'],
  ['Lisa', 'Wer nimmt mich mit?'],
  ['Basti', 'Halle gebucht??'],
  ['Jan', 'Dann lieber Freitag?'],
  ['Petra', 'Freitag geht nicht'],
  ['Tom', 'Bin raus'],
  ['Lisa', 'Hä? Wer kommt jetzt?'],
  ['Mia', 'Sorry, zu spät gelesen'],
];
const POS: [number, number, number][] = [
  [-60, 260, -4], [380, 420, 3], [-20, 1270, 2], [300, 1430, -3], [40, 1590, 4],
  [420, 300, -2], [-80, 1110, -3], [460, 1180, 2], [100, 140, 3], [260, 1720, -2],
];

export type ZaehlerProps = {from: number; to: number; unit: string; hookLine: string; label: string; chaos: [string, string][];
  appLines: string[]; eventWhen: string; eventTitle: string; yesMax: number; sub: string; claim: Line[]; pill: string};
export const zaehlerDefaults: ZaehlerProps = {from: 173, to: 247, unit: 'Ungelesen', hookLine: 'Für ein Training.', label: 'Beispiel', chaos: CHAOS,
  appLines: ['Eine Frage.', 'Eine Antwort.'], eventWhen: 'Donnerstag · 19:00', eventTitle: 'Training', yesMax: 18, sub: 'Keiner muss mehr nachfragen.',
  claim: [{t: 'Weniger Chat.'}, {t: 'Mehr Verein.', c: C.acc}], pill: 'Kostenlos starten · safeslot.de'};
export const FlatZaehler: React.FC<Partial<ZaehlerProps>> = (props) => {
  const P = {...zaehlerDefaults, ...props};
  const f = useCurrentFrame();
  const T_SUCK = 96;
  const T_APP = 128;
  const n = Math.round(interpolate(f, [0, 90], [P.from, P.to], {...cl, easing: Easing.out(Easing.quad)}));
  const suck = tw(f, T_SUCK, T_SUCK + 26, 0, 1, Easing.in(Easing.cubic));
  const circle = tw(f, T_SUCK + 18, T_APP + 8, 0, 1500, eio);
  const pulse = 1 + 0.04 * Math.sin(f * 0.9) * (f < T_SUCK ? 1 : 0);
  const card = useSpring(T_APP + 4, 16);
  const yes = Math.round(tw(f, T_APP + 26, T_APP + 70, 0, P.yesMax, (x) => x));
  return (
    <AbsoluteFill>
      <Bg color={C.dark} />
      {/* Chaos-Bubbles um den Zähler */}
      {P.chaos.slice(0, 10).map(([who, t], i) => {
        const appear = tw(f, 4 + i * 8, 12 + i * 8);
        const [x, y, rot] = POS[i];
        const dx = (540 - (x + 300)) * suck;
        const dy = (900 - y) * suck;
        return (
          <div key={i} style={{position: 'absolute', left: x + dx, top: y + dy, opacity: appear * (1 - suck),
            transform: `rotate(${rot * (1 - suck)}deg) scale(${(0.85 + 0.15 * appear) * (1 - suck * 0.8)})`}}>
            <Bubble who={who} text={t} i={i} dark />
          </div>
        );
      })}
      {/* Hook: Zähler */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${(1 - suck) * pulse})`, opacity: 1 - suck}}>
        <div style={{fontFamily: B, fontWeight: 600, fontSize: 40, letterSpacing: 8, color: C.red, textTransform: 'uppercase'}}>{P.unit}</div>
        <div style={{fontFamily: H, fontWeight: 700, fontSize: 330, lineHeight: 1, letterSpacing: -14, color: C.red, fontVariantNumeric: 'tabular-nums'}}>{n}</div>
        <div style={{fontFamily: H, fontWeight: 700, fontSize: 84, color: '#fff', letterSpacing: -2}}>{P.hookLine}</div>
      </AbsoluteFill>
      {P.label ? <Label text={P.label} color="rgba(255,255,255,0.3)" /> : null}
      {/* Lila Kreis frisst das Chaos */}
      <div style={{position: 'absolute', left: 540 - circle, top: 900 - circle, width: circle * 2, height: circle * 2, borderRadius: '50%', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: circle - 540, top: circle - 900, width: 1080, height: 1920}}>
          <Bg color={C.acc} />
          <div style={{position: 'absolute', top: 260, width: '100%'}}>
            <Lines lines={P.appLines.map((t) => ({t}))} start={T_APP + 2} size={104} color="#fff" />
          </div>
          {/* Event-Karte */}
          <div style={{position: 'absolute', left: 90, top: 660, width: 900, padding: 50, borderRadius: 44, background: '#fff', transform: `scale(${card}) rotate(${(1 - card) * -4}deg)`}}>
            <div style={{fontFamily: B, fontWeight: 600, fontSize: 28, letterSpacing: 4, color: '#8a8a8a', textTransform: 'uppercase'}}>{P.eventWhen}</div>
            <div style={{fontFamily: H, fontWeight: 700, fontSize: 64, color: C.ink, marginTop: 6, letterSpacing: -1.5}}>{P.eventTitle}</div>
            <div style={{display: 'flex', gap: 20, marginTop: 34}}>
              <div style={{flex: 1, padding: '26px 0', borderRadius: 24, background: C.greenSoft, color: C.green, textAlign: 'center', fontFamily: H, fontWeight: 700, fontSize: 44}}>{yes} Zusagen</div>
              <div style={{flex: 1, padding: '26px 0', borderRadius: 24, background: C.empty, color: C.ink, textAlign: 'center', fontFamily: H, fontWeight: 700, fontSize: 44}}>{Math.round(yes / 6)} Absagen</div>
            </div>
            <div style={{display: 'flex', marginTop: 34}}>
              {Array.from({length: 9}).map((_, i) => {
                const p = tw(f, T_APP + 26 + i * 5, T_APP + 36 + i * 5);
                return <div key={i} style={{marginLeft: i ? -16 : 0, transform: `scale(${p})`, border: '5px solid #fff', borderRadius: '50%'}}><Avatar name={'JPTLBMSKA'[i]} i={i} size={78} /></div>;
              })}
            </div>
          </div>
          <div style={{position: 'absolute', top: 1340, width: '100%'}}>
            <Sub text={P.sub} start={T_APP + 60} color="rgba(255,255,255,0.85)" size={46} />
          </div>
        </div>
      </div>
      <Outro start={226} ox={540} oy={1200} claim={P.claim} pill={P.pill} />
      <LoopFade total={FLAT_ZAEHLER_FRAMES} color={C.dark} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   2) "DIESE 4 NACHRICHTEN" → WISCH
   Hook: Wiedererkennung. 4 Nachrichten fallen nacheinander rein, Zähler 1/4…4/4.
   Übergang: lila Balken wischt von rechts rein und schiebt alles raus.
   ===================================================================== */
export const FLAT_VIER_FRAMES = 300;
const VIER: [string, string][] = [
  ['Jan', 'Wer kommt Donnerstag?'],
  ['Tom', 'Welcher Donnerstag?'],
  ['Basti', 'Hat jemand die Halle gebucht?'],
  ['Lisa', 'Hä? Wer kommt jetzt?'],
];
const STEPS = ['Training anlegen', 'Alle tippen Ja oder Nein', 'Ihr seht sofort, wer kommt'];

export type VierProps = {hook: Line[]; items: [string, string][]; after: Line[]; steps: string[]; claim: Line[]; pill: string};
export const vierDefaults: VierProps = {hook: [{t: 'Jeder Vereinschat'}, {t: 'hat diese'}, {t: '4 Nachrichten.', c: C.acc}], items: VIER,
  after: [{t: 'Mit Safeslot'}, {t: 'gibt es nur noch'}, {t: 'eine.'}], steps: STEPS, claim: [{t: 'Schluss mit'}, {t: 'Rumfragen.', c: C.acc}], pill: 'Kostenlos starten · safeslot.de'};
export const FlatVier: React.FC<Partial<VierProps>> = (props) => {
  const P = {...vierDefaults, ...props};
  const N = P.items.length;
  const f = useCurrentFrame();
  const T_WIPE = 124;
  const count = Math.min(N, Math.max(0, Math.floor((f - 8) / 22) + 1));
  const wipe = tw(f, T_WIPE, T_WIPE + 20, 0, 1, eio);
  const strike = tw(f, T_WIPE - 22, T_WIPE - 4, 0, 1, eio);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${-wipe * 1080}px)`}}>
        <Bg color={C.light} />
        <div style={{position: 'absolute', top: 230, width: '100%'}}>
          <Lines lines={P.hook} start={-20} stagger={2} size={100} color={C.ink} />
        </div>
        <div style={{position: 'absolute', top: 760, left: 80, right: 80}}>
          {P.items.slice(0, 4).map(([who, t], i) => {
            const s = useSpring(8 + i * 22, 12);
            const last = i === N - 1;
            return (
              <div key={i} style={{marginBottom: 34, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -80}px) rotate(${(1 - s) * (i % 2 ? 4 : -4)}deg)`, position: 'relative'}}>
                <Bubble who={who} text={t} i={i} textColor={last ? '#E5534B' : undefined} />
                <div style={{position: 'absolute', left: 78, top: 74, height: 6, borderRadius: 3, background: C.acc, width: `${strike * 520}px`, opacity: strike > 0 ? 1 : 0}} />
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', right: 70, top: 640, fontFamily: H, fontWeight: 700, fontSize: 64, color: C.acc}}>{count}/{N}</div>
      </AbsoluteFill>
      {/* Wisch: lila Fläche von rechts */}
      <AbsoluteFill style={{transform: `translateX(${(1 - wipe) * 1080}px)`}}>
        <Bg color={C.acc} />
        <div style={{position: 'absolute', top: 260, left: 90}}>
          <Lines lines={P.after} start={T_WIPE + 10} size={96} color="#fff" align="left" />
        </div>
        <div style={{position: 'absolute', top: 820, left: 90, right: 90}}>
          {P.steps.slice(0, 3).map((s, i) => {
            const p = useSpring(T_WIPE + 36 + i * 14, 16);
            const line = tw(f, T_WIPE + 40 + i * 14, T_WIPE + 60 + i * 14);
            return (
              <div key={s} style={{display: 'flex', gap: 34, alignItems: 'center', height: 170, position: 'relative'}}>
                {i < P.steps.length - 1 ? <div style={{position: 'absolute', left: 41, top: 106, width: 4, height: 110 * line, background: 'rgba(255,255,255,0.4)'}} /> : null}
                <div style={{width: 86, height: 86, borderRadius: '50%', background: '#fff', color: C.acc, fontFamily: H, fontWeight: 700, fontSize: 42,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>{i + 1}</div>
                <div style={{fontFamily: H, fontWeight: 600, fontSize: 52, color: '#fff', opacity: p, transform: `translateX(${(1 - p) * 40}px)`, whiteSpace: 'nowrap'}}>{s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <Outro start={228} ox={980} oy={180} claim={P.claim} pill={P.pill} />
      <LoopFade total={FLAT_VIER_FRAMES} color={C.light} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   3) "DIESE TABELLE LÜGT" → SCHWERKRAFT
   Hook: provokante Aussage über eine Excel-Tabelle, Fehler blinken rot auf.
   Übergang: alle Zellen fallen nach unten weg, darunter liegt Safeslot.
   ===================================================================== */
export const FLAT_TABELLE_FRAMES = 300;
const ROWS: [string, string, string][] = [
  ['Name', 'Stunden', 'Stand'],
  ['Jonas', '8', 'März'],
  ['Lea', '??', 'März'],
  ['Ben', '3 (?)', 'Zettel'],
  ['Sophie', '10', 'Juni'],
  ['Nina', '—', '—'],
  ['Finn', '6', 'März'],
];
const BAD = new Set(['2-1', '3-1', '3-2', '5-1', '5-2', '1-2', '6-2']);
const HOURS: [string, number][] = [['Jonas', 10], ['Lea', 7], ['Ben', 4], ['Sophie', 10], ['Nina', 6], ['Finn', 9]];

export type TabelleProps = {hook: Line[]; rows: [string, string, string][]; bad: string[]; after: Line[]; hours: [string, number][]; goal: number; sub: string; claim: Line[]; pill: string};
export const tabelleDefaults: TabelleProps = {hook: [{t: 'Diese Tabelle'}, {t: 'lügt.', c: '#E5534B'}], rows: ROWS, bad: [...BAD], after: [{t: 'Die hier'}, {t: 'nicht.', c: '#9F8BEA'}],
  hours: HOURS, goal: 10, sub: 'Jedes Mitglied trägt selbst ein. Immer aktuell.', claim: [{t: 'Arbeitsstunden,'}, {t: 'die stimmen.', c: C.acc}], pill: 'Kostenlos starten · safeslot.de'};
export const FlatTabelle: React.FC<Partial<TabelleProps>> = (props) => {
  const P = {...tabelleDefaults, ...props};
  const BADS = new Set(P.bad);
  const BADL = [...P.bad];
  const f = useCurrentFrame();
  const T_FALL = 100;
  const W = [330, 270, 270];
  return (
    <AbsoluteFill>
      {/* Darunter: Safeslot (dunkel) */}
      <Bg color={C.dark} />
      <div style={{position: 'absolute', top: 230, width: '100%'}}>
        {f > T_FALL + 20 ? <Lines lines={P.after} start={T_FALL + 22} size={120} color="#fff" /> : null}
      </div>
      <div style={{position: 'absolute', top: 640, left: 90, right: 90}}>
        {P.hours.slice(0, 6).map(([n, h], i) => {
          const p = useSpring(T_FALL + 40 + i * 6, 18);
          const fill = tw(f, T_FALL + 50 + i * 6, T_FALL + 90 + i * 6, 0, Math.min(1, h / P.goal));
          const done = h >= P.goal;
          return (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 26, opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
              <Avatar name={n} i={i} size={70} />
              <div style={{flex: 1}}>
                <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: B, fontWeight: 600, fontSize: 36, color: '#fff'}}>
                  <span>{n}</span>
                  <span style={{color: done ? '#7FD39B' : 'rgba(255,255,255,0.6)'}}>{Math.round(fill * P.goal)} / {P.goal} h</span>
                </div>
                <div style={{marginTop: 12, height: 18, borderRadius: 9, background: '#2A2830', overflow: 'hidden'}}>
                  <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 9, background: done ? '#3FA866' : C.acc}} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 1510, width: '100%'}}>
        <Sub text={P.sub} start={T_FALL + 96} color="rgba(255,255,255,0.75)" size={40} />
      </div>
      {/* Hook-Ebene: helle Fläche + Tabelle, fällt weg */}
      {f < T_FALL + 60 ? (
        <>
          <div style={{position: 'absolute', inset: 0, transform: `translateY(${tw(f, T_FALL + 4, T_FALL + 34, 0, 1920, Easing.in(Easing.cubic))}px)`}}>
            <Bg color={C.light} />
            <div style={{position: 'absolute', top: 230, width: '100%'}}>
              <Lines lines={P.hook} start={-20} stagger={3} size={124} color={C.ink} />
            </div>
          </div>
          <div style={{position: 'absolute', top: 700, left: 105}}>
            {P.rows.slice(0, 7).map((row, r) => (
              <div key={r} style={{display: 'flex'}}>
                {row.map((cell, c) => {
                  const k = `${r}-${c}`;
                  const bad = BADS.has(k);
                  const flash = bad ? tw(f, 18 + BADL.indexOf(k) * 7, 26 + BADL.indexOf(k) * 7) : 0;
                  const seed = (r * 7 + c * 13) % 11;
                  const ft = T_FALL + seed * 2;
                  const fy = tw(f, ft, ft + 26, 0, 1700, Easing.in(Easing.quad));
                  const rot = tw(f, ft, ft + 26, 0, (seed - 5) * 9, Easing.in(Easing.quad));
                  return (
                    <div key={c} style={{width: W[c], height: 104, border: `2px solid ${C.out}`, marginLeft: -2, marginTop: -2, boxSizing: 'border-box',
                      background: r === 0 ? '#E4E4E4' : bad ? `rgba(229,83,75,${0.18 * flash})` : '#fff',
                      fontFamily: r === 0 ? B : 'Arial, sans-serif', fontWeight: r === 0 ? 600 : 400, fontSize: 38,
                      color: bad && flash > 0.5 ? '#C23A33' : C.ink, display: 'flex', alignItems: 'center', padding: '0 24px',
                      transform: `translateY(${fy}px) rotate(${rot}deg)`, outline: bad && flash > 0 ? `4px solid rgba(229,83,75,${flash})` : 'none', outlineOffset: -4}}>
                      {cell}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </>
      ) : null}
      <Outro start={232} ox={540} oy={1920} claim={P.claim} pill={P.pill} />
      <LoopFade total={FLAT_TABELLE_FRAMES} color={C.light} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   4) MAKRO-TAP → ZOOM-OUT
   Hook: ein riesiger Button füllt das Bild, Finger tippt sofort.
   Übergang: Kamera fährt raus – der Button sitzt in der Safeslot-Karte.
   ===================================================================== */
export const FLAT_TAP_FRAMES = 300;
const NAMES = ['Jonas', 'Lea', 'Ben', 'Sophie', 'Nina', 'Finn', 'Mia', 'Tom', 'Lisa', 'Paul', 'Emma', 'Noah'];

export type TapProps = {hook: Line[]; button: string; buttonDone: string; after: Line[]; eventWhen: string; eventTitle: string; max: number; unit: [string, string]; sub: string; claim: Line[]; pill: string};
export const tapDefaults: TapProps = {hook: [{t: 'Ein Tap.'}, {t: 'Statt Rumfragen.'}], button: 'Bin dabei?', buttonDone: '✓ Bin dabei', after: [{t: 'Der Trainer'}, {t: 'weiß es vorher.'}],
  eventWhen: 'Donnerstag · 19:00', eventTitle: 'Training', max: 18, unit: ['Zusage', 'Zusagen'], sub: 'Zu- und Absagen an einem Ort.', claim: [{t: 'Ein Tap'}, {t: 'statt Chaos.', c: C.acc}], pill: 'Kostenlos starten · safeslot.de'};
export const FlatTap: React.FC<Partial<TapProps>> = (props) => {
  const P = {...tapDefaults, ...props};
  const f = useCurrentFrame();
  const T_OUT = 112;
  const tapAt = 14;
  const press = f >= tapAt && f < tapAt + 6 ? 0.94 : 1;
  const done = f >= tapAt + 3;
  const ripple = tw(f, tapAt, tapAt + 18);
  const zoom = tw(f, T_OUT, T_OUT + 34, 2.55, 1, eio);
  const n = Math.min(P.max, Math.max(done ? 1 : 0, Math.round(tw(f, 34, 104, 1, P.max, (x) => x))));
  const headSwap = f >= T_OUT + 20;
  // Button-Mittelpunkt in der Karte: (540, 1135) → im Hook bei (540, 1060)
  return (
    <AbsoluteFill>
      <Bg color={C.acc} />
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 1135px'}}>
        {/* Karte (sichtbar beim Rauszoomen) */}
        <div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 900, borderRadius: 48, background: '#fff', padding: 50, boxSizing: 'border-box', opacity: tw(f, T_OUT, T_OUT + 10)}}>
          <div style={{fontFamily: B, fontWeight: 600, fontSize: 28, letterSpacing: 4, color: '#8a8a8a', textTransform: 'uppercase'}}>{P.eventWhen}</div>
          <div style={{fontFamily: H, fontWeight: 700, fontSize: 64, color: C.ink, marginTop: 6, letterSpacing: -1.5}}>{P.eventTitle}</div>
          <div style={{marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 10, width: 800}}>
            {NAMES.map((nm, i) => {
              const p = tw(f, 34 + i * 6, 44 + i * 6);
              return <div key={nm} style={{transform: `scale(${p})`}}><Avatar name={nm} i={i} size={74} /></div>;
            })}
          </div>
          <div style={{position: 'absolute', left: 50, right: 50, top: 620, fontFamily: H, fontWeight: 700, fontSize: 46, color: C.green}}>
            {n} {P.unit[1]}
          </div>
        </div>
        {/* Der Button */}
        <div style={{position: 'absolute', left: 140, top: 1060, width: 800, height: 150, borderRadius: 40, transform: `scale(${press})`,
          background: done ? C.green : '#fff', color: done ? '#fff' : C.acc, fontFamily: H, fontWeight: 700, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
          {done ? P.buttonDone : P.button}
        </div>
        {/* Tipp-Welle */}
        {f >= tapAt ? (
          <div style={{position: 'absolute', left: 540 - 60 - ripple * 60, top: 1135 - 60 - ripple * 60, width: 120 + ripple * 120, height: 120 + ripple * 120,
            borderRadius: '50%', border: '6px solid #fff', opacity: 1 - ripple}} />
        ) : null}
      </AbsoluteFill>
      {/* Hook-Zähler unter dem Button */}
      <div style={{position: 'absolute', top: 1400, width: '100%', textAlign: 'center', opacity: f < tapAt + 2 ? 0 : 1 - tw(f, T_OUT, T_OUT + 12),
        fontFamily: H, fontWeight: 700, fontSize: 150, letterSpacing: -5, color: '#fff', fontVariantNumeric: 'tabular-nums'}}>
        {n}<span style={{fontSize: 60, letterSpacing: 0, opacity: 0.8}}> {n === 1 ? P.unit[0] : P.unit[1]}</span>
      </div>
      <div style={{position: 'absolute', top: 200, width: '100%'}}>
        {!headSwap ? (
          <Lines lines={P.hook} start={-20} stagger={2} size={110} color="#fff" />
        ) : (
          <Lines lines={P.after} start={T_OUT + 20} size={100} color="#fff" />
        )}
      </div>
      <div style={{position: 'absolute', top: 1620, width: '100%'}}>
        <Sub text={headSwap ? P.sub : ''} start={T_OUT + 40} color="rgba(255,255,255,0.85)" size={44} />
      </div>
      <Outro start={226} ox={540} oy={1135} claim={P.claim} pill={P.pill} />
      <LoopFade total={FLAT_TAP_FRAMES} color={C.acc} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   7) DETAIL-ZOOM → LUPE ÖFFNET SICH (So)
   Hook: eine Lupe zeigt riesig ein kleines Detail (leerer Haken).
   Übergang: die Lupe wächst zum Vollbild und gibt die ganze Karte frei.
   ===================================================================== */
export const FLAT_DETAIL_FRAMES = 300;

/** CTA: dunkle Fläche, große Aufforderung, ein großer Knopf, der angetippt wird */
const DetailOutro: React.FC<{start: number; head: Line[]; button: string; free: string; bio: string}> = ({start, head, button, free, bio}) => {
  const f = useCurrentFrame();
  const btn = useSpring(start + 16, 11);
  const tapAt = start + 40;
  const press = f >= tapAt && f < tapAt + 6 ? 0.93 : 1;
  const ripple = tw(f, tapAt, tapAt + 20);
  if (f < start) return null;
  const r = tw(f, start, start + 18, 0, 2300, eio);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at 192px 1287px)`}}>
      <Bg color={C.dark} />
      <div style={{position: 'absolute', top: 280, width: '100%', opacity: tw(f, start + 8, start + 18)}}>
        <Wordmark fs={72} color="#fff" />
      </div>
      <div style={{position: 'absolute', top: 520, width: '100%'}}>
        <Lines lines={head} start={start + 6} size={116} color="#fff" />
      </div>
      <div style={{position: 'absolute', left: 90, top: 940, width: 900, height: 210, borderRadius: 999, background: C.acc, color: '#fff', fontFamily: H, fontWeight: 700, fontSize: 104,
        letterSpacing: -2, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${btn * press})`}}>{button}</div>
      {f >= tapAt ? (
        <div style={{position: 'absolute', left: 540 - 450 - ripple * 50, top: 940 - ripple * 50, width: 900 + ripple * 100, height: 210 + ripple * 100,
          borderRadius: 999, border: '6px solid #9F8BEA', boxSizing: 'border-box', opacity: 1 - ripple}} />
      ) : null}
      <div style={{position: 'absolute', top: 1240, width: '100%'}}>
        <Sub text={free} start={start + 20} color="#fff" size={52} />
        <div style={{marginTop: 26}}><Sub text={bio} start={start + 26} color="#9F8BEA" size={44} /></div>
      </div>
    </AbsoluteFill>
  );
};

export type DetailProps = {hook: Line[]; hookSub: string; after: Line[]; cardTitle: string; chips: [string, string]; driver: string;
  rows: string[]; amount: string; paid: string; open: string; sumBefore: string; sumAfter: string; sub: string; ctaHead: Line[]; ctaButton: string; ctaFree: string; ctaBio: string; label: string};
export const detailDefaults: DetailProps = {hook: [{t: 'Dein Fahrer'}, {t: 'zahlt drauf.', c: '#FF8A80'}], hookSub: 'Spritgeld fürs Auswärtsspiel: offen.',
  after: [{t: 'Du siehst,'}, {t: 'wer offen ist.'}], cardTitle: 'Fahrgemeinschaft', chips: ['1 von 4 Plätzen frei', '3,50 € pro Person'], driver: 'Gefahren von dir',
  rows: ['Jonas', 'Lea', 'Tom'], amount: '3,50 €', paid: 'Bezahlt', open: 'Offen', sumBefore: '7,00 € von 10,50 € erhalten', sumAfter: '10,50 € von 10,50 € erhalten',
  sub: 'Zahlen per PayPal-Link. Du hakst ab.', ctaHead: [{t: 'Nächste Fahrt?'}, {t: 'Trag sie ein.'}], ctaButton: 'safeslot.de', ctaFree: 'Kostenlos bis 25 Mitglieder', ctaBio: 'Link in der Bio', label: 'Beispielszene'};

const Tick: React.FC<{on: boolean; scale?: number}> = ({on, scale = 1}) => (
  <div style={{width: 68, height: 68, borderRadius: 18, boxSizing: 'border-box', background: on ? '#3FA866' : '#fff', border: on ? 'none' : '7px solid #E5534B',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${scale})`, flexShrink: 0}}>
    {on ? <svg width="46" height="46" viewBox="0 0 24 24"><polyline points="4,13 9.5,18 20,6" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
  </div>
);

export const FlatDetail: React.FC<Partial<DetailProps>> = (props) => {
  const P = {...detailDefaults, ...props};
  const f = useCurrentFrame();
  const T_OPEN = 90;
  const T_TAP = 168;
  const T_CTA = 219;
  const t = tw(f, T_OPEN, T_OPEN + 36, 0, 1, eio);
  const done = f >= T_TAP + 3;
  const ripple = tw(f, T_TAP, T_TAP + 20);
  // Fokuspunkt = letzte Zeile der Karte (Haken + Name)
  // Lupe fährt ab Frame 0 vom "Offen" rechts zum leeren Haken links
  const fx = tw(f, 0, 66, 800, 295, Easing.inOut(Easing.sin)), fy = 1305;
  const s = interpolate(t, [0, 1], [3.1 - 0.6 * tw(f, 0, 70, 0, 1, Easing.out(Easing.quad)) + 0.15 * tw(f, 70, T_OPEN, 0, 1, (x) => x), 1]);
  const punch = 1 + 0.16 * (1 - tw(f, 0, 14));
  const wobble = f > 66 && f < T_OPEN ? 9 * Math.sin((f - 66) * 1.3) * (1 - tw(f, 66, T_OPEN, 0, 1, (x) => x)) : 0;
  const cx = 540 + (fx - 540) * t;
  const cy = 1150 + (fy - 1150) * t;
  const r = 330 + 90 * tw(f, 0, 18) + 1900 * t;
  const lx = 540 + wobble + 26 * Math.sin(f * 0.11) * (1 - t);
  const ly = 1150 + 18 * Math.cos(f * 0.14) * (1 - t);
  const pop = 1 + 0.25 * Math.sin(Math.PI * tw(f, T_TAP + 3, T_TAP + 15, 0, 1, (x) => x));
  return (
    <AbsoluteFill>
      <Bg color={C.dark} />
      {/* Lupe / Vollbild */}
      <AbsoluteFill style={{clipPath: `circle(${r}px at ${lx}px ${ly}px)`}}>
        <Bg color={C.acc} />
        <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${cx - fx * s}px, ${cy - fy * s}px) scale(${s})`}}>
          <div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 850, borderRadius: 48, background: '#fff'}}>
            <div style={{position: 'absolute', left: 50, top: 46, fontFamily: H, fontWeight: 700, fontSize: 58, color: C.ink, letterSpacing: -1.5}}>{P.cardTitle}</div>
            <div style={{position: 'absolute', left: 50, top: 144, display: 'flex', gap: 16}}>
              {P.chips.map((c) => (
                <div key={c} style={{padding: '14px 26px', borderRadius: 999, background: C.empty, fontFamily: B, fontWeight: 600, fontSize: 32, color: C.acc, whiteSpace: 'nowrap'}}>{c}</div>
              ))}
            </div>
            <div style={{position: 'absolute', left: 50, top: 248, fontFamily: B, fontWeight: 500, fontSize: 32, color: '#8a8a8a'}}>{P.driver}</div>
            {P.rows.slice(0, 3).map((n, i) => {
              const last = i === Math.min(2, P.rows.length - 1);
              const on = !last || done;
              return (
                <div key={n} style={{position: 'absolute', left: 40, width: 820, top: 310 + i * 138, height: 122, borderRadius: 28, background: C.empty,
                  display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px', boxSizing: 'border-box'}}>
                  <Tick on={on} scale={last ? pop : 1} />
                  <Avatar name={n} i={i} size={74} />
                  <div style={{fontFamily: H, fontWeight: 600, fontSize: 46, color: C.ink}}>{n}</div>
                  <div style={{marginLeft: 'auto', textAlign: 'right'}}>
                    <div style={{fontFamily: H, fontWeight: 700, fontSize: 36, color: C.ink}}>{P.amount}</div>
                    <div style={{fontFamily: B, fontWeight: 600, fontSize: 28, color: on ? C.green : '#C23A33'}}>{on ? P.paid : P.open}</div>
                  </div>
                </div>
              );
            })}
            <div style={{position: 'absolute', left: 40, right: 40, top: 736, height: 84, borderRadius: 24, background: done ? C.greenSoft : '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: H, fontWeight: 700, fontSize: 40, color: done ? C.green : C.ink}}>
              {done ? P.sumAfter : P.sumBefore}
            </div>
          </div>
          {/* Tipp auf den Haken: Zeile 3, Haken-Mitte */}
          {f >= T_TAP && ripple < 1 ? (
            <div style={{position: 'absolute', left: 192 - 40 - ripple * 60, top: 1287 - 40 - ripple * 60, width: 80 + ripple * 120, height: 80 + ripple * 120,
              borderRadius: '50%', border: `8px solid ${C.acc}`, opacity: 1 - ripple}} />
          ) : null}
        </div>
      </AbsoluteFill>
      {/* Lupenring */}
      {t < 1 ? (
        <div style={{position: 'absolute', left: lx - r - 14, top: ly - r - 14, width: (r + 14) * 2, height: (r + 14) * 2, boxSizing: 'border-box',
          borderRadius: '50%', border: '28px solid #fff', opacity: 1 - tw(f, T_OPEN + 8, T_OPEN + 26)}} />
      ) : null}
      {/* Headlines */}
      <div style={{position: 'absolute', top: 230, width: '100%'}}>
        {f < T_OPEN + 10 ? (
          <div style={{opacity: 1 - tw(f, T_OPEN, T_OPEN + 10), transform: `scale(${punch})`}}>
            <Lines lines={P.hook} start={-20} stagger={2} size={126} color="#fff" />
            <div style={{marginTop: 40}}><Sub text={P.hookSub} start={-20} color="rgba(255,255,255,0.75)" size={44} /></div>
          </div>
        ) : f >= T_OPEN + 24 ? (
          <Lines lines={P.after} start={T_OPEN + 24} size={104} color="#fff" />
        ) : null}
      </div>
      <div style={{position: 'absolute', top: 1580, width: '100%'}}>
        <Sub text={f > T_OPEN + 40 ? P.sub : ''} start={T_OPEN + 40} color="#fff" size={44} />
      </div>
      {P.label && f < T_CTA ? <Label text={P.label} color="rgba(255,255,255,0.55)" /> : null}
      <DetailOutro start={T_CTA} head={P.ctaHead} button={P.ctaButton} free={P.ctaFree} bio={P.ctaBio} />
      <LoopFade total={FLAT_DETAIL_FRAMES} color={C.dark} />
    </AbsoluteFill>
  );
};
