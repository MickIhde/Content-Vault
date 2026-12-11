import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera3D, Eyebrow, WordReveal, ZoomBlur, glass, tween, useSoft, easeInOut} from './kit';
import {AG, AgenturLockup, Frame, PremiumPhone, SS, SafeSlotLockup} from './common';

/* =========================================================
   A) SafeSlot · Arbeitsstunden · Einstieg: getippte Nachricht
   ========================================================= */
export const SS_STUNDEN_FRAMES = 330;
export const SafeSlotStundenPremium: React.FC = () => {
  const T_B = 104;
  const T_C = 246;
  return (
    <Frame dark total={SS_STUNDEN_FRAMES}>
      <ZoomBlur start={T_B} out={<TypingScene />} in={<ZoomBlur start={T_C} out={<HoursScene tb={T_B} tc={T_C} />} in={
        <SafeSlotLockup start={T_C} tagline="Arbeitsstunden, ohne hinterherzulaufen." pill="Kostenlos bis 25 Mitglieder · safeslot.de" />} />} />
    </Frame>
  );
};

const MSG = 'Wer hat eigentlich noch keine Arbeitsstunden eingetragen?';
const TypingScene: React.FC = () => {
  const f = useCurrentFrame();
  const chars = Math.round(tween(f, 0, 30, 22, MSG.length, (x) => x));
  const sent = f >= 36;
  const fly = useSoft(36);
  const read = useSoft(52);
  return (
    <Camera3D rx={[10, 4]} ry={[-8, 6]} z={[0, 90]} to={110}>
      {/* gesendete Blase */}
      {sent ? (
        <div style={{position: 'absolute', right: 80, top: 900 - fly * 300, width: 760, opacity: fly, transform: `scale(${0.94 + 0.06 * fly})`, transformOrigin: 'right bottom'}}>
          <div style={{padding: '34px 40px', borderRadius: '44px 44px 12px 44px', background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`,
            boxShadow: '0 30px 80px -20px rgba(124,92,255,0.7)', fontFamily: SS.body, fontWeight: 600, fontSize: 54, lineHeight: 1.2, color: '#fff'}}>
            {MSG}
          </div>
          <div style={{marginTop: 18, textAlign: 'right', fontFamily: SS.body, fontWeight: 600, fontSize: 32, color: 'rgba(201,188,255,0.9)', opacity: read}}>
            ✓✓ Gelesen von 34
          </div>
        </div>
      ) : null}
      {/* Eingabefeld */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 1120, minHeight: 130, padding: '34px 44px', borderRadius: 50, transform: 'translateZ(60px)',
        fontFamily: SS.body, fontWeight: 500, fontSize: 46, color: sent ? 'rgba(255,255,255,0.35)' : '#fff', ...glass(true)}}>
        {sent ? 'Nachricht' : MSG.slice(0, chars)}
        {!sent && f % 16 < 9 ? <span style={{color: SS.lilac}}>|</span> : null}
      </div>
      <div style={{position: 'absolute', top: 230, left: 0, right: 0}}>
        <Eyebrow text="Vereinschat · 34 Mitglieder" color="rgba(255,255,255,0.55)" font={SS.body} start={-16} />
      </div>
      {/* Pointe */}
      <div style={{position: 'absolute', top: 320, left: 0, right: 0, transform: 'translateZ(140px)'}}>
        <WordReveal text="0 Antworten." start={64} stagger={5} style={{fontFamily: SS.head, fontWeight: 700, fontSize: 150, letterSpacing: -6, color: '#fff'}}
          accentWords={['0']} accentStyle={{color: SS.lilac}} />
      </div>
    </Camera3D>
  );
};

const HOURS = [
  ['Jonas', 10, 10],
  ['Lea', 7, 10],
  ['Ben', 2, 10],
  ['Sophie', 10, 10],
  ['Nina', 5, 10],
  ['Finn', 9, 10],
] as const;

const HoursScene: React.FC<{tb: number; tc: number}> = ({tb, tc}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0}}>
        <WordReveal text={'Jeder sieht\nseinen Stand.'} start={tb + 6} style={{fontFamily: SS.head, fontWeight: 700, fontSize: 92, color: '#fff', letterSpacing: -2, lineHeight: 1.05}}
          accentWords={['Stand']} accentStyle={{color: SS.lilac}} />
      </div>
      <Camera3D rx={[14, 6]} ry={[-18, 10]} z={[-60, 40]} from={tb} to={tc + 10}>
        <PremiumPhone left={225} top={520}>
          <div style={{padding: '110px 40px 0'}}>
            <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 24, color: '#8a86a0', letterSpacing: 3, textTransform: 'uppercase'}}>Arbeitsstunden 2026</div>
            <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 46, color: '#16151c', marginTop: 6, letterSpacing: -1}}>Ziel: 10 h pro Mitglied</div>
            {HOURS.map(([name, h, goal], i) => {
              const a = useSoft(tb + 26 + i * 8);
              const fill = tween(f, tb + 34 + i * 8, tb + 64 + i * 8, 0, h / goal);
              const done = h >= goal;
              return (
                <div key={name} style={{marginTop: 18, padding: '20px 24px', borderRadius: 24, background: '#fff', opacity: a, transform: `translateY(${(1 - a) * 30}px)`,
                  boxShadow: '0 14px 30px -24px rgba(60,40,140,0.4)'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SS.body, fontWeight: 600, fontSize: 28, color: '#16151c'}}>
                    <span>{name}</span>
                    <span style={{color: done ? '#1a8a4a' : '#8a86a0'}}>{Math.round(fill * goal)} / {goal} h</span>
                  </div>
                  <div style={{marginTop: 12, height: 14, borderRadius: 7, background: '#ece9f7', overflow: 'hidden'}}>
                    <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 7, background: done ? '#22b35e' : `linear-gradient(90deg, ${SS.purple}, #a78bff)`}} />
                  </div>
                </div>
              );
            })}
          </div>
        </PremiumPhone>
      </Camera3D>
    </AbsoluteFill>
  );
};

/* =========================================================
   B) Agentur · Sonntag 21:30 · Einstieg: Uhrzeit-Szene
   ========================================================= */
export const AG_SONNTAG_FRAMES = 330;
export const AgenturSonntagPremium: React.FC = () => {
  const T_B = 104;
  const T_C = 250;
  return (
    <Frame dark={false} total={AG_SONNTAG_FRAMES}>
      <ZoomBlur start={T_B} out={<ClockScene />} in={<ZoomBlur start={T_C} out={<CompareScene tb={T_B} tc={T_C} />} in={
        <AgenturLockup start={T_C} tagline={'Der erste Eindruck\nist Eure Website.'} accent={['Website.']} pill="Kommentiere „CHECK“ für den Website-Check" />} />} />
    </Frame>
  );
};

const ClockScene: React.FC = () => {
  const f = useCurrentFrame();
  const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.cos((f / 30) * Math.PI * 2));
  const z = tween(f, 0, 110, 1, 1.08, easeInOut);
  return (
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      <div style={{position: 'absolute', top: 430, left: 0, right: 0}}>
        <Eyebrow text="Sonntag" color="rgba(11,11,12,0.5)" font={AG.f} start={-16} />
        <div style={{marginTop: 6, textAlign: 'center', fontFamily: AG.f, fontWeight: 800, fontSize: 330, letterSpacing: -16, lineHeight: 1, color: AG.ink, fontVariantNumeric: 'tabular-nums'}}>
          21<span style={{opacity: blink}}>:</span>30
        </div>
        <div style={{marginTop: 50}}>
          <WordReveal text={'Eine Mutter sucht einen\nVerein für ihr Kind.'} start={-8} stagger={3}
            style={{fontFamily: AG.f, fontWeight: 700, fontSize: 70, letterSpacing: -2.5, lineHeight: 1.08, color: AG.ink}} accentWords={['Verein']} accentStyle={{color: AG.green}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 1380, width: '100%', textAlign: 'center', fontFamily: AG.f, fontWeight: 600, fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', color: 'rgba(11,11,12,0.35)'}}>
        Beispielszene
      </div>
    </AbsoluteFill>
  );
};

const CompareScene: React.FC<{tb: number; tc: number}> = ({tb, tc}) => {
  const f = useCurrentFrame();
  const focus = tween(f, tb + 70, tb + 90, 0, 1, easeInOut);
  const tapped = f > tb + 98;
  const tap = useSoft(tb + 98);
  const card = (left: number, top: number, z: number, modern: boolean) => (
    <div style={{position: 'absolute', left, top, width: 780, height: 560, borderRadius: 30, overflow: 'hidden', background: modern ? '#fff' : '#e8e4da',
      transform: `translateZ(${z}px) scale(${modern ? 1 + focus * 0.05 : 1 - focus * 0.05})`,
      filter: modern ? 'none' : `blur(${focus * 6}px) grayscale(${focus})`, opacity: modern ? 1 : 1 - focus * 0.45,
      boxShadow: '0 0 0 1.5px rgba(11,11,12,0.08), 0 50px 100px -40px rgba(20,20,40,0.45)'}}>
      <div style={{height: 64, background: modern ? '#f1f0ec' : '#d6d1c4', display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: '50%', background: c}} />)}
        <div style={{marginLeft: 14, fontFamily: AG.f, fontSize: 22, color: '#6f6e69'}}>{modern ? 'sc-nachbardorf.de' : 'tsv-musterdorf.de'}</div>
      </div>
      {modern ? (
        <div style={{padding: '36px 44px'}}>
          <div style={{fontFamily: AG.f, fontWeight: 800, fontSize: 30, color: AG.ink}}>SC Nachbardorf</div>
          <div style={{marginTop: 26, fontFamily: AG.f, fontWeight: 800, fontSize: 64, letterSpacing: -2.5, lineHeight: 1, color: AG.ink}}>Kinderturnen.<br />Jeden Dienstag.</div>
          <div style={{marginTop: 36, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '22px 34px', borderRadius: 18,
            background: tapped ? '#22b35e' : AG.ink, color: '#fff', fontFamily: AG.f, fontWeight: 700, fontSize: 30, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})`}}>
            {tapped ? '✓ Probetraining gebucht' : 'Probetraining buchen →'}
          </div>
        </div>
      ) : (
        <div style={{padding: '36px 44px', fontFamily: 'Georgia, serif', color: '#444'}}>
          <div style={{fontSize: 40, fontStyle: 'italic'}}>Willkommen beim TSV!</div>
          <div style={{marginTop: 22, fontSize: 26, lineHeight: 1.4}}>Trainingszeiten finden Sie im PDF. Termine 2024 folgen in Kürze.</div>
          <div style={{marginTop: 24, height: 90, borderRadius: 8, background: '#d3cdbf'}} />
        </div>
      )}
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0}}>
        <WordReveal text={'Zwei Vereine.\nSie entscheidet in Sekunden.'} start={tb + 6} style={{fontFamily: AG.f, fontWeight: 800, fontSize: 80, letterSpacing: -3, color: AG.ink, lineHeight: 1.05, padding: '0 60px'}}
          accentWords={['Sekunden.']} accentStyle={{color: AG.green}} />
      </div>
      <Camera3D rx={[10, 4]} ry={[-12, 10]} z={[-40, 50]} from={tb} to={tc + 10}>
        {card(60, 560, -80, false)}
        {card(240, 1000, 80, true)}
      </Camera3D>
    </AbsoluteFill>
  );
};

/* =========================================================
   C) Agentur · Detail-Zoom · Einstieg: Kamera fährt auf © 2019
   ========================================================= */
export const AG_DETAIL_FRAMES = 330;
export const AgenturDetailPremium: React.FC = () => {
  const T_B = 116;
  const T_C = 252;
  return (
    <Frame dark={false} total={AG_DETAIL_FRAMES}>
      <ZoomBlur start={T_B} out={<DetailScene />} in={<ZoomBlur start={T_C} out={<NewSiteScene tb={T_B} tc={T_C} />} in={
        <AgenturLockup start={T_C} tagline={'Euer Verein.\nAuf dem neuesten Stand.'} accent={['neuesten']} pill="Kommentiere „CHECK“ für den Website-Check" />} />} />
    </Frame>
  );
};

const DetailScene: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = tween(f, 0, 44, 1, 2.0, easeInOut);
  const circle = tween(f, 44, 64, 0, 1, easeInOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 1500px'}}>
        <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 1060, borderRadius: 30, overflow: 'hidden', background: '#e8e4da',
          boxShadow: '0 0 0 1.5px rgba(11,11,12,0.08), 0 60px 120px -40px rgba(20,20,40,0.45)', fontFamily: 'Georgia, serif', color: '#444'}}>
          <div style={{height: 70, background: '#d6d1c4', display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px'}}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: '50%', background: c}} />)}
            <div style={{marginLeft: 16, fontFamily: AG.f, fontSize: 24, color: '#6f6e69'}}>tsv-musterdorf.de</div>
          </div>
          <div style={{height: 180, background: 'linear-gradient(#5b6f8f,#3c4f6e)', color: '#f3e6a8', fontSize: 58, fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            TSV Musterdorf e.V.
          </div>
          <div style={{padding: '40px 50px', fontSize: 32, lineHeight: 1.45}}>
            Herzlich Willkommen auf unserer Homepage! Diese Seite wird gerade überarbeitet. Aktuelle Termine finden Sie im PDF.
            <div style={{marginTop: 30, height: 260, background: '#d3cdbf', borderRadius: 6}} />
          </div>
          <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', fontSize: 26, color: '#555'}}>© 2019 · Letzte Änderung: 03/2019</div>
        </div>
      </AbsoluteFill>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <ellipse cx={540} cy={1500} rx={420} ry={95} fill="none" stroke={AG.green} strokeWidth={10} strokeLinecap="round"
          strokeDasharray={2400} strokeDashoffset={2400 * (1 - circle)} transform="rotate(-3 540 1500)" opacity={0.9} />
      </svg>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0}}>
        <Eyebrow text="Das sieht jeder Besucher" color="rgba(11,11,12,0.55)" font={AG.f} start={-16} />
        <div style={{marginTop: 26}}>
          <WordReveal text={'Und denkt: Gibt es\nden Verein noch?'} start={-6} stagger={3}
            style={{fontFamily: AG.f, fontWeight: 800, fontSize: 96, letterSpacing: -4, lineHeight: 1.03, color: AG.ink, padding: '0 60px', textShadow: '0 2px 30px rgba(244,243,239,0.9)'}}
            accentWords={['noch?']} accentStyle={{color: AG.green}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const NewSiteScene: React.FC<{tb: number; tc: number}> = ({tb, tc}) => {
  const badges = [
    {t: 'Termine immer aktuell', x: 40, y: 1240, z: 200},
    {t: 'Perfekt am Handy', x: 520, y: 1380, z: 260},
    {t: 'Vorstand pflegt selbst', x: 120, y: 1520, z: 220},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0}}>
        <WordReveal text={'Gleicher Verein.\nNeuer erster Eindruck.'} start={tb + 6} style={{fontFamily: AG.f, fontWeight: 800, fontSize: 84, letterSpacing: -3, color: AG.ink, lineHeight: 1.05}}
          accentWords={['Eindruck.']} accentStyle={{color: AG.green}} />
      </div>
      <Camera3D rx={[12, 5]} ry={[14, -8]} z={[-40, 60]} from={tb} to={tc + 10}>
        <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 960, borderRadius: 34, overflow: 'hidden', background: '#fff',
          boxShadow: '0 0 0 1.5px rgba(11,11,12,0.08), 0 60px 120px -40px rgba(20,20,40,0.45)'}}>
          <div style={{height: 80, background: '#f1f0ec', display: 'flex', alignItems: 'center', gap: 12, padding: '0 28px'}}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: '50%', background: c}} />)}
            <div style={{marginLeft: 20, flex: 1, height: 44, borderRadius: 14, background: '#fff', fontFamily: AG.f, fontSize: 24, color: '#6f6e69', display: 'flex', alignItems: 'center', padding: '0 20px'}}>
              🔒 tsv-musterdorf.de
            </div>
          </div>
          <div style={{padding: '50px 54px'}}>
            <div style={{fontFamily: AG.f, fontWeight: 800, fontSize: 40, letterSpacing: -1, color: AG.ink}}>TSV Musterdorf</div>
            <div style={{marginTop: 46, fontFamily: AG.f, fontWeight: 800, fontSize: 88, lineHeight: 1, letterSpacing: -3.5, color: AG.ink}}>Sport für die<br />ganze Familie.</div>
            <div style={{marginTop: 40, display: 'inline-block', padding: '24px 36px', borderRadius: 18, background: AG.ink, color: '#fff', fontFamily: AG.f, fontWeight: 700, fontSize: 32}}>
              Probetraining buchen →
            </div>
            <div style={{marginTop: 44, height: 280, borderRadius: 26, background: 'linear-gradient(135deg,#15803d,#22c55e 55%,#d9f99d)'}} />
          </div>
        </div>
        {badges.map((b, i) => {
          const a = useSoft(tb + 40 + i * 12);
          return (
            <div key={b.t} style={{position: 'absolute', left: b.x, top: b.y + (1 - a) * 60, padding: '24px 34px', borderRadius: 999, opacity: a,
              transform: `translateZ(${b.z}px)`, fontFamily: AG.f, fontWeight: 700, fontSize: 38, color: AG.ink, display: 'flex', gap: 16, alignItems: 'center', ...glass(false)}}>
              <span style={{width: 34, height: 34, borderRadius: '50%', background: '#22b35e', color: '#fff', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</span>
              {b.t}
            </div>
          );
        })}
      </Camera3D>
    </AbsoluteFill>
  );
};

/* =========================================================
   D) SafeSlot · Split · Einstieg: zwei Welten nebeneinander
   ========================================================= */
export const SS_SPLIT_FRAMES = 300;
export const SafeSlotSplitPremium: React.FC = () => {
  const T_C = 196;
  return (
    <Frame dark total={SS_SPLIT_FRAMES}>
      <ZoomBlur start={T_C} out={<SplitScene />} in={<SafeSlotLockup start={T_C} tagline="Weniger Chat. Mehr Verein." pill="Kostenlos testen · safeslot.de" />} />
    </Frame>
  );
};

const CHAOS = ['Wer kommt?', 'kommt drauf an', 'Wann nochmal?', 'bin raus', 'mal sehen', '???', 'wer fährt?', 'sorry zu spät gelesen'];
const CLEAN = [
  ['Jonas', true],
  ['Lea', true],
  ['Ben', false],
  ['Sophie', true],
  ['Nina', true],
  ['Finn', true],
] as const;

const SplitScene: React.FC = () => {
  const f = useCurrentFrame();
  const focus = tween(f, 96, 124, 0, 1, easeInOut);
  const headSwap = f >= 120;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0}}>
        {!headSwap ? (
          <WordReveal text={'Welcher Verein\nseid Ihr?'} start={-10} style={{fontFamily: SS.head, fontWeight: 700, fontSize: 104, letterSpacing: -3, color: '#fff', lineHeight: 1.04}}
            accentWords={['Ihr?']} accentStyle={{color: SS.lilac}} />
        ) : (
          <WordReveal text={'Rechts ist\ndie bessere Wahl.'} start={120} style={{fontFamily: SS.head, fontWeight: 700, fontSize: 92, letterSpacing: -3, color: '#fff', lineHeight: 1.04}}
            accentWords={['bessere']} accentStyle={{color: SS.lilac}} />
        )}
      </div>
      <Camera3D rx={[12, 6]} ry={[10, -10]} z={[0, 60]} to={200}>
        {/* links: Chaos */}
        <div style={{position: 'absolute', left: 50, top: 600, width: 470, height: 980, borderRadius: 44, padding: 34, overflow: 'hidden',
          filter: `blur(${focus * 7}px)`, opacity: 1 - focus * 0.5, transform: `translateZ(${-focus * 120}px)`, ...glass(true)}}>
          <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 26, letterSpacing: 5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)'}}>Gruppenchat</div>
          <div style={{transform: `translateY(${-tween(f, 0, 110, 0, 340, (x) => x * x)}px)`}}>
            {[...CHAOS, ...CHAOS].map((m, i) => (
              <div key={i} style={{marginTop: 16, padding: '16px 22px', borderRadius: 22, background: 'rgba(255,255,255,0.1)', fontFamily: SS.body, fontWeight: 500, fontSize: 30, color: '#fff',
                width: 'fit-content', maxWidth: 380}}>
                {m}
              </div>
            ))}
          </div>
        </div>
        {/* rechts: SafeSlot */}
        <div style={{position: 'absolute', left: 560, top: 600, width: 470, height: 980, borderRadius: 44, padding: 34, background: '#f7f6fb',
          boxShadow: `0 60px 120px -40px rgba(0,0,0,0.8), 0 0 ${80 + focus * 80}px rgba(124,92,255,${0.25 + focus * 0.3})`,
          transform: `translateZ(${focus * 120}px)`}}>
          <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 26, letterSpacing: 5, textTransform: 'uppercase', color: '#8a86a0'}}>SafeSlot</div>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 40, color: '#16151c', marginTop: 8}}>Do · 19:00</div>
          {CLEAN.map(([name, ok], i) => {
            const a = useSoft(i * 6 - 20);
            return (
              <div key={name} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 16, padding: '18px 20px', borderRadius: 22, background: '#fff', opacity: a,
                transform: `translateX(${(1 - a) * 40}px)`}}>
                <div style={{width: 46, height: 46, borderRadius: '50%', background: `hsl(${(i * 47) % 360} 60% 72%)`}} />
                <div style={{flex: 1, fontFamily: SS.body, fontWeight: 600, fontSize: 28, color: '#16151c'}}>{name}</div>
                <div style={{width: 38, height: 38, borderRadius: '50%', background: ok ? '#22b35e' : '#e5e3ee', color: '#fff', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {ok ? '✓' : ''}
                </div>
              </div>
            );
          })}
        </div>
      </Camera3D>
    </AbsoluteFill>
  );
};
