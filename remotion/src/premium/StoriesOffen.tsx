import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* Stories Kalender: 4 Story-Standbilder (Frame 0..3), Premium-Look. Oben/unten ca. 200 px frei. */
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
      <div style={head(104)}>Rennst du</div>
      <div style={{...head(150, CORAL), marginTop: 6}}>Zusagen</div>
      <div style={{...head(104), marginTop: 6}}>hinterher?</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 960, height: 290, borderRadius: 60, ...glass, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      <div style={{...head(190, CORAL), letterSpacing: -8}}>9</div>
      <div style={{...head(54), letterSpacing: -1, textAlign: 'left'}}>noch offen.<br />Und du fragst nach.</div>
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1330, display: 'flex', gap: 40}}>
      {['Ja, ständig', 'Nein'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(48), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1510, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(100)}>Wer kommt?</div>
      <div style={head(130, GREEN)}>Du siehst es.</div>
    </div>
    <div style={{...card, left: 80, right: 80, top: 720, height: 600, transform: 'rotate(-1.5deg)', padding: '44px 54px'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: '#6a4fc8'}}>DONNERSTAG</div>
      <div style={{marginTop: 12, ...head(78, '#16151c'), letterSpacing: -2}}>19:00 Training</div>
      <div style={{marginTop: 26, display: 'flex', gap: 14}}>
        {Array.from({length: 12}).map((_, i) => <div key={i} style={{flex: 1, height: 56, borderRadius: 28, background: i < 9 ? GREEN : CORAL}} />)}
      </div>
      <div style={{marginTop: 26, display: 'flex', gap: 24, alignItems: 'baseline'}}>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 56, color: '#1b8a50'}}>9 zugesagt</div>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 56, color: '#c4382f'}}>3 offen</div>
      </div>
      <div style={{marginTop: 18, padding: '12px 28px', borderRadius: 30, background: '#ece6ff', color: '#5b3fc0', fontFamily: SS.body, fontWeight: 700, fontSize: 38, display: 'inline-block'}}>Erinnerung geht raus</div>
    </div>
    <div style={{...card, left: 110, right: 110, top: 1400, padding: '30px 44px', transform: 'rotate(1.5deg)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{flex: 1, padding: '16px 24px', borderRadius: 24, fontFamily: SS.body, fontWeight: 700, fontSize: 38, background: '#e9f8f0', color: '#1b8a50'}}>Zusagen auf einen Blick</div>
        <div style={{width: 80, height: 80, borderRadius: 40, background: GREEN, color: '#fff', ...head(50), letterSpacing: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
      </div>
    </div>
    <div style={{...center, top: 1620, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'Mitglieder per Link einladen'], ['Termin eintragen', 'Erinnerung geht raus'], ['Zusagen sehen', 'wer kommt, auf einen Blick']];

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
          <div style={{...head(52), letterSpacing: -1}}>{t}</div>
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
      <div style={head(96)}>Termine, Zusagen.</div>
      <div style={head(96, GREEN)}>Ein Ort.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesOffen: React.FC = () => {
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
