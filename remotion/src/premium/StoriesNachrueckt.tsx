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
      <div style={head(190)}>23:47.</div>
      <div style={{...head(100, CORAL), marginTop: 20}}>Einer sagt ab.</div>
      <div style={{...head(80), marginTop: 20}}>Bleibt der Platz leer?</div>
    </div>
    <svg width={460} height={460} viewBox="-260 -260 520 520" style={{position: 'absolute', left: 310, top: 830}}>
      <circle r={246} fill="#12111a" stroke={CORAL} strokeWidth={14} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-5} y={-226} width={10} height={i % 3 === 0 ? 40 : 20} rx={5} fill={i % 3 === 0 ? '#fff' : 'rgba(255,255,255,0.45)'} transform={`rotate(${i * 30})`} />)}
      <rect x={-9} y={-120} width={18} height={130} rx={9} fill="#fff" transform="rotate(353.5)" />
      <rect x={-7} y={-185} width={14} height={195} rx={7} fill="#fff" transform="rotate(282)" />
      <circle r={16} fill={CORAL} />
    </svg>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1330, display: 'flex', gap: 40}}>
      {['Ja 😬', 'Nein 😎'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1510, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 11 Uhr: neues Video" />
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Warteliste.</div>
      <div style={head(116, GREEN)}>Rückt nach.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 690, padding: '48px 54px', transform: 'rotate(-3deg)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{...head(60, '#16151c'), letterSpacing: -1}}>Training</div>
        <div style={{padding: '14px 28px', borderRadius: 40, background: '#ffe5e2', color: '#c8362f', fontFamily: SS.body, fontWeight: 700, fontSize: 38}}>Tim sagt ab</div>
      </div>
      <div style={{marginTop: 16, fontFamily: SS.body, fontWeight: 500, fontSize: 42, color: '#6b687a'}}>Do · 18:00 Uhr</div>
      <div style={{height: 60}} />
    </div>
    <div style={{...card, left: 70, right: 70, top: 950, padding: '50px 54px 54px', transform: 'rotate(1.5deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#6a4fc8', letterSpacing: 4}}>WARTELISTE</div>
      <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(62, '#0b0a10'), letterSpacing: 0}}>L</div>
        <div>
          <div style={{...head(64, '#16151c'), letterSpacing: -1}}>Lena</div>
          <div style={{fontFamily: SS.body, fontWeight: 600, fontSize: 44, color: '#1f9d55'}}>rückt nach ✓</div>
        </div>
      </div>
      <div style={{marginTop: 40, fontFamily: SS.body, fontWeight: 500, fontSize: 44, lineHeight: 1.3, color: '#6b687a'}}>BEISPIELSZENE</div>
    </div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>Voll ist voll. Wer absagt, macht Platz.</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Link teilen', 'Mitglieder treten per Handy bei'], ['Plätze begrenzen', 'voll? Dann Warteliste']];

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
          <div style={{...head(62), letterSpacing: -1}}>{t}</div>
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
      <div style={head(96)}>Der Platz</div>
      <div style={head(96, GREEN)}>bleibt voll.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesNachrueckt: React.FC = () => {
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
