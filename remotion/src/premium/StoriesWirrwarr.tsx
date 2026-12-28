import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* Stories Wirrwarr: 4 Story-Standbilder (Frame 0..3), Premium-Look. Oben/unten ca. 200 px frei. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, lineHeight: 1.06, color, whiteSpace: 'nowrap'});
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};

const Pill: React.FC<{t: string; top?: number}> = ({t, top = 1620}) => (
  <div style={{...center, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{padding: '30px 54px', borderRadius: 60, background: '#fff', color: '#5b3fc0', fontFamily: SS.head, fontWeight: 600, fontSize: 44, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>{t}</div>
  </div>
);

const SNIPS: {t: string; x: number; y: number; r: number}[] = [
  {t: '👍', x: 200, y: 900, r: -8},
  {t: 'vllt.', x: 820, y: 880, r: 7},
  {t: 'bin raus', x: 300, y: 1010, r: 5},
  {t: 'wer fährt?', x: 760, y: 1040, r: -6},
  {t: 'Tom: bin dabei', x: 540, y: 960, r: -2},
];

const Question: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(100)}>Findest du jede</div>
      <div style={{...head(150, CORAL), marginTop: 6}}>Zusage</div>
      <div style={{...head(100), marginTop: 6}}>im Chat wieder?</div>
    </div>
    {SNIPS.map((s, i) => (
      <div key={i} style={{position: 'absolute', left: s.x, top: s.y, transform: `translate(-50%,-50%) rotate(${s.r}deg)`, padding: '16px 34px', borderRadius: 40, whiteSpace: 'nowrap',
        background: i === 4 ? '#efeaff' : '#2b2937', color: i === 4 ? '#4a2fb0' : '#fff', border: i === 4 ? `4px solid ${SS.lilac}` : '2px solid rgba(255,255,255,0.12)', fontFamily: SS.body, fontWeight: i === 4 ? 700 : 500, fontSize: 50, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>{s.t}</div>
    ))}
    <div style={{position: 'absolute', left: 120, right: 120, top: 1230, display: 'flex', gap: 40}}>
      {['Klar', 'Nie'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(52), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1430, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const NAMES: [string, boolean][] = [['Tom', true], ['Lea', true], ['Jonas', true], ['Mia', false]];

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(100)}>Ein Termin.</div>
      <div style={head(130, GREEN)}>Alle Antworten.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 740, height: 700, padding: '44px 50px', transform: 'rotate(1.2deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: '#6a4fc8'}}>DONNERSTAG · 19:00 TRAINING</div>
      {NAMES.map(([n, ok], i) => (
        <div key={n} style={{marginTop: i === 0 ? 30 : 18, height: 104, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 28, padding: '0 32px',
          background: ok ? '#e9f8f0' : '#fff1ef', border: `3px solid ${ok ? GREEN : CORAL}`}}>
          <div style={{width: 58, height: 58, borderRadius: 20, background: ok ? GREEN : 'transparent', border: ok ? 'none' : `5px solid ${CORAL}`, color: '#fff', fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? '✓' : ''}</div>
          <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 54, color: '#16151c'}}>{n}</div>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 34, letterSpacing: 2, color: ok ? '#1b8a50' : '#c4382f'}}>{ok ? 'ZUGESAGT' : 'OFFEN'}</div>
        </div>
      ))}
    </div>
    <div style={{...center, top: 1530, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'Mitglieder per Link einladen'], ['Termin eintragen', 'Erinnerung geht raus'], ['Zusagen sehen', 'wer kommt, auf einen Blick']];

const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    <div style={{...center, top: 690, display: 'flex', justifyContent: 'center'}}>
      <div style={{...glass, padding: '16px 48px', borderRadius: 50, ...head(56), letterSpacing: -1}}>⏱ 3 Schritte</div>
    </div>
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{...glass, position: 'absolute', left: 70, right: 70, top: 850 + i * 250, height: 200, borderRadius: 56, display: 'flex', alignItems: 'center', gap: 36, padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{width: 120, height: 120, borderRadius: 60, flexShrink: 0, background: i === 2 ? GREEN : SS.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(62), letterSpacing: 0}}>{i + 1}</div>
        <div>
          <div style={{...head(52), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 6, fontFamily: SS.body, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap'}}>{s}</div>
        </div>
      </div>
    ))}
  </>
);

const Call: React.FC = () => (
  <>
    {[760, 1040, 1320].map((d, i) => <div key={d} style={{position: 'absolute', left: 540 - d / 2, top: 570 - d / 2, width: d, height: d, borderRadius: '50%', border: `2px solid rgba(201,188,255,${0.22 - i * 0.06})`}} />)}
    <div style={{...center, top: 420, display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 20px 80px rgba(124,92,255,0.95))'}}><Icon size={300} /></div>
    <div style={{...center, top: 790}}><div style={head(150)}>Safeslot</div></div>
    <div style={{...center, top: 1030}}>
      <div style={head(96)}>Chat ist kein Plan.</div>
      <div style={head(96, GREEN)}>Probier&apos;s aus.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesWirrwarr: React.FC = () => {
  const i = useCurrentFrame();
  const Slide = [Question, App, Steps, Call][i] ?? Question;
  return (
    <AbsoluteFill style={{background: SS.base}}>
      <SafeSlotBg total={4} />
      <Slide />
      {i < 3 ? <div style={{position: 'absolute', inset: 0, transform: 'translateY(130px)'}}><BrandMark /></div> : null}
      <Vignette strength={0.5} />
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
