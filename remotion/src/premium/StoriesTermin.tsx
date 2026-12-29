import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* Stories Termin: 4 Story-Standbilder (Frame 0..3), Premium-Look. Oben/unten ca. 200 px frei. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, lineHeight: 1.06, color, whiteSpace: 'nowrap'});
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};

const Pill: React.FC<{t: string; top?: number}> = ({t, top = 1620}) => (
  <div style={{...center, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{padding: '30px 54px', borderRadius: 60, background: '#fff', color: '#5b3fc0', fontFamily: SS.head, fontWeight: 600, fontSize: 44, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>{t}</div>
  </div>
);

const DAYS = ['2.1.', '9.1.', '16.1.', '23.1.', '30.1.'];

/* 1: Frage. Fünf Termin-Kacheln, vier davon mit Koralle-Kreuzen */
const Question: React.FC = () => (
  <>
    <div style={{...center, top: 320}}>
      <div style={head(100)}>Passt ein Termin</div>
      <div style={{...head(150, CORAL), marginTop: 6}}>allen</div>
      <div style={{...head(100), marginTop: 6}}>auf Anhieb?</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 860, display: 'flex', gap: 16, justifyContent: 'center'}}>
      {DAYS.map((d, i) => (
        <div key={d} style={{width: 176, height: 250, borderRadius: 40, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `rotate(${[-4, 3, -2, 4, -3][i]}deg)`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: '#6a4fc8'}}>SA</div>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 48, color: '#16151c', letterSpacing: -1}}>{d}</div>
          <div style={{width: 80, height: 80, borderRadius: 26, background: '#ffe4e1', border: `4px solid ${CORAL}`, color: '#d2453b', fontFamily: SS.head, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✕</div>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1230, display: 'flex', gap: 40}}>
      {['Ja', 'Nein'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(56), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1430, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const PEOPLE: [string, string][] = [['Tom', '2.1.'], ['Lea', '9.1. · 16.1.'], ['Jonas', '30.1.']];

/* 2: App in Aktion. Abwesenheit eintragen */
const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(100)}>Die App schlägt</div>
      <div style={head(130, GREEN)}>den Tag vor.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 700, height: 720, padding: '44px 50px', transform: 'rotate(-1.2deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: '#6a4fc8'}}>ABWESENHEIT MELDEN</div>
      {PEOPLE.map(([n, d], i) => (
        <div key={n} style={{marginTop: i === 0 ? 22 : 14, height: 96, borderRadius: 32, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', background: '#fff1ef', border: `3px solid ${CORAL}`}}>
          <div style={{width: 50, height: 50, borderRadius: 16, background: CORAL, color: '#fff', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✕</div>
          <div style={{flex: 1, fontFamily: SS.head, fontWeight: 700, fontSize: 50, color: '#16151c'}}>{n}</div>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#c4382f', whiteSpace: 'nowrap'}}>{d}</div>
        </div>
      ))}
      <div style={{marginTop: 24, padding: '20px 30px', borderRadius: 36, background: '#e9f8f0', border: `3px solid ${GREEN}`}}>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: '#1b8a50'}}>TERMINVORSCHLAG</div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4}}>
          <div style={{fontFamily: SS.head, fontWeight: 700, fontSize: 64, color: '#16151c', letterSpacing: -2}}>Sa 23.1.</div>
          <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#1b8a50'}}>passt für 5 von 5</div>
        </div>
      </div>
    </div>
    <div style={{...center, top: 1500, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS: [string, string][] = [['Verein anlegen', 'Mitglieder per Link einladen'], ['Termin eintragen', 'Erinnerung geht raus'], ['Zusagen sehen', 'wer kommt, auf einen Blick']];

/* 3: In 2 Minuten startklar. Zeitleiste mit Punkten */
const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    <div style={{position: 'absolute', left: 150, top: 880, width: 8, height: 560, borderRadius: 4, background: 'linear-gradient(180deg, #7c5cff, #3ec878)'}} />
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{position: 'absolute', left: 80, right: 80, top: 800 + i * 250, display: 'flex', alignItems: 'center', gap: 44}}>
        <div style={{width: 160, height: 160, borderRadius: 80, flexShrink: 0, background: i === 2 ? GREEN : SS.purple, boxShadow: `0 0 70px ${i === 2 ? 'rgba(62,200,120,0.6)' : 'rgba(124,92,255,0.7)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(82), letterSpacing: 0}}>{i + 1}</div>
        <div>
          <div style={{...head(60), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 8, fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap'}}>{s}</div>
        </div>
      </div>
    ))}
  </>
);

/* 4: CTA */
const Call: React.FC = () => (
  <>
    {[760, 1040, 1320].map((d, i) => <div key={d} style={{position: 'absolute', left: 540 - d / 2, top: 570 - d / 2, width: d, height: d, borderRadius: '50%', border: `2px solid rgba(201,188,255,${0.22 - i * 0.06})`}} />)}
    <div style={{...center, top: 420, display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 20px 80px rgba(124,92,255,0.95))'}}><Icon size={300} /></div>
    <div style={{...center, top: 790}}><div style={head(150)}>Safeslot</div></div>
    <div style={{...center, top: 1030}}>
      <div style={head(96)}>Fünf Chats?</div>
      <div style={head(96, GREEN)}>Ein Vorschlag.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesTermin: React.FC = () => {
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
