import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* Stories Vorsatz: 4 Story-Standbilder (Frame 0..3), Premium-Look. Oben/unten ca. 200 px frei. */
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
    <div style={{...center, top: 320}}>
      <div style={head(104)}>Vorsatz 2027:</div>
      <div style={{...head(120, CORAL), marginTop: 10}}>Nie wieder</div>
      <div style={{...head(120, CORAL)}}>fragen:</div>
      <div style={{...head(150), marginTop: 10}}>Wer kommt?</div>
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1000, display: 'flex', gap: 40}}>
      {['Ja', 'Nein'].map((t, i) => (
        <div key={t} style={{...glass, flex: 1, height: 170, borderRadius: 85, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, ...(i === 0 ? {background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`} : {})}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1250, fontFamily: SS.body, fontWeight: 600, fontSize: 46, color: 'rgba(255,255,255,0.8)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const INI = ['T', 'L', 'J', 'M', 'B', 'N', 'P', 'S', 'O', 'E', 'F', 'K'];
const COLS = ['#7c5cff', '#ff8a80', '#3ec878', '#ffb454', '#5aa8ff', '#ff5eaa'];
const OPEN = [3, 7, 10];

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(100)}>Wer kommt?</div>
      <div style={head(140, GREEN)}>Steht da.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 760, height: 640, padding: '44px 54px', transform: 'rotate(1.2deg)'}}>
      <div style={{...head(54, '#1b1a24'), letterSpacing: -1}}>Samstag 17:00 · Training</div>
      <div style={{marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 22}}>
        <span style={{...head(150, GREEN), letterSpacing: -6}}>9</span>
        <span style={{fontFamily: SS.body, fontWeight: 700, fontSize: 56, color: '#4b4960'}}>von 12 sagen zu</span>
      </div>
      <div style={{marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 24, width: 800}}>
        {INI.map((n, i) => {
          const open = OPEN.includes(i);
          return <div key={n} style={{width: 100, height: 100, borderRadius: 50, background: open ? CORAL : COLS[i % COLS.length], boxShadow: `0 0 0 6px ${open ? '#ffd0cc' : GREEN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(50), letterSpacing: 0}}>{n}</div>;
        })}
      </div>
    </div>
    <div style={{...center, top: 1470, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'Name rein, fertig'], ['Mitglieder einladen', 'per Link'], ['Termin eintragen', 'Zusagen kommen rein']];

const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    <div style={{position: 'absolute', left: 130, top: 800, width: 6, height: 640, background: 'linear-gradient(180deg, rgba(201,188,255,0.7), rgba(62,200,120,0.7))', borderRadius: 3}} />
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{position: 'absolute', left: 80, right: 70, top: 790 + i * 230, height: 190, display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{width: 110, height: 110, borderRadius: 55, flexShrink: 0, background: i === 2 ? GREEN : SS.purple, boxShadow: `0 0 50px ${i === 2 ? 'rgba(62,200,120,0.6)' : 'rgba(124,92,255,0.7)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(60), letterSpacing: 0}}>{i + 1}</div>
        <div style={{...glass, flex: 1, height: 170, borderRadius: 50, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box'}}>
          <div style={{...head(54), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 4, fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap'}}>{s}</div>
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
      <div style={head(96)}>Neues Jahr.</div>
      <div style={head(96, GREEN)}>Probier&apos;s aus.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesVorsatz: React.FC = () => {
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
