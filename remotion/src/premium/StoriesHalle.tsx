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
      <div style={head(190)}>Halle <span style={{color: CORAL}}>zu.</span></div>
      <div style={{...head(92), marginTop: 30}}>Telefonkette</div>
      <div style={head(92)}>bei euch noch?</div>
    </div>
    <svg width={860} height={470} viewBox="0 0 900 560" preserveAspectRatio="none" style={{position: 'absolute', left: 110, top: 800, filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.55))'}}>
      <path d="M40 210 Q450 -40 860 210 Z" fill="#2f2b45" />
      <rect x={70} y={205} width={760} height={335} rx={18} fill="#23202f" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={112 + i * 118} y={255} width={86} height={104} rx={14} fill="#14131b" />)}
      <rect x={370} y={395} width={160} height={145} rx={14} fill="#14131b" />
      <rect x={20} y={536} width={860} height={14} rx={7} fill="#3a3748" />
    </svg>
    <div style={{position: 'absolute', left: 190, right: 190, top: 975, height: 170, borderRadius: 36, border: `12px solid ${CORAL}`, background: 'rgba(24,12,22,0.92)', transform: 'rotate(-8deg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(100, CORAL), letterSpacing: 2, boxShadow: '0 0 110px rgba(255,138,128,0.55)'}}>FÄLLT AUS</div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1310, display: 'flex', gap: 40}}>
      {['Ja 📞', 'Nein 😎'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1495, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 18:30: neues Video" />
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Absagen.</div>
      <div style={head(116, GREEN)}>Text steht.</div>
    </div>
    <div style={{...card, left: 90, right: 90, top: 690, padding: '48px 54px', transform: 'rotate(-3deg)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{...head(60, '#16151c'), letterSpacing: -1}}>Jugendtraining</div>
        <div style={{padding: '14px 28px', borderRadius: 40, background: '#ffe5e2', color: '#c8362f', fontFamily: SS.body, fontWeight: 700, fontSize: 38}}>Fällt aus</div>
      </div>
      <div style={{marginTop: 16, fontFamily: SS.body, fontWeight: 500, fontSize: 42, color: '#6b687a'}}>Do, 17.12. · 18:00 Uhr</div>
      <div style={{height: 100}} />
    </div>
    <div style={{...card, left: 70, right: 70, top: 950, padding: '50px 54px 54px', transform: 'rotate(1.5deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#6a4fc8', letterSpacing: 4}}>ANKÜNDIGUNG</div>
      <div style={{marginTop: 16, ...head(58, '#16151c'), letterSpacing: -1}}>Abgesagt: Jugendtraining</div>
      <div style={{marginTop: 22, fontFamily: SS.body, fontWeight: 500, fontSize: 46, lineHeight: 1.35, color: '#3b3947'}}>„Jugendtraining“ am Do, 17.12. um 18:00 Uhr muss leider ausfallen.</div>
      <div style={{marginTop: 40, height: 130, borderRadius: 65, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(56), letterSpacing: 0, boxShadow: '0 20px 60px rgba(124,92,255,0.6)'}}>Senden</div>
    </div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.8)'}}>Du prüfst den Text und sendest ihn.</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Link teilen', 'Mitglieder treten per Handy bei'], ['Training planen', 'im Notfall einfach absagen']];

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
      <div style={head(96)}>Keine</div>
      <div style={head(96, GREEN)}>Telefonkette.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1630} />
  </>
);

export const StoriesHalle: React.FC = () => {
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
