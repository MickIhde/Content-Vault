import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* 4 Story-Standbilder (Frame 0..3), Premium-Look. Oben/unten ca. 200 px frei. */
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
      <div style={head(104)}>Info für den Chor.</div>
      <div style={{...head(104, CORAL), marginTop: 6}}>Alle lesen mit.</div>
      <div style={{...head(90), marginTop: 6}}>Nervt euch das?</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 930, height: 300, borderRadius: 60, ...glass, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      <div style={{fontSize: 130}}>📢</div>
      <div style={{...head(54), letterSpacing: -1, textAlign: 'left'}}>Eine Nachricht an alle,<br />die nur wenige angeht?</div>
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1330, display: 'flex', gap: 40}}>
      {['Ja, nervt', 'Nein, passt'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(48), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1510, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const Row: React.FC<{top: number; name: string; task: string; rot: number; open?: boolean}> = ({top, name, task, rot, open}) => (
  <div style={{...card, left: 80, right: 80, top, padding: '34px 44px', transform: `rotate(${rot}deg)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
      <div style={{width: 100, height: 100, borderRadius: 50, background: SS.purple, color: '#fff', ...head(52), letterSpacing: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{name[0]}</div>
      <div style={{flex: 1}}>
        <div style={{...head(52, '#16151c'), letterSpacing: -1}}>{task}</div>
        <div style={{fontFamily: SS.body, fontWeight: 500, fontSize: 38, color: '#6b687a'}}>von {name}</div>
      </div>
    </div>
    <div style={{marginTop: 22, display: 'flex', gap: 22, alignItems: 'center'}}>
      <div style={{flex: 1, padding: '16px 24px', borderRadius: 24, fontFamily: SS.body, fontWeight: 700, fontSize: 38, background: open ? '#fff0ee' : '#e9f8f0', color: open ? '#c4382f' : '#1b8a50'}}>{open ? 'Wartet auf Freigabe' : '✓ Freigegeben'}</div>
      {open ? <div style={{width: 280, height: 84, borderRadius: 42, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, color: '#fff', ...head(42), letterSpacing: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Freigeben</div> : null}
    </div>
  </div>
);

const Seg: React.FC<{t: string; on?: boolean}> = ({t, on}) => (
  <div style={{flex: 1, padding: '22px 0', borderRadius: 30, textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 44, background: on ? `linear-gradient(135deg, ${SS.purple}, #9b7bff)` : '#f1edff', color: on ? '#fff' : '#5b3fc0'}}>{t}</div>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(130)}>Ein Tap.</div>
      <div style={head(110, GREEN)}>Richtige Gruppe.</div>
    </div>
    <div style={{...card, left: 80, right: 80, top: 720, padding: '44px 50px', transform: 'rotate(-1.5deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: '#6a4fc8'}}>NEUE ANKÜNDIGUNG</div>
      <div style={{marginTop: 22, fontFamily: SS.body, fontWeight: 600, fontSize: 38, color: '#6b687a'}}>Senden an</div>
      <div style={{marginTop: 14, display: 'flex', gap: 16}}><Seg t="Verein" /><Seg t="Gruppe" on /><Seg t="Raum" /></div>
      <div style={{marginTop: 26, padding: '22px 30px', borderRadius: 28, background: '#e9f8f0', fontFamily: SS.head, fontWeight: 700, fontSize: 50, color: '#1b8a50'}}>Chor</div>
      <div style={{marginTop: 22, ...head(58, '#16151c'), letterSpacing: -1}}>Chorprobe fällt aus</div>
    </div>
    <div style={{...card, left: 110, right: 110, top: 1290, padding: '34px 44px', transform: 'rotate(1.5deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 40, color: '#16151c'}}>☑ Als wichtig markieren</div>
      <div style={{marginTop: 12, fontFamily: SS.body, fontWeight: 600, fontSize: 40, color: '#16151c'}}>☑ Lesebestätigung anfordern</div>
    </div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'Mitglieder per Link einladen'], ['Gruppen einrichten', 'zum Beispiel Chor und Jugend'], ['Ankündigung senden', 'nur an die, die es angeht']];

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
      <div style={head(96)}>Nicht an alle.</div>
      <div style={head(96, GREEN)}>An die Richtigen.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesAdressat: React.FC = () => {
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
