import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* 4 Story-Standbilder (Frame 0..3), Thema "Frist". Oben/unten ca. 200 px frei. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, lineHeight: 1.06, color, whiteSpace: 'nowrap'});
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};

const Pill: React.FC<{t: string; top?: number}> = ({t, top = 1590}) => (
  <div style={{...center, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{padding: '30px 54px', borderRadius: 60, background: '#fff', color: '#5b3fc0', fontFamily: SS.head, fontWeight: 600, fontSize: 44, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>{t}</div>
  </div>
);

const Mini: React.FC<{size: number; tint?: string}> = ({size, tint = '#fff'}) => {
  const c = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={c} cy={c} r={c - 6} fill="none" stroke={tint} strokeWidth={8} />
      <line x1={c} y1={c} x2={c} y2={c * 0.3} stroke={tint} strokeWidth={9} strokeLinecap="round" />
      <line x1={c} y1={c} x2={c * 1.45} y2={c * 1.15} stroke={tint} strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
};

const Question: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Frist ist</div>
      <div style={head(150)}>Frist? <span style={{color: CORAL}}>Nö.</span></div>
      <div style={{...head(78), marginTop: 40, letterSpacing: -2}}>Meldet sich einer danach?</div>
    </div>
    {[['Sorry, zu spät gesehen!', 90, 880, -3], ['Geht noch?', 640, 1010, 5], ['Frist war doch heute?', 230, 1140, -4]].map(([t, x, y, r], i) => (
      <div key={i} style={{position: 'absolute', left: x as number, top: y as number, transform: `rotate(${r}deg)`, padding: '30px 42px', borderRadius: 46, whiteSpace: 'nowrap',
        background: i === 0 ? '#fff' : '#2b2937', color: i === 0 ? '#16151c' : '#fff', fontFamily: SS.body, fontWeight: 700, fontSize: 50, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}}>{t}</div>
    ))}
    <div style={{position: 'absolute', left: 120, right: 120, top: 1310, display: 'flex', gap: 40}}>
      {['Ja 🙄', 'Nein 😇'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1490, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 11 Uhr: neues Video" top={1560} />
    <div style={{...center, top: 1700, fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Frist setzen.</div>
      <div style={head(100, GREEN)}>Stand sehen.</div>
    </div>
    <div style={{...card, left: 70, right: 70, top: 700, padding: '50px 54px 56px', transform: 'rotate(1.5deg)'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#6a4fc8', letterSpacing: 4}}>ANKÜNDIGUNG</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 28px', borderRadius: 40, background: '#fff0ee', border: `4px solid ${CORAL}`, ...head(42, '#c4382f'), letterSpacing: 0}}>
          <Mini size={46} tint="#c4382f" />Frist: heute 12:00
        </div>
      </div>
      <div style={{marginTop: 22, ...head(66, '#16151c'), letterSpacing: -1}}>Turnier-Meldung</div>
      <div style={{marginTop: 44, height: 140, borderRadius: 70, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(58), letterSpacing: 0, boxShadow: '0 20px 60px rgba(124,92,255,0.6)'}}>Bestätigen</div>
      <div style={{marginTop: 50, height: 34, borderRadius: 17, background: '#e8e6f2', overflow: 'hidden'}}><div style={{width: '66%', height: '100%', borderRadius: 17, background: GREEN}} /></div>
      <div style={{marginTop: 24, display: 'flex', alignItems: 'baseline', gap: 22, ...head(52, '#16151c'), letterSpacing: -1}}><span style={{fontSize: 130, color: '#e5534b'}}>8</span>von 12 bestätigt</div>
    </div>
    <div style={{...center, top: 1500, fontFamily: SS.body, fontWeight: 600, fontSize: 46, color: 'rgba(255,255,255,0.85)'}}>Du siehst, wie viele schon dabei sind.</div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Link teilen', 'Mitglieder treten per Handy bei'], ['Ankündigung mit Frist', 'bestätigen lassen']];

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
          <div style={{...head(60), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 8, fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap'}}>{s}</div>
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
      <div style={head(96)}>Frist drauf.</div>
      <div style={head(96, GREEN)}>Ruhe drin.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1610} />
  </>
);

export const StoriesFrist: React.FC = () => {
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
