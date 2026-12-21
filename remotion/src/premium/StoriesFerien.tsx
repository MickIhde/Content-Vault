import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* 4 Story-Standbilder (Frame 0..3). Oben/unten ca. 200 px frei. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -3, lineHeight: 1.08, color, whiteSpace: 'nowrap'});
const body = (size: number, color = 'rgba(255,255,255,0.8)'): React.CSSProperties => ({fontFamily: SS.body, fontWeight: 600, fontSize: size, color, whiteSpace: 'nowrap'});
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const button: React.CSSProperties = {borderRadius: 100, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 24px 70px rgba(124,92,255,0.65)'};

const Question: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(118)}>Nächste Woche:</div>
      <div style={head(118, CORAL)}>Wisst ihr, wer</div>
      <div style={head(118, CORAL)}>da ist?</div>
    </div>
    <div style={{...card, left: 215, right: 215, top: 800, height: 500, overflow: 'hidden', transform: 'rotate(-4deg)'}}>
      <div style={{height: 130, background: CORAL, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(62, '#2a1014'), letterSpacing: 4}}>DEZ / JAN</div>
      <div style={{textAlign: 'center', ...head(250, '#16151c'), marginTop: 40}}>?</div>
      <div style={{textAlign: 'center', ...body(44, '#6b687a')}}>28.12. bis 2.1.</div>
    </div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 1370, display: 'flex', gap: 40}}>
      {['Ja ✅', 'Nein 🙈'].map((t) => <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68)}}>{t}</div>)}
    </div>
    <div style={{...center, top: 1550, ...body(42)}}>Antwort per DM</div>
    <div style={{...center, top: 1625, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '28px 54px', borderRadius: 60, background: '#fff', ...head(44, '#5b3fc0'), letterSpacing: 0, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>Morgen, 18:30: neues Video</div>
    </div>
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(124)}>Weg? Eintragen.</div>
      <div style={head(124, GREEN)}>Fertig.</div>
    </div>
    <div style={{...card, left: 80, right: 80, top: 690, padding: '52px 56px', transform: 'rotate(-2deg)'}}>
      <div style={head(62, '#16151c')}>🌴 Abwesenheit</div>
      <div style={{display: 'flex', gap: 30, marginTop: 40}}>
        {[['Von', '23.12.'], ['Bis', '03.01.']].map(([k, v]) => (
          <div key={k} style={{flex: 1, borderRadius: 34, background: '#f2effb', padding: '24px 34px'}}>
            <div style={body(34, '#6a4fc8')}>{k}</div>
            <div style={head(72, '#16151c')}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop: 30, borderRadius: 34, background: '#f2effb', padding: '30px 34px', ...body(50, '#3b3947')}}>Weihnachtsferien</div>
    </div>
    <div style={{...card, left: 110, right: 110, top: 1300, height: 220, padding: '42px 50px', transform: 'rotate(2.5deg)', border: `4px solid ${GREEN}`}}>
      <div style={body(40, '#6b687a')}>Bevor der Termin steht</div>
      <div style={head(62, '#1b8a50')}>Di, 29.12.: 9 frei</div>
    </div>
    <div style={{...center, top: 1590, ...body(42)}}>Organisatoren sehen, wer Zeit hat.</div>
    <div style={{...center, top: 1665, ...body(30, 'rgba(255,255,255,0.5)'), letterSpacing: 6}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Link teilen', 'Mitglieder treten per Handy bei'], ['Freie Zeiten', 'jeder trägt selbst ein']];

const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{...card, left: 70 + i * 30, width: 880, top: 750 + i * 290, height: 250, padding: '50px 50px', display: 'flex', alignItems: 'center', gap: 40, transform: `rotate(${[-3, 2, -1.5][i]}deg)`}}>
        <div style={{...head(150, i === 2 ? '#1b8a50' : '#6a4fc8'), width: 110, textAlign: 'center'}}>{i + 1}</div>
        <div>
          <div style={head(64, '#16151c')}>{t}</div>
          <div style={{marginTop: 8, ...body(38, '#6b687a')}}>{s}</div>
        </div>
      </div>
    ))}
    <div style={{...center, top: 1640, ...body(44)}}>Keine App nötig.</div>
  </>
);

const Call: React.FC = () => (
  <>
    <div style={{...center, top: 320, display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 20px 80px rgba(124,92,255,0.95))'}}><Icon size={240} /></div>
    <div style={{...center, top: 640}}>
      <div style={head(128)}>Plant euer</div>
      <div style={head(128)}>Januar ohne</div>
      <div style={head(128, CORAL)}>Ratespiel.</div>
    </div>
    <div style={{...button, position: 'absolute', left: 130, right: 130, top: 1170, height: 180}}><div style={head(84)}>safeslot.de</div></div>
    <div style={{...center, top: 1400, ...body(44)}}>Kostenlos bis 25 Mitglieder</div>
    <div style={{...center, top: 1530, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '28px 54px', borderRadius: 60, background: '#fff', ...head(48, '#5b3fc0'), letterSpacing: 0}}>Link in der Bio ⬆️</div>
    </div>
  </>
);

export const StoriesFerien: React.FC = () => {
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
