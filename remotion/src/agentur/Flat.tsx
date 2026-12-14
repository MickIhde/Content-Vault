/**
 * Agentur-Reels („Mick Ihde – Projects“) im Stil der v3-Karussells:
 * Papier #F4F3EF / Tinte #0B0B0C im Wechsel, Grün als einziger Akzent, Inter, feine Linien, keine Effekte.
 * Jede Vorlage hat einen eigenen Hook-Mechanismus und einen eigenen Übergang. Alle Texte kommen über Props.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const A = {
  paper: '#F4F3EF',
  ink: '#0B0B0C',
  acc: '#15803D',
  accOnDark: '#22C55E',
  line: '#DEDCD5',
  lineDark: '#2A2A2B',
  mut: '#6F6E69',
  red: '#C2410C',
  white: '#FFFFFF',
};
const F = 'Inter';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const eo = Easing.bezier(0.16, 1, 0.3, 1);
const eio = Easing.bezier(0.65, 0, 0.35, 1);
const tw = (f: number, a: number, b: number, from = 0, to = 1, e = eo) => interpolate(f, [a, b], [from, to], {...cl, easing: e});
const useSpring = (start: number, damping = 16) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - start, fps, config: {damping, stiffness: 160, mass: 0.7}});
};

/** Zeile: {t: Text, a: true = Akzentfarbe} */
export type ALine = {t: string; a?: boolean};

/** Hintergrund: Papier oder Tinte mit feinem Zeilenraster wie ein Notizblock */
const Bg: React.FC<{dark?: boolean}> = ({dark}) => (
  <AbsoluteFill style={{background: dark ? A.ink : A.paper}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${dark ? A.lineDark : A.line} 1.5px, transparent 1.5px)`, backgroundSize: '100% 96px', opacity: 0.55}} />
  </AbsoluteFill>
);

const Lines: React.FC<{lines: ALine[]; start: number; size: number; dark?: boolean; align?: 'center' | 'left'; stagger?: number}> = ({lines, start, size: want, dark, align = 'center', stagger = 4}) => {
  const f = useCurrentFrame();
  // Automatisch verkleinern, damit die längste Zeile in 940 px passt (Inter 800 ≈ 0,56 em pro Zeichen)
  const longest = Math.max(...lines.map((l) => l.t.length));
  const size = Math.min(want, Math.floor(940 / (0.56 * longest)));
  return (
    <div style={{textAlign: align}}>
      {lines.map((l, i) => {
        const p = tw(f, start + i * stagger, start + i * stagger + 16);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.14, marginBottom: -size * 0.12}}>
            <div style={{fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -size * 0.04, whiteSpace: 'nowrap',
              color: l.a ? (dark ? A.accOnDark : A.acc) : dark ? A.paper : A.ink, transform: `translateY(${(1 - p) * 110}%)`}}>
              {l.t}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Kicker: React.FC<{text: string; dark?: boolean; start?: number}> = ({text, dark, start = -10}) => {
  const f = useCurrentFrame();
  const p = tw(f, start, start + 12);
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: p}}>
      <div style={{width: 14, height: 14, borderRadius: '50%', background: dark ? A.accOnDark : A.acc}} />
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 28, letterSpacing: 7, textTransform: 'uppercase', color: dark ? 'rgba(244,243,239,0.6)' : A.mut}}>{text}</div>
    </div>
  );
};

const Browser: React.FC<{url: string; dark?: boolean; width: number; height: number; children: React.ReactNode; style?: React.CSSProperties}> = ({url, width, height, children, style}) => (
  <div style={{width, height, borderRadius: 28, overflow: 'hidden', background: '#fff', border: `2px solid ${A.ink}`, ...style}}>
    <div style={{height: 70, borderBottom: `2px solid ${A.ink}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px', background: A.paper}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: '50%', border: `2px solid ${A.ink}`}} />)}
      <div style={{marginLeft: 16, fontFamily: F, fontWeight: 500, fontSize: 24, color: A.mut}}>{url}</div>
    </div>
    {children}
  </div>
);

/** Abschluss: Marke, Claim, CHECK-Aufforderung. Kommt als Vorhang von unten */
const Outro: React.FC<{start: number; claim: ALine[]; pill: string; dark?: boolean}> = ({start, claim, pill, dark}) => {
  const f = useCurrentFrame();
  const pp = useSpring(start + 34);
  if (f < start) return null;
  const y = tw(f, start, start + 18, 1920, 0, eio);
  return (
    <AbsoluteFill style={{transform: `translateY(${y}px)`}}>
      <Bg dark={dark} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 60}}>
        <Kicker text="Mick Ihde – Projects" dark={dark} start={start + 10} />
        <Lines lines={claim} start={start + 16} size={112} dark={dark} />
        <div style={{transform: `scale(${pp})`, padding: '26px 46px', borderRadius: 999, background: dark ? A.paper : A.ink, color: dark ? A.ink : A.paper,
          fontFamily: F, fontWeight: 700, fontSize: 38}}>
          {pill}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const LoopFade: React.FC<{total: number; color: string}> = ({total, color}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: color, opacity: tw(f, total - 8, total, 0, 1, eio), pointerEvents: 'none'}} />;
};

const Label: React.FC<{text: string; dark?: boolean}> = ({text, dark}) =>
  text ? (
    <div style={{position: 'absolute', bottom: 110, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 24, letterSpacing: 6, textTransform: 'uppercase',
      color: dark ? 'rgba(244,243,239,0.35)' : 'rgba(11,11,12,0.35)'}}>{text}</div>
  ) : null;

/* =====================================================================
   1) DREI SÄTZE → TINTE STEIGT
   Hook: „Diese 3 Sätze stehen auf jeder Vereinsseite.“ Sätze werden in eine
   Seite getippt und rot durchgestrichen. Übergang: Tinte füllt das Bild von unten,
   darauf die besseren Sätze mit grünen Haken.
   ===================================================================== */
export const AG_DREI_FRAMES = 300;
export type DreiProps = {kicker: string; hook: ALine[]; url: string; bad: string[]; after: ALine[]; good: string[]; claim: ALine[]; pill: string};
export const dreiDefaults: DreiProps = {
  kicker: 'Vereinsseiten',
  hook: [{t: 'Diese 3 Sätze'}, {t: 'stehen auf jeder'}, {t: 'Vereinsseite.', a: true}],
  url: 'tsv-musterdorf.de',
  bad: ['Herzlich willkommen auf unserer Homepage!', 'Diese Seite wird gerade überarbeitet.', 'Termine finden Sie im PDF.'],
  after: [{t: 'Besser:'}],
  good: ['Probetraining buchen', 'Nächste Termine auf einen Blick', 'Ansprechpartner mit Foto'],
  claim: [{t: 'Eure Seite.'}, {t: 'Ohne Floskeln.', a: true}],
  pill: 'Kommentiere „CHECK“',
};

export const AgenturDrei: React.FC<Partial<DreiProps>> = (props) => {
  const P = {...dreiDefaults, ...props};
  const f = useCurrentFrame();
  const T_INK = 132;
  const ink = tw(f, T_INK, T_INK + 22, 0, 1920, eio);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 180, width: '100%'}}>
        <Kicker text={P.kicker} />
        <div style={{marginTop: 30}}>
          <Lines lines={P.hook} start={-20} stagger={2} size={96} />
        </div>
      </div>
      <Browser url={P.url} width={900} height={660} style={{position: 'absolute', left: 90, top: 760}}>
        <div style={{padding: '34px 44px'}}>
          {P.bad.slice(0, 3).map((t, i) => {
            const t0 = 10 + i * 30;
            const chars = Math.round(tw(f, t0, t0 + 18, 0, t.length, (x) => x));
            const strike = tw(f, t0 + 22, t0 + 30, 0, 1, eio);
            return (
              <div key={i} style={{position: 'relative', marginBottom: 38, minHeight: 120}}>
                <div style={{fontFamily: 'Georgia, serif', fontSize: 44, lineHeight: 1.3, color: '#333'}}>
                  {t.slice(0, chars)}
                  {f >= t0 && f < t0 + 20 && f % 14 < 8 ? <span style={{color: A.acc}}>|</span> : null}
                </div>
                <svg style={{position: 'absolute', left: -10, top: 0}} width={840} height={130}>
                  <path d={t.length > 34 ? 'M0 40 C 200 30, 600 50, 820 34 M0 96 C 250 86, 550 104, 760 90' : 'M0 40 C 200 30, 600 50, 820 34'} fill="none" stroke={A.red} strokeWidth={7} strokeLinecap="round"
                    strokeDasharray={1800} strokeDashoffset={1800 * (1 - strike)} opacity={0.9} />
                </svg>
              </div>
            );
          })}
        </div>
      </Browser>
      {/* Tinte steigt */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: ink, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1920}}>
          <Bg dark />
          <div style={{position: 'absolute', top: 300, left: 90}}>
            <Lines lines={P.after} start={T_INK + 12} size={130} dark align="left" />
          </div>
          <div style={{position: 'absolute', top: 640, left: 90, right: 90}}>
            {P.good.slice(0, 3).map((t, i) => {
              const p = useSpring(T_INK + 26 + i * 12);
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '40px 0', borderBottom: `2px solid ${A.lineDark}`, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                  <div style={{width: 76, height: 76, borderRadius: '50%', background: A.accOnDark, color: A.ink, fontFamily: F, fontWeight: 800, fontSize: 40,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
                  <div style={{fontFamily: F, fontWeight: 700, fontSize: 52, letterSpacing: -1.5, color: A.paper, whiteSpace: 'nowrap'}}>{t}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Outro start={228} claim={P.claim} pill={P.pill} />
      <LoopFade total={AG_DREI_FRAMES} color={A.paper} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   2) DETAIL-ZOOM → JALOUSIE
   Hook: Kamera fährt auf ein verräterisches Detail (z. B. „© 2019“), grüner Kreis.
   Übergang: horizontale Streifen klappen um, dahinter die neue Seite.
   ===================================================================== */
export const AG_DETAIL_FRAMES = 300;
export type DetailProps = {
  kicker: string; hook: ALine[]; url: string; oldTitle: string; oldText: string; detail: string;
  after: ALine[]; newBrand: string; newHero: string[]; newButton: string; badges: string[]; label: string; claim: ALine[]; pill: string;
};
export const detailDefaults: DetailProps = {
  kicker: 'Das sieht jeder Besucher',
  hook: [{t: 'Und denkt:'}, {t: 'Gibt es den'}, {t: 'Verein noch?', a: true}],
  url: 'tsv-musterdorf.de',
  oldTitle: 'TSV Musterdorf e.V.',
  oldText: 'Herzlich willkommen! Diese Seite wird gerade überarbeitet. Aktuelle Termine finden Sie im PDF.',
  detail: '© 2019 · Letzte Änderung: 03/2019',
  after: [{t: 'Gleicher Verein.'}, {t: 'Neuer Eindruck.', a: true}],
  newBrand: 'TSV Musterdorf',
  newHero: ['Sport für die', 'ganze Familie.'],
  newButton: 'Probetraining buchen →',
  badges: ['Termine immer aktuell', 'Perfekt am Handy', 'Vorstand pflegt selbst'],
  label: 'Beispiel',
  claim: [{t: 'Euer Verein.'}, {t: 'Auf dem neuesten Stand.', a: true}],
  pill: 'Kommentiere „CHECK“',
};

export const AgenturDetail: React.FC<Partial<DetailProps>> = (props) => {
  const P = {...detailDefaults, ...props};
  const f = useCurrentFrame();
  const T_CUT = 112;
  const zoom = tw(f, 0, 50, 1, 2.1, eio);
  const circle = tw(f, 46, 66, 0, 1, eio);
  const STRIPS = 10;
  return (
    <AbsoluteFill>
      {/* Neue Seite (liegt dahinter) */}
      <Bg dark />
      <div style={{position: 'absolute', top: 170, width: '100%'}}>
        <Lines lines={P.after} start={T_CUT + 14} size={92} dark />
      </div>
      <Browser url={P.url} width={900} height={900} style={{position: 'absolute', left: 90, top: 520}}>
        <div style={{padding: '48px 54px'}}>
          <div style={{fontFamily: F, fontWeight: 800, fontSize: 36, color: A.ink}}>{P.newBrand}</div>
          <div style={{marginTop: 50, fontFamily: F, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -4, color: A.ink}}>
            {P.newHero.map((l, i) => <div key={i}>{l}</div>)}
          </div>
          <div style={{marginTop: 44, display: 'inline-block', padding: '24px 36px', borderRadius: 16, background: A.acc, color: '#fff', fontFamily: F, fontWeight: 700, fontSize: 34}}>
            {P.newButton}
          </div>
          <div style={{marginTop: 44, height: 220, borderRadius: 22, background: A.paper, border: `2px solid ${A.line}`}} />
        </div>
      </Browser>
      {P.badges.slice(0, 3).map((b, i) => {
        const p = useSpring(T_CUT + 34 + i * 10);
        return (
          <div key={b} style={{position: 'absolute', left: i % 2 ? 380 : 60, top: 1290 + i * 120, opacity: p, transform: `translateY(${(1 - p) * 40}px)`,
            padding: '22px 34px', borderRadius: 999, background: A.paper, border: `2px solid ${A.ink}`, display: 'flex', gap: 16, alignItems: 'center',
            fontFamily: F, fontWeight: 700, fontSize: 38, color: A.ink, whiteSpace: 'nowrap'}}>
            <span style={{width: 34, height: 34, borderRadius: '50%', background: A.acc, color: '#fff', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</span>
            {b}
          </div>
        );
      })}
      {/* Alte Seite in Streifen, die umklappen */}
      {Array.from({length: STRIPS}).map((_, i) => {
        const h = 1920 / STRIPS;
        const flip = tw(f, T_CUT + i * 2, T_CUT + i * 2 + 14, 0, 90, Easing.in(Easing.cubic));
        if (flip >= 90) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: i * h, width: 1080, height: h, overflow: 'hidden', transform: flip > 0 ? `perspective(1200px) rotateX(${flip}deg)` : undefined, transformOrigin: '50% 0%'}}>
            <div style={{position: 'absolute', left: 0, top: -i * h, width: 1080, height: 1920}}>
              <Bg />
              <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 1490px'}}>
                <Browser url={P.url} width={900} height={1060} style={{position: 'absolute', left: 90, top: 520}}>
                  <div style={{height: 190, background: '#5B6F8F', color: '#F3E6A8', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 58,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{P.oldTitle}</div>
                  <div style={{padding: '40px 50px', fontFamily: 'Georgia, serif', fontSize: 32, lineHeight: 1.45, color: '#444'}}>
                    {P.oldText}
                    <div style={{marginTop: 30, height: 240, background: '#D3CDBF', borderRadius: 6}} />
                  </div>
                  <div style={{position: 'absolute', top: 1490 - 520 - 20, width: 900, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 26, color: '#555'}}>{P.detail}</div>
                </Browser>
              </AbsoluteFill>
              <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
                <ellipse cx={540} cy={1500} rx={430} ry={95} fill="none" stroke={A.acc} strokeWidth={10} strokeLinecap="round"
                  strokeDasharray={2400} strokeDashoffset={2400 * (1 - circle)} transform="rotate(-3 540 1500)" />
              </svg>
              <div style={{position: 'absolute', top: 0, width: '100%', paddingTop: 200, paddingBottom: 30, background: A.paper, borderBottom: `2px solid ${A.ink}`}}>
                <Kicker text={P.kicker} />
                <div style={{marginTop: 30}}>
                  <Lines lines={P.hook} start={-20} stagger={2} size={100} />
                </div>
              </div>
              <Label text={P.label} />
            </div>
          </div>
        );
      })}
      <Outro start={230} claim={P.claim} pill={P.pill} />
      <LoopFade total={AG_DETAIL_FRAMES} color={A.paper} />
    </AbsoluteFill>
  );
};

/* =====================================================================
   3) UHRZEIT → ZIFFERN ROLLEN WEG
   Hook: Uhrzeit groß, ein Satz dazu (Beispielszene). Übergang: die Ziffern
   rollen nach oben aus dem Bild, darunter zwei Seiten im Vergleich.
   ===================================================================== */
export const AG_UHR_FRAMES = 300;
export type UhrProps = {
  day: string; time: string; scene: ALine[]; label: string; after: ALine[];
  oldUrl: string; oldText: string; newUrl: string; newTitle: string[]; newButton: string; newDone: string; verdict: ALine[]; claim: ALine[]; pill: string;
};
export const uhrDefaults: UhrProps = {
  day: 'Sonntag', time: '21:30',
  scene: [{t: 'Eine Mutter sucht'}, {t: 'einen Verein'}, {t: 'für ihr Kind.', a: true}],
  label: 'Beispielszene',
  after: [{t: 'Zwei Vereine.'}, {t: 'Zwei Sekunden.', a: true}],
  oldUrl: 'tsv-musterdorf.de', oldText: 'Trainingszeiten finden Sie im PDF. Termine 2024 folgen.',
  newUrl: 'sc-nachbardorf.de', newTitle: ['Kinderturnen.', 'Jeden Dienstag.'], newButton: 'Probetraining buchen', newDone: '✓ Gebucht',
  verdict: [{t: 'Sie meldet sich'}, {t: 'beim Nachbarn an.', a: true}],
  claim: [{t: 'Der erste Eindruck'}, {t: 'ist Eure Website.', a: true}],
  pill: 'Kommentiere „CHECK“',
};

export const AgenturUhr: React.FC<Partial<UhrProps>> = (props) => {
  const P = {...uhrDefaults, ...props};
  const f = useCurrentFrame();
  const T_ROLL = 96;
  const roll = tw(f, T_ROLL, T_ROLL + 24, 0, 1, Easing.in(Easing.cubic));
  const blink = f % 30 < 18 ? 1 : 0.25;
  const pickOld = tw(f, 176, 190);
  const tapped = f >= 186;
  const tap = useSpring(186);
  const verdictOn = f >= 196;
  return (
    <AbsoluteFill>
      <Bg />
      {/* Vergleich (liegt darunter) */}
      <div style={{position: 'absolute', top: 170, width: '100%'}}>
        {!verdictOn ? <Lines lines={P.after} start={T_ROLL + 14} size={96} /> : <Lines lines={P.verdict} start={196} size={88} />}
      </div>
      <div style={{position: 'absolute', left: 60, top: 640, opacity: 1 - pickOld * 0.6, filter: `grayscale(${pickOld})`, transform: `scale(${1 - pickOld * 0.04})`}}>
        <Browser url={P.oldUrl} width={460} height={760}>
          <div style={{padding: 30, fontFamily: 'Georgia, serif', color: '#444'}}>
            <div style={{fontSize: 34, fontStyle: 'italic'}}>Willkommen!</div>
            <div style={{marginTop: 20, fontSize: 26, lineHeight: 1.4}}>{P.oldText}</div>
            <div style={{marginTop: 30, height: 200, background: '#D3CDBF', borderRadius: 6}} />
          </div>
        </Browser>
      </div>
      <div style={{position: 'absolute', left: 560, top: 640, transform: `scale(${1 + pickOld * 0.04})`}}>
        <Browser url={P.newUrl} width={460} height={760}>
          <div style={{padding: 30}}>
            <div style={{fontFamily: F, fontWeight: 800, fontSize: 50, lineHeight: 1.02, letterSpacing: -2, color: A.ink}}>
              {P.newTitle.map((l, i) => <div key={i}>{l}</div>)}
            </div>
            <div style={{marginTop: 34, padding: '22px 0', textAlign: 'center', borderRadius: 14, background: tapped ? A.acc : A.ink, color: '#fff',
              fontFamily: F, fontWeight: 700, fontSize: 28, transform: `scale(${1 - 0.06 * Math.sin(Math.min(1, tap) * Math.PI)})`}}>
              {tapped ? P.newDone : P.newButton}
            </div>
            <div style={{marginTop: 30, height: 230, borderRadius: 16, background: A.paper, border: `2px solid ${A.line}`}} />
          </div>
        </Browser>
      </div>
      {/* Hook: Uhrzeit, rollt nach oben weg */}
      <AbsoluteFill style={{transform: `translateY(${-roll * 1920}px)`}}>
        <Bg dark />
        <div style={{position: 'absolute', top: 380, width: '100%'}}>
          <Kicker text={P.day} dark />
          <div style={{marginTop: 10, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 330, letterSpacing: -16, lineHeight: 1, color: A.paper, fontVariantNumeric: 'tabular-nums'}}>
            {P.time.split(':')[0]}
            <span style={{opacity: blink, color: A.accOnDark}}>:</span>
            {P.time.split(':')[1]}
          </div>
          <div style={{marginTop: 70}}>
            <Lines lines={P.scene} start={-12} stagger={3} size={80} dark />
          </div>
        </div>
        <Label text={P.label} dark />
      </AbsoluteFill>
      <Outro start={232} claim={P.claim} pill={P.pill} dark />
      <LoopFade total={AG_UHR_FRAMES} color={A.ink} />
    </AbsoluteFill>
  );
};
