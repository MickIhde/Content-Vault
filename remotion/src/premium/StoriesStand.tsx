import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* 4 Story-Standbilder (Frame 0..3) im Premium-Look des Reels.
   Oben/unten ca. 200 px frei für die Instagram-Oberfläche. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, lineHeight: 1.06, color, whiteSpace: 'nowrap'});
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};

const Pill: React.FC<{t: string; top?: number}> = ({t, top = 1620}) => (
  <div style={{...center, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{padding: '30px 54px', borderRadius: 60, background: '#fff', color: '#5b3fc0', fontFamily: SS.head, fontWeight: 600, fontSize: 44, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>{t}</div>
  </div>
);

const Question: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(116)}>Arbeitsstunden.</div>
      <div style={{...head(100, CORAL), marginTop: 20}}>Noch auf Papier?</div>
      <div style={{...head(80), marginTop: 20}}>Kennt ihr das?</div>
    </div>
    <div style={{position: 'absolute', left: 150, right: 150, top: 880, height: 330, borderRadius: 60, ...glass, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      <div style={{width: 150, height: 150, borderRadius: 75, background: CORAL, ...head(80), letterSpacing: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b0a10'}}>?</div>
      <div style={{...head(70), letterSpacing: -1}}>Stand?<br/>Keine Ahnung.</div>
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1330, display: 'flex', gap: 40}}>
      {['Ja 😬', 'Nein 😎'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1510, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Eintragen.</div>
      <div style={head(116, GREEN)}>Bestätigt.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 690, padding: '48px 54px', transform: 'rotate(-3deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#6a4fc8', letterSpacing: 4}}>STUNDEN EINTRAGEN</div>
      <div style={{marginTop: 16, ...head(60, '#16151c'), letterSpacing: -1}}>Platzpflege · 4 Std.</div>
      <div style={{marginTop: 26, padding: '26px 34px', borderRadius: 28, background: '#fff1ef', fontFamily: SS.body, fontWeight: 600, fontSize: 46, color: '#e5534b'}}>wartet auf den Vorstand</div>
      <div style={{height: 20}} />
    </div>
    <div style={{...card, left: 70, right: 70, top: 1050, padding: '50px 54px 54px', transform: 'rotate(1.5deg)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(62, '#0b0a10'), letterSpacing: 0}}>✓</div>
        <div>
          <div style={{...head(64, '#16151c'), letterSpacing: -1}}>4 von 10 Std.</div>
          <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 44, color: '#1f9d55'}}>bestätigt, zählt jetzt</div>
        </div>
      </div>
      <div style={{marginTop: 30, fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: '#6b687a'}}>BEISPIELSZENE</div>
    </div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>Jeder sieht seinen Stand.</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Ziel setzen', 'der Vorstand legt die Stunden fest'], ['Stunden tragen sich ein', 'Vorstand bestätigt, fertig']];

const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    <div style={{position: 'absolute', left: 179, top: 820, width: 8, height: 600, borderRadius: 4, background: `linear-gradient(${SS.purple}, ${GREEN})`, boxShadow: '0 0 40px rgba(124,92,255,0.9)'}} />
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{...glass, position: 'absolute', left: 70, right: 70, top: 720 + i * 300, height: 220, borderRadius: 56, display: 'flex', alignItems: 'center', gap: 36, padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{width: 130, height: 130, borderRadius: 65, flexShrink: 0, background: i === 2 ? GREEN : SS.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(66), letterSpacing: 0, boxShadow: `0 0 50px ${i === 2 ? 'rgba(62,200,120,0.7)' : 'rgba(124,92,255,0.8)'}`}}>{i + 1}</div>
        <div>
          <div style={{...head(58), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 8, fontFamily: SS.body, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap'}}>{s}</div>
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
      <div style={head(96)}>Stunden zählen.</div>
      <div style={head(96, GREEN)}>Ohne Bierdeckel.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesStand: React.FC = () => {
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
